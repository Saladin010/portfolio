import React, { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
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

    const filters = [
        { id: 'all', label: 'All' },
        { id: 'dental', label: 'Dental Clinic System' },
        { id: 'restaurant', label: 'Restaurant System' },
    ];

    const projects = [
        {
            id: 'dental',
            category: 'dental',
            badge: 'Team Leader',
            title: 'Dental Clinic Management System',
            description: 'Comprehensive clinic management solution with patient records, appointments, payments, and deep learning integration for dental diagnostics.',
            features: [
                'Appointments & patient records management',
                'Payments & prescriptions system',
                'Reporting and analytics',
                'Mobile app integration',
                'Deep learning model integration',
            ],
            techStack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'SignalR'],
        },
        {
            id: 'restaurant',
            category: 'restaurant',
            badge: 'Performance Optimized',
            title: 'Restaurant Management System',
            description: 'Modern restaurant management platform with QR-based ordering, real-time kitchen management, and comprehensive analytics dashboard.',
            features: [
                'QR-based table sessions',
                'Real-time customer ordering',
                'Staff attendance tracking',
                'Kitchen order management',
                'Inventory management system',
                'Analytics dashboard with SignalR',
            ],
            techStack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'SignalR'],
        },
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    const ProjectCard = ({ project, delay = 0 }) => (
        <div
            className={`bg-darker p-8 border border-border rounded-lg transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {/* Badge */}
            <div className="flex justify-between items-start mb-4">
                <span className="bg-accent text-darker px-3 py-1 rounded text-sm font-semibold">
                    {project.badge}
                </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-textPrimary mb-3">
                {project.title}
            </h3>

            {/* Description */}
            <p className="text-textSecondary mb-4 leading-relaxed">
                {project.description}
            </p>

            {/* Features */}
            <ul className="space-y-2 mb-6">
                {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <Check className="text-accent mt-0.5 flex-shrink-0" size={18} />
                        <span className="text-textSecondary text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech, index) => (
                    <span
                        key={index}
                        className="bg-border text-accent px-3 py-1 rounded-full text-xs font-medium"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {/* Button */}
            <button className="w-full border-2 border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent hover:text-darker transition-all duration-300">
                View Details
            </button>
        </div>
    );

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="py-20 px-4 bg-dark"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-textPrimary inline-block">
                        Projects
                    </h2>
                    <div className="w-[50px] h-1 bg-accent mt-2"></div>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-4 mb-12 justify-center">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeFilter === filter.id
                                    ? 'bg-accent text-darker'
                                    : 'bg-transparent text-textSecondary border-2 border-border hover:border-accent'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {filteredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            delay={index * 200}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
