"use client";
import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<null | string>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Simple client-side "submit" simulation
    setStatus("Sending...");
    setTimeout(() => {
      setStatus("Message sent! I'll contact you soon.");
      setForm({ name: "", email: "", message: "" });
    }, 900);
  }

  return (
    <section className="container-max py-16">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Contact Me</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              required
              className="mt-1 w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="mt-1 w-full border rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded">Send</button>
            {status && <p className="text-sm text-slate-600">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}