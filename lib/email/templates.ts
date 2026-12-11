import { escapeHtml, formatHtmlMultiline } from "@/lib/email/security";

export interface AdmissionEmailPayload {
  parentName: string;
  studentName: string;
  grade: string;
  phone: string;
  email: string;
  message: string;
  submittedAt: string;
}

export interface ContactEmailPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

function wrapEmailShell(title: string, badge: string, bodyHtml: string, submittedAt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F4EE;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1B2A38;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F5F4EE;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E5E2D7;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#143A59;padding:28px 32px;border-bottom:3px solid #DEC992;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#DEC992;">
                ${escapeHtml(badge)}
              </p>
              <h1 style="margin:8px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.25;color:#FFFFFF;">
                Saint Anthony&rsquo;s School
              </h1>
              <p style="margin:4px 0 0 0;font-size:13px;color:#D6E2EC;">
                Devnagar, Haldibari Hat &bull; Nursery to Class XII
              </p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:28px 32px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F9F8F4;padding:18px 32px;border-top:1px solid #E5E2D7;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#6F7F8F;">
                Submitted on ${escapeHtml(submittedAt)} (IST) via the Saint Anthony&rsquo;s School official website.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderRow(label: string, valueHtml: string): string {
  return `<tr>
    <td style="padding:11px 14px;border-bottom:1px solid #ECE9DF;width:36%;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556575;vertical-align:top;">
      ${escapeHtml(label)}
    </td>
    <td style="padding:11px 14px;border-bottom:1px solid #ECE9DF;font-size:14px;line-height:1.55;color:#1B2A38;vertical-align:top;">
      ${valueHtml}
    </td>
  </tr>`;
}

export function buildAdmissionEnquiryEmail(payload: AdmissionEmailPayload) {
  const subject = "New Admission Enquiry – School Website";

  const rows = [
    renderRow("Parent / Guardian Name", escapeHtml(payload.parentName)),
    renderRow("Student Name", escapeHtml(payload.studentName)),
    renderRow("Class Applying For", `<strong>${escapeHtml(payload.grade)}</strong>`),
    renderRow("Contact Number", escapeHtml(payload.phone)),
    renderRow(
      "Email Address",
      payload.email
        ? `<a href="mailto:${escapeHtml(payload.email)}" style="color:#143A59;text-decoration:underline;">${escapeHtml(payload.email)}</a>`
        : `<span style="color:#6F7F8F;">Not provided</span>`
    ),
    renderRow(
      "Message / Notes",
      payload.message
        ? formatHtmlMultiline(payload.message)
        : `<span style="color:#6F7F8F;">No additional notes provided</span>`
    ),
    renderRow("Submission Time", escapeHtml(payload.submittedAt)),
  ].join("");

  const bodyHtml = `
    <h2 style="margin:0 0 8px 0;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:400;color:#143A59;">
      New Admission Enquiry Received
    </h2>
    <p style="margin:0 0 20px 0;font-size:14px;line-height:1.6;color:#4E5E6E;">
      A parent or guardian has submitted an admission enquiry through the school website. Please review the details below.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #E5E2D7;border-radius:8px;border-collapse:collapse;background-color:#FFFFFF;">
      ${rows}
    </table>
  `;

  const html = wrapEmailShell(subject, "Admission Enquiry", bodyHtml, payload.submittedAt);

  const text = [
    "NEW ADMISSION ENQUIRY - SAINT ANTHONY'S SCHOOL",
    "================================================",
    `Parent / Guardian Name: ${payload.parentName}`,
    `Student Name: ${payload.studentName}`,
    `Class Applying For: ${payload.grade}`,
    `Contact Number: ${payload.phone}`,
    `Email Address: ${payload.email || "Not provided"}`,
    `Message: ${payload.message || "No additional notes provided"}`,
    `Submitted At: ${payload.submittedAt} (IST)`,
  ].join("\n");

  return { subject, html, text };
}

export function buildContactEnquiryEmail(payload: ContactEmailPayload) {
  const subject = "New Contact Enquiry – School Website";

  const rows = [
    renderRow("Visitor Name", escapeHtml(payload.name)),
    renderRow(
      "Email Address",
      `<a href="mailto:${escapeHtml(payload.email)}" style="color:#143A59;text-decoration:underline;">${escapeHtml(payload.email)}</a>`
    ),
    renderRow(
      "Phone Number",
      payload.phone ? escapeHtml(payload.phone) : `<span style="color:#6F7F8F;">Not provided</span>`
    ),
    renderRow("Topic / Subject", `<strong>${escapeHtml(payload.subject)}</strong>`),
    renderRow("Message", formatHtmlMultiline(payload.message)),
    renderRow("Submission Time", escapeHtml(payload.submittedAt)),
  ].join("");

  const bodyHtml = `
    <h2 style="margin:0 0 8px 0;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:400;color:#143A59;">
      New Contact Message Received
    </h2>
    <p style="margin:0 0 20px 0;font-size:14px;line-height:1.6;color:#4E5E6E;">
      A visitor has submitted an enquiry through the Contact Us page on the school website.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #E5E2D7;border-radius:8px;border-collapse:collapse;background-color:#FFFFFF;">
      ${rows}
    </table>
  `;

  const html = wrapEmailShell(subject, "Contact Us Enquiry", bodyHtml, payload.submittedAt);

  const text = [
    "NEW CONTACT ENQUIRY - SAINT ANTHONY'S SCHOOL",
    "==============================================",
    `Visitor Name: ${payload.name}`,
    `Email Address: ${payload.email}`,
    `Phone Number: ${payload.phone || "Not provided"}`,
    `Subject: ${payload.subject}`,
    `Message: ${payload.message}`,
    `Submitted At: ${payload.submittedAt} (IST)`,
  ].join("\n");

  return { subject, html, text };
}
