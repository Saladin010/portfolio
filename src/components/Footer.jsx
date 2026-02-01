import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
    const socialLinks = [
        { icon: Linkedin, href: 'https://linkedin.com/in/salah-aldin', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com/salaheldin', label: 'GitHub' },
        { icon: Mail, href: 'mailto:salaheldin.dev@gmail.com', label: 'Email' },
    ];

    return (
        <footer className="w-full bg-dark border-t border-border py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex flex-col items-center space-y-4">
                    {/* Name */}
                    <h3 className="text-lg font-semibold text-textPrimary">
                        Salah Eldin
                    </h3>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-textSecondary hover:text-accent transition-all duration-300 hover:scale-110"
                                aria-label={social.label}
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-textSecondary">
                        © 2026 All Rights Reserved
                    </p>

                    {/* Built with */}
                    <p className="text-xs text-gray-600">
                        Built with React & Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
