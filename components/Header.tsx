"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: <FaHome /> },
    { href: "/About", label: "About Me", icon: <FaUser /> },
    { href: "/Projects", label: "Projects", icon: <FaProjectDiagram /> },
    { href: "/Contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className={`fixed top-0 w-full z-50 ${
      isScrolled 
        ? 'bg-gradient-to-r from-gray-900 via-black to-gray-900 shadow-xl py-2'
        : 'bg-gradient-to-r from-gray-900 via-black to-gray-900 py-4'
    }`}>
      <nav className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-purple-500">
            Taha Awan
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-1">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActive(link.href)
                    ? 'text-white bg-gradient-to-r from-red-500 to-purple-600 shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <span className="mr-2 text-sm">{link.icon}</span>
                <span className="font-medium">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation Trigger */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <button
              className="md:hidden text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </SheetTrigger>

          <SheetContent side="left" className="bg-gradient-to-b from-gray-900 to-black text-white w-full max-w-xs">
            <div className="h-full flex flex-col pt-16">
              <ul className="space-y-6">
                {navLinks.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center px-4 py-3 rounded-r-full text-lg transition-all ${
                        isActive(link.href)
                          ? 'text-white bg-gradient-to-r from-red-500 to-purple-600 font-medium'
                          : 'text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <span className="mr-3 text-red-500">{link.icon}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pb-8 px-4">
                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-400 text-sm">
                    Full Stack & AI Developer
                  </p>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Header;
