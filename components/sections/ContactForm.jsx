"use client";

import { useState } from "react";

import { siteConfig } from "@/lib/site-config";

const fields = [
  { id: "name", label: "Your Name", type: "text", placeholder: "John", required: true },
  { id: "email", label: "Email Address", type: "email", placeholder: "example@gmail.com", required: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+00 | 000-0000000", required: false },
  { id: "budget", label: "What's Your Budget?", type: "text", placeholder: "Your Budget", required: false },
];

const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-forest focus:outline-none focus:ring-2 focus:ring-forest";

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", budget: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) nextErrors.message = "Please tell us about your project.";
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.budget && `Budget: ${values.budget}`,
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `Project inquiry from ${values.name}`
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm" role="status">
        <h3 className="mb-2 text-xl font-bold text-forest">Thanks for reaching out!</h3>
        <p className="text-base text-forest">
          Your email client should have opened. If not, email us directly at{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-7" noValidate onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.id}>
          <label className="mb-2 block text-sm font-semibold text-forest" htmlFor={field.id}>
            {field.label}
          </label>
          <input
            type={field.type}
            id={field.id}
            name={field.id}
            placeholder={field.placeholder}
            value={values[field.id]}
            onChange={handleChange}
            aria-invalid={Boolean(errors[field.id])}
            aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
            className={inputClass}
          />
          {errors[field.id] && (
            <p id={`${field.id}-error`} className="mt-1 text-sm text-red-600">
              {errors[field.id]}
            </p>
          )}
        </div>
      ))}

      <div>
        <label className="mb-2 block text-sm font-semibold text-forest" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell Us What You Want to Build"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-none`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 self-start rounded-full bg-forest px-8 py-2 text-base font-semibold text-white transition hover:bg-[#0d2323]"
      >
        Send Message
      </button>
    </form>
  );
}
