// app/journey/page.tsx
'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function JourneyPage() {
  const currentStreak = 14;
  const longestStreak = 21;
  
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const daysCompleted = [10, 11, 12, 13]; // Days with check-ins this week
  
  const milestones = [
    { icon: '👍', label: 'Green Thumb', unlocked: true },
    { icon: '🐛', label: 'Pest Detective', unlocked: true },
    { icon: '🌸', label: 'First Harvest', unlocked: true },
    { icon: '💧', label: 'Hydration Hero', unlocked: false },
    { icon: '🤝', label: 'Community Helper', unlocked: false },
  ];

  const timeline = [
    { 
      icon: '🌱', 
      title: 'The Seed of an Idea', 
      description: 'Day 1: You started your journey with us.',
      completed: true 
    },
    { 
      icon: '💧', 
      title: 'First Watering', 
      description: 'Day 3: We gave our first plant a drink!',
      completed: true 
    },
    { 
      icon: '🌿', 
      title: 'Growing Together', 
      description: 'Day 15: Our first sprout appeared.',
      completed: true 
    },
    { 
      icon: '❤️', 
      title: 'A Strong Bond (Locked)', 
      description: 'Day 30: Keep up the great work!',
      completed: false 
    },
  ];

  return (
    <div className="flex h-screen bg-[#ECF8F5] dark:bg-[#10221c]">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#182F26] border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center text-white text-lg">
            🌿
          </div>
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-[#2D6A4F] dark:text-[#ECF8F5]">PlantPal AI</h1>
            <p className="text-sm text-gray-600 dark:text-[#B7E4C7]">John Doe</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-full text-[#2D6A4F] dark:text-[#ECF8F5] hover:bg-[#ECF8F5] dark:hover:bg-[#10221c]">
            <span className="text-xl">🌱</span>
            <p className="text-sm font-medium">My Plants</p>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-full bg-[#2D6A4F]/10 dark:bg-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#B7E4C7]">
            <span className="text-xl">📈</span>
            <p className="text-sm font-bold">My Journey</p>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-full text-[#2D6A4F] dark:text-[#ECF8F5] hover:bg-[#ECF8F5] dark:hover:bg-[#10221c]">
            <span className="text-xl">👥</span>
            <p className="text-sm font-medium">Community</p>
          </a>
        </nav>

        <a href="#" className="mt-auto flex items-center gap-3 px-3 py-2 rounded-full text-[#2D6A4F] dark:text-[#ECF8F5] hover:bg-[#ECF8F5] dark:hover:bg-[#10221c]">
          <span className="text-xl">⚙️</span>
          <p className="text-sm font-medium">Settings</p>
        </a>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="mx-auto max-w-5xl">
          {/* Greeting Card */}
          <Card className="p-6 bg-white dark:bg-[#182F26] shadow-sm mb-8">
            <div className="flex flex-col md:flex-row items-stretch justify-between gap-6">
              <div className="flex-[2] flex flex-col justify-center gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5]">
                    Look how far we've come, John! Our garden is thriving.
                  </p>
                  <p className="text-base text-gray-600 dark:text-[#B7E4C7]">
                    A personalized message from your PlantPal.
                  </p>
                </div>
                <Button className="w-fit bg-[#2D6A4F] text-white hover:bg-[#2D6A4F]/90">
                  Check on our plants today? <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
              <div className="flex-1 w-full aspect-video bg-cover bg-center rounded-lg"
                   style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400)' }}></div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Journey Timeline */}
              <div>
                <h2 className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] px-4 pb-4">
                  Your Journey with PlantPal
                </h2>
                <Card className="p-6 bg-white dark:bg-[#182F26] shadow-sm">
                  <div className="grid grid-cols-[auto_1fr] gap-x-4">
                    {timeline.map((item, idx) => (
                      <React.Fragment key={idx}>
                        <div className="flex flex-col items-center gap-1 pt-2">
                          <div className={`flex items-center justify-center w-10 h-10 rounded-full text-xl ${
                            item.completed 
                              ? 'bg-[#B7E4C7]/30 text-[#2D6A4F] dark:text-[#B7E4C7]'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                          }`}>
                            {item.icon}
                          </div>
                          {idx < timeline.length - 1 && (
                            <div className={`w-px grow ${
                              item.completed ? 'bg-[#B7E4C7]' : 'bg-gray-200 dark:bg-gray-700'
                            }`}></div>
                          )}
                        </div>
                        <div className="flex flex-col py-2 pb-6">
                          <p className={`text-base font-semibold ${
                            item.completed 
                              ? 'text-[#2D6A4F] dark:text-[#ECF8F5]'
                              : 'text-gray-400 dark:text-gray-500'
                          }`}>
                            {item.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-[#B7E4C7]">{item.description}</p>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Green Impact */}
              <div>
                <h2 className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] px-4 pb-4">
                  Our Green Impact
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className="p-4 bg-white dark:bg-[#182F26] shadow-sm flex flex-col items-center text-center">
                    <span className="text-4xl">📅</span>
                    <p className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] mt-2">42</p>
                    <p className="text-sm text-gray-600 dark:text-[#B7E4C7]">Days of Healthy Growth</p>
                  </Card>
                  <Card className="p-4 bg-white dark:bg-[#182F26] shadow-sm flex flex-col items-center text-center">
                    <span className="text-4xl">💧</span>
                    <p className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] mt-2">15</p>
                    <p className="text-sm text-gray-600 dark:text-[#B7E4C7]">Liters of Water Optimized</p>
                  </Card>
                  <Card className="p-4 bg-white dark:bg-[#182F26] shadow-sm flex flex-col items-center text-center">
                    <span className="text-4xl">💬</span>
                    <p className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] mt-2">8</p>
                    <p className="text-sm text-gray-600 dark:text-[#B7E4C7]">Community Tips Shared</p>
                  </Card>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 flex flex-col gap-8">
              {/* Streak Tracker */}
              <div>
                <h2 className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] px-4 pb-4">
                  Our Care Streak
                </h2>
                <Card className="p-6 bg-white dark:bg-[#182F26] shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#F4A261]">{currentStreak}</p>
                      <p className="text-xs text-gray-600 dark:text-[#B7E4C7]">Current Streak</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5]">{longestStreak}</p>
                      <p className="text-xs text-gray-600 dark:text-[#B7E4C7]">Longest Streak</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-2 text-center text-sm">
                    {weekDays.map((day, idx) => (
                      <span key={idx} className="text-gray-500 dark:text-[#B7E4C7]">{day}</span>
                    ))}
                    {[10, 11, 12, 13, 14, 15, 16].map((day) => (
                      <div
                        key={day}
                        className={`aspect-square flex items-center justify-center rounded-full text-sm ${
                          daysCompleted.includes(day)
                            ? 'bg-[#2D6A4F] text-white'
                            : day === 13
                            ? 'bg-[#2D6A4F] text-white ring-2 ring-[#F4A261]'
                            : 'bg-gray-200 dark:bg-gray-700 text-[#2D6A4F] dark:text-[#ECF8F5]'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Milestones */}
              <div>
                <h2 className="text-2xl font-bold text-[#2D6A4F] dark:text-[#ECF8F5] px-4 pb-4">
                  Our Milestones
                </h2>
                <Card className="p-6 bg-white dark:bg-[#182F26] shadow-sm">
                  <div className="grid grid-cols-3 gap-4">
                    {milestones.map((milestone, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col items-center gap-2 ${
                          !milestone.unlocked && 'opacity-50'
                        }`}
                      >
                        <div className={`flex items-center justify-center w-16 h-16 rounded-full text-4xl ${
                          milestone.unlocked
                            ? 'bg-[#F4A261]/20 text-[#F4A261]'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                        }`}>
                          {milestone.icon}
                        </div>
                        <p className="text-xs text-center text-gray-600 dark:text-[#B7E4C7]">
                          {milestone.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}