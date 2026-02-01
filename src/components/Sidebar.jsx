import React, { useState, useEffect } from 'react';
import { Linkedin, Github, Mail, Menu, X } from 'lucide-react';

const Sidebar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'resume', label: 'Resume' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
    ];

    const socialLinks = [
        { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com', label: 'GitHub' },
        { icon: Mail, href: 'mailto:salah@example.com', label: 'Email' },
    ];

    // Intersection Observer for active section detection
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[300px] bg-dark border-r-2 border-accent flex-col items-center justify-center z-50">
                {/* Profile Section */}
                <div className="flex flex-col items-center mb-8">
                    <img
                        src="https://via.placeholder.com/150"
                        alt="Salah Eldin"
                        className="w-[150px] h-[150px] rounded-full object-cover shadow-lg mb-4"
                    />
                    <h2 className="text-xl font-bold text-textPrimary">Salah Eldin</h2>
                    <p className="text-sm text-textSecondary mt-1">Backend .NET Developer</p>
                </div>

                {/* Social Media Icons */}
                <div className="flex gap-4 mb-8">
                    {socialLinks.map((social, index) => (
                        <a
                            key={index}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-textPrimary hover:text-accent transition-colors duration-300"
                            aria-label={social.label}
                        >
                            <social.icon size={20} />
                        </a>
                    ))}
                </div>

                {/* Navigation Menu */}
                <nav className="w-full px-6">
                    <ul className="space-y-2">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => scrollToSection(item.id)}
                                    className={`w-full text-left py-3 px-4 transition-all duration-300 relative ${activeSection === item.id
                                            ? 'text-accent border-l-4 border-accent'
                                            : 'text-textSecondary hover:text-accent border-l-4 border-transparent'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Mobile Top Navbar */}
            <nav className="md:hidden fixed top-0 left-0 right-0 bg-dark border-b-2 border-accent z-50 px-6 py-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-bold text-textPrimary">Salah Eldin</h2>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-textPrimary hover:text-accent transition-colors duration-300"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Mobile Slide-in Menu */}
            <aside
                className={`md:hidden fixed top-0 right-0 h-screen w-[280px] bg-dark border-l-2 border-accent z-50 transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full px-6">
                    {/* Profile Section */}
                    <div className="flex flex-col items-center mb-6">
                        <img
                            src="https://via.placeholder.com/120"
                            alt="Salah Eldin"
                            className="w-[120px] h-[120px] rounded-full object-cover shadow-lg mb-3"
                        />
                        <h2 className="text-lg font-bold text-textPrimary">Salah Eldin</h2>
                        <p className="text-sm text-textSecondary mt-1">Backend .NET Developer</p>
                    </div>

                    {/* Social Media Icons */}
                    <div className="flex gap-4 mb-6">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-textPrimary hover:text-accent transition-colors duration-300"
                                aria-label={social.label}
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>

                    {/* Navigation Menu */}
                    <nav className="w-full">
                        <ul className="space-y-2">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className={`w-full text-left py-3 px-4 transition-all duration-300 relative ${activeSection === item.id
                                                ? 'text-accent border-l-4 border-accent'
                                                : 'text-textSecondary hover:text-accent border-l-4 border-transparent'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
