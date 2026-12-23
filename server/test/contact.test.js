import assert from "node:assert/strict";
import { createServer } from "node:net";
import { after, before, test } from "node:test";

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

let server;
let url;
const good = { name: "Asha Rao", reason: "error", message: "The <b>EMI</b> page\nis wrong", email: "asha@example.com", phone: "+91 98765 43210" };
const send = body => fetch(url + "/api/contact", {
  method: "POST", headers: { "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body),
});

before(async () => {
  await new Promise(resolve => smtp.listen(0, "127.0.0.1", resolve));
  Object.assign(process.env, {
    SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtp.address().port), SMTP_USER: "site@example.com",
    SMTP_PASS: "test", CONTACT_RECEIVER_EMAIL: "owner@example.com", CONTACT_LIMIT: "14",
  });
  const { default: app } = await import("../src/app.js");
  await new Promise(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
  url = "http://127.0.0.1:" + server.address().port;
});
after(() => { server.close(); smtp.close(); });

test("A complete form arrives by email with a reply address", async () => {
  assert.equal((await send(good)).status, 201);
  assert.match(inbox[0], /^To: owner@example\.com$/m);
  assert.match(inbox[0], /^Reply-To: Asha Rao <asha@example\.com>$/m);
  assert.match(inbox[0], /^Subject: Error report from Asha Rao$/m);
  assert.match(inbox[0], /^Content-Type: text\/plain/m);
  assert.match(inbox[0], /Phone: \+91 98765 43210/);
});

test("Every question has to be answered properly", async () => {
  const bad = [
    { name: " " }, { reason: "toString" }, { message: "" }, { message: "x".repeat(5001) },
    { email: "asha@" }, { email: "a@b.co, c@d.co" }, { phone: "" }, { phone: "call me now" },
  ];
  for (const change of bad) assert.equal((await send({ ...good, ...change })).status, 400, JSON.stringify(change).slice(0, 60));
  assert.equal((await send("{oops")).status, 400);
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

test("Repeated messages are limited, and removed addresses are gone", async () => {
  let status;
  for (let i = 0; i < 4; i++) status = (await send({ ...good, email: "" })).status;
  assert.equal(status, 429);
  for (const path of ["/api/admin/blogs", "/api/blogs", "/api/calculators"]) assert.equal((await fetch(url + path)).status, 404);
  assert.equal((await fetch(url + "/api/health")).status, 200);
});
