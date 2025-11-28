'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import {
	ArrowRight,
	Sparkles,
	Camera,
	Droplets,
	MessageCircle,
	Bell,
	TrendingUp,
	Heart,
	CheckCircle,
	Star,
	LogIn,
	UserPlus
} from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
	const router = useRouter();

	return (
		<div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-hidden">
			{/* Animated Background Circles */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
				<div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
				<div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
			</div>

			<div className="relative">
				{/* Header Navigation */}
				<nav className="container mx-auto px-4 py-6">
					<div className="flex justify-between items-center">
						<div className="flex items-center gap-2">
							<div className="flex items-center gap-2">
								<Image
									src="/plantpal_logo.png"
									alt=""
									width={70}
									height={70}
									priority
								/>
								<span className="text-2xl font-bold text-green-900">PlantPal AI</span>
							</div>
						</div>

						{/* Login/Signup Buttons */}
						<div className="flex items-center gap-3">
							<Button
								onClick={() => router.push('/dashboard')}
								variant="ghost"
								className="text-green-700 hover:bg-green-50 flex items-center gap-2"
							>
								<LogIn className="w-4 h-4" />
								<span className="hidden sm:inline">Login</span>
							</Button>
							<Button
								onClick={() => router.push('/dashboard')}
								className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
							>
								<UserPlus className="w-4 h-4" />
								Sign Up Free
							</Button>
						</div>
					</div>
				</nav>

				{/* Hero Section */}
				<div className="container mx-auto px-4 py-12 md:py-20">
					<div className="text-center max-w-5xl mx-auto mb-20">
						<div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6 animate-fade-in">
							<Sparkles className="w-4 h-4" />
							<span className="text-sm font-medium">Powered by Advanced AI Technology</span>
						</div>

						<h1 className="text-5xl md:text-7xl font-extrabold text-green-900 mb-6 leading-tight animate-slide-up">
							Your Plants Deserve a
							<span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
								Personal AI Assistant
							</span>
						</h1>

						<p className="text-xl md:text-2xl text-gray-700 mb-4 animate-slide-up animation-delay-200">
							Transform plant care with AI-powered personalities
						</p>

						<p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto animate-slide-up animation-delay-400">
							Every plant gets a unique voice, personalized care plans, and proactive reminders.
							Chat with your plants, never miss a watering, and watch them thrive.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-600">
							<Button
								onClick={() => router.push('/dashboard')}
								className="bg-green-600 hover:bg-green-700 text-white px-10 py-7 text-lg rounded-2xl shadow-2xl hover:shadow-green-300 transition-all transform hover:scale-105"
							>
								Start Growing for Free
								<ArrowRight className="ml-2 w-5 h-5" />
							</Button>

							<Button
								variant="outline"
								className="border-2 border-green-600 text-green-700 hover:bg-green-50 px-10 py-7 text-lg rounded-2xl"
								onClick={() => {
									document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
								}}
							>
								See How It Works
							</Button>
						</div>

						{/* Stats Bar */}
						<div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in animation-delay-800">
							<div className="text-center">
								<div className="text-3xl font-bold text-green-600">10K+</div>
								<div className="text-sm text-gray-600 mt-1">Happy Plants</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-green-600">95%</div>
								<div className="text-sm text-gray-600 mt-1">Success Rate</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-green-600">24/7</div>
								<div className="text-sm text-gray-600 mt-1">AI Support</div>
							</div>
						</div>
					</div>

					{/* Features Grid */}
					<div id="features" className="grid md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
						{[
							{
								icon: <Camera className="w-8 h-8 text-green-600" />,
								title: "AI Plant Identification",
								description: "Upload a photo and let our AI instantly identify your plant species with 95% accuracy."
							},
							{
								icon: <Droplets className="w-8 h-8 text-blue-600" />,
								title: "Smart Care Plans",
								description: "Get personalized watering schedules tailored to your plant's needs, pot size, and environment."
							},
							{
								icon: <MessageCircle className="w-8 h-8 text-purple-600" />,
								title: "Chat with Your Plants",
								description: "Each plant has a unique AI personality. Ask questions, get advice, and have fun conversations!"
							},
							{
								icon: <Bell className="w-8 h-8 text-orange-600" />,
								title: "Proactive Reminders",
								description: "Never forget to water again. Your plants will remind you when they need attention."
							},
							{
								icon: <TrendingUp className="w-8 h-8 text-emerald-600" />,
								title: "Growth Tracking",
								description: "Monitor your plant's health over time with visual progress charts and care history."
							},
							{
								icon: <Heart className="w-8 h-8 text-red-600" />,
								title: "Plant Health Score",
								description: "See real-time health metrics and get instant alerts when your plants need care."
							}
						].map((feature, idx) => (
							<Card
								key={idx}
								className="p-8 bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0 hover:-translate-y-2 group animate-fade-in"
								style={{ animationDelay: `${idx * 100}ms` }}
							>
								<div className="mb-5 transform group-hover:scale-110 transition-transform">
									{feature.icon}
								</div>
								<h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
								<p className="text-gray-600 leading-relaxed">{feature.description}</p>
							</Card>
						))}
					</div>

					{/* How It Works Section */}
					<div className="max-w-5xl mx-auto mb-20">
						<h2 className="text-4xl font-bold text-center text-green-900 mb-12">
							How PlantPal Works
						</h2>
						<div className="grid md:grid-cols-3 gap-8">
							{[
								{
									step: "1",
									title: "Take a Photo",
									description: "Upload a picture of your plant or select from our database",
									emoji: "📸"
								},
								{
									step: "2",
									title: "Meet Your Plant AI",
									description: "Get a unique personality and personalized care schedule",
									emoji: "🤖"
								},
								{
									step: "3",
									title: "Never Miss a Day",
									description: "Chat, get reminders, and watch your plants thrive",
									emoji: "🌱"
								}
							].map((item, idx) => (
								<div key={idx} className="text-center relative z-0">
									<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-600 text-white text-2xl font-bold mb-6 shadow-lg">
										{item.step}
									</div>
									{idx < 2 && (
										<div className="hidden md:block absolute top-8 left-1/2 w-full h-1 bg-green-200 -z-20"></div>
									)}
									<div className="text-5xl mb-4">{item.emoji}</div>
									<h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
									<p className="text-gray-600">{item.description}</p>
								</div>
							))}
						</div>
					</div>

					{/* Testimonials */}
					<div className="max-w-6xl mx-auto mb-20">
						<h2 className="text-4xl font-bold text-center text-green-900 mb-12">
							Loved by Plant Parents Everywhere
						</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{[
								{
									quote: "PlantPal AI has been a game-changer! My plants have never looked better, and it's so much fun chatting with them.",
									name: "Sarah M.",
									role: "Plant Parent since 2023",
									rating: 5
								},
								{
									quote: "I used to kill every plant I touched. Now my home is a jungle! The AI reminders are lifesavers.",
									name: "Mike T.",
									role: "Former Plant Killer",
									rating: 5
								}
							].map((testimonial, idx) => (
								<Card key={idx} className="p-8 bg-white shadow-lg border-0">
									<div className="flex gap-1 mb-4">
										{[...Array(testimonial.rating)].map((_, i) => (
											<Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
										))}
									</div>
									<p className="text-gray-700 text-lg italic mb-6">"{testimonial.quote}"</p>
									<div className="flex items-center gap-4">
										<div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-2xl">
											🌱
										</div>
										<div>
											<p className="font-semibold text-gray-900">{testimonial.name}</p>
											<p className="text-sm text-gray-600">{testimonial.role}</p>
										</div>
									</div>
								</Card>
							))}
						</div>
					</div>

					{/* Final CTA */}
					<div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 md:p-16 text-center max-w-5xl mx-auto shadow-2xl">
						<h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
							Ready to Transform Your Plant Care?
						</h2>
						<p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
							Join thousands of happy plant parents using AI to keep their plants thriving.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button
								onClick={() => router.push('/dashboard')}
								className="bg-white text-green-600 hover:bg-gray-100 px-10 py-7 text-lg rounded-2xl shadow-xl transform hover:scale-105 transition-all"
							>
								Get Started Free
								<ArrowRight className="ml-2 w-5 h-5" />
							</Button>
						</div>
						<div className="flex items-center justify-center gap-6 mt-8 text-green-100">
							<div className="flex items-center gap-2">
								<CheckCircle className="w-5 h-5" />
								<span>No credit card required</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle className="w-5 h-5" />
								<span>Free forever</span>
							</div>
						</div>
					</div>

					{/* Footer */}
					<footer className="mt-20 pt-12 border-t border-green-200 text-center">
						<p className="text-gray-600">
							© 2025 PlantPal AI. Made with 🌿 and ❤️ for plant lovers everywhere.
						</p>
					</footer>
				</div>
			</div>
		</div>
	);
}
