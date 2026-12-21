// Email-client-safe HTML templates (table layout + inline styles so they render
// consistently in Outlook, Gmail and Apple Mail). Colors match the site theme.

const BRAND = "#1f4d3a"; // site --primary (deep green)
const BRAND_LIGHT = "#e8f1ec";
const INK = "#1c1917";
const MUTED = "#78716c";
const BORDER = "#e7e5e4";
const PAGE_BG = "#f5f4f1";
const FONT =
    "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function escapeHtml(value: unknown): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

type Row = { label: string; value: string; href?: string };

function layout(opts: {
    preheader: string;
    badge: string;
    title: string;
    intro: string;
    body: string;
    footer: string;
}): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<title>${opts.title}</title>
</head>
<body style="margin:0;padding:0;background-color:${PAGE_BG};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${opts.preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${PAGE_BG};">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid ${BORDER};border-radius:12px;overflow:hidden;">
        <!-- Header -->
        <tr>
          <td style="background-color:${BRAND};padding:24px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="font-family:${FONT};font-size:20px;font-weight:500;color:#ffffff;letter-spacing:-0.2px;">Fynova<span style="color:#8fd6ad;font-weight:400;">Tax</span></td>
                <td align="right" style="font-family:${FONT};">
                  <span style="display:inline-block;background-color:rgba(255,255,255,0.14);color:#ffffff;font-size:11px;font-weight:500;letter-spacing:0.6px;text-transform:uppercase;padding:6px 10px;border-radius:999px;">${opts.badge}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <!-- Title -->
        <tr>
          <td style="padding:32px 32px 8px 32px;font-family:${FONT};">
            <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:500;color:${INK};">${opts.title}</h1>
            <p style="margin:8px 0 0 0;font-size:14px;line-height:1.6;color:${MUTED};">${opts.intro}</p>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:16px 32px 32px 32px;font-family:${FONT};">
            ${opts.body}
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;background-color:#fafaf9;border-top:1px solid ${BORDER};font-family:${FONT};font-size:12px;line-height:1.6;color:${MUTED};">
            ${opts.footer}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function detailsTable(rows: Row[]): string {
    const cells = rows
        .map((row, i) => {
            const value = row.value
                ? row.href
                    ? `<a href="${row.href}" style="color:${BRAND};text-decoration:none;font-weight:500;">${row.value}</a>`
                    : row.value
                : `<span style="color:${MUTED};">Not provided</span>`;
            const border = i < rows.length - 1 ? `border-bottom:1px solid ${BORDER};` : "";
            return `<tr>
              <td style="padding:14px 16px;${border}font-size:12px;font-weight:500;letter-spacing:0.4px;text-transform:uppercase;color:${MUTED};width:110px;vertical-align:top;">${row.label}</td>
              <td style="padding:14px 16px;${border}font-size:15px;color:${INK};word-break:break-word;">${value}</td>
            </tr>`;
        })
        .join("");
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${BORDER};border-radius:10px;border-collapse:separate;font-family:${FONT};">${cells}</table>`;
}

function button(href: string, label: string): string {
    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
      <tr>
        <td style="background-color:${BRAND};border-radius:8px;">
          <a href="${href}" style="display:inline-block;padding:12px 22px;font-family:${FONT};font-size:14px;font-weight:500;color:#ffffff;text-decoration:none;">${label}</a>
        </td>
      </tr>
    </table>`;
}

export function contactFormEmail(input: {
    name: unknown;
    email: unknown;
    phone: unknown;
    service: unknown;
    message: unknown;
}): string {
    const name = escapeHtml(input.name);
    const email = escapeHtml(input.email);
    const phone = escapeHtml(input.phone);
    const service = escapeHtml(input.service);
    const message = escapeHtml(input.message);
    const firstName = name.split(" ")[0] || "them";

    const messageBlock = message
        ? `<p style="margin:24px 0 8px 0;font-size:12px;font-weight:500;letter-spacing:0.4px;text-transform:uppercase;color:${MUTED};">Message</p>
           <div style="background-color:${BRAND_LIGHT};border-left:3px solid ${BRAND};border-radius:6px;padding:16px 18px;font-size:15px;line-height:1.65;color:${INK};white-space:pre-wrap;word-break:break-word;">${message}</div>`
        : "";

    return layout({
        preheader: `${name || "Someone"} is asking about ${service || "your services"}.`,
        badge: "New inquiry",
        title: name ? `${name} wants to get in touch` : "New contact form submission",
        intro: service
            ? `A new inquiry about <strong style="color:${INK};font-weight:500;">${service}</strong> came in through the website.`
            : "A new inquiry came in through the website.",
        body:
            detailsTable([
                { label: "Name", value: name },
                { label: "Email", value: email, href: email ? `mailto:${email}` : undefined },
                { label: "Phone", value: phone, href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined },
                { label: "Service", value: service },
            ]) +
            messageBlock +
            (email ? button(`mailto:${email}`, `Reply to ${firstName}`) : ""),
        footer: "Sent from the contact form on the FynovaTax website. Replying to this email will go directly to the sender.",
    });
}

export function newsletterEmail(input: { email: string }): string {
    const email = escapeHtml(input.email);
    return layout({
        preheader: `${email} subscribed to blog updates.`,
        badge: "New subscriber",
        title: "New blog subscriber",
        intro: "Someone signed up to receive updates from the FynovaTax blog.",
        body:
            detailsTable([{ label: "Email", value: email, href: `mailto:${email}` }]) +
            button(`mailto:${email}`, "Send a welcome note"),
        footer: "Sent from the newsletter signup on the FynovaTax blog.",
    });
}
