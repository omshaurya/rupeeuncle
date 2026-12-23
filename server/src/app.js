import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { readContactForm } from "./contact.js";
import { sendContactMessage } from "./mailer.js";

const app = express();

// Vercel puts one proxy in front of this service. Without this every visitor appears to
// share the proxy's address, so they would all use up the same rate limit.
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({
  origin: [
    process.env.CLIENT_URL,
    process.env.CLIENT_URL_PROD,
    "https://www.rupeeuncle.com",
    "https://rupeeuncle.com",
  ].filter(Boolean),
}));
app.use(express.json({ limit: "50kb" }));

app.get(["/", "/api/health"], (req, res) => {
  res.json({ success: true, message: "RupeeUncle contact service is running" });
});

const contactLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.CONTACT_LIMIT) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many messages. Try again in 15 minutes." },
});

app.post("/api/contact", contactLimit, async (req, res) => {
  const { form, error } = readContactForm(req.body);
  if (error) return res.status(400).json({ success: false, message: error });
  try {
    // Email is the only copy of the message, so the visitor hears "sent" only if it was.
    await sendContactMessage(form);
    res.status(201).json({ success: true, message: "Message sent" });
  } catch (err) {
    console.error("Contact message not sent:", err.message);
    res.status(503).json({ success: false, message: "The message could not be sent right now" });
  }
});

app.use((req, res) => res.status(404).json({ success: false, message: "Not found" }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message: status === 500 ? "Something went wrong" : "The request could not be read" });
});

export default app;
