import assert from "node:assert/strict";
import { createServer as createHttp } from "node:http";
import { createServer } from "node:net";
import { after, before, test } from "node:test";
import handler from "../api/contact.js";

const inbox = [];
let rejectMail = false;
// A minimal mail server, so the test covers the real path from the form to an inbox.
const smtp = createServer(socket => {
  let data = null;
  let buffer = "";
  socket.write("220 test\r\n");
  socket.on("error", () => {});
  socket.on("data", chunk => {
    buffer += chunk;
    for (let end; (end = buffer.indexOf("\r\n")) >= 0;) {
      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (data !== null) {
        if (line !== ".") { data += line + "\n"; continue; }
        inbox.push(data);
        data = null;
        socket.write("250 ok\r\n");
      } else if (/^EHLO/.test(line)) socket.write("250-test\r\n250 AUTH PLAIN\r\n");
      else if (/^AUTH/.test(line)) socket.write("235 ok\r\n");
      else if (/^RCPT/.test(line) && rejectMail) socket.write("550 no\r\n");
      else if (/^DATA/.test(line)) { data = ""; socket.write("354 go\r\n"); }
      else if (/^QUIT/.test(line)) socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
});
// Adds the helpers that Vercel gives a function.
const site = createHttp(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  Object.defineProperty(req, "body", { get: () => raw ? JSON.parse(raw) : undefined });
  res.status = code => { res.statusCode = code; return res; };
  res.json = value => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(value)); };
  await handler(req, res);
});

let url;
const good = { name: "Asha Rao", reason: "Error report", message: "The <b>EMI</b> page\nis wrong", email: "asha@example.com", phone: "+91 98765 43210", trap: "" };
const send = (body, headers = {}) => fetch(url + "/api/contact", {
  method: "POST", headers: { "content-type": "application/json", origin: url, ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
});

before(async () => {
  await new Promise(resolve => smtp.listen(0, "127.0.0.1", resolve));
  Object.assign(process.env, { SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtp.address().port), SMTP_USER: "site@example.com", SMTP_PASS: "ab cd" });
  await new Promise(resolve => site.listen(0, "127.0.0.1", resolve));
  url = "http://127.0.0.1:" + site.address().port;
});
after(() => { site.close(); smtp.close(); });

test("A complete form arrives by email with a reply address", async () => {
  assert.equal((await send(good)).status, 201);
  assert.match(inbox[0], /^To: site@example\.com$/m);
  assert.match(inbox[0], /^Reply-To: Asha Rao <asha@example\.com>$/m);
  assert.match(inbox[0], /^Subject: Error report from Asha Rao on RupeeUncle$/m);
  assert.match(inbox[0], /^Content-Type: text\/plain/m);
  assert.match(inbox[0], /Phone: \+91 98765 43210/);
});

test("Incomplete forms, other sites and bots send nothing", async () => {
  const bad = [
    { name: " " }, { reason: "toString" }, { message: "" }, { message: "x".repeat(5001) },
    { email: "asha@" }, { email: "a@b.co, c@d.co" }, { phone: "" }, { phone: "call me now" },
  ];
  for (const change of bad) assert.equal((await send({ ...good, ...change })).status, 400, JSON.stringify(change).slice(0, 60));
  assert.equal((await send("{oops")).status, 400);
  assert.equal((await send("null")).status, 400);
  assert.equal((await send(good, { origin: "https://example.com" })).status, 403);
  assert.equal((await fetch(url + "/api/contact")).status, 405);
  assert.equal((await send({ ...good, trap: "spam" })).status, 201);
  assert.equal(inbox.length, 1);
});

test("A line break in the name cannot add email headers", async () => {
  assert.equal((await send({ ...good, name: "Asha\r\nBcc: victim@example.com" })).status, 201);
  assert.doesNotMatch(inbox[1], /^Bcc:/m);
});

test("The visitor is told when the email did not go out", async () => {
  rejectMail = true;
  assert.equal((await send(good)).status, 503);
  rejectMail = false;
});

test("The visitor is told when the mail settings are missing", async () => {
  const { SMTP_PASS } = process.env;
  delete process.env.SMTP_PASS;
  assert.equal((await send(good)).status, 503);
  process.env.SMTP_PASS = SMTP_PASS;
});

test("Repeated messages are limited for each visitor", async () => {
  const visitor = { "x-real-ip": "192.0.2.1" };
  for (let i = 0; i < 10; i++) assert.equal((await send(good, visitor)).status, 201);
  assert.equal((await send(good, visitor)).status, 429);
  assert.equal((await send(good, { "x-real-ip": "192.0.2.2" })).status, 201);
});
