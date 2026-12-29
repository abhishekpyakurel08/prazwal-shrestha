"use client";

import { FormEvent, useState } from "react";
import { siteContent } from "@/content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [classType, setClassType] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = siteContent.contactForm.messageTemplate
      .replace("{name}", name.trim())
      .replace("{level}", level)
      .replace("{classType}", classType);
    const whatsappUrl = `https://wa.me/${siteContent.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="student-name">{siteContent.contactForm.nameLabel}</label>
      <input
        id="student-name"
        name="name"
        autoComplete="name"
        placeholder={siteContent.contactForm.namePlaceholder}
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <label htmlFor="student-level">{siteContent.contactForm.levelLabel}</label>
      <select
        id="student-level"
        name="level"
        value={level}
        onChange={(event) => setLevel(event.target.value)}
        required
      >
        <option value="" disabled>{siteContent.contactForm.levelPlaceholder}</option>
        {siteContent.contactForm.levels.map((option) => (
          <option value={option} key={option}>{option}</option>
        ))}
      </select>
      <label htmlFor="class-type">{siteContent.contactForm.classTypeLabel}</label>
      <select
        id="class-type"
        name="classType"
        value={classType}
        onChange={(event) => setClassType(event.target.value)}
        required
      >
        <option value="" disabled>{siteContent.contactForm.classTypePlaceholder}</option>
        {siteContent.contactForm.classTypes.map((option) => (
          <option value={option} key={option}>{option}</option>
        ))}
      </select>
      <button className="button button-primary form-submit" type="submit">
        {siteContent.contactForm.submitLabel}
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <p className="form-note">{siteContent.contactForm.privacyNote}</p>
    </form>
  );
}
