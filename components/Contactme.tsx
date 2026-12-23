"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  CONTACT_TOPICS,
  formSchema,
  type ContactFormValues,
} from "@/lib/schemas";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";

const inputClassName =
  "h-12 w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 text-base text-white placeholder:text-zinc-400 transition-colors hover:border-zinc-700 focus-visible:border-teal-400 focus-visible:ring-2 focus-visible:ring-teal-400/20 md:text-base";

const labelClassName = "text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300";

const MAX_MESSAGE_LENGTH = 5000;

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sentSnapshot, setSentSnapshot] = useState<{
    firstName: string;
    email: string;
  } | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  // Preserves the same Resend idempotency key across double-clicks or retries for one draft
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      topic: "",
      message: "",
    },
  });

  const resetSubmissionKey = () => {
    setSubmissionId(null);
  };

  const handleSelectTopic = (topic: string) => {
    const next = selectedTopic === topic ? "" : topic;
    setSelectedTopic(next);
    form.setValue("topic", next);
    resetSubmissionKey();
  };

  const handleCopyEmail = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  async function onSubmit(values: ContactFormValues) {
    if (isSubmitting) return;
    setSubmissionStatus(null);
    setIsSubmitting(true);

    const activeSubmissionId = submissionId ?? createSubmissionId();
    if (!submissionId) {
      setSubmissionId(activeSubmissionId);
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          topic: selectedTopic || undefined,
          submissionId: activeSubmissionId,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok) {
        if (response.status === 503) {
          setSubmissionStatus({
            success: false,
            message:
              "The email service is temporarily unavailable. Please try submitting again in a moment, or email me directly.",
          });
        } else {
          setSubmissionStatus({
            success: false,
            message:
              data.error ?? "Failed to send message. Please try again later.",
          });
        }
        return;
      }

      setSentSnapshot({ firstName: values.firstName, email: values.email });
      setSubmissionStatus({
        success: true,
        message: "Your message has been sent successfully! I'll get back to you soon.",
      });
      form.reset();
      setSelectedTopic("");
      setHoneypot("");
      setSubmissionId(null);
    } catch {
      setSubmissionStatus({
        success: false,
        message:
          "Network error while sending your message. Please retry or use the direct email card.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="relative overflow-hidden bg-black px-4 py-12 sm:px-6 md:py-20"
    >
      {/* Subtle ambient background glow matching portfolio aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 15% 20%, rgba(20, 184, 166, 0.10), transparent 55%), radial-gradient(640px circle at 85% 75%, rgba(99, 102, 241, 0.08), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column — Editorial Heading & Direct Channels */}
        <div className="flex flex-col gap-8 lg:col-span-5 lg:pt-2">
          <div className="space-y-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3.5 py-1.5 text-xs font-medium text-zinc-200">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-teal-400"
              />
              <span>Open to collaborations &amp; inquiries</span>
            </div>

            <h1
              id="contact-page-heading"
              className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
            >
              Let&apos;s build something together.
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
              Interested in deep learning systems, AI strategy consulting, or
              full-stack engineering? Send a message here or reach out directly
              and I&apos;ll reply as soon as possible.
            </p>
          </div>

          {/* Direct Contact Channels */}
          <div className="space-y-3">
            {/* Direct Email Card with 1-Click Copy */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-4 transition-colors hover:border-zinc-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-teal-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-white underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-teal-300 hover:decoration-teal-400 sm:text-base"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-teal-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copiedEmail ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            {/* Location Card */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-teal-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    Based In
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                    {SITE_CONFIG.location}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {SITE_CONFIG.university} &bull; Pacific Time (PT)
                  </p>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] items-center justify-between rounded-xl border border-zinc-800/90 bg-zinc-950/80 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-900 hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] items-center justify-between rounded-xl border border-zinc-800/90 bg-zinc-950/80 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-900 hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Signature Glow-Framed Form Card */}
        <div className="lg:col-span-7">
          <div className="shine-border rounded-2xl">
            <div className="shine-border-inner rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-950 via-zinc-950 to-black p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sentSnapshot ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[420px] flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-500/30 bg-teal-500/10 text-teal-400">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-white">
                      Message sent
                    </h2>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-300">
                      Thanks, {sentSnapshot.firstName}. Your note is in my inbox
                      and I&apos;ll reply to{" "}
                      <span className="font-medium text-white">
                        {sentSnapshot.email}
                      </span>{" "}
                      soon.
                    </p>
                    <Button
                      type="button"
                      onClick={() => {
                        setSentSnapshot(null);
                        setSubmissionStatus(null);
                      }}
                      className="mt-8 h-11 rounded-xl border border-zinc-700 bg-zinc-900 px-6 text-sm font-semibold text-white hover:bg-zinc-800"
                    >
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-6 flex items-center justify-between border-b border-zinc-800/80 pb-4">
                      <div>
                        <h2 className="text-lg font-semibold text-white">
                          Send a Message
                        </h2>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Replies go straight back to your email address.
                        </p>
                      </div>
                      <span className="hidden rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-300 sm:inline-block">
                        Direct Inbox
                      </span>
                    </div>

                    {/* Optional Topic Chips */}
                    <div className="mb-6">
                      <p
                        id="contact-topic-label"
                        className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300"
                      >
                        Topic{" "}
                        <span className="font-normal normal-case tracking-normal text-zinc-400">
                          (optional)
                        </span>
                      </p>
                      <div
                        role="group"
                        aria-labelledby="contact-topic-label"
                        className="flex flex-wrap gap-2"
                      >
                        {CONTACT_TOPICS.map((topic) => {
                          const active = selectedTopic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={active}
                              disabled={isSubmitting}
                              onClick={() => handleSelectTopic(topic)}
                              className={cn(
                                "min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                                active
                                  ? "border-teal-400 bg-teal-400/15 text-teal-300"
                                  : "border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600 hover:text-white"
                              )}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        onChange={resetSubmissionKey}
                        className="space-y-5"
                        noValidate
                        aria-busy={isSubmitting}
                      >
                        {/* Hidden honeypot input to block automated spam */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                        >
                          <label htmlFor="contact-website">Website</label>
                          <input
                            id="contact-website"
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(event) =>
                              setHoneypot(event.target.value)
                            }
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClassName}>
                                  First Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Alex"
                                    autoComplete="given-name"
                                    disabled={isSubmitting}
                                    className={inputClassName}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage className="text-xs text-red-400" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className={labelClassName}>
                                  Last Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Morgan"
                                    autoComplete="family-name"
                                    disabled={isSubmitting}
                                    className={inputClassName}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage className="text-xs text-red-400" />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClassName}>
                                Email
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="you@company.com"
                                  type="email"
                                  inputMode="email"
                                  autoComplete="email"
                                  disabled={isSubmitting}
                                  className={inputClassName}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-xs text-red-400" />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <div className="flex items-center justify-between">
                                <FormLabel className={labelClassName}>
                                  Message
                                </FormLabel>
                                <span
                                  aria-live="off"
                                  className="text-xs tabular-nums text-zinc-400"
                                >
                                  {(field.value ?? "").length.toLocaleString()} /{" "}
                                  {MAX_MESSAGE_LENGTH.toLocaleString()}
                                </span>
                              </div>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell me about what you're building, timeline, or how I can help..."
                                  autoComplete="off"
                                  maxLength={MAX_MESSAGE_LENGTH}
                                  disabled={isSubmitting}
                                  className={`${inputClassName} min-h-[150px] resize-y py-3`}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-xs text-red-400" />
                            </FormItem>
                          )}
                        />

                        {submissionStatus && !submissionStatus.success ? (
                          <div
                            role="status"
                            aria-live="polite"
                            className="rounded-xl border border-red-800/70 bg-red-950/40 px-4 py-3 text-sm text-red-300"
                          >
                            {submissionStatus.message}
                          </div>
                        ) : null}

                        <div className="pt-1">
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="group h-12 w-full touch-manipulation rounded-xl bg-white text-base font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:ring-sky-400 focus-visible:ring-offset-black"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2
                                  className="h-4 w-4 animate-spin"
                                  aria-hidden="true"
                                />
                                <span>Sending...</span>
                              </>
                            ) : (
                              <>
                                <span>Send Message</span>
                                <ArrowRight
                                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </>
                            )}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
