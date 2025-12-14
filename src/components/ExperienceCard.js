import React from 'react'

const ExperienceCard = ({ role, company, period, description }) => {
    return (
        <div className="group p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-purple-500 transition-all hover:transform hover:-translate-y-1">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                <div>
                    <h3 className="text-xl md:text-2xl font-bold text-purple-400">{role}</h3>
                    <p className="text-gray-400 text-base md:text-lg">{company}</p>
                </div>
                <span className="text-xs md:text-sm text-gray-500 bg-gray-800 px-3 py-1 rounded-full">
                    {period}
                </span>
            </div>
            <p className="text-gray-300 text-sm md:text-base">{description}</p>
        </div>
    );
};

export default ExperienceCard