import { Button, Input, Modal, Select } from "glisse";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./App.module.css";
import { contact } from "./content.ts";
import { buildContactHref, MAX_MESSAGE_LENGTH, MAX_SUBJECT_LENGTH } from "./mailto.ts";

const topicItems = [
  { value: "Security challenge", label: "Security challenge" },
  { value: "Collaboration", label: "Collaboration" },
  { value: "General question", label: "General question" },
  { value: "Other", label: "Other" },
];

// Contact modal + form, lazy-loaded on first open (see App.tsx). All form
// state lives here so the entry chunk does not ship it on first load.
export default function ContactModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [messageStatus, setMessageStatus] = useState("");
  const [topic, setTopic] = useState("Security challenge");
  const [draftName, setDraftName] = useState("");
  const [draftEmail, setDraftEmail] = useState("");
  const [draftSubject, setDraftSubject] = useState("");
  const [draftMessage, setDraftMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [invalidField, setInvalidField] = useState("");
  const mailtoTimer = useRef<number | undefined>(undefined);

  // A pending mailto must not fire after the modal closes or the app unmounts.
  useEffect(() => () => window.clearTimeout(mailtoTimer.current), []);

  // Reopening clears the previous attempt's status (drafts are kept), as
  // the open button's handler did when this state lived in App.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current) {
      setMessageStatus("");
      setSubmitted(false);
      setInvalidField("");
    }
    wasOpen.current = open;
  }, [open]);

  const editDraft = (setter: (value: string) => void, field: string) => (value: string) => {
    setter(value);
    setSubmitted(false);
    if (invalidField === field) setInvalidField("");
    setMessageStatus("");
    window.clearTimeout(mailtoTimer.current);
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Native `required` accepts a whitespace-only value, so trim-check here:
    // name the first empty field, mark it invalid, and move focus to it.
    const requiredFields = [
      { name: "name", label: "Name", value: draftName },
      { name: "email", label: "Email", value: draftEmail },
      { name: "subject", label: "Subject", value: draftSubject },
      { name: "message", label: "Message", value: draftMessage },
    ];
    const badEmail = (value: string) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    const invalid = requiredFields.find(
      (field) => field.value.trim() === "" || (field.name === "email" && badEmail(field.value)),
    );
    if (invalid) {
      setInvalidField(invalid.name);
      setMessageStatus(
        invalid.value.trim() === ""
          ? `${invalid.label} is required.`
          : "Enter a valid email address.",
      );
      document.querySelector<HTMLElement>(`#contact-form [name="${invalid.name}"]`)?.focus();
      return;
    }
    setInvalidField("");
    const href = buildContactHref({
      email: contact.email,
      topic,
      name: draftName,
      fromEmail: draftEmail,
      subject: draftSubject,
      message: draftMessage,
    });
    setSubmitted(true);
    setMessageStatus(
      `Opening your email app with this message ready to send. If nothing opens, email ${contact.email} directly. Edit a field to compose again.`,
    );
    // The Compose button disables on submit; keep focus on the status instead
    // of dropping it to <body>. Defer the mailto jump a beat so the status
    // renders (and is announced) before the email app takes focus.
    document.getElementById("message-status")?.focus({ preventScroll: true });
    mailtoTimer.current = window.setTimeout(() => {
      window.location.href = href;
    }, 350);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        if (!next) window.clearTimeout(mailtoTimer.current);
        onOpenChange(next);
      }}
      title="Send a message"
      footer={
        <div className={styles.modalFooter}>
          <p
            id="message-status"
            tabIndex={-1}
            role="status"
            className={messageStatus ? styles.formStatus : "visually-hidden"}
          >
            {messageStatus}
          </p>
          <Button variant="filled" type="submit" form="contact-form" disabled={submitted}>
            Compose email
          </Button>
        </div>
      }
    >
      <form id="contact-form" className={styles.contactForm} onSubmit={submitMessage} noValidate>
        <p className={styles.modalIntro}>
          {`This opens your email app with the message addressed to ${contact.email}. Fields marked * are required.`}
        </p>
        <label className={styles.formField}>
          <span>
            Name{" "}
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          </span>
          <Input
            name="name"
            aria-label="Name"
            aria-invalid={invalidField === "name" || undefined}
            aria-describedby={invalidField === "name" ? "message-status" : undefined}
            autoComplete="name"
            value={draftName}
            onValueChange={editDraft(setDraftName, "name")}
            required
          />
        </label>
        <label className={styles.formField}>
          <span>
            Email{" "}
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          </span>
          <Input
            name="email"
            type="email"
            inputMode="email"
            spellCheck={false}
            aria-label="Email"
            aria-invalid={invalidField === "email" || undefined}
            aria-describedby={invalidField === "email" ? "message-status" : undefined}
            autoComplete="email"
            value={draftEmail}
            onValueChange={editDraft(setDraftEmail, "email")}
            required
          />
        </label>
        <label className={styles.formField}>
          <span>Topic</span>
          <Select
            name="topic"
            aria-label="Topic"
            items={topicItems}
            value={topic}
            onValueChange={(value) => {
              setTopic(value);
              setSubmitted(false);
              setMessageStatus("");
              window.clearTimeout(mailtoTimer.current);
            }}
          />
        </label>
        <label className={styles.formField}>
          <span>
            Subject{" "}
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          </span>
          <Input
            name="subject"
            aria-label="Subject"
            aria-invalid={invalidField === "subject" || undefined}
            maxLength={MAX_SUBJECT_LENGTH}
            aria-describedby={
              invalidField === "subject" ? "subject-hint message-status" : "subject-hint"
            }
            value={draftSubject}
            onValueChange={editDraft(setDraftSubject, "subject")}
            required
          />
        </label>
        <p id="subject-hint" className={styles.fieldHint}>
          {`Up to ${MAX_SUBJECT_LENGTH} characters.`}
        </p>
        <label className={styles.formField}>
          <span>
            Message{" "}
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          </span>
          <textarea
            name="message"
            className={styles.textarea}
            rows={6}
            maxLength={MAX_MESSAGE_LENGTH}
            aria-invalid={invalidField === "message" || undefined}
            aria-describedby={
              invalidField === "message" ? "message-hint message-status" : "message-hint"
            }
            value={draftMessage}
            onChange={(event) => editDraft(setDraftMessage, "message")(event.target.value)}
            required
          />
        </label>
        <p id="message-hint" className={styles.fieldHint}>
          {`Keep it under ${MAX_MESSAGE_LENGTH} characters so nothing gets cut off.`}
        </p>
      </form>
    </Modal>
  );
}
