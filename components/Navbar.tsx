'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Power4All Logo"
                fill
                className="object-contain group-hover:scale-110 transition-transform"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-energy-dark leading-tight">
                Power4All
              </span>
              <span className="text-xs text-energy-green font-medium">
                SDG 7: Clean Energy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-energy-green font-medium transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-energy-green font-medium transition-colors">
              About
            </Link>
            <Link href="/projects" className="text-gray-700 hover:text-energy-green font-medium transition-colors">
              Projects
            </Link>
            <Link href="/get-involved" className="text-gray-700 hover:text-energy-green font-medium transition-colors">
              Get Involved
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-energy-green font-medium transition-colors">
              Contact
            </Link>
            <button className="bg-energy-lime text-energy-dark px-6 py-2 rounded-lg font-semibold hover:bg-energy-green hover:text-white transition-all shadow-md hover:shadow-lg">
              Donate
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-gray-100 transition-colors"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {!isOpen ? (
              <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 border-t border-gray-200">
          <Link
            href="/"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-white font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-white font-medium transition-colors"
          >
            About
          </Link>
          <Link
            href="/projects"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-white font-medium transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/get-involved"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-white font-medium transition-colors"
          >
            Get Involved
          </Link>
          <Link
            href="/contact"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-energy-green hover:bg-white font-medium transition-colors"
          >
            Contact
          </Link>
          <button className="w-full text-left px-3 py-2 rounded-md bg-energy-lime text-energy-dark font-semibold hover:bg-energy-green hover:text-white transition-colors">
            Donate
          </button>
        </div>
      </div>
    </nav>
  );
}