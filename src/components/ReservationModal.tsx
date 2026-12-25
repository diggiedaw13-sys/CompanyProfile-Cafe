"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
import {
  buildWhatsAppReservationUrl,
  type ReservationFormState,
} from "@/data/kala";

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
  "20:00",
];

const GUEST_OPTIONS = ["1–2 Orang", "3–4 Orang", "5–6 Orang", "7+ Orang"];

const AREA_OPTIONS: ReservationFormState["area"][] = [
  "Indoor Work Lounge",
  "Slow Bar Counter",
  "Tropical Courtyard",
];

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [form, setForm] = useState<ReservationFormState>({
    name: "",
    date: "",
    time: "10:00",
    guests: "1–2 Orang",
    area: "Indoor Work Lounge",
    notes: "",
  });

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setForm((prev) => ({
      ...prev,
      date: prev.date || `${yyyy}-${mm}-${dd}`,
    }));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppReservationUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Formulir Reservasi Meja Kala Roastery"
            className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#1C1714] border border-[rgba(244,239,234,0.14)] shadow-2xl p-6 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(244,239,234,0.10)]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-caramel">
                  Reservasi Meja
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-cream font-medium mt-1">
                  Amankan Sudut Favorit Anda
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal reservasi"
                className="w-9 h-9 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] flex items-center justify-center text-taupe hover:text-cream transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="res-name"
                  className="block text-xs text-taupe mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full px-4 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream placeholder:text-taupe/50 focus:outline-none focus:border-caramel"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="flex items-center gap-1.5 text-xs text-taupe mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-caramel" />
                    <span>Tanggal</span>
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream focus:outline-none focus:border-caramel [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="flex items-center gap-1.5 text-xs text-taupe mb-1.5"
                  >
                    <Clock className="w-3.5 h-3.5 text-caramel" />
                    <span>Jam Kedatangan (WIB)</span>
                  </label>
                  <select
                    id="res-time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream focus:outline-none focus:border-caramel"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot} WIB
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div>
                <span className="flex items-center gap-1.5 text-xs text-taupe mb-2">
                  <Users className="w-3.5 h-3.5 text-caramel" />
                  <span>Jumlah Orang</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GUEST_OPTIONS.map((opt) => {
                    const selected = form.guests === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm({ ...form, guests: opt })}
                        className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                          selected
                            ? "bg-caramel/20 border-caramel text-caramel"
                            : "bg-espresso border-[rgba(244,239,234,0.12)] text-taupe hover:text-cream"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Area */}
              <div>
                <span className="flex items-center gap-1.5 text-xs text-taupe mb-2">
                  <MapPin className="w-3.5 h-3.5 text-caramel" />
                  <span>Pilihan Area</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {AREA_OPTIONS.map((area) => {
                    const selected = form.area === area;
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setForm({ ...form, area })}
                        className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left transition-colors ${
                          selected
                            ? "bg-caramel/20 border-caramel text-cream"
                            : "bg-espresso border-[rgba(244,239,234,0.12)] text-taupe hover:text-cream"
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs text-taupe mb-1.5"
                >
                  Catatan Khusus (Opsional)
                </label>
                <input
                  id="res-notes"
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Misal: meja dekat stopkontak untuk WFC"
                  className="w-full px-4 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream placeholder:text-taupe/50 focus:outline-none focus:border-caramel"
                />
              </div>

              <button
                type="submit"
                data-wa-url={buildWhatsAppReservationUrl(form)}
                className="w-full mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-caramel hover:bg-caramel-hover text-espresso font-semibold text-sm transition-colors shadow-caramel-glow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Reservasi via WhatsApp</span>
              </button>

              <p className="text-[11px] text-taupe text-center">
                Pesan WhatsApp akan terisi otomatis dengan detail reservasi Anda.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
