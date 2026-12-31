import nodemailer from "nodemailer";
import { db, isMongoConfigured } from "@/lib/mongodb";

const DEFAULT_GMAIL = "mahafuzur181163@gmail.com";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Saves portfolio contact inquiries to MongoDB and delivers them directly to Gmail via SMTP.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const email = body?.email?.trim();
    const location = body?.location?.trim() || "Not specified";
    const budget = body?.budget?.trim();
    const subject = body?.subject?.trim();
    const message = body?.message?.trim();

    if (!name || !email || !budget || !subject || !message) {
      return Response.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    let insertedId = null;
    if (isMongoConfigured) {
      const insertRes = await db.collection("contacts").insertOne({
        name,
        email,
        location,
        budget,
        subject,
        message,
        emailSent: false,
        createdAt: new Date(),
      });
      insertedId = insertRes.insertedId;
    }

    const gmailUser = (process.env.GMAIL_USER || process.env.EMAIL_USER || DEFAULT_GMAIL).trim();
    const receiverEmail = (process.env.GMAIL_RECEIVER_EMAIL || DEFAULT_GMAIL).trim();
    const gmailPass = (
      process.env.GMAIL_APP_PASSWORD ||
      process.env.EMAIL_PASS ||
      process.env.SMTP_PASS ||
      ""
    ).replace(/\s+/g, "");

    if (!gmailPass) {
      return Response.json(
        {
          success: false,
          emailConfigured: false,
          savedToDb: Boolean(insertedId),
          error:
            "Gmail delivery is not configured yet (GMAIL_APP_PASSWORD missing in .env).",
        },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeLocation = escapeHtml(location);
    const safeBudget = escapeHtml(budget);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"${name.replace(/"/g, "")} (Portfolio)" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject} — ${name}`,
      text: [
        `New Portfolio Project Inquiry`,
        `=============================`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Location: ${location}`,
        `Budget: ${budget}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; color: #0f172a;">
          <h2 style="margin: 0 0 8px; color: #1d4ed8;">New Project Inquiry</h2>
          <p style="margin: 0 0 20px; font-size: 13px; color: #64748b;">Sent from your portfolio contact form</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 110px;"><strong>Name:</strong></td><td style="padding: 8px 0;">${safeName}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email:</strong></td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #2563eb;">${safeEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Location:</strong></td><td style="padding: 8px 0;">${safeLocation}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Budget:</strong></td><td style="padding: 8px 0;">${safeBudget}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Subject:</strong></td><td style="padding: 8px 0;">${safeSubject}</td></tr>
          </table>
          <div style="padding: 16px; border-radius: 8px; background: #f8fafc; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6;">
            <strong style="display: block; margin-bottom: 6px; color: #334155;">Message:</strong>
            ${safeMessage}
          </div>
        </div>
      `,
    });

    if (isMongoConfigured && insertedId) {
      await db
        .collection("contacts")
        .updateOne({ _id: insertedId }, { $set: { emailSent: true, deliveredAt: new Date() } });
    }

    return Response.json({
      success: true,
      emailSent: true,
      message: "Message delivered directly to Gmail!",
    });
  } catch (error) {
    console.error("Gmail delivery error:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to deliver message to Gmail. Please verify Gmail SMTP configuration.",
      },
      { status: 500 }
    );
  }
}
