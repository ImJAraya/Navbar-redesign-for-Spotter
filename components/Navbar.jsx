'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const menu = [
        { label: 'Home', href: '/' },
        { label: 'Lens', href: '/lens' },
        { label: 'TMS', href: '/tms' },
        { label: 'Sentinel', href: '/sentinel' },
        {
            label: 'Extension',
            href: '/extension',
            dropdown: [
                { label: 'Example', href: '/recursos/Example' },
                { label: 'For', href: '/recursos/For' },
                { label: 'The', href: '/recursos/The' },
                { label: 'Dropdown', href: '/recursos/Dropdown' },
            ]
        },
        { label: 'Spotter App', href: '/app' },
        { label: 'Loan Calculators', href: '/loan-calculators' },
        { label: 'Insights', href: '/insights' },
    ];

    return (
        <nav className="bg-[#002335] text-white">
            <div className="container  flex items-center justify-between px-4 py-4 lg:px-8">
                <Link href="/" className="flex items-center">
                    <div className="dots">
                        <span className="dot dot--red"></span>
                        <span className="dot dot--teal"></span>
                        <span className="dot dot--white"></span>
                        <span className="dot dot--white"></span>
                    </div>
                    <span className="ml-2 logo">spotter</span>
                </Link>

                {/* Menú de escritorio */}
                <ul className="hidden lg:flex divide-x divide-cyan-400">
                    {menu.map(item => (
                        <li
                            key={item.label}
                            className="relative group px-4"
                            onMouseEnter={() => setIsOpen(item.label)}
                            onMouseLeave={() => setIsOpen(null)}
                        >
                            <Link href={item.href} className="px-2 py-1 hover:text-teal-300 transition">
                                {item.label}
                            </Link>
                            {item.dropdown && isOpen === item.label && (
                                <ul className="absolute left-0 top-full mt-px w-44 bg-[#001f2e] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    {item.dropdown.map(sub => (
                                        <li key={sub.label}>
                                            <Link
                                                href={sub.href}
                                                className="block hover:text-teal-300 transition"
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

                {/* Botón hamburguesa móvil */}
                <button
                    className="lg:hidden p-2"
                    onClick={() => setMobileOpen(open => !open)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Menú móvil desplegable */}
            {mobileOpen && (
                <div className="lg:hidden bg-[#002335] border-t border-gray-700">
                    <ul className="flex flex-col divide-y divide-cyan-400">
                        {menu.map(item => (
                            <li
                                key={item.label}
                                className="py-3 px-6"
                                onMouseEnter={() => setIsOpen(item.label)}
                                onMouseLeave={() => setIsOpen(null)}
                            >
                                <Link
                                    href={item.href}
                                    className="block hover:text-teal-300 transition"
                                    onClick={() => setMobileOpen(false)
                                    }
                                >
                                    {item.label}
                                </Link>
                                {item.dropdown && isOpen===item.label && (
                                    <ul className="mt-2 ml-4 flex flex-col divide-y divide-cyan-300">
                                        {item.dropdown.map(sub => (
                                            <li key={sub.label} className="py-2">
                                                <Link
                                                    href={sub.href}
                                                    className="block hover:text-teal-300 transition"
                                                    onClick={() => setMobileOpen(false)}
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
                </div>
            )}
        </nav>
    );
}
