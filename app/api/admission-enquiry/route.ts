import { NextResponse } from "next/server";
import { sendSchoolEmail } from "@/lib/email/mailer";
import {
  ALLOWED_GRADES,
  checkRateLimit,
  cleanMultiLine,
  cleanSingleLine,
  formatSubmissionTimestamp,
  getClientIp,
  isValidEmail,
  isValidPhone,
  parseBoundedJsonBody,
} from "@/lib/email/security";
import { buildAdmissionEnquiryEmail } from "@/lib/email/templates";

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions received from your connection. Please wait a few minutes and try again.",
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
    console.info("[admission-enquiry] Honeypot triggered; skipped email delivery.");
    return NextResponse.json({
      ok: true,
      message: "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon.",
    });
  }

  const parentName = cleanSingleLine(data.parentName, 120);
  const studentName = cleanSingleLine(data.studentName, 120);
  const grade = cleanSingleLine(data.grade, 40);
  const phone = cleanSingleLine(data.phone, 25);
  const email = cleanSingleLine(data.email, 254);
  const message = cleanMultiLine(data.message, 2000);

  const fieldErrors: Record<string, string> = {};

  if (parentName.length < 2) {
    fieldErrors.parentName = "Please enter the parent or guardian's full name.";
  }
  if (studentName.length < 2) {
    fieldErrors.studentName = "Please enter the student's full name.";
  }
  if (!ALLOWED_GRADES.has(grade)) {
    fieldErrors.grade = "Please select a valid class from Nursery to Class XII.";
  }
  if (!isValidPhone(phone)) {
    fieldErrors.phone = "Please enter a valid 10-digit contact phone number.";
  }
  if (email && !isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address or leave this field blank.";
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
  const emailContent = buildAdmissionEnquiryEmail({
    parentName,
    studentName,
    grade,
    phone,
    email,
    message,
    submittedAt,
  });

  try {
    await sendSchoolEmail({
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
      replyTo: email || undefined,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon.",
    });
  } catch (err) {
    const safeErrorMessage = err instanceof Error ? err.message : "Unknown email delivery failure";
    console.error("[admission-enquiry] Email delivery failed:", safeErrorMessage);

    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your enquiry right now. Please try again in a moment or contact the school office directly.",
      },
      { status: 500 }
    );
  }
}
