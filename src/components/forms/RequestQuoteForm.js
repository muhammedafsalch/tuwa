"use client";

import { useState, useRef } from "react";
import Button from "@/components/ui/Button";
import { UploadCloud, Calendar, Clock, FileText, X, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function RequestQuoteForm({ dict }) {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    message: "",
    preferredDate: "",
    preferredTime: "",
    _gotcha: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type) && !/\.(pdf|jpe?g|png|docx?)$/i.test(file.name)) {
      setErrors((prev) => ({ ...prev, file: "Supported formats: PDF, JPG, PNG, DOC, DOCX." }));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, file: "File exceeds the 5MB maximum size limit." }));
      return;
    }
    setErrors((prev) => ({ ...prev, file: "" }));
    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your full name.";
    if (!formData.phone.trim() || formData.phone.trim().length < 6) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.service) newErrors.service = "Please select a primary service.";
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = "Please describe your project requirements.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitQuotePayload = async (payload) => {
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
    payload.append("formType", "Quote Request");
    payload.append("_subject", `New Quote Request: ${formData.service} from ${formData.name.trim()}`);
    payload.append("name", formData.name.trim());
    payload.append("company", formData.company.trim());
    payload.append("phone", formData.phone.trim());
    payload.append("email", formData.email.trim());
    payload.append("service", formData.service);
    payload.append("message", formData.message.trim());
    payload.append("preferredDate", formData.preferredDate);
    payload.append("preferredTime", formData.preferredTime);
    payload.append("_gotcha", formData._gotcha);
    if (selectedFile) {
      payload.append("document", selectedFile);
      payload.append("attachment", selectedFile);
    }

    try {
      const ok = await submitQuotePayload(payload);
      if (ok) {
        setStatus("success");
        setFeedback("Your quote request has been received! Our corporate consultants will prepare a tailored proposal and reply shortly.");
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          service: "",
          message: "",
          preferredDate: "",
          preferredTime: "",
          _gotcha: "",
        });
        setSelectedFile(null);
      } else {
        setStatus("error");
        setFeedback("We could not submit the form automatically. Please send your quote details via WhatsApp or email info@tuwabusiness.com.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting your quote request. Please try again or contact us on WhatsApp.");
    }
  };

  const whatsappFallbackUrl = `https://wa.me/97477323214?text=${encodeURIComponent(
    `Hello Tuwa Business, Quote Request:\nName: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nDetails: ${formData.message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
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

      {/* Personal Details */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center text-sm">1</span>
          {dict?.s1?.title || "Your Details"}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="quote-name" className="text-sm font-medium text-gray-300">
              {dict?.s1?.name || "Full Name *"}
            </label>
            <input
              id="quote-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500"
              placeholder="Your full name"
            />
            {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-company" className="text-sm font-medium text-gray-300">
              {dict?.s1?.company || "Company Name (Optional)"}
            </label>
            <input
              id="quote-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500"
              placeholder="Company name"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-phone" className="text-sm font-medium text-gray-300">
              {dict?.s1?.phone || "Phone Number *"}
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500"
              placeholder="+974 XXXX XXXX"
            />
            {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-email" className="text-sm font-medium text-gray-300">
              {dict?.s1?.email || "Email Address *"}
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500"
              placeholder="you@company.com"
            />
            {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
          </div>
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center text-sm">2</span>
          {dict?.s2?.title || "Service Requirements"}
        </h2>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="quote-service" className="text-sm font-medium text-gray-300">
              {dict?.s2?.primary || "Primary Service *"}
            </label>
            <select
              id="quote-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 appearance-none"
            >
              <option value="" disabled className="bg-[#070B17]">{dict?.s2?.select || "Select a service"}</option>
              <option value={dict?.s2?.o1 || "Business Setup"} className="bg-[#070B17]">{dict?.s2?.o1 || "Business Setup"}</option>
              <option value={dict?.s2?.o2 || "PRO Services"} className="bg-[#070B17]">{dict?.s2?.o2 || "PRO Services"}</option>
              <option value={dict?.s2?.o3 || "Translation Services"} className="bg-[#070B17]">{dict?.s2?.o3 || "Translation Services"}</option>
              <option value={dict?.s2?.o4 || "Document Attestation"} className="bg-[#070B17]">{dict?.s2?.o4 || "Document Attestation"}</option>
              <option value="Debt Recovery" className="bg-[#070B17]">Debt Recovery</option>
              <option value="Immigration Services" className="bg-[#070B17]">Immigration Services</option>
            </select>
            {errors.service && <p className="text-xs text-red-400">{errors.service}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-message" className="text-sm font-medium text-gray-300">
              {dict?.s2?.desc || "Project Description *"}
            </label>
            <textarea
              id="quote-message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 resize-none"
              placeholder="Tell us about your business activity, requirements, or documents..."
            />
            {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
          </div>
        </div>
      </div>

      {/* Document Upload */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center text-sm">3</span>
          {dict?.s3?.title || "Supporting Documents (Optional)"}
        </h2>

        <input
          ref={fileInputRef}
          type="file"
          id="quote-file-upload"
          name="document"
          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
          onChange={(e) => handleFileSelect(e.target.files?.[0])}
          className="sr-only"
        />

        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={(e) => { e.preventDefault(); setDragActive(false); }}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer bg-white/[0.02] ${
            dragActive ? "border-primary-400 bg-primary-500/10" : "border-white/20 hover:border-primary-500/50"
          }`}
        >
          <UploadCloud className="mx-auto text-primary-400 mb-4" size={32} />
          <p className="text-white font-medium mb-1">{dict?.s3?.upload || "Click to upload or drag and drop"}</p>
          <p className="text-sm text-gray-400">{dict?.s3?.types || "PDF, JPG, PNG, DOC, DOCX (Max 5MB)"}</p>
        </div>

        {selectedFile && (
          <div className="mt-4 flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/5 border border-primary-500/30">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="text-primary-400 shrink-0" size={20} />
              <div className="min-w-0">
                <p className="text-sm text-white font-medium truncate">{selectedFile.name}</p>
                <p className="text-xs text-gray-400">{(selectedFile.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              aria-label="Remove uploaded file"
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        )}
        {errors.file && <p className="text-xs text-red-400 mt-2">{errors.file}</p>}
      </div>

      {/* Consultation Preference */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center text-sm">4</span>
          {dict?.s4?.title || "Consultation Preference (Optional)"}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2 relative">
            <label htmlFor="quote-date" className="text-sm font-medium text-gray-300">
              {dict?.s4?.date || "Preferred Date"}
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              <input
                id="quote-date"
                name="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-time" className="text-sm font-medium text-gray-300">
              {dict?.s4?.time || "Preferred Time"}
            </label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              <input
                id="quote-time"
                name="preferredTime"
                type="time"
                value={formData.preferredTime}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>
        </div>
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
            Send Quote Request via WhatsApp
          </a>
        </div>
      )}

      <div className="pt-6">
        <Button
          variant="primary"
          type="submit"
          disabled={status === "submitting"}
          className="w-full md:w-auto cursor-pointer disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            dict?.btn || "Submit Request"
          )}
        </Button>
        <p className="text-xs text-gray-500 mt-4 text-center md:text-left">
          {dict?.terms || "By submitting this form, you agree to our Privacy Policy and Terms of Service. Your information is kept strictly confidential."}
        </p>
      </div>
    </form>
  );
}
