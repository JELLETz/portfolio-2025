import React from 'react'

const NavButton = ({ id, label, icon: Icon, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-3 w-full text-left transition-all group ${isActive ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
                }`}
        >
            <div className={`h-px transition-all ${isActive ? 'w-16 bg-blue-400' : 'w-8 bg-gray-600 group-hover:w-12 group-hover:bg-gray-400'
                }`} />
            <Icon className="w-5 h-5" />
            <span className="font-medium">{label}</span>
        </button>
    );
};

export default NavButton