import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Calendar, Phone, MapPin, GraduationCap, Mail, Linkedin } from 'lucide-react';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const personalInfo = [
        { icon: Calendar, label: 'Birthday', value: '1 Jan 2000' },
        { icon: Phone, label: 'Phone', value: '+201104136883' },
        { icon: MapPin, label: 'City', value: 'Zagazig, Sharqia' },
        { icon: GraduationCap, label: 'Degree', value: 'Bachelor of CS' },
        { icon: Mail, label: 'Email', value: 'salaheldin.dev@gmail.com' },
        { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/salah-aldin...' },
    ];

    return (
        <section
            id="about"
            ref={sectionRef}
            className="py-20 px-4 bg-darker"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-textPrimary inline-block">
                        About
                    </h2>
                    <div className="w-[50px] h-1 bg-accent mt-2"></div>
                </div>

                {/* Two Column Layout */}
                <div className="grid md:grid-cols-5 gap-8 items-start">
                    {/* Left Column - Image */}
                    <div
                        className={`md:col-span-2 transition-all duration-1000 ${isVisible
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 -translate-x-10'
                            }`}
                    >
                        <img
                            src="https://via.placeholder.com/400x500"
                            alt="Salah Eldin"
                            className="w-full rounded-lg shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>

                    {/* Right Column - Content */}
                    <div
                        className={`md:col-span-3 transition-all duration-1000 delay-300 ${isVisible
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 translate-x-10'
                            }`}
                    >
                        {/* Job Title */}
                        <h3 className="text-2xl font-semibold text-accent mb-4">
                            Backend .NET Developer
                        </h3>

                        {/* Bio */}
                        <p className="text-textSecondary leading-relaxed mb-8">
                            Backend Developer specializing in .NET with hands-on experience building scalable,
                            production-level systems using ASP.NET Core, C#, Entity Framework Core, SQL Server,
                            and SignalR. Skilled at designing and implementing high-performance REST APIs,
                            optimizing database operations, and applying clean coding standards.
                        </p>

                        {/* Personal Information Grid */}
                        <div className="grid md:grid-cols-2 gap-4">
                            {personalInfo.map((item, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-2 transition-all duration-500 ${isVisible
                                            ? 'opacity-100 translate-y-0'
                                            : 'opacity-0 translate-y-5'
                                        }`}
                                    style={{ transitionDelay: `${400 + index * 100}ms` }}
                                >
                                    <ChevronRight className="text-accent mt-1 flex-shrink-0" size={20} />
                                    <div className="flex-1">
                                        <span className="font-bold text-textPrimary">{item.label}: </span>
                                        <span className="text-textSecondary">{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
