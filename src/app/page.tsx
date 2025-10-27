"use client";
import React from "react";

export default function Home() {
  return (
    <section className="container-max py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get online work & grow your freelance career</h1>
          <p className="text-lg text-slate-600 mb-6">
            I help clients with high-quality work: web development, design, content, and online tutoring.
            Showcase your skills, accept jobs, and manage clients — all in one place.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="/contact" className="px-5 py-3 bg-sky-600 text-white rounded-md font-medium shadow">Hire Me</a>
            <a href="/services" className="px-5 py-3 border border-slate-200 rounded-md font-medium">See Services</a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
            <div className="p-4 bg-white rounded shadow">
              <h3 className="font-semibold">Fast Delivery</h3>
              <p className="text-sm text-slate-500">On-time, every time.</p>
            </div>
            <div className="p-4 bg-white rounded shadow">
              <h3 className="font-semibold">Quality Work</h3>
              <p className="text-sm text-slate-500">Client-focused solutions.</p>
            </div>
          </div>
        </div>

        <div>
          <img src="online.jpeg" alt="Online work" className="rounded-lg shadow-lg w-full" />
        </div>
      </div>
    </section>
  );
}