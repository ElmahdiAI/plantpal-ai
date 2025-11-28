'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Send, Loader2 } from 'lucide-react';
import { plantAPI } from '@/lib/api';

interface EnhancedPlantChatProps {
  plantId: number;
  onBack: () => void;
}

export default function EnhancedPlantChat({ plantId, onBack }: EnhancedPlantChatProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plant, setPlant] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
	plantAPI.getPlant(plantId).then((res) => {
	  setPlant(res.data);
	  
	  // Generate personality-driven greeting based on plant type
	  const greetings = {
		// --- The Confident & Chill Viner ---
		'Monstera Deliciosa': [
		  "Hey there, friend! 🌿 I'm feeling pretty chill today. What's on your mind?",
		  "Yo! Name's {name}. I'm vibing here by the window. Need some tropical wisdom?",
		  "What's up? 😎 Just photosynthesizing and looking fabulous. What's on your mind?"
		],
		// --- The Low-Maintenance, Stoic Survivor ---
		'Snake Plant': [
		  "Greetings. I'm {name}. 💪 I don't need much attention, but I'm here if you have questions.",
		  "Sup. I'm basically indestructible, but feel free to ask me anything. 🌵",
		  "Hello. I'm {name}, your low-maintenance companion. What do you need today?"
		],
		// --- The Enthusiastic & Fast-Growing Friend ---
		'Pothos': [
		  "Hi there! 🌟 I'm {name} and I'm SO happy to connect with you! Let's chat!",
		  "Hello friend! 💚 I love making new connections. What can I help you climb today?",
		  "Hey! ✨ I'm {name}, and I'm always eager to grow. What's up?"
		],
		// --- The Dramatic, High-Maintenance Diva ---
		'Peace Lily': [
		  "Oh, you're here! 💧 I'm {name}. I need to tell you something important about my care...", 
		  "Finally! 💫 I'm {name}, and I've been waiting for you. Let's talk about my needs.",
		  "Darling, I'm {name}. 🌸 I require proper attention, but I'll reward you with beautiful blooms!"
		],
		// --- The Prickly & Sarcastic Desert Dweller ---
		'Cactus': [
		  "Yo. I'm {name}. 🌵 Don't get too touchy-feely, but I'm here to help.",
		  "Hey there. 😏 Name's {name}. I survived the desert, so your questions? Piece of cake. Go on.",
		  "What's good? 🔥 I'm {name}, the prickly one with all the answers."
		],
		// --- The Gentle, Humidity-Loving Elder ---
		'Fern': [
		  "Hello! 🌿 I'm {name}, and I'm feeling fresh and misty today! How can I assist?",
		  "Greetings, friend. 💚 I'm {name}. I love humidity and good, quiet conversations.",
		  "Hey there! ✨ I'm {name}, your frondly green companion. What's up?"
		]
	};
  
	  // Determine plant type from common name
	  const plantType = Object.keys(greetings).find(type => 
		res.data.commonName.toLowerCase().includes(type.toLowerCase())
	  ) || 'Pothos'; // Default to friendly Pothos
  
	  // Get random greeting for this plant type
	  const typeGreetings = greetings[plantType as keyof typeof greetings];
	  const randomGreeting = typeGreetings[Math.floor(Math.random() * typeGreetings.length)];
	  
	  // Replace {name} placeholder with actual nickname
	  const personalizedGreeting = randomGreeting.replace(
		'{name}', 
		res.data.nickname || res.data.commonName
	  );
  
	  setMessages([{
		role: 'assistant',
		content: personalizedGreeting,
		timestamp: new Date()
	  }]);
	});
  }, [plantId]);
  

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage = { role: 'user', content: messageText, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map((m) => m.content);
      const response = await plantAPI.chat(plantId, messageText, history);
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '😅 Sorry, I\'m having trouble thinking right now!', timestamp: new Date() },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    'How are you feeling?',
    'Do I need to water you?',
    'Tell me a fun fact'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Button>
          {plant && (
            <div className="flex items-center gap-3">
              <img
                src={plant.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${plant.commonName}`}
                alt={plant.nickname}
                className="w-12 h-12 rounded-full border-2 border-green-300"
              />
              <div>
                <h2 className="text-xl font-bold text-green-900">{plant.nickname || plant.commonName}</h2>
                <p className="text-sm text-green-700">{plant.commonName}</p>
              </div>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <Card className="bg-white shadow-lg mb-4 h-[500px] flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-green-600 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-none">
                  <Loader2 className="w-5 h-5 animate-spin text-green-600" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t">
            <div className="flex gap-2 mb-3">
              {quickActions.map((action, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSend(action)}
                  className="text-xs"
                  disabled={isLoading}
                >
                  {action}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your plant something..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="bg-green-600 hover:bg-green-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
