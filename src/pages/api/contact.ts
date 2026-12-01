import type { NextApiRequest, NextApiResponse } from "next";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactResponse {
  ok: boolean;
  message: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse<ContactResponse>) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Method not allowed." });
  }

  const { name = "", email = "", message = "" } = (req.body ?? {}) as ContactPayload;

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return res.status(400).json({ ok: false, message: "Name, email, and message are required." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({ ok: false, message: "Please provide a valid email address." });
  }

  if (trimmedMessage.length < 10) {
    return res.status(400).json({ ok: false, message: "Message must be at least 10 characters long." });
  }

  // Note: No external SMTP provider is configured by default; validate & confirm cleanly.
  return res.status(200).json({
    ok: true,
    message:
      "Thanks for reaching out! Your message details are ready — click 'Email App' if you'd like to send via your mail client immediately.",
  });
}
