"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { formSchema } from "@/lib/schemas";
import { useState, useTransition } from "react";

const inputClassName =
  "h-12 w-full rounded-lg border-zinc-800 bg-black text-base text-white placeholder:text-zinc-500 focus-visible:border-zinc-600 focus-visible:ring-zinc-600/30 md:text-base";

const labelClassName = "text-sm font-medium text-zinc-300";

export default function ContactForm() {
  const [website, setWebsite] = useState("");
  const [isPending, startTransition] = useTransition();
  const [submissionStatus, setSubmissionStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmissionStatus(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, website }),
        });
        const result = await response.json().catch(() => null);
        if (!response.ok) {
          throw new Error(
            (result && typeof result.error === "string" && result.error) ||
              (response.status === 429
                ? "Too many requests. Please try again in 10 minutes."
                : "Unable to send your message.")
          );
        }
        setSubmissionStatus({
          success: true,
          message: "Your message has been sent successfully!",
        });
        form.reset();
      } catch (error) {
        setSubmissionStatus({
          success: false,
          message: error instanceof Error ? error.message : "Failed to send message. Please try again later.",
        });
      }
    });
  }

  return (
    <section className="w-full bg-black px-4 py-12 sm:px-6 sm:py-20 md:py-24">
      <Card className="mx-auto w-full max-w-3xl border-zinc-800/80 bg-black shadow-none">
        <CardHeader className="px-0 pb-6 pt-0 text-center sm:px-2">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Get in touch!
          </h1>
          <CardDescription className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Fill out the form below and i&apos;ll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pb-0 sm:px-2">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-5 sm:space-y-6"
              noValidate
            >
              <div hidden aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" value={website}
                  onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClassName}>First Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your first name"
                          autoComplete="given-name"
                          maxLength={50}
                          disabled={isPending}
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClassName}>Last Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your last name"
                          autoComplete="family-name"
                          maxLength={50}
                          disabled={isPending}
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClassName}>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="your.email@example.com"
                        type="email"
                        maxLength={254}
                        inputMode="email"
                        autoComplete="email"
                        disabled={isPending}
                        className={inputClassName}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClassName}>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Type your message here..."
                        maxLength={5000}
                        autoComplete="off"
                        disabled={isPending}
                        className={`${inputClassName} min-h-[160px] resize-y sm:min-h-[180px]`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              {submissionStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border p-3 text-sm ${
                    submissionStatus.success
                      ? "border-green-800/60 bg-green-950/40 text-green-300"
                      : "border-red-800/60 bg-red-950/40 text-red-300"
                  }`}
                >
                  {submissionStatus.message}
                </div>
              )}

              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full touch-manipulation rounded-lg bg-white text-base font-semibold text-black hover:bg-zinc-200 focus-visible:ring-zinc-400 focus-visible:ring-offset-black sm:w-auto sm:min-w-[180px]"
              >
                {isPending ? "Submitting..." : "Submit"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </section>
  );
}
