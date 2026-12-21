import { sendMail } from "@/lib/microsoft-graph";
import { contactFormEmail, newsletterEmail } from "@/lib/email-templates";

const RECIPIENTS = (process.env.CONTACT_RECIPIENT_EMAIL ?? "sripathivamshiyadav@gmail.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (body.intent === "newsletter") {
            const email = typeof body.email === "string" ? body.email.trim() : "";
            if (!email || !EMAIL_REGEX.test(email)) {
                return Response.json(
                    { error: "A valid email is required" },
                    { status: 400 }
                );
            }

            await sendMail({
                to: RECIPIENTS,
                replyTo: email,
                subject: "New blog subscriber — FynovaTax",
                html: newsletterEmail({ email }),
            });

            return Response.json({ success: true });
        }

        const replyTo =
            typeof body.email === "string" && EMAIL_REGEX.test(body.email.trim())
                ? body.email.trim()
                : undefined;

        await sendMail({
            to: RECIPIENTS,
            replyTo,
            subject: `New inquiry: ${String(body.service || "General question").replace(/[\r\n]+/g, " ")}`,
            html: contactFormEmail(body),
        });

        return Response.json({ success: true });
    } catch (err) {
        console.error("Failed to send email:", err);
        return Response.json(
            { error: "Failed to send email" },
            { status: 500 }
        );
    }
}
