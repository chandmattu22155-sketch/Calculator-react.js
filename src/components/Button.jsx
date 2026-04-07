import React from "react";

function Button({ label, onClick, className = "", }) {
    return (
        <button
            onClick={() => onClick(label)}
            
            className={`bg-white text-black font-serif text-xl rounded-xl p-4 ${className}`}>
            {label}
        </button>
    );
}

export default Button;

