import { NextResponse } from "next/server";
import { aspirasiInputSchema } from "@/lib/schemas";
import { getSiteSettings } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string, now = Date.now()): boolean {
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Terlalu banyak pengiriman dalam waktu singkat. Mohon tunggu 1 menit.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = aspirasiInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Mohon periksa kembali isian formulir Anda.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Terima kasih, aspirasi Anda telah diterima.",
    });
  }

  const webhookUrl = process.env.ASPIRASI_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "web-dpd-pks-kota-sukabumi",
          submittedAt: new Date().toISOString(),
          name: data.name,
          kecamatan: data.kecamatan,
          contact: data.contact,
          topic: data.topic,
          message: data.message,
        }),
      });
    } catch {
      // Do not fail user response if optional webhook is unreachable
    }
  }

  const settings = await getSiteSettings();
  const formattedWaMessage = [
    "*Aspirasi Warga — Web DPD PKS Kota Sukabumi*",
    `Nama: ${data.name}`,
    `Kecamatan: ${data.kecamatan}`,
    `Kontak: ${data.contact}`,
    `Topik: ${data.topic}`,
    `Pesan: ${data.message}`,
  ].join("\n");

  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, formattedWaMessage);

  return NextResponse.json({
    ok: true,
    message:
      "Aspirasi Anda berhasil divalidasi. Klik tombol di bawah jika ingin meneruskan langsung ke WhatsApp Humas DPD untuk respons lebih cepat.",
    whatsappUrl,
  });
}
