'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Droplets, Sun, ThermometerSun, Loader2, AlertCircle, Search, Plus, Trash2 } from 'lucide-react';
import { plantAPI } from '@/lib/api';
import { toast } from 'sonner';
import Image from 'next/image';

interface EnhancedDashboardProps {
	onSelectPlant: (plantId: number) => void;
	onAddPlant: () => void;
}

export default function EnhancedDashboard({ onSelectPlant, onAddPlant }: EnhancedDashboardProps) {
	const [plants, setPlants] = useState<any[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState('');
	const [deletingPlantId, setDeletingPlantId] = useState<number | null>(null);

	const fetchPlants = async () => {
		setIsLoading(true);
		setError(null);
		try {
			const response = await plantAPI.getAllPlants('demo-user');
			setPlants(response.data);

			if (response.data.length > 0) {
				toast.success(`Loaded ${response.data.length} plant${response.data.length > 1 ? 's' : ''}`, {
					duration: 2000,
				});
			}
		} catch (error: any) {
			console.error('Failed to fetch plants:', error);
			setError('Failed to load plants. Make sure the backend is running!');
			toast.error('Failed to load plants', {
				description: 'Make sure the backend is running',
			});
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchPlants();
	}, []);

	const handleDeletePlant = async (plantId: number, plantName: string, event: React.MouseEvent) => {
		event.stopPropagation();

		// Custom confirmation toast with actions
		toast.warning(`Delete ${plantName}?`, {
			description: 'This action cannot be undone',
			duration: 5000,
			action: {
				label: 'Delete',
				onClick: async () => {
					setDeletingPlantId(plantId);

					try {
						await plantAPI.deletePlant(plantId);

						// Remove from local state
						setPlants(plants.filter(p => p.id !== plantId));

						// Success toast
						toast.success(`${plantName} deleted successfully`, {
							description: 'Your plant has been removed',
							icon: '🗑️',
						});

					} catch (error: any) {
						console.error('Failed to delete plant:', error);
						toast.error('Failed to delete plant', {
							description: 'Please try again',
						});
					} finally {
						setDeletingPlantId(null);
					}
				},
			},
			cancel: {
				label: 'Cancel',
				onClick: () => toast.info('Deletion cancelled'),
			},
		});
	};

	const filteredPlants = plants.filter(plant =>
		plant.nickname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
		plant.commonName?.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const getNextWateringDisplay = (plant: any) => {
		if (!plant.wateringFrequencyDays) return 'Not set';
		const days = plant.wateringFrequencyDays;
		return days === 1 ? 'Tomorrow' : `${days} days`;
	};

	const getWaterLevelColor = (days: number) => {
		if (days <= 2) return 'text-red-500';
		if (days <= 5) return 'text-yellow-500';
		return 'text-green-500';
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
			<div className="container mx-auto px-4 py-8">
				{/* Header */}
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
					<div className="flex items-center gap-3">
						<Image
							src="/plantpal_logo.png"
							alt=""
							width={70}
							height={70}
							priority
						/>
						<div>
							<h1 className="text-3xl md:text-4xl font-extrabold text-green-900">PlantPal AI</h1>

						</div>
					</div>
					<Button
						onClick={onAddPlant}
						className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
						disabled={isLoading}
					>
						<Plus className="w-4 h-4" />
						Add Plant
					</Button>
				</div>


				{/* Search Bar */}
				<div className="mb-6">
					<div className="relative max-w-md">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
						<Input
							type="text"
							placeholder="Search your plants..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-10 bg-white"
						/>
					</div>
				</div>

				{/* Error Message */}
				{error && (
					<Card className="p-4 mb-6 bg-red-50 border-red-200">
						<div className="flex items-start gap-3">
							<AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
							<div className="flex-1">
								<p className="text-red-900 font-medium">{error}</p>
								<p className="text-red-700 text-sm mt-1">
									Backend: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}
								</p>
								<Button
									onClick={fetchPlants}
									variant="outline"
									className="mt-3 border-red-300 text-red-700 hover:bg-red-100"
									size="sm"
								>
									Retry
								</Button>
							</div>
						</div>
					</Card>
				)}

				{/* Loading State */}
				{isLoading && (
					<div className="text-center py-12">
						<Loader2 className="w-8 h-8 animate-spin mx-auto text-green-600 mb-4" />
						<p className="text-gray-600">Loading your plants...</p>
					</div>
				)}

				{/* Plants Grid */}
				{!isLoading && filteredPlants.length > 0 && (
					<div>
						<h2 className="text-2xl font-bold text-gray-900 mb-4">My Plants ({filteredPlants.length})</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{filteredPlants.map((plant) => (
								<Card
									key={plant.id}
									className="cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden group bg-white relative"
									onClick={() => onSelectPlant(plant.id)}
								>
									{/* Delete Button */}
									<Button
										variant="destructive"
										size="sm"
										className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
										onClick={(e) => handleDeletePlant(plant.id, plant.nickname || plant.commonName, e)}
										disabled={deletingPlantId === plant.id}
									>
										{deletingPlantId === plant.id ? (
											<Loader2 className="w-4 h-4 animate-spin" />
										) : (
											<Trash2 className="w-4 h-4" />
										)}
									</Button>

									{/* Plant Avatar */}
									<div className="bg-gradient-to-br from-green-100 to-emerald-100 p-6 flex items-center justify-center h-40 group-hover:scale-105 transition-transform">
										<img
											src={plant.avatarUrl || `https://source.unsplash.com/400x400/?${plant.commonName},plant,houseplant`}
											alt={plant.nickname}
											className="w-28 h-28 rounded-lg object-cover shadow-md"
										/>
									</div>

									{/* Plant Info */}
									<div className="p-5">
										<h3 className="text-xl font-bold text-gray-900 mb-1">
											{plant.nickname || plant.commonName}
										</h3>
										<p className="text-sm text-gray-600 mb-4">{plant.commonName}</p>

										{/* Status Indicators */}
										<div className="space-y-3">
											<div className="flex items-center justify-between text-sm">
												<div className="flex items-center gap-2">
													<Droplets className={`w-4 h-4 ${getWaterLevelColor(plant.wateringFrequencyDays || 7)}`} />
													<span className="text-gray-700">Next water:</span>
												</div>
												<span className="font-medium">{getNextWateringDisplay(plant)}</span>
											</div>

											<div className="flex items-center justify-between text-sm">
												<div className="flex items-center gap-2">
													<Sun className="w-4 h-4 text-yellow-500" />
													<span className="text-gray-700">Light:</span>
												</div>
												<span className="font-medium capitalize">
													{plant.lightCondition?.replace('-', ' ') || 'Not set'}
												</span>
											</div>

											<div className="flex items-center justify-between text-sm">
												<div className="flex items-center gap-2">
													<ThermometerSun className="w-4 h-4 text-orange-500" />
													<span className="text-gray-700">Status:</span>
												</div>
												<span className="font-medium text-green-600">Thriving</span>
											</div>
										</div>

										{/* Chat Button */}
										<Button
											className="w-full mt-4 bg-green-600 hover:bg-green-700 group-hover:bg-green-700"
											onClick={(e) => {
												e.stopPropagation();
												onSelectPlant(plant.id);
											}}
										>
											💬 Chat with {plant.nickname || plant.commonName}
										</Button>
									</div>
								</Card>
							))}
						</div>
					</div>
				)}

				{/* Empty State */}
				{!isLoading && filteredPlants.length === 0 && !error && (
					<Card className="p-12 text-center bg-white">
						<div className="text-6xl mb-4">🌱</div>
						<h3 className="text-2xl font-bold text-gray-900 mb-2">
							{searchQuery ? 'No plants found' : 'No plants yet'}
						</h3>
						<p className="text-gray-600 mb-6">
							{searchQuery
								? 'Try a different search term'
								: 'Add your first plant to get started with PlantPal AI!'}
						</p>
						{!searchQuery && (
							<Button
								onClick={onAddPlant}
								className="bg-green-600 hover:bg-green-700"
							>
								<Plus className="w-4 h-4 mr-2" />
								Add Your First Plant
							</Button>
						)}
					</Card>
				)}
			</div>
		</div>
	);
}
