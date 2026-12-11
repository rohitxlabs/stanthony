import nodemailer, { type Transporter } from "nodemailer";
import { cleanSingleLine, isValidEmail } from "@/lib/email/security";

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  receiverEmail: string;
  fromName: string;
  fromAddress: string;
}

const PLACEHOLDER_VALUES = new Set([
  "your-school-email@gmail.com",
  "your-gmail-app-password",
  "official-school-email@gmail.com",
]);

function readSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const portRaw = process.env.SMTP_PORT?.trim() ?? "465";
  const secureRaw = process.env.SMTP_SECURE?.trim().toLowerCase() ?? "true";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASSWORD?.trim() ?? "";
  const receiverEmail = process.env.SCHOOL_RECEIVER_EMAIL?.trim() ?? "";
  const fromName =
    cleanSingleLine(process.env.EMAIL_FROM_NAME, 120) || "Saint Anthony's School Website";
  const rawFromAddress = process.env.EMAIL_FROM_ADDRESS?.trim() ?? "";
  const userDomain = user.split("@")[1]?.toLowerCase() ?? "";
  const rawFromDomain = rawFromAddress.split("@")[1]?.toLowerCase() ?? "";
  // Keep From aligned with the authenticated SMTP account domain to pass SPF/DMARC
  const fromAddress =
    isValidEmail(rawFromAddress) && rawFromDomain === userDomain ? rawFromAddress : user;

  const port = Number(portRaw);
  const secure = secureRaw === "true" || port === 465;

  if (!host || !Number.isInteger(port) || port <= 0) {
    throw new Error("SMTP host or port environment configuration is missing.");
  }

  if (!user || !pass || PLACEHOLDER_VALUES.has(user) || PLACEHOLDER_VALUES.has(pass)) {
    throw new Error("SMTP authentication environment variables are not configured.");
  }

  if (!receiverEmail || PLACEHOLDER_VALUES.has(receiverEmail) || !isValidEmail(receiverEmail)) {
    throw new Error("SCHOOL_RECEIVER_EMAIL environment variable is missing or invalid.");
  }

  return { host, port, secure, user, pass, receiverEmail, fromName, fromAddress };
}

let cachedTransporter: Transporter | null = null;
let cachedConfigKey = "";

function getTransporter(config: SmtpConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransporter && cachedConfigKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  cachedConfigKey = key;

  return cachedTransporter;
}

export interface SendSchoolEmailOptions {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export async function sendSchoolEmail(options: SendSchoolEmailOptions): Promise<void> {
  const config = readSmtpConfig();
  const transporter = getTransporter(config);

  const safeSubject = cleanSingleLine(options.subject, 180);
  const safeReplyTo =
    options.replyTo && isValidEmail(options.replyTo)
      ? cleanSingleLine(options.replyTo, 254)
      : undefined;

  const info = await transporter.sendMail({
    from: `"${config.fromName}" <${config.fromAddress}>`,
    to: config.receiverEmail,
    replyTo: safeReplyTo,
    subject: safeSubject,
    html: options.html,
    text: options.text,
  });

  if (!info.accepted || info.accepted.length === 0 || (info.rejected && info.rejected.length > 0)) {
    throw new Error("SMTP server did not accept the recipient address.");
  }

  console.info("[mailer] SMTP accepted message:", {
    messageId: info.messageId,
    acceptedCount: info.accepted.length,
    response: info.response,
  });
}
