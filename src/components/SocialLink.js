import React from 'react'

const SocialLink = ({ href, icon: Icon, hoverColor }) => {
    return (
        <a
            href={href}
            className={`p-3 bg-gray-800 ${hoverColor} rounded-full transition-all hover:scale-110 group`}
        >
            <Icon className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </a>
    );
};

export default SocialLink