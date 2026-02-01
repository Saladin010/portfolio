import React, { useState, useEffect, useRef } from 'react';

const Skills = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedWidths, setAnimatedWidths] = useState({});
    const sectionRef = useRef(null);

    const skillsData = {
        left: [
            { name: 'C#', percentage: 90 },
            { name: 'ASP.NET Core', percentage: 95 },
            { name: 'Entity Framework Core', percentage: 90 },
            { name: 'SQL Server', percentage: 85 },
            { name: 'REST APIs', percentage: 95 },
        ],
        right: [
            { name: 'SignalR', percentage: 80 },
            { name: 'LINQ', percentage: 90 },
            { name: 'Git & GitHub', percentage: 85 },
            { name: 'Problem Solving', percentage: 95 },
            { name: 'Clean Code', percentage: 90 },
        ],
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                    // Trigger animation after a short delay
                    setTimeout(() => {
                        const widths = {};
                        [...skillsData.left, ...skillsData.right].forEach((skill) => {
                            widths[skill.name] = skill.percentage;
                        });
                        setAnimatedWidths(widths);
                    }, 200);
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [isVisible]);

    const SkillItem = ({ name, percentage, delay = 0 }) => (
        <div
            className="mb-6 transition-all duration-500"
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${delay}ms`,
            }}
        >
            {/* Skill Name and Percentage */}
            <div className="flex justify-between mb-2">
                <span className="text-textPrimary font-medium">{name}</span>
                <span className="text-accent font-bold">{percentage}%</span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-[10px] bg-[#2a2a2a] rounded-full overflow-hidden">
                {/* Progress Bar Fill */}
                <div
                    className="h-full rounded-full transition-all duration-[2000ms] ease-out hover:scale-y-110 origin-left"
                    style={{
                        width: `${animatedWidths[name] || 0}%`,
                        background: 'linear-gradient(to right, #18d26e, #0f9b4f)',
                        boxShadow: isVisible ? '0 0 10px rgba(24, 210, 110, 0.5)' : 'none',
                    }}
                />
            </div>
        </div>
    );

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="py-20 px-4 bg-dark"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-textPrimary inline-block">
                        Skills
                    </h2>
                    <div className="w-[50px] h-1 bg-accent mt-2"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                    {/* Left Column */}
                    <div>
                        {skillsData.left.map((skill, index) => (
                            <SkillItem
                                key={skill.name}
                                name={skill.name}
                                percentage={skill.percentage}
                                delay={index * 100}
                            />
                        ))}
                    </div>

                    {/* Right Column */}
                    <div>
                        {skillsData.right.map((skill, index) => (
                            <SkillItem
                                key={skill.name}
                                name={skill.name}
                                percentage={skill.percentage}
                                delay={(skillsData.left.length + index) * 100}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
