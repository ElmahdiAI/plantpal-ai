'use client';

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Camera, Upload, Loader2, CheckCircle, X } from 'lucide-react';

interface PhotoUploadProps {
  onPhotoSelected: (file: File, preview: string) => void;
  currentPhoto?: string;
  onClear?: () => void;
}

export default function PhotoUpload({ onPhotoSelected, currentPhoto, onClear }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentPhoto || null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const previewUrl = reader.result as string;
        setPreview(previewUrl);
        onPhotoSelected(file, previewUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    onClear?.();
  };

  return (
    <div className="space-y-4">
      {preview ? (
        <Card className="relative overflow-hidden">
          <img src={preview} alt="Plant preview" className="w-full h-64 object-cover" />
          <Button
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
            onClick={handleClear}
          >
            <X className="w-4 h-4 mr-1" /> Remove
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {/* Camera Upload */}
          <Card
            className="p-6 cursor-pointer hover:bg-gray-50 transition-colors flex flex-col items-center justify-center text-center"
            onClick={() => cameraInputRef.current?.click()}
          >
            <Camera className="w-12 h-12 text-green-600 mb-3" />
            <p className="font-medium text-gray-900">Take Photo</p>
            <p className="text-sm text-gray-600 mt-1">Use camera</p>
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
          </Card>

          {/* File Upload */}
          <Card
            className="p-6 cursor-pointer hover:bg-gray-50 transition-colors flex flex-col items-center justify-center text-center"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 text-green-600 mb-3" />
            <p className="font-medium text-gray-900">Upload Photo</p>
            <p className="text-sm text-gray-600 mt-1">From gallery</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </Card>
        </div>
      )}

      <p className="text-sm text-gray-600 text-center">
        📸 Upload a clear photo of the plant's leaves for best results
      </p>
    </div>
  );
}
