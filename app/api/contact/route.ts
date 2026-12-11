import { NextResponse } from "next/server";
import { sendSchoolEmail } from "@/lib/email/mailer";
import {
  ALLOWED_CONTACT_TOPICS,
  checkRateLimit,
  cleanMultiLine,
  cleanSingleLine,
  formatSubmissionTimestamp,
  getClientIp,
  isValidEmail,
  isValidPhone,
  parseBoundedJsonBody,
} from "@/lib/email/security";
import { buildContactEnquiryEmail } from "@/lib/email/templates";

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages received from your connection. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const bodyResult = await parseBoundedJsonBody(request);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { ok: false, error: bodyResult.message },
      { status: bodyResult.status }
    );
  }

  const data = bodyResult.data;

  // Silent honeypot drop for automated spam bots
  const honeypot = cleanSingleLine(data._hp_field, 120);
  if (honeypot) {
    console.info("[contact] Honeypot triggered; skipped email delivery.");
    return NextResponse.json({
      ok: true,
      message: "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon.",
    });
  }

  const name = cleanSingleLine(data.name, 120);
  const email = cleanSingleLine(data.email, 254);
  const phone = cleanSingleLine(data.phone, 25);
  const rawSubject = cleanSingleLine(data.subject, 120);
  const subject = ALLOWED_CONTACT_TOPICS.has(rawSubject)
    ? rawSubject
    : rawSubject || "General Office Enquiry";
  const message = cleanMultiLine(data.message, 2000);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name.";
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (phone && !isValidPhone(phone)) {
    fieldErrors.phone = "Please enter a valid phone number or leave this field blank.";
  }
  if (subject.length < 2) {
    fieldErrors.subject = "Please select or enter a topic.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please write a brief message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const submittedAt = formatSubmissionTimestamp();
  const emailContent = buildContactEnquiryEmail({
    name,
    email,
    phone,
    subject,
    message,
    submittedAt,
  });

  try {
    await sendSchoolEmail({
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
      replyTo: email,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon.",
    });
  } catch (err) {
    const safeErrorMessage = err instanceof Error ? err.message : "Unknown email delivery failure";
    console.error("[contact] Email delivery failed:", safeErrorMessage);

    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please try again in a moment or contact the school office directly.",
      },
      { status: 500 }
    );
  }
}
