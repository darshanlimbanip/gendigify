import { z } from "zod";

const optionalEmail = z
  .string()
  .trim()
  .max(320)
  .refine((s) => s === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s), "Invalid email");

export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(200),
  mobile: z.string().trim().min(8).max(40),
  email: optionalEmail,
  company: z.string().trim().min(1).max(200),
  message: z.string().trim().max(12000),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

/**
 * Submits to Web3Forms from the browser (official pattern).
 * Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` — use domain restrictions in the Web3Forms dashboard.
 */
export async function submitContactToWeb3Forms(data: ContactFormData): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    throw new Error("CONTACT_NOT_CONFIGURED");
  }

  const validated = contactFormSchema.parse(data);

  /** Visitor email if provided; Web3Forms uses `email` for reply-to. */
  const visitorEmail = validated.email.trim();
  const replyEmail = visitorEmail || "gendigify@gmail.com";

  /**
   * Web3Forms stores top-level JSON keys as separate fields (dashboard + email).
   * Do not bundle phone/company into `message` or they only appear as one blob in the Message column.
   * @see https://docs.web3forms.com/getting-started/api-reference
   */
  const projectDetails = validated.message.trim().length
    ? validated.message.trim()
    : "(No project details provided)";

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: `Website inquiry from ${validated.name}`,
    name: validated.name,
    email: replyEmail,
    phone: validated.mobile,
    company: validated.company,
    message: projectDetails,
  };

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const raw = await res.text();
  let json: { success?: boolean; message?: string };
  try {
    json = JSON.parse(raw) as { success?: boolean; message?: string };
  } catch {
    throw new Error(
      raw.trimStart().startsWith("<")
        ? "SUBMIT_BLOCKED_OR_HTML"
        : "SUBMIT_FAILED",
    );
  }

  if (!res.ok || !json.success) {
    throw new Error(json.message?.trim() || "SUBMIT_FAILED");
  }
}
