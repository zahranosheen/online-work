"use client";
import React from "react";

export default function About() {
  return (
    <section className="container-max py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-slate-600 mb-6">
          I'm a freelance professional providing reliable online services for clients worldwide.
          I focus on clear communication, timely delivery, and measurable results.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">5+ Years</h4>
            <p className="text-sm text-slate-500">Experience</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">200+</h4>
            <p className="text-sm text-slate-500">Projects</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">Top Rated</h4>
            <p className="text-sm text-slate-500">Client satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}