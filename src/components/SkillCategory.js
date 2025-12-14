import React from 'react'
import SkillItem from './SkillItem';

const SkillCategory = ({ category, items }) => {
    return (
        <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-purple-400">{category}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {items.map((item, index) => (
                    <SkillItem key={index} {...item} />
                ))}
            </div>
        </div>
    );
};

export default SkillCategory