// Shared by the form (browser) and the API route (server).
export const inquiryTypes = ["booking", "general", "collaboration", "event"] as const;
export type Fields = { name: string; email: string; type: string; message: string; consent: boolean };
export type FieldErrors = Partial<Record<keyof Fields, "required" | "invalid" | "short" | "long">>;

export function validate(f: Fields): FieldErrors {
  const errors: FieldErrors = {};
  const name = f.name.trim(), email = f.email.trim(), message = f.message.trim();
  if (!name) errors.name = "required"; else if (name.length > 100) errors.name = "long";
  if (!email) errors.email = "required"; else if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "invalid";
  if (!(inquiryTypes as readonly string[]).includes(f.type)) errors.type = "required";
  if (!message) errors.message = "required"; else if (message.length < 20) errors.message = "short"; else if (message.length > 4000) errors.message = "long";
  if (!f.consent) errors.consent = "required";
  return errors;
}

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
