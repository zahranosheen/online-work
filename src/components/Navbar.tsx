"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm">
      <div className="container-max flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-bold text-sky-600">
          Work<span className="text-pink-500">Hub</span>
        </Link>

        <button
          className="md:hidden text-xl"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <ul className={`items-center space-x-6 hidden md:flex`}>
          <li><Link href="/" className="font-medium hover:text-sky-600">Home</Link></li>
          <li><Link href="/services" className="font-medium hover:text-sky-600">Services</Link></li>
          <li><Link href="/about" className="font-medium hover:text-sky-600">About</Link></li>
          <li><Link href="/contact" className="font-medium hover:text-sky-600">Contact</Link></li>
        </ul>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden border-t">
          <ul className="flex flex-col p-4 space-y-3">
            <li><Link href="/" onClick={() => setOpen(false)} className="block">Home</Link></li>
            <li><Link href="/services" onClick={() => setOpen(false)} className="block">Services</Link></li>
            <li><Link href="/about" onClick={() => setOpen(false)} className="block">About</Link></li>
            <li><Link href="/contact" onClick={() => setOpen(false)} className="block">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}