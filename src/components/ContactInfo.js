import React from 'react'

function ContactInfo({ info, icon: Icon, hoverColor }) {
    return (
        <div className={`flex items-center gap-3 text-gray-300 ${hoverColor} transition-colors`}>
            <Icon className="w-5 h-5" />
            <span className="text-sm md:text-base">
                {info}
            </span>
        </div>
    )
}

export default ContactInfo