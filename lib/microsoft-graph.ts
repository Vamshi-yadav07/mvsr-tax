// Sends email through Microsoft Graph using the app-only (client credentials) flow.
// Requires an Entra ID app registration with the "Mail.Send" APPLICATION permission
// (admin consent granted). MICROSOFT_EMAIL is the mailbox the email is sent from.

type CachedToken = { value: string; expiresAt: number };

let cachedToken: CachedToken | null = null;

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing environment variable: ${name}`);
    return value;
}

async function getAccessToken(): Promise<string> {
    // Reuse the token until one minute before it expires.
    if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
        return cachedToken.value;
    }

    const tenantId = requireEnv("MICROSOFT_TENANT_ID");
    const res = await fetch(
        `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
        {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                client_id: requireEnv("MICROSOFT_CLIENT_ID"),
                client_secret: requireEnv("MICROSOFT_CLIENT_SECRET"),
                scope: "https://graph.microsoft.com/.default",
                grant_type: "client_credentials",
            }),
            cache: "no-store",
        }
    );

    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.access_token) {
        throw new Error(
            `Microsoft token request failed (${res.status}): ${json.error_description ?? json.error ?? "unknown error"}`
        );
    }

    cachedToken = {
        value: json.access_token,
        expiresAt: Date.now() + Number(json.expires_in ?? 3600) * 1000,
    };
    return cachedToken.value;
}

export type SendMailOptions = {
    to: string[];
    subject: string;
    html: string;
    replyTo?: string;
};

export async function sendMail({ to, subject, html, replyTo }: SendMailOptions): Promise<void> {
    const sender = requireEnv("MICROSOFT_EMAIL");
    const token = await getAccessToken();

    const res = await fetch(
        `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: {
                    subject,
                    body: { contentType: "HTML", content: html },
                    toRecipients: to.map((address) => ({ emailAddress: { address } })),
                    ...(replyTo ? { replyTo: [{ emailAddress: { address: replyTo } }] } : {}),
                },
                saveToSentItems: true,
            }),
            cache: "no-store",
        }
    );

    // Graph returns 202 Accepted with an empty body on success.
    if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(
            `Microsoft Graph sendMail failed (${res.status}): ${json.error?.message ?? "unknown error"}`
        );
    }
}
