
import React from 'react';
import { ImageState } from '../types';

interface ImageUploaderProps {
  label: string;
  image: ImageState;
  setImage: (image: ImageState) => void;
  icon: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, image, setImage, icon }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage({
          file,
          preview: URL.createObjectURL(file),
          base64: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-700 hover:border-blue-500 transition-all group">
      <div className="mb-4 text-4xl text-blue-400 group-hover:scale-110 transition-transform">
        <i className={`fas ${icon}`}></i>
      </div>
      <h3 className="text-lg font-semibold mb-2">{label}</h3>
      
      {image.preview ? (
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-slate-600">
          <img src={image.preview} alt="Preview" className="w-full h-full object-cover" />
          <button 
            onClick={() => setImage({ file: null, preview: null, base64: null })}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      ) : (
        <label className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full text-center">
          Choose Photo
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
      )}
      <p className="mt-2 text-xs text-slate-400">JPG, PNG or WEBP</p>
    </div>
  );
};

export default ImageUploader;
