import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export const Input: React.FC<InputProps> = ({ label, id, className, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold uppercase tracking-wider mb-2">{label}</label>
      <input
        id={id}
        {...props}
        className={`w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors ${className}`}
      />
    </div>
  );
};

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export const Textarea: React.FC<TextareaProps> = ({ label, id, className, ...props }) => {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-bold uppercase tracking-wider mb-2">{label}</label>
            <textarea
                id={id}
                {...props}
                className={`w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors ${className}`}
            />
        </div>
    );
}