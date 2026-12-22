"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";

export default function ContactForm({ dict }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: dict?.s1 || "Business Setup",
    message: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your full name.";
    if (!formData.phone.trim() || formData.phone.trim().length < 6) {
      newErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = "Please enter a brief message about your inquiry.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const submitFormPayload = async (payload) => {
    // 1. Try local PHP handler (Hostinger/Apache static hosting)
    try {
      const res = await fetch("/api-contact.php", {
        method: "POST",
        body: payload,
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const json = await res.json();
        if (json.success) return true;
      }
    } catch {
      // Fall through to FormSubmit
    }

    // 2. Fallback to FormSubmit AJAX endpoint
    const fsRes = await fetch("https://formsubmit.co/ajax/info@tuwabusiness.com", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload,
    });
    if (fsRes.ok) {
      const fsJson = await fsRes.json();
      if (fsJson.success === "true" || fsJson.success === true) return true;
    }
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setFeedback("");

    const payload = new FormData();
    payload.append("formType", "Contact Inquiry");
    payload.append("_subject", `New Contact Inquiry from ${formData.name.trim()}`);
    payload.append("name", formData.name.trim());
    payload.append("phone", formData.phone.trim());
    payload.append("email", formData.email.trim());
    payload.append("service", formData.service);
    payload.append("message", formData.message.trim());
    payload.append("_gotcha", formData._gotcha);

    try {
      const ok = await submitFormPayload(payload);
      if (ok) {
        setStatus("success");
        setFeedback("Thank you! Your message has been sent. Our team will contact you shortly.");
        setFormData({
          name: "",
          phone: "",
          email: "",
          service: dict?.s1 || "Business Setup",
          message: "",
          _gotcha: "",
        });
      } else {
        setStatus("error");
        setFeedback("We could not submit the form automatically. Please use WhatsApp or email info@tuwabusiness.com directly.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please try again or reach us directly on WhatsApp.");
    }
  };

  const whatsappFallbackUrl = `https://wa.me/97477323214?text=${encodeURIComponent(
    `Hello Tuwa Business,\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <input
        type="text"
        name="_gotcha"
        value={formData._gotcha}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm font-medium text-gray-300">
            {dict?.name || "Full Name *"}
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:bg-white/10 transition-colors"
            placeholder={dict?.name_ph || "John Doe"}
          />
          {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-phone" className="text-sm font-medium text-gray-300">
            {dict?.phone || "Phone Number *"}
          </label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:bg-white/10 transition-colors"
            placeholder="+974 XXXX XXXX"
          />
          {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-sm font-medium text-gray-300">
          {dict?.email || "Email Address *"}
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:bg-white/10 transition-colors"
          placeholder="john@company.com"
        />
        {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-service" className="text-sm font-medium text-gray-300">
          {dict?.service || "Interested Service"}
        </label>
        <select
          id="contact-service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:bg-white/10 transition-colors appearance-none"
        >
          <option value={dict?.s1 || "Business Setup"} className="bg-[#070B17]">{dict?.s1 || "Business Setup"}</option>
          <option value={dict?.s2 || "PRO Services"} className="bg-[#070B17]">{dict?.s2 || "PRO Services"}</option>
          <option value={dict?.s3 || "Legal Translation"} className="bg-[#070B17]">{dict?.s3 || "Legal Translation"}</option>
          <option value={dict?.s4 || "Document Attestation"} className="bg-[#070B17]">{dict?.s4 || "Document Attestation"}</option>
          <option value="Debt Recovery" className="bg-[#070B17]">Debt Recovery</option>
          <option value={dict?.s5 || "Other Services"} className="bg-[#070B17]">{dict?.s5 || "Other Services"}</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium text-gray-300">
          {dict?.message || "Your Message *"}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:bg-white/10 transition-colors resize-none"
          placeholder={dict?.message_ph || "How can we help you?"}
        />
        {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
      </div>

      {status === "success" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm">
          <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col gap-3 p-4 rounded-xl bg-red-500/15 border border-red-500/40 text-red-200 text-sm">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={18} />
            <p>{feedback}</p>
          </div>
          <a
            href={whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start bg-[#25D366] hover:bg-[#1ebd5b] text-white font-semibold px-4 py-2 rounded-lg text-xs transition-colors"
          >
            <MessageCircle size={15} />
            Send Inquiry via WhatsApp
          </a>
        </div>
      )}

      <Button
        variant="primary"
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 cursor-pointer disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          dict?.btn || "Send Message"
        )}
      </Button>
    </form>
  );
}
