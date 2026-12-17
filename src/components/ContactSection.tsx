"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { instagram, profile as p } from "../data/portfolio";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form)) {
      body.set(key, String(value).trim());
    }
    setStatus("sending");
    try {
      const response = await fetch(form.action, { method: "POST", body });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <div className="contact-panel">
        <div className="contact-label">Contact</div>
        <h2>
          Every story starts
          <br />
          with a <em>conversation.</em>
        </h2>
        <p>Have a project in mind? I’d love to hear about it.</p>
        <form
          name="portfolio-contact"
          action="/.netlify/functions/contact"
          method="POST"
          aria-label="Contact Syamala"
          onSubmit={submit}
          onInput={() => status !== "sending" && setStatus("idle")}
        >
          <input type="hidden" name="form-name" value="portfolio-contact" />
          <input hidden name="website" autoComplete="off" tabIndex={-1} />
          <fieldset disabled={status === "sending"}>
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              aria-label="Your name"
              required
              maxLength={100}
              pattern={".*\\S.*"}
            />
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              aria-label="Email address"
              required
              maxLength={254}
            />
            <textarea
              name="message"
              placeholder="Your message"
              aria-label="Your message"
              required
              maxLength={5000}
              rows={3}
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Please enter a message.",
                )
              }
            />
            <button type="submit">
              {status === "sending" ? (
                "Sending…"
              ) : (
                <>
                  Send message{" "}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="1em"
                    height="1em"
                  >
                    <path
                      d="M2 14 14 2M3 2h11v11"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </>
              )}
            </button>
          </fieldset>
          <p role="status">
            {status === "sent" && "Thank you! Your message was received."}
            {status === "error" && (
              <>
                Couldn’t send your message. Please retry or{" "}
                <a href={"mailto:" + p.email}>email me directly</a>.
              </>
            )}
          </p>
        </form>
      </div>
      <div className="contact-photo">
        <Image
          width={941}
          height={1672}
          src="/images/06-Syamala-Red-Smile.svg"
          alt="Syamala Tunuguntla smiling"
        />
      </div>
      <address>
        <a href={instagram}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="18" cy="6" r=".7" />
          </svg>
          @{p.instagram}
        </a>
        <a href={"mailto:" + p.email}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="1" y="4" width="22" height="16" rx="2" />
            <path d="m2 6 10 7 10-7" />
          </svg>
          {p.email}
        </a>
        <a href={"tel:" + p.phone.replace(/[^+0-9]/g, "")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3 7 2l4 6-3 3q2 4 6 6l3-3 5 4-1 4C12 23 1 12 3 3Z" />
          </svg>
          {p.phone}
        </a>
      </address>
      <a
        className="contact-signature"
        href="#top"
        aria-label="Syamala Tunuguntla, back to top"
      >
        {p.first} {p.last}
      </a>
    </>
  );
}
