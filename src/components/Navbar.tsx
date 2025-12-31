import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    
       
    <header className="w-full px-10 py-5 bg-black">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Left Logo */}
        <h1 className="text-white font-bold text-lg">
          AI ONE
        </h1>

        {/* Right Menu */}
        <div className="flex items-center gap-8 text-slate-300 text-sm font-medium">

          <Link href="/" className="hover:text-white transition">
            Home
          </Link>

          <Link href="/documentation" className="hover:text-white transition">
            Documentation
          </Link>

          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>

          <Link href="/project" className="hover:text-white transition">
            Project
          </Link>

          <Link href="/page" className="hover:text-white transition">
            Page
          </Link>

        </div>
      </nav>
    </header>
  );
};

export default Navbar;
