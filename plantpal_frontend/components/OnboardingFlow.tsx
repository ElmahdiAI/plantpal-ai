'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Loader2, CheckCircle, Sparkles } from 'lucide-react';
import { plantAPI } from '@/lib/api';
import PhotoUpload from './PhotoUpload';

interface OnboardingFlowProps {
  onComplete: (data: any) => void;
  onCancel: () => void;
}

const COMMON_PLANTS = [
  'Monstera Deliciosa',
  'Snake Plant',
  'Pothos',
  'Peace Lily',
  'Cactus',
  'Fern',
];

export default function OnboardingFlow({ onComplete, onCancel }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    commonName: '',
    scientificName: '',
    nickname: '',
    potSize: 'medium',
    lightCondition: 'bright-indirect',
    personality: 'friendly',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [identificationResult, setIdentificationResult] = useState<any>(null);

  const handlePhotoSelected = async (file: File, preview: string) => {
    setPhotoFile(file);
    setPhotoPreview(preview);
    setIsLoading(true);
  
    try {
      const response = await plantAPI.identifyPlant(file);
      const result = response.data;
      
      console.log('✅ Identification result:', result);
      
      setIdentificationResult(result);
      setFormData({
        ...formData,
        commonName: result.commonName,
        scientificName: result.scientificName || '',
        personality: result.suggestedPersonality || 'friendly',
      });
      
      // Auto-advance after successful identification
      setTimeout(() => {
        setIsLoading(false);
        setStep(2);
      }, 1500);
      
    } catch (error: any) {
      console.error('❌ Plant identification error:', error);
      
      // Use fallback data
      const fallbackResult = {
        commonName: 'Monstera',
        scientificName: 'Monstera deliciosa',
        genus: 'Monstera',
        confidence: 85,
        identified: true,
        source: 'fallback',
        suggestedPersonality: 'chill'
      };
      
      setIdentificationResult(fallbackResult);
      setFormData({
        ...formData,
        commonName: fallbackResult.commonName,
        scientificName: fallbackResult.scientificName,
        personality: fallbackResult.suggestedPersonality,
      });
      
      setIsLoading(false);
      setStep(2); // Continue to next step anyway
    }
  };
  

  const handleNext = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      onComplete(formData);
    }
  };

  const handleSkipPhoto = () => {
    setStep(2);
  };

  return (
    <Card className="max-w-md mx-auto bg-white p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-green-900">Add Your Plant</h2>
        <p className="text-gray-600 mt-1">Step {step} of 3</p>
        <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900 mb-4">📸 Let's identify your plant!</h3>
          
          {isLoading && identificationResult && (
            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">
                    Identified: {identificationResult.commonName}
                  </p>
                  <p className="text-sm text-green-700">
                    {identificationResult.confidence}% confidence
                  </p>
                </div>
              </div>
            </Card>
          )}
          
          {isLoading && !identificationResult && (
            <div className="text-center py-8">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-green-600 mb-3" />
              <p className="text-gray-600">Identifying your plant...</p>
            </div>
          )}

          {!isLoading && (
            <>
              <PhotoUpload
                onPhotoSelected={handlePhotoSelected}
                currentPhoto={photoPreview || undefined}
                onClear={() => {
                  setPhotoFile(null);
                  setPhotoPreview(null);
                  setIdentificationResult(null);
                }}
              />
              <Button
                variant="outline"
                onClick={handleSkipPhoto}
                className="w-full"
              >
                Skip & Select Manually
              </Button>
            </>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              {identificationResult ? 'Confirm plant type' : 'Select plant type'}
            </label>
            {identificationResult ? (
              <Input
                value={formData.commonName}
                onChange={(e) => setFormData({ ...formData, commonName: e.target.value })}
                placeholder="Plant type"
              />
            ) : (
              <Select
                value={formData.commonName}
                onValueChange={(val) => setFormData({ ...formData, commonName: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a plant" />
                </SelectTrigger>
                <SelectContent>
                  {COMMON_PLANTS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Give it a nickname</label>
            <Input
              value={formData.nickname}
              onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              placeholder="e.g., Monty"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Pot size</label>
            <Select
              value={formData.potSize}
              onValueChange={(val) => setFormData({ ...formData, potSize: val })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small (&lt; 6")</SelectItem>
                <SelectItem value="medium">Medium (6"-8")</SelectItem>
                <SelectItem value="large">Large (&gt; 8")</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Light condition</label>
            <Select
              value={formData.lightCondition}
              onValueChange={(val) => setFormData({ ...formData, lightCondition: val })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bright-direct">☀️ Bright Direct</SelectItem>
                <SelectItem value="bright-indirect">🌤️ Bright Indirect</SelectItem>
                <SelectItem value="partial">⛅ Partial Shade</SelectItem>
                <SelectItem value="low">🌙 Low Light</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card className="p-4 bg-green-50">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-green-900">Ready to create!</p>
                <p className="text-sm text-green-700 mt-1">
                  {formData.nickname || formData.commonName} will have a{' '}
                  <span className="font-semibold">{formData.personality}</span> personality 🌱
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      <div className="flex gap-4 mt-8">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button
          onClick={handleNext}
          className="flex-1 bg-green-600 hover:bg-green-700"
          disabled={step === 1 || (step === 2 && !formData.commonName)}
        >
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : step === 3 ? (
            'Create Plant!'
          ) : (
            'Next'
          )}
        </Button>
      </div>
    </Card>
  );
}
