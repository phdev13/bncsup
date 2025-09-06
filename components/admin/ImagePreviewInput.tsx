import React, { useState, useEffect } from 'react';
import { Input } from '../Input';

type ImagePreviewInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const ImagePreviewInput: React.FC<ImagePreviewInputProps> = ({ label, value, ...props }) => {
  const [currentValue, setCurrentValue] = useState(value);
  const [isValidImage, setIsValidImage] = useState(false);

  useEffect(() => {
    setCurrentValue(value);
    const img = new Image();
    img.src = value as string;
    img.onload = () => setIsValidImage(true);
    img.onerror = () => setIsValidImage(false);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentValue(e.target.value);
    if (props.onChange) {
      props.onChange(e);
    }
  };

  return (
    <div>
      <Input label={label} value={currentValue} onChange={handleChange} {...props} />
      {currentValue && (
        <div className="mt-4 p-4 bg-gray-800 border border-gray-700/50 rounded-md">
          <p className="text-xs uppercase font-bold mb-2">Pré-visualização:</p>
          <img
            src={currentValue as string}
            alt="Preview"
            className="max-h-48 rounded-md"
            onError={(e) => e.currentTarget.style.display = 'none'}
            onLoad={(e) => e.currentTarget.style.display = 'block'}
          />
        </div>
      )}
    </div>
  );
};

export default ImagePreviewInput;