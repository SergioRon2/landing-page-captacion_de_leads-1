'use client';
import React from "react";

export const Navbar = () => {
    const [showNav, setShowNav] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 250) {
                setShowNav(true);
            } else {
                setShowNav(false);
            }
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [])

    return (
        <nav className={`bg-cyan-900 text-white py-4 px-6 flex w-full transition-opacity duration-200 justify-between items-center ${showNav ? "translate-y-0 fixed z-50 top-0" : "-translate-y-full hidden"}`}>
            <h1 className="text-xl font-bold text-amber-100">Learn to invest here</h1>
            <div className="space-x-4">
                <a href="#" className="hover:underline">Home</a>
                <a href="#" className="hover:underline">About us</a>
                <a href="#" className="hover:underline">Contact</a>
            </div>
        </nav>
    )
}