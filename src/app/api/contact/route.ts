import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, organisation, message, website } = parsed.data;

    // Honeypot triggered — pretend success silently to avoid tipping off bots
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you for your message.",
      });
    }

    const db = getDb();
    let savedToDb = false;

    if (db) {
      await db.insert(messages).values({
        name,
        email,
        organisation: organisation ?? "",
        message,
      });
      savedToDb = true;
    } else {
      console.warn(
        "DATABASE_URL is not configured; contact message was not persisted to Postgres."
      );
    }

    let emailSent = false;
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "gulkanurbulan@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeOrg = escapeHtml(organisation || "Not specified");
        const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

        const result = await resend.emails.send({
          from: fromEmail,
          to: [toEmail],
          replyTo: email,
          subject: `Portfolio Inquiry from ${name}${organisation ? ` (${organisation})` : ""}`,
          text: [
            `New portfolio contact form submission:`,
            ``,
            `Name: ${name}`,
            `Email: ${email}`,
            `Organisation: ${organisation || "Not specified"}`,
            `Received: ${new Date().toISOString()}`,
            ``,
            `Message:`,
            message,
          ].join("\n"),
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
              <h2 style="color: #0b192c; margin-bottom: 16px;">New Portfolio Inquiry</h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; width: 130px; color: #475569;">Name</td>
                  <td style="padding: 8px 0;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Email</td>
                  <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #0d9488;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Organisation</td>
                  <td style="padding: 8px 0;">${safeOrg}</td>
                </tr>
              </table>
              <div style="background: #f1f5f9; border-left: 4px solid #0d9488; padding: 14px 16px; border-radius: 4px;">
                ${safeMessage}
              </div>
            </div>
          `,
        });

        if (!result.error) {
          emailSent = true;
        } else {
          console.error("Resend returned an error:", result.error);
        }
      } catch (emailErr) {
        console.error("Failed to send notification email via Resend:", emailErr);
      }
    }

    if (!savedToDb && !emailSent) {
      return NextResponse.json(
        {
          error:
            "Contact service is not yet configured on this server. Please email gulkanurbulan@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      savedToDb,
      emailSent,
      message: emailSent
        ? "Thank you! Your message has been saved and sent to Guldauryen."
        : "Thank you! Your message has been saved successfully.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while sending your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
