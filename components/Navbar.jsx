'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = [
    { label: 'Home',            href: '/' },
    { label: 'Lens',            href: '/lens' },
    { label: 'TMS',             href: '/tms' },
    { label: 'Sentinel',        href: '/sentinel' },
    {
      label: 'Extension',
      href: '/extension',
      dropdown: [
        { label: 'Example',  href: '/recursos/Example' },
        { label: 'For',      href: '/recursos/For' },
        { label: 'The',      href: '/recursos/The' },
        { label: 'Dropdown', href: '/recursos/Dropdown' },
      ]
    },
    { label: 'Spotter App',     href: '/app' },
    { label: 'Loan Calculators', href: '/loan-calculators' },
    { label: 'Insights',        href: '/insights' },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-gray-900/80 backdrop-blur-md shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="dots">
            <span className="dot dot--red" />
            <span className="dot dot--teal" />
            <span className="dot dot--white" />
            <span className="dot dot--white" />
          </div>
          <span className="text-xl font-semibold tracking-wide text-white">spotter</span>
        </Link>

        {/* Menú desktop */}
        <ul className="hidden lg:flex items-center divide-x divide-cyan-400">
          {menu.map(item => (
            <li
              key={item.label}
              className="relative px-6 group"
              onMouseEnter={() => setIsOpen(item.label)}
              onMouseLeave={() => setIsOpen(null)}
            >
              <Link
                href={item.href}
                className="
                  px-3 py-2 text-sm font-medium uppercase
                  text-white hover:text-cyan-400
                  transition-colors duration-200
                "
              >
                {item.label}
              </Link>
              {item.dropdown && isOpen === item.label && (
                <ul className="
                  absolute left-0 top-full mt-1 w-48
                  bg-gray-800/90 backdrop-blur-sm
                  rounded-lg py-2 shadow-xl
                  ring-1 ring-cyan-400/50
                ">
                  {item.dropdown.map(sub => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className="
                          block px-4 py-2 text-sm text-white
                          hover:bg-cyan-400/20
                          transition-colors
                        "
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Botón móvil */}
        <button
          className="lg:hidden p-2 text-white hover:text-cyan-400 transition-colors"
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú mobile con lógica de dropdown */}
{mobileOpen && (
  <div className="lg:hidden bg-gray-900/80 backdrop-blur-md border-t border-cyan-400">
    <ul className="flex flex-col">
      {menu.map(item => (
        <li key={item.label} className="px-6 py-3">
          {item.dropdown ? (
            <>
              {/* Botón para expandir/collapse sección */}
              <button
                className="flex items-center justify-between w-full text-base font-medium text-white hover:text-cyan-400 transition-colors"
                onClick={() =>
                  setIsOpen(isOpen === item.label ? null : item.label)
                }
              >
                {item.label}
                {isOpen === item.label
                  ? <ChevronUp size={18} className="text-white" />
                  : <ChevronDown size={18} className="text-white" />
                }
              </button>

              {/* Sub-menu sólo cuando esté abierto */}
              {isOpen === item.label && (
                <ul className="mt-2 ml-4 flex flex-col">
                  {item.dropdown.map(sub => (
                    <li key={sub.label} className="py-2">
                      <Link
                        href={sub.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setIsOpen(null);
                        }}
                        className="block text-sm text-white hover:text-cyan-400 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <Link
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-white hover:text-cyan-400 transition-colors"
            >
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </div>
)}
    </nav>
  );
}
