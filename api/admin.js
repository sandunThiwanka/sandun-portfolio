import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const COOKIE = "portfolio_admin";
const TTL = 8 * 60 * 60;
const digest = (value) => createHash("sha256").update(value).digest();
const sign = (value, secret) => createHmac("sha256", secret).update(value).digest("base64url");

function authenticated(req, secret) {
  const cookie = (req.headers.cookie || "").split(";").map((part) => part.trim())
    .find((part) => part.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1);
  if (!cookie) return false;
  const [payload, signature, extra] = cookie.split(".");
  if (!payload || !signature || extra) return false;
  const expected = sign(payload, secret);
  if (!timingSafeEqual(digest(signature), digest(expected))) return false;
  const expires = Number(payload.split("_")[0]);
  return Number.isFinite(expires) && expires > Date.now() && expires <= Date.now() + TTL * 1000;
}

async function readBody(req) {
  if (req.body !== undefined) return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 2048) throw new Error("Body too large");
  }
  return JSON.parse(body || "{}");
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  const reply = (status, body) => { res.statusCode = status; res.end(JSON.stringify(body)); };
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || password.length < 12 || !secret || secret.length < 32) {
    return reply(503, { error: "Admin authentication is not configured." });
  }
  if (req.method === "GET") return reply(200, { authenticated: authenticated(req, secret) });
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return reply(405, { error: "Method not allowed." });
  }
  try {
    const origin = new URL(req.headers.origin || "");
    if (origin.host !== req.headers.host || !["http:", "https:"].includes(origin.protocol)) throw new Error();
  } catch {
    return reply(403, { error: "Invalid origin." });
  }
  const secure = process.env.VERCEL || process.env.NODE_ENV === "production" ? "; Secure" : "";
  const cookie = (value, age) => `${COOKIE}=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${secure}`;
  let body;
  try { body = await readBody(req); } catch { return reply(400, { error: "Invalid request." }); }
  if (!body || typeof body !== "object") return reply(400, { error: "Invalid request." });
  if (body.action === "logout") {
    res.setHeader("Set-Cookie", cookie("", 0));
    return reply(200, { authenticated: false });
  }
  if (body.action !== "login" || typeof body.password !== "string" ||
      !timingSafeEqual(digest(body.password), digest(password))) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return reply(401, { error: "Incorrect password." });
  }
  const payload = `${Date.now() + TTL * 1000}_${randomBytes(16).toString("hex")}`;
  res.setHeader("Set-Cookie", cookie(payload + "." + sign(payload, secret), TTL));
  return reply(200, { authenticated: true });
}
