'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Send } from 'lucide-react';
import { plantAPI } from '@/lib/api';

interface PlantChatProps {
  plantId: number;
  onBack: () => void;
}

export default function PlantChat({ plantId, onBack }: PlantChatProps) {
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', content: '🌱 Hey! I\'m ready to chat! How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plant, setPlant] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load plant data
    plantAPI.getPlant(plantId).then((res) => setPlant(res.data));
  }, [plantId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map((m) => m.content);
      const response = await plantAPI.chat(plantId, userMessage, history);
      setMessages((prev) => [...prev, { role: 'assistant', content: response.data.response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '😅 Sorry, I\'m having trouble thinking right now!' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft /> Back
          </Button>
          {plant && (
            <div>
              <h1 className="text-2xl font-bold text-green-900">{plant.nickname || 'Plant'}</h1>
              <p className="text-green-700">{plant.commonName}</p>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <Card className="bg-white p-6 mb-6 h-96 overflow-y-auto">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && <p className="text-gray-500">Thinking...</p>}
          <div ref={messagesEndRef} />
        </Card>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your plant something..."
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={isLoading} className="bg-green-600">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
