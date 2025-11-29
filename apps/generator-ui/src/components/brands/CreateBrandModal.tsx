import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { ColorPicker } from '../tokens/ColorPicker';
import { PaletteGenerator } from '../tokens/PaletteGenerator';
import { useCreateBrand } from '../../hooks/useBrands';

interface CreateBrandModalProps {
    open: boolean;
    onClose: () => void;
}

export function CreateBrandModal({ open, onClose }: CreateBrandModalProps) {
    const [brandName, setBrandName] = useState('');
    const [description, setDescription] = useState('');
    const [primaryColor, setPrimaryColor] = useState('#6366f1');
    const [secondaryColor, setSecondaryColor] = useState('#8b5cf6');

    const createBrand = useCreateBrand();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await createBrand.mutateAsync({
                name: brandName,
                description,
                primaryColor,
            });

            // Reset and close
            setBrandName('');
            setDescription('');
            setPrimaryColor('#6366f1');
            setSecondaryColor('#8b5cf6');
            onClose();
        } catch (error) {
            console.error('Failed to create brand:', error);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="glass rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-white/20">
                {/* Header */}
                <div className="relative p-8 border-b border-white/20">
                    <div className="absolute inset-0 gradient-animated opacity-10 rounded-t-3xl"></div>
                    <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 gradient-primary rounded-2xl">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Create New Brand
                                </h2>
                                <p className="text-sm text-gray-600 mt-1">
                                    Generate a complete design system from your brand colors
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-xl transition-smooth"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Brand Name */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                            Brand Name *
                        </label>
                        <input
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder="e.g., Tech Startup, E-commerce Brand"
                            required
                            className="w-full px-5 py-4 bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth text-lg font-medium"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                            Description
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Brief description of your brand..."
                            rows={3}
                            className="w-full px-5 py-4 bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth resize-none"
                        />
                    </div>

                    {/* Primary Color */}
                    <div className="glass rounded-2xl p-6 border border-white/20">
                        <ColorPicker
                            label="Primary Brand Color *"
                            color={primaryColor}
                            onChange={setPrimaryColor}
                        />
                    </div>

                    {/* Palette Preview */}
                    <div className="glass rounded-2xl p-6 border border-white/20">
                        <PaletteGenerator
                            baseColor={primaryColor}
                            label="✨ Auto-Generated Color Palette (50-900)"
                        />
                    </div>

                    {/* Secondary Color (Optional) */}
                    <div className="glass rounded-2xl p-6 border border-white/20">
                        <ColorPicker
                            label="Secondary Color (Optional)"
                            color={secondaryColor}
                            onChange={setSecondaryColor}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-4 pt-6 border-t border-white/20">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 text-gray-700 font-semibold hover:bg-white/50 rounded-xl transition-smooth"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={createBrand.isPending || !brandName}
                            className="group relative px-8 py-3 gradient-primary text-white rounded-xl font-bold hover-lift glow disabled:opacity-50 disabled:cursor-not-allowed transition-smooth overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <div className="relative flex items-center gap-2">
                                <Plus className="w-5 h-5" />
                                {createBrand.isPending ? 'Creating...' : 'Create Brand'}
                                <Sparkles className="w-4 h-4" />
                            </div>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
