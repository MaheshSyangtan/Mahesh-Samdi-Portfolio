export const MAX_MESSAGE_LENGTH = 1400;
export const MAX_SUBJECT_LENGTH = 120;

export function buildContactHref(input: {
  email: string;
  topic: string;
  name: string;
  fromEmail: string;
  subject: string;
  message: string;
}): string {
  const body = `Name: ${input.name}\nEmail: ${input.fromEmail}\n\n${input.message}`;
  const subject = `[${input.topic}] ${input.subject}`;
  return `mailto:${input.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
