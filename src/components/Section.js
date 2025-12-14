import React from 'react'

const Section = ({ id, icon: Icon, title, children }) => {
    return (
        <section id={id} className="min-h-[80vh] lg:min-h-screen flex flex-col justify-center">
            <div className="space-y-8">
                <div className="flex items-center gap-3 mb-8">
                    <Icon className="w-6 md:w-8 h-6 md:h-8 text-blue-400" />
                    <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
                </div>
                {children}
            </div>
        </section>
    );
};

export default Section