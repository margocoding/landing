import { NextResponse } from "next/server";
import { validateLead } from "@/lib/validation/lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Простой rate-limit в памяти процесса: 5 заявок / 10 минут на IP.
// Для нескольких инстансов вынесите в Redis.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > LIMIT;
}

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

async function sendTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return null;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  return res.ok;
}

async function sendEmail(subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  const from = process.env.LEAD_EMAIL_FROM;
  if (!key || !to || !from) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html }),
  });
  return res.ok;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  // Антиспам: honeypot и слишком быстрая отправка. Боту отвечаем «ок», ничего не доставляя.
  const tooFast = typeof body.elapsed === "number" && body.elapsed < 2500;
  if ((typeof body.website === "string" && body.website !== "") || tooFast) {
    return NextResponse.json({ ok: true });
  }

  const { ok, data, errors } = validateLead(body);
  if (!ok) return NextResponse.json({ error: "validation", errors }, { status: 400 });

  const text =
    `<b>Новая заявка с bashirov.tech</b>\n` +
    `Имя: ${esc(data.name)}\nКонтакт: ${esc(data.contact)}\nТип: ${esc(data.projectType)}\n` +
    `Бюджет: ${esc(data.budget || "—")}\n\n${esc(data.description)}`;

  const results: (boolean | null)[] = [];
  try {
    results.push(await sendTelegram(text));
    results.push(await sendEmail(`Заявка: ${data.projectType}`, text.replace(/\n/g, "<br>")));
  } catch {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  const configured = results.filter((r) => r !== null);
  if (configured.length === 0) {
    // Каналы не настроены — честно сообщаем, а не имитируем успех
    return NextResponse.json({ error: "delivery_not_configured" }, { status: 503 });
  }
  if (!configured.some(Boolean)) {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
