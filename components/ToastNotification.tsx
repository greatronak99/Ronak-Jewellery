import React from 'react';

interface ToastNotificationProps {
    message: string;
    visible: boolean;
}

const ToastNotification: React.FC<ToastNotificationProps> = ({ message, visible }) => {
    return (
        <div 
            className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ease-in-out
                ${visible ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'}
            `}
        >
            <div className="bg-white text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-2xl flex items-center border-l-4 border-[#D1A488]">
                <p>{message}</p>
            </div>
        </div>
    );
};

export default ToastNotification;