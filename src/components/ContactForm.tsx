"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";

interface FieldErrors {
  name?: string[];
  email?: string[];
  organisation?: string[];
  message?: string[];
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setFeedback("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organisation,
          message,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Could not send your message. Please try again."
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your message has been sent successfully."
      );
      setName("");
      setEmail("");
      setOrganisation("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "mt-2 w-full rounded-xl border border-[#242b32] bg-[#1a2329] px-4 py-3 text-sm text-[#f0f2f5] placeholder:text-[#7a8491]/70 transition focus:border-[#20b2a6] focus:outline-none focus:ring-2 focus:ring-[#20b2a6]/25";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-strong rounded-3xl p-6 shadow-2xl sm:p-8"
    >
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#f0f2f5]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Dr. Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className={inputBase}
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#f0f2f5]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@laboratory.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputBase}
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1.5 text-xs text-rose-400">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block text-sm font-medium text-[#f0f2f5]"
          >
            Organisation / Lab / University{" "}
            <span className="text-xs font-normal text-[#7a8491]">
              (optional)
            </span>
          </label>
          <input
            id="contact-org"
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder="Forensic Lab or University"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#f0f2f5]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            placeholder="Share details about an internship, research collaboration, or forensic/DNA laboratory opportunity..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            className={`${inputBase} resize-none`}
          />
          {fieldErrors.message?.[0] && (
            <p className="mt-1.5 text-xs text-rose-400">
              {fieldErrors.message[0]}
            </p>
          )}
        </div>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#20b2a6]/35 bg-[#20b2a6]/10 p-3.5 text-sm text-[#5eead4]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#20b2a6]" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#20b2a6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#20b2a6]/25 transition hover:bg-[#20b2a6]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
