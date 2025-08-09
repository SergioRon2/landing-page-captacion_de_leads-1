import React from "react";

const Footer = () => (
    <footer className="bg-cyan-900 text-white py-8 text-center font-sans h-80 justify-center gap-4 flex flex-col">
        <div className="mb-4">
            <a
                href="#"
                className="mx-4 no-underline hover:underline transition-colors"
            >
                Home
            </a>
            <a
                href="#"
                className="mx-4 no-underline hover:underline transition-colors"
            >
                About us
            </a>
            <a
                href="#"
                className="mx-4 no-underline hover:underline transition-colors"
            >
                Contact
            </a>
        </div>
        <div className="text-sm">
            © {new Date().getFullYear()} My Landing Page. All rights reserved.
        </div>
    </footer>
);

export default Footer;