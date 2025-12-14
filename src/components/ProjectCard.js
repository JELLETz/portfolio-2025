import React from 'react'
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, description, tech, link }) => {
    return (
        <div className="group bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden hover:border-green-500 transition-all hover:transform hover:-translate-y-1">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-green-400">{title}</h3>
                    <a
                        href={link}
                        className="text-gray-400 hover:text-green-400 transition-all hover:scale-110"
                    >
                        <ExternalLink className="w-5 md:w-6 h-5 md:h-6" />
                    </a>
                </div>
                <p className="text-gray-300 mb-4 text-sm md:text-base lg:text-lg">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {tech.map((techItem, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300">
                            {techItem}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default ProjectCard