import React, { useState } from "react";
import { Phone, MessageCircle, AlertCircle } from "lucide-react";
import {
  PHONE_TEL,
  WHATSAPP_NUMBER,
  WHATSAPP_TEXT,
} from "../data/constants";

const WEB3FORMS_ACCESS_KEY = "de328bb6-05df-479a-aa6f-04361455cff6"; // paste the key Web3Forms emails you

const EnquiryForm = ({ onSubmitted }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          phone: form.phone,
          project: "ABAD Luxuria",
          subject: "New Enquiry - ABAD Luxuria",
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const data = await res.json();

      if (!res.ok || !data.success) {
        console.error("Web3Forms rejected the request:", res.status, data);
        setError(
          "Couldn't submit right now. Please try WhatsApp or Call below."
        );
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      if (onSubmitted) onSubmitted();
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === "AbortError") {
        console.error("Form submission timed out");
        setError("This is taking too long. Please try WhatsApp or Call below.");
      } else {
        console.error("Form submission error:", err);
        setError(
          "Couldn't submit right now. Please try WhatsApp or Call below."
        );
      }
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center h-full">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <MessageCircle className="h-6 w-6 text-green-600" />
        </div>

        <p
          className="mt-4 text-lg font-medium text-[#001F3F]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Thank you.
          <br />
          Our sales team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center">
      {/* Logo */}
      <div className="mb-3 flex flex-col items-center">
        <span
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "1rem",
            color: "#0047AB",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          ABAD
        </span>

        <span
          style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "2rem",
            color: "#C6A15B",
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          LUXURIA
        </span>
      </div>

      {/* Badge */}
      <div className="mb-4 rounded-full bg-[#0056D2] px-4 py-2 text-[12px] font-medium text-white shadow-lg">
        Pre-Launch Now Live
      </div>

      {/* Heading */}
      <h2
        className="text-center text-2xl leading-tight"
        style={{
          fontFamily: "Playfair Display, serif",
          color: "#001F3F",
        }}
      >
        Get Pre-Launch Pricing
      </h2>

      <div className="my-3 h-[2px] w-10 bg-[#C6A15B]" />

      <p className="mb-4 text-center text-sm text-[#5C574C]">
        Get floor plans, pricing & exclusive offers
      </p>

      {/* Error message */}
      {error && (
        <div className="mb-3 flex w-full items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-3">
        <input
          required
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          disabled={submitting}
          className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#C6A15B] disabled:opacity-60"
        />

        <div className="flex gap-2">
          <input
            readOnly
            value="+91"
            className="w-14 rounded-md border border-gray-300 bg-gray-50 py-2.5 text-center text-sm outline-none"
          />

          <input
            required
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Mobile Number"
            disabled={submitting}
            className="flex-1 rounded-md border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#C6A15B] disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md py-3 text-sm font-semibold text-[#2A271F] transition active:scale-95 disabled:opacity-70"
          style={{
            background:
              "linear-gradient(135deg,#DFBA73 0%,#C49A45 100%)",
          }}
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* Divider */}
      <div className="my-4 flex w-full items-center">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
          OR
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Buttons */}
      <div className="mb-4 flex w-full gap-2">
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-md border border-gray-300 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#128C7E] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f776a]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>

      <p className="text-center text-[11px] text-gray-400">
        No spam. Your details are safe.
      </p>
    </div>
  );
};

export default EnquiryForm;