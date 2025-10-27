"use client";
import React from "react";

export default function Services() {
  const services = [
    { title: "Web Development", desc: "Landing pages, full-stack apps, Next.js/React." },
    { title: "Content Writing", desc: "SEO articles, product descriptions, copywriting." },
    { title: "Online Tutoring", desc: "One-on-one lessons, test prep, concept teaching." },
    { title: "Design & Branding", desc: "Logo, social posts, UI mockups." },
  ];

  return (
    <section className="container-max py-16">
      <h2 className="text-3xl font-bold text-slate-900 mb-6">Services I Offer</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div key={s.title} className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-slate-600">{s.desc}</p>
            <button className="mt-4 px-4 py-2 bg-sky-600 text-white rounded">Order</button>
          </div>
        ))}
      </div>
    </section>
  );
}