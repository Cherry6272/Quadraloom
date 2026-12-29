"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, AlertCircle } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  overview: string;
}

interface PreparedBrief {
  subject: string;
  body: string;
  mailtoHref: string;
}

export function ContactEnquiryForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    company: "",
    service: capabilities[0].title,
    overview: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [prepared, setPrepared] = useState<PreparedBrief | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message ?? "Unable to validate your enquiry.");
        return;
      }

      const mailtoHref = `mailto:${siteConfig.enquiryRecipientEmail}?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(data.body)}`;

      setPrepared({
        subject: data.subject,
        body: data.body,
        mailtoHref,
      });

      window.location.href = mailtoHref;
    } catch {
      setServerError("Network error while validating enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!prepared) return;
    const fullText = `To: ${siteConfig.displayEmail} (${siteConfig.enquiryRecipientEmail})\nSubject: ${prepared.subject}\n\n${prepared.body}`;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (prepared) {
    return (
      <div className="border border-[#C7CDD4]/25 bg-[#11151A] p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
            Enquiry Ready for Email Dispatch
          </p>
          <h3 className="font-heading text-2xl font-semibold text-white">
            Your email draft has been prepared.
          </h3>
          <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
            Because this form uses direct mailto dispatch, please confirm sending in your
            email client—or copy the formatted brief below and send it directly to{" "}
            <a
              href={prepared.mailtoHref}
              className="text-white underline decoration-[#C7CDD4]/50 underline-offset-4 hover:decoration-white"
            >
              {siteConfig.displayEmail}
            </a>
            .
          </p>
        </div>

        <pre className="overflow-x-auto border border-[#C7CDD4]/15 bg-[#080A0D] p-4 font-mono text-xs leading-relaxed text-[#E8EBEF]/90 whitespace-pre-wrap">
          {prepared.body}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={prepared.mailtoHref}
            className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-sm font-medium text-[#080A0D] transition-colors hover:bg-[#E8EBEF]"
          >
            <Mail className="h-4 w-4" />
            <span>Open Email Client</span>
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-2 border border-[#C7CDD4]/35 bg-[#191F26] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C7CDD4]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Copied Brief" : "Copy Formatted Brief"}</span>
          </button>

          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="ml-auto text-xs font-mono uppercase tracking-wider text-[#C7CDD4] hover:text-white"
          >
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "border border-[#C7CDD4]/18 bg-[#11151A] space-y-5",
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      )}
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[#C7CDD4]/40 bg-[#191F26] px-4 py-3 text-sm text-white"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C7CDD4]" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-[#C7CDD4]"
          >
            Name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            className="w-full border border-[#C7CDD4]/20 bg-[#080A0D] px-4 py-3 text-sm text-white placeholder:text-[#C7CDD4]/45 focus:border-[#C7CDD4] focus:outline-none"
          />
          {errors.name && (
            <p className="text-xs text-[#E8EBEF]">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-[#C7CDD4]"
          >
            Business Email *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            className="w-full border border-[#C7CDD4]/20 bg-[#080A0D] px-4 py-3 text-sm text-white placeholder:text-[#C7CDD4]/45 focus:border-[#C7CDD4] focus:outline-none"
          />
          {errors.email && (
            <p className="text-xs text-[#E8EBEF]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-company"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-[#C7CDD4]"
          >
            Company *
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder="Organization or venture name"
            value={values.company}
            onChange={handleChange}
            aria-invalid={Boolean(errors.company)}
            className="w-full border border-[#C7CDD4]/20 bg-[#080A0D] px-4 py-3 text-sm text-white placeholder:text-[#C7CDD4]/45 focus:border-[#C7CDD4] focus:outline-none"
          />
          {errors.company && (
            <p className="text-xs text-[#E8EBEF]">{errors.company}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-service"
            className="block font-mono text-xs uppercase tracking-[0.15em] text-[#C7CDD4]"
          >
            Service of Interest *
          </label>
          <select
            id="enquiry-service"
            name="service"
            value={values.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
            className="w-full border border-[#C7CDD4]/20 bg-[#080A0D] px-4 py-3 text-sm text-white focus:border-[#C7CDD4] focus:outline-none"
          >
            {capabilities.map((cap) => (
              <option key={cap.slug} value={cap.title}>
                {cap.title}
              </option>
            ))}
            <option value="General Transformation">General Transformation</option>
          </select>
          {errors.service && (
            <p className="text-xs text-[#E8EBEF]">{errors.service}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-overview"
          className="block font-mono text-xs uppercase tracking-[0.15em] text-[#C7CDD4]"
        >
          Project Overview *
        </label>
        <textarea
          id="enquiry-overview"
          name="overview"
          rows={compact ? 4 : 5}
          required
          placeholder="Outline the system, operational challenge, or product you are looking to build or transform..."
          value={values.overview}
          onChange={handleChange}
          aria-invalid={Boolean(errors.overview)}
          className="w-full border border-[#C7CDD4]/20 bg-[#080A0D] px-4 py-3 text-sm text-white placeholder:text-[#C7CDD4]/45 focus:border-[#C7CDD4] focus:outline-none"
        />
        {errors.overview && (
          <p className="text-xs text-[#E8EBEF]">{errors.overview}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#C7CDD4]/70">
          Validates and opens your email client addressed to{" "}
          <span className="text-[#E8EBEF]">{siteConfig.displayEmail}</span>.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 border border-white bg-white px-6 py-3 text-sm font-semibold text-[#080A0D] transition-all duration-200 hover:bg-[#E8EBEF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]"
        >
          <span>{submitting ? "Validating..." : "Prepare Project Enquiry"}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </form>
  );
}
