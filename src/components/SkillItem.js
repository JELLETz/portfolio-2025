import React from 'react'

const SkillItem = ({ name, img }) => {
    return (
        <div className="group flex flex-col items-center gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-blue-500 transition-all hover:transform hover:-translate-y-2">
            <div className="w-12 h-12 flex items-center justify-center">
                <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                />
            </div>
            <span className="text-sm text-gray-300 font-medium text-center">{name}</span>
        </div>
    );
};

export default SkillItem