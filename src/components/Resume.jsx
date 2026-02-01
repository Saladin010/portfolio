import React, { useState, useEffect, useRef } from 'react';

const Resume = () => {
    const [activeTab, setActiveTab] = useState('summary');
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

    const tabs = [
        { id: 'summary', label: 'Summary' },
        { id: 'education', label: 'Education' },
        { id: 'experience', label: 'Professional Experience' },
    ];

    const TimelineItem = ({ year, title, subtitle, bullets, delay = 0 }) => (
        <div
            className={`relative pl-8 pb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {/* Timeline dot */}
            <div className="absolute left-0 top-0 w-3 h-3 bg-accent rounded-full ring-4 ring-accent ring-opacity-20"></div>

            {/* Year badge */}
            <div className="inline-block bg-accent text-darker px-3 py-1 rounded text-sm font-semibold mb-3">
                {year}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-textPrimary mb-1">{title}</h3>

            {/* Subtitle */}
            <p className="text-textSecondary italic mb-3">{subtitle}</p>

            {/* Bullets */}
            {bullets && (
                <ul className="space-y-2">
                    {bullets.map((bullet, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <span className="text-accent mt-1">•</span>
                            <span className="text-textSecondary">{bullet}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    return (
        <section
            id="resume"
            ref={sectionRef}
            className="py-20 px-4 bg-darker"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-textPrimary inline-block">
                        Resume
                    </h2>
                    <div className="w-[50px] h-1 bg-accent mt-2"></div>
                </div>

                {/* Tabs Navigation */}
                <div className="flex flex-wrap gap-4 mb-8 border-b border-border">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 px-4 font-medium transition-all duration-300 relative ${activeTab === tab.id
                                    ? 'text-accent'
                                    : 'text-textSecondary hover:text-accent'
                                }`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="min-h-[400px]">
                    {/* Summary Tab */}
                    {activeTab === 'summary' && (
                        <div
                            className={`transition-all duration-500 ${activeTab === 'summary' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                                }`}
                        >
                            <div className="bg-dark p-8 border-l-4 border-accent rounded-lg">
                                <p className="text-textSecondary leading-relaxed text-lg">
                                    Backend Developer specializing in .NET with hands-on experience building scalable,
                                    production-level systems using ASP.NET Core, C#, Entity Framework Core, SQL Server,
                                    and SignalR. Skilled at designing and implementing high-performance REST APIs,
                                    optimizing database operations, and applying clean coding standards. Demonstrated
                                    leadership as the team lead for a full graduation project and practical experience
                                    developing two fullstack-integrated systems during a six-month internship.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Education Tab */}
                    {activeTab === 'education' && (
                        <div
                            className={`transition-all duration-500 ${activeTab === 'education' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                                }`}
                        >
                            <div className="border-l-2 border-border">
                                <TimelineItem
                                    year="2022 - 2026"
                                    title="Bachelor of Computer Science"
                                    subtitle="Zagazig University, Faculty of Computers and Information"
                                    delay={0}
                                />
                            </div>
                        </div>
                    )}

                    {/* Professional Experience Tab */}
                    {activeTab === 'experience' && (
                        <div
                            className={`transition-all duration-500 ${activeTab === 'experience' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                                }`}
                        >
                            <div className="border-l-2 border-border">
                                <TimelineItem
                                    year="Jun 2025 - Dec 2025"
                                    title="Backend .NET Intern"
                                    subtitle="Conclinic Solutions"
                                    bullets={[
                                        'Developed backend components for enterprise-grade applications using ASP.NET Core, C#, EF Core, and SQL Server',
                                        'Designed and implemented RESTful APIs including authentication, authorization, and data management modules',
                                    ]}
                                    delay={0}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Resume;
