"use client";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-12">
      <div className="container-max py-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">© {new Date().getFullYear()} WorkHub. All rights reserved.</p>
        <div className="space-x-4 mt-3 md:mt-0">
          <a href="#" className="text-sm hover:text-white">Privacy</a>
          <a href="#" className="text-sm hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}