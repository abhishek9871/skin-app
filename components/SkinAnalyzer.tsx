
import React, { useState, useCallback } from 'react';
import { analyzeSkin } from '../services/geminiService';
import type { AnalysisResult } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ResultDisplay } from './ResultDisplay';

// Helper function to convert file to base64
const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });

export const SkinAnalyzer: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const [image, setImage] = useState<{ file: File, preview: string, data: string, mimeType: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if(file.size > 4 * 1024 * 1024) { // 4MB limit
        setError("Image size should not exceed 4MB.");
        return;
      }
      const data = await toBase64(file);
      setImage({
        file,
        preview: URL.createObjectURL(file),
        data,
        mimeType: file.type,
      });
      setError(null);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!description && !image) {
      setError('Please provide a description or upload an image.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await analyzeSkin(description, image ? { mimeType: image.mimeType, data: image.data } : undefined);
      setResult(analysisResult);
    } catch (err) {
      setError('An error occurred while analyzing. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [description, image]);

  const handleReset = () => {
    setDescription('');
    setImage(null);
    setResult(null);
    setError(null);
  };


  if (result) {
    return <ResultDisplay result={result} onReset={handleReset} />;
  }

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <label htmlFor="description" className="block text-lg font-semibold text-brand-text mb-2">
            1. Describe your skin concern
          </label>
          <textarea
            id="description"
            rows={4}
            className="w-full p-3 bg-white text-brand-text border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition placeholder:text-gray-400"
            placeholder="e.g., 'I have small red bumps on my forehead and chin that sometimes get whiteheads.'"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="text-center text-gray-500 font-semibold">OR</div>

        <div>
          <label className="block text-lg font-semibold text-brand-text mb-2">
            2. Upload a photo
          </label>
          <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {image?.preview ? (
                <div className="relative group">
                   <img src={image.preview} alt="Skin concern preview" className="mx-auto h-32 w-auto rounded-lg" />
                   <button onClick={() => setImage(null)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">X</button>
                </div>
              ) : (
                <>
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-primary hover:text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary">
                      <span>Upload a file</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" disabled={loading} />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG up to 4MB</p>
                </>
              )}
            </div>
          </div>
        </div>
        
        {error && <div className="text-red-500 bg-red-100 p-3 rounded-lg text-center">{error}</div>}

        <div className="pt-4 flex justify-center">
          <Button onClick={handleSubmit} isLoading={loading} disabled={loading || (!description && !image)}>
            Analyze My Skin
          </Button>
        </div>
      </div>
    </Card>
  );
};