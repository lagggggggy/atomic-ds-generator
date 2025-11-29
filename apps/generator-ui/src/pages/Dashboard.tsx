import React, { useState, useEffect } from 'react';
import { Plus, Download, Loader2, CheckCircle2, AlertCircle, Sparkles, Palette, Zap } from 'lucide-react';
import { useBrands, useThemes } from '../hooks/useBrands';
import { useBrandStore, useTokenStore, useUIStore } from '../store';
import { useGenerationStore } from '../store/generationStore';
import { CreateBrandModal } from '../components/brands/CreateBrandModal';
import { BrandCard } from '../components/brands/BrandCard';
import { generatorService } from '../services/generatorService';
import { SUPPORTED_COMPONENTS } from '../constants';
import { ComponentType } from '@atomic/core';

export default function Dashboard() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedComponents, setSelectedComponents] = useState<ComponentType[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    // Stores
    const { activeBrandId, activeThemeId, getActiveBrand } = useBrandStore();
    const { tokens, setTokens } = useTokenStore();
    const { strategy } = useUIStore();
    const { addTask, updateTask, tasks } = useGenerationStore();

    // Queries
    const { data: brands, isLoading: brandsLoading } = useBrands();
    const { data: themes } = useThemes(activeBrandId);

    // Load active theme tokens
    useEffect(() => {
        if (themes && activeThemeId) {
            const activeTheme = themes.find((t) => t.id === activeThemeId);
            if (activeTheme) {
                setTokens(activeTheme.tokens);
            }
        }
    }, [themes, activeThemeId, setTokens]);

    const activeBrand = getActiveBrand();

    const handleGenerateAll = async () => {
        if (!activeBrand || !tokens) return;

        const components = selectedComponents.length > 0
            ? selectedComponents
            : SUPPORTED_COMPONENTS.map((c) => c.id);

        setIsGenerating(true);

        const taskId = addTask({
            brandId: activeBrand.id,
            brandName: activeBrand.name,
            components,
        });

        updateTask(taskId, { status: 'generating' });

        try {
            const blob = await generatorService.generateDesignSystem(
                {
                    components,
                    tokens,
                    strategy,
                    brandName: activeBrand.name,
                    includeDTCG: true,
                },
                (progress) => {
                    const percent = Math.round((progress.current / progress.total) * 100);
                    updateTask(taskId, { progress: percent });
                }
            );

            const url = URL.createObjectURL(blob);

            updateTask(taskId, {
                status: 'completed',
                progress: 100,
                completedAt: new Date(),
                downloadUrl: url,
            });

            await generatorService.downloadDesignSystem(blob, activeBrand.name);
        } catch (error) {
            console.error('Generation failed:', error);
            updateTask(taskId, {
                status: 'failed',
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        } finally {
            setIsGenerating(false);
        }
    };

    const toggleComponent = (componentId: ComponentType) => {
        setSelectedComponents((prev) =>
            prev.includes(componentId)
                ? prev.filter((c) => c !== componentId)
                : [...prev, componentId]
        );
    };

    const selectAll = () => {
        setSelectedComponents(SUPPORTED_COMPONENTS.map((c) => c.id));
    };

    const deselectAll = () => {
        setSelectedComponents([]);
    };

    if (brandsLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
                    <p className="text-sm text-gray-500">Loading your design systems...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            {/* Header */}
            <header className="glass border-b border-white/20 sticky top-0 z-40 backdrop-blur-2xl">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 gradient-animated rounded-2xl blur-xl opacity-75"></div>
                                <div className="relative p-3 gradient-primary rounded-2xl">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Atomic Design System
                                </h1>
                                <p className="text-sm text-gray-600 mt-1 font-medium">
                                    Generate production-ready design systems in seconds
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="group relative px-6 py-3 gradient-primary text-white rounded-xl font-semibold hover-lift glow transition-smooth overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <div className="relative flex items-center gap-2">
                                <Plus className="w-5 h-5" />
                                <span>New Brand</span>
                            </div>
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
                {/* Brands Section */}
                <section className="animate-fadeIn">
                    <div className="flex items-center gap-3 mb-6">
                        <Palette className="w-6 h-6 text-purple-600" />
                        <h2 className="text-2xl font-bold text-gray-900">Your Brands</h2>
                        <div className="flex-1 h-px bg-gradient-to-r from-purple-200 to-transparent"></div>
                    </div>

                    {brands && brands.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {brands.map((brand, index) => (
                                <div
                                    key={brand.id}
                                    className="animate-fadeIn"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <BrandCard brand={brand} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="glass rounded-3xl p-12 text-center border-2 border-dashed border-purple-200 hover-lift">
                            <div className="inline-flex p-4 gradient-primary rounded-2xl mb-4">
                                <Palette className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No brands yet</h3>
                            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                Create your first brand to start generating beautiful, production-ready design systems
                            </p>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-xl font-semibold hover-lift glow"
                            >
                                <Plus className="w-5 h-5" />
                                Create Your First Brand
                            </button>
                        </div>
                    )}
                </section>

                {/* Generation Section */}
                {activeBrand && tokens && (
                    <section className="glass rounded-3xl p-8 border border-white/20 hover-lift animate-fadeIn">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-3 gradient-secondary rounded-xl">
                                    <Zap className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Generate Design System
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Active: <span className="font-semibold text-purple-600">{activeBrand.name}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={selectAll}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white/50 rounded-lg transition-smooth"
                                >
                                    Select All
                                </button>
                                <button
                                    onClick={deselectAll}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white/50 rounded-lg transition-smooth"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>

                        {/* Component Selection */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                    Select Components
                                </h3>
                                <span className="text-sm font-medium text-purple-600">
                                    {selectedComponents.length}/{SUPPORTED_COMPONENTS.length} selected
                                </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                {SUPPORTED_COMPONENTS.map((comp) => {
                                    const isSelected = selectedComponents.includes(comp.id);
                                    return (
                                        <button
                                            key={comp.id}
                                            onClick={() => toggleComponent(comp.id)}
                                            className={`group relative px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${isSelected
                                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                                                    : 'bg-white/50 text-gray-700 hover:bg-white hover:scale-105 hover:shadow-md'
                                                }`}
                                        >
                                            {isSelected && (
                                                <div className="absolute inset-0 bg-white/20 rounded-xl animate-pulse-glow"></div>
                                            )}
                                            <span className="relative">{comp.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Generate Button */}
                        <button
                            onClick={handleGenerateAll}
                            disabled={isGenerating || selectedComponents.length === 0}
                            className="group relative w-full px-8 py-5 gradient-animated text-white rounded-2xl font-bold text-lg hover-lift glow disabled:opacity-50 disabled:cursor-not-allowed transition-smooth overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                            <div className="relative flex items-center justify-center gap-3">
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                        <span>Generating Magic...</span>
                                    </>
                                ) : (
                                    <>
                                        <Download className="w-6 h-6" />
                                        <span>
                                            Generate & Download ({selectedComponents.length || SUPPORTED_COMPONENTS.length} components)
                                        </span>
                                        <Sparkles className="w-5 h-5" />
                                    </>
                                )}
                            </div>
                        </button>
                    </section>
                )}

                {/* Recent Tasks */}
                {tasks.length > 0 && (
                    <section className="animate-fadeIn">
                        <div className="flex items-center gap-3 mb-6">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                            <h2 className="text-2xl font-bold text-gray-900">Recent Generations</h2>
                            <div className="flex-1 h-px bg-gradient-to-r from-green-200 to-transparent"></div>
                        </div>
                        <div className="space-y-4">
                            {tasks.slice(0, 5).map((task, index) => (
                                <div
                                    key={task.id}
                                    className="glass rounded-2xl p-6 border border-white/20 hover-lift transition-smooth"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-3 rounded-xl ${task.status === 'completed' ? 'bg-green-100' :
                                                    task.status === 'generating' ? 'bg-blue-100' :
                                                        'bg-red-100'
                                                }`}>
                                                {task.status === 'completed' && (
                                                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                                                )}
                                                {task.status === 'generating' && (
                                                    <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                                                )}
                                                {task.status === 'failed' && (
                                                    <AlertCircle className="w-6 h-6 text-red-600" />
                                                )}
                                            </div>

                                            <div>
                                                <p className="font-bold text-gray-900 text-lg">{task.brandName}</p>
                                                <p className="text-sm text-gray-600">
                                                    {task.components.length} components •
                                                    <span className={`ml-1 font-medium ${task.status === 'completed' ? 'text-green-600' :
                                                            task.status === 'generating' ? 'text-blue-600' :
                                                                'text-red-600'
                                                        }`}>
                                                        {task.status}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>

                                        {task.status === 'completed' && task.downloadUrl && (
                                            <a
                                                href={task.downloadUrl}
                                                download
                                                className="flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-xl font-semibold hover-lift glow"
                                            >
                                                <Download className="w-5 h-5" />
                                                Download
                                            </a>
                                        )}

                                        {task.status === 'generating' && (
                                            <div className="flex items-center gap-3">
                                                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full gradient-primary transition-all duration-300"
                                                        style={{ width: `${task.progress}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-bold text-gray-700">{task.progress}%</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Create Brand Modal */}
            <CreateBrandModal open={showCreateModal} onClose={() => setShowCreateModal(false)} />

            <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
        </div>
    );
}
