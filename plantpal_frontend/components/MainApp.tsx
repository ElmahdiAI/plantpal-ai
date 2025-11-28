'use client';

import React, { useState } from 'react';
import EnhancedDashboard from './EnhancedDashboard';
import EnhancedPlantChat from './EnhancedPlantChat';
import OnboardingFlow from './OnboardingFlow';
import { plantAPI } from '@/lib/api';
import { toast } from 'sonner';

type View = 'dashboard' | 'chat' | 'onboarding';

export default function MainApp() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedPlantId, setSelectedPlantId] = useState<number | null>(null);

  const handleAddPlant = async (plantData: any) => {
    const loadingToast = toast.loading('Creating your plant...', {
      description: 'Generating AI personality and care plan',
    });
    
    try {
      const dataWithUser = { ...plantData, userId: 'demo-user' };
      const response = await plantAPI.createPlant(dataWithUser);
      
      toast.success(`${plantData.nickname || plantData.commonName} created!`, {
        id: loadingToast,
        description: 'Your new plant is ready to chat',
        icon: '🌱',
        duration: 3000,
      });
      
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Failed to create plant:', error);
      toast.error('Failed to create plant', {
        id: loadingToast,
        description: 'Please try again',
      });
    }
  };

  const handleSelectPlant = (plantId: number) => {
    setSelectedPlantId(plantId);
    setCurrentView('chat');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedPlantId(null);
  };

  if (currentView === 'onboarding') {
    return (
      <OnboardingFlow
        onComplete={handleAddPlant}
        onCancel={() => setCurrentView('dashboard')}
      />
    );
  }

  if (currentView === 'chat' && selectedPlantId) {
    return (
      <EnhancedPlantChat
        plantId={selectedPlantId}
        onBack={handleBackToDashboard}
      />
    );
  }

  return (
    <EnhancedDashboard
      onSelectPlant={handleSelectPlant}
      onAddPlant={() => setCurrentView('onboarding')}
    />
  );
}
