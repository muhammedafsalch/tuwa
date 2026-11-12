"use client";
import { useState, useEffect } from "react";
import { MessageCircle, Phone } from "lucide-react";

export default function WhatsAppWidget() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <div className="flex flex-col gap-3">
        <a
          href="tel:+97477323214"
          className="w-14 h-14 bg-[#3B5998] hover:bg-[#2d4373] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
          aria-label="Call Us"
        >
          <Phone size={26} fill="currentColor" />
        </a>
        <a
          href="https://wa.me/97477323214"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebd5b] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>
    </div>
  );
}
