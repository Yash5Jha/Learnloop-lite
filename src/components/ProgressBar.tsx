import React from 'react';

const ProgressBar = ({ value }: { value: number }) => {
    const normalizedValue = Math.min(Math.max(value, 0), 100);

    return (
        <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
                className="bg-primary h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${normalizedValue}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar; 
