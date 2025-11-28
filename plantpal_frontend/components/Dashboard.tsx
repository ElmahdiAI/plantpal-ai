'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Droplets, Sun, Leaf } from 'lucide-react';
import { plantAPI } from '@/lib/api';
import OnboardingFlow from './OnboardingFlow';
import PlantChat from './PlantChat';

export default function Dashboard() {
  const [plants, setPlants] = useState<any[]>([]);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [selectedPlantId, setSelectedPlantId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ⭐ NEW: Fetch real plants from database
  const fetchPlants = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await plantAPI.getAllPlants('demo-user');
      console.log('Fetched plants:', response.data);
      setPlants(response.data);
    } catch (error: any) {
      console.error('Failed to fetch plants:', error);
      setError('Failed to load plants. Make sure the backend is running!');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlants();
  }, []);

  const handleAddPlant = async (plantData: any) => {
    try {
      const response = await plantAPI.createPlant(plantData);
      setPlants([...plants, response.data]);
      setShowOnboarding(false);
    } catch (error) {
      console.error('Failed to create plant', error);
    }
  };

  if (selectedPlantId) {
    return (
      <PlantChat
        plantId={selectedPlantId}
        onBack={() => setSelectedPlantId(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-green-900 flex items-center gap-2">
              🌿 PlantPal
            </h1>
            <p className="text-green-700 mt-1">Your plants just got smarter</p>
          </div>
          <Button
            onClick={() => setShowOnboarding(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            + Add Plant
          </Button>
        </div>

        {showOnboarding ? (
          <OnboardingFlow
            onComplete={handleAddPlant}
            onCancel={() => setShowOnboarding(false)}
          />
        ) : (
          <>
            {/* Plant Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plants.map((plant) => (
                <Card
                  key={plant.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden"
                  onClick={() => setSelectedPlantId(plant.id)}
                >
                  <div className="bg-white p-6">
                    {/* Avatar */}
                    <div className="mb-4 h-32 flex items-center justify-center bg-green-50 rounded">
                      <img src={plant.avatarUrl} alt={plant.nickname} className="w-24 h-24" />
                    </div>

                    {/* Plant Info */}
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{plant.nickname}</h2>
                    <p className="text-sm text-gray-600 mb-4">{plant.commonName}</p>

                    {/* Status */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span>{plant.nextWatering}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{plant.mood === 'happy' ? '😊' : '😐'}</span>
                        <span>Mood: {plant.mood}</span>
                      </div>
                    </div>

                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      Chat with {plant.nickname}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {plants.length === 0 && !showOnboarding && (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">No plants yet. Add your first plant!</p>
                <Button
                  onClick={() => setShowOnboarding(true)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Add Plant
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
