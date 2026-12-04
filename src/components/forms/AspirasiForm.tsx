"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send, AlertCircle } from "lucide-react";
import { aspirasiInputSchema, KECAMATAN_SUKABUMI } from "@/lib/schemas";
import {
  buildWhatsAppUrl,
  formatAspirasiWhatsAppMessage,
  withBasePath,
} from "@/lib/utils";

const TOPICS = [
  "Infrastruktur & Drainase Lingkungan",
  "Pendidikan & Beasiswa",
  "Layanan Kesehatan",
  "UMKM & Lapangan Kerja",
  "Pelayanan Sosial / Bantuan Warga",
  "Masukan Program DPD / Fraksi DPRD",
  "Lainnya",
];

interface AspirasiResponse {
  ok: boolean;
  message: string;
  whatsappUrl?: string;
  errors?: Record<string, string[]>;
}

interface AspirasiFormProps {
  whatsappNumber: string;
}

export function AspirasiForm({ whatsappNumber }: AspirasiFormProps) {
  const [name, setName] = useState("");
  const [kecamatan, setKecamatan] = useState<string>(KECAMATAN_SUKABUMI[0]);
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AspirasiResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const payload = {
      name,
      kecamatan,
      contact,
      topic,
      message,
      website,
    };

    // Validasi di sisi klien agar tetap bekerja pada mode static export (GitHub Pages)
    if (website.trim().length > 0) {
      setResult({
        ok: true,
        message: "Terima kasih, aspirasi Anda telah diterima.",
      });
      setLoading(false);
      return;
    }

    const parsed = aspirasiInputSchema.safeParse(payload);
    if (!parsed.success) {
      setResult({
        ok: false,
        message: "Mohon periksa kembali isian formulir Anda.",
        errors: parsed.error.flatten().fieldErrors,
      });
      setLoading(false);
      return;
    }

    const validated = parsed.data;
    const clientWhatsappUrl = buildWhatsAppUrl(
      whatsappNumber,
      formatAspirasiWhatsAppMessage(validated)
    );

    const fallbackSuccess: AspirasiResponse = {
      ok: true,
      message:
        "Aspirasi Anda siap dikirim. Klik tombol di bawah untuk meneruskan langsung ke WhatsApp Humas DPD PKS Kota Sukabumi.",
      whatsappUrl: clientWhatsappUrl,
    };

    try {
      const response = await fetch(withBasePath("/api/aspirasi"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        const data = (await response.json()) as AspirasiResponse;
        setResult(data);
        if (response.ok && data.ok) {
          setName("");
          setContact("");
          setMessage("");
        }
      } else {
        // Hosting statis (GitHub Pages) tidak memiliki endpoint /api/aspirasi
        setResult(fallbackSuccess);
        setName("");
        setContact("");
        setMessage("");
      }
    } catch {
      setResult(fallbackSuccess);
      setName("");
      setContact("");
      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Jangan isi kolom ini</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-800">
            Nama Lengkap <span className="text-pks-orange">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Ahmad Maulana"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
          />
          {result?.errors?.name && (
            <p className="mt-1 text-xs text-red-600">{result.errors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="kecamatan" className="block text-sm font-semibold text-slate-800">
            Kecamatan Domisili <span className="text-pks-orange">*</span>
          </label>
          <select
            id="kecamatan"
            value={kecamatan}
            onChange={(e) => setKecamatan(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
          >
            {KECAMATAN_SUKABUMI.map((kec) => (
              <option key={kec} value={kec}>
                Kec. {kec}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact" className="block text-sm font-semibold text-slate-800">
            Nomor WhatsApp / Email <span className="text-pks-orange">*</span>
          </label>
          <input
            id="contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="0812xxxxxxxx atau email"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
          />
          {result?.errors?.contact && (
            <p className="mt-1 text-xs text-red-600">{result.errors.contact[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="topic" className="block text-sm font-semibold text-slate-800">
            Topik Aspirasi <span className="text-pks-orange">*</span>
          </label>
          <select
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
          >
            {TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
          Uraian Aspirasi / Masukan <span className="text-pks-orange">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Sampaikan lokasi, kondisi, atau harapan Anda secara singkat dan jelas..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
        />
        {result?.errors?.message && (
          <p className="mt-1 text-xs text-red-600">{result.errors.message[0]}</p>
        )}
      </div>

      {result && (
        <div
          className={
            result.ok
              ? "rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
              : "rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          }
          role="status"
        >
          <div className="flex items-start gap-2.5">
            {result.ok ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}
            <div className="space-y-2">
              <p className="font-medium">{result.message}</p>
              {result.ok && result.whatsappUrl && (
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Kirim Langsung ke WhatsApp Humas DPD
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pks-orange px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pks-orange-hover disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {loading ? "Memvalidasi & Mengirim..." : "Kirim Aspirasi Warga"}
      </button>
    </form>
  );
}
