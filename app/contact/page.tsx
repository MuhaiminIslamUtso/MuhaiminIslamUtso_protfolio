"use client";

import { useState } from "react";
import MainLayout from "@/app/components/layout/MainLayout";
import { profile } from "@/app/data/profile";
import { Mail, Send, CheckCircle2, Info, ExternalLink, Phone, MapPin } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<"idle" | "ready-to-send" | "error">("idle");
  const [mailtoUrl, setMailtoUrl] = useState<string>("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    } else if (formData.fullName.trim().length > 70) {
      newErrors.fullName = "Name cannot exceed 70 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    } else if (formData.subject.trim().length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    } else if (formData.message.trim().length > 2000) {
      newErrors.message = "Message cannot exceed 2000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) {
      setSubmittedStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmittedStatus("idle");

    const recipient = profile.email || "muhaiminislamutso@gmail.com";
    const subjectEncoded = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
    const bodyContent = `Hello Utso,\n\n${formData.message.trim()}\n\n---\nSender: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}`;
    const bodyEncoded = encodeURIComponent(bodyContent);
    const generatedMailto = `mailto:${recipient}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    setMailtoUrl(generatedMailto);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedStatus("ready-to-send");
      window.location.href = generatedMailto;
    }, 600);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>contact
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Get in Touch
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-2xl">
            Whether you want to discuss full-stack engineering projects, explore opportunities,
            or talk code, feel free to send a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Contact Information & Channels */}
          <div className="lg:col-span-1 space-y-6 min-w-0">
            <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
              <h2 className="text-base font-semibold text-[#F0EED9] mb-4">
                Connect Directly
              </h2>
              <ul className="space-y-1.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors p-2 rounded-lg hover:bg-[#102330] active:bg-[#102330]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#AAB7A6]">Direct Email</p>
                      <p className="font-mono text-xs text-[#F0EED9] break-all">{profile.email}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors p-2 rounded-lg hover:bg-[#102330] active:bg-[#102330]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-[#AAB7A6]">Phone</p>
                      <p className="font-mono text-xs text-[#F0EED9]">{profile.phone}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] p-2 rounded-lg">
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-[#AAB7A6]">Location</p>
                      <p className="font-mono text-xs text-[#F0EED9]">{profile.location}</p>
                    </div>
                  </div>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors p-2 rounded-lg hover:bg-[#102330] active:bg-[#102330]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <Github size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-[#AAB7A6]">GitHub Profile</p>
                      <p className="font-mono text-xs text-[#F0EED9]">@MuhaiminIslamUtso</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors p-2 rounded-lg hover:bg-[#102330] active:bg-[#102330]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <Linkedin size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-[#AAB7A6]">LinkedIn</p>
                      <p className="font-mono text-xs text-[#F0EED9]">in/muhaiminislamutso</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center gap-3 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors p-2 rounded-lg hover:bg-[#102330] active:bg-[#102330]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9] flex-shrink-0">
                      <Facebook size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-[#AAB7A6]">Facebook</p>
                      <p className="font-mono text-xs text-[#F0EED9]">muhaimin.islam.raian</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-[#102330] border border-[#AAB7A6]/20 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Info size={18} className="text-[#F0EED9] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#AAB7A6] leading-relaxed">
                  Submitting this form prepares a formatted email that launches in your device&apos;s
                  default mail application, ensuring direct, secure delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 min-w-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-4 sm:p-8 space-y-6"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-mono text-[#AAB7A6] uppercase tracking-wider mb-2"
                >
                  Full Name <span className="text-[#F0EED9]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="e.g. Jane Doe"
                  className={`w-full min-h-[44px] bg-[#102330] border rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] placeholder-[#AAB7A6]/50 focus:outline-none transition-colors ${
                    errors.fullName
                      ? "border-red-400 focus:border-red-400"
                      : "border-[#AAB7A6]/20 focus:border-[#F0EED9]"
                  }`}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-1.5 text-xs text-red-300">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono text-[#AAB7A6] uppercase tracking-wider mb-2"
                >
                  Email Address <span className="text-[#F0EED9]">*</span>
                </label>
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="e.g. jane@example.com"
                  className={`w-full min-h-[44px] bg-[#102330] border rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] placeholder-[#AAB7A6]/50 focus:outline-none transition-colors ${
                    errors.email
                      ? "border-red-400 focus:border-red-400"
                      : "border-[#AAB7A6]/20 focus:border-[#F0EED9]"
                  }`}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono text-[#AAB7A6] uppercase tracking-wider mb-2"
                >
                  Subject <span className="text-[#F0EED9]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="e.g. Project inquiry / Hello"
                  className={`w-full min-h-[44px] bg-[#102330] border rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] placeholder-[#AAB7A6]/50 focus:outline-none transition-colors ${
                    errors.subject
                      ? "border-red-400 focus:border-red-400"
                      : "border-[#AAB7A6]/20 focus:border-[#F0EED9]"
                  }`}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono text-[#AAB7A6] uppercase tracking-wider mb-2"
                >
                  Message <span className="text-[#F0EED9]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className={`w-full bg-[#102330] border rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] placeholder-[#AAB7A6]/50 focus:outline-none transition-colors resize-y ${
                    errors.message
                      ? "border-red-400 focus:border-red-400"
                      : "border-[#AAB7A6]/20 focus:border-[#F0EED9]"
                  }`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Notice */}
              {submittedStatus === "ready-to-send" && (
                <div className="p-4 bg-[#102330] border border-[#F0EED9]/35 rounded-lg space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F0EED9]">
                    <CheckCircle2 size={16} />
                    Ready to send via email client
                  </div>
                  <p className="text-xs text-[#AAB7A6] leading-relaxed">
                    Your email client should have opened with the pre-filled message.
                    If it didn&apos;t open automatically, click the direct link below:
                  </p>
                  {mailtoUrl && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F0EED9] hover:text-[#AAB7A6] underline"
                    >
                      <ExternalLink size={12} />
                      Click here to open email client directly
                    </a>
                  )}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group liquid-btn min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#E2DFC8] active:bg-[#E2DFC8] transition-all font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] disabled:opacity-50 disabled:cursor-not-allowed shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#091722]/30 border-t-[#091722] rounded-full animate-spin" />
                    Preparing Email...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
