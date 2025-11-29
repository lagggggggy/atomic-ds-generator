import React from 'react';
import { Palette, Calendar, Edit2, Trash2, Check } from 'lucide-react';
import { Brand } from '../../types/brand';
import { useBrandStore } from '../../store';

interface BrandCardProps {
    brand: Brand;
    onEdit?: () => void;
    onDelete?: () => void;
}

export function BrandCard({ brand, onEdit, onDelete }: BrandCardProps) {
    const { activeBrandId, setActiveBrand } = useBrandStore();
    const isActive = activeBrandId === brand.id;

    return (
        <div
            className={`group relative glass rounded-2xl p-6 transition-all duration-300 cursor-pointer hover-lift ${isActive
                    ? 'ring-2 ring-purple-500 ring-offset-2 shadow-2xl scale-105'
                    : 'hover:shadow-xl'
                }`}
            onClick={() => setActiveBrand(brand.id)}
        >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Active Badge */}
            {isActive && (
                <div className="absolute -top-2 -right-2 px-3 py-1 gradient-primary text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1 animate-pulse-glow">
                    <Check className="w-3 h-3" />
                    Active
                </div>
            )}

            {/* Content */}
            <div className="relative space-y-4">
                <div className="flex items-start gap-4">
                    <div className="relative">
                        <div className="absolute inset-0 gradient-animated rounded-xl blur-md opacity-75"></div>
                        <div className="relative p-3 gradient-primary rounded-xl">
                            <Palette className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 truncate group-hover:text-purple-600 transition-colors">
                            {brand.name}
                        </h3>
                        {brand.description && (
                            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                {brand.description}
                            </p>
                        )}
                    </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Created {new Date(brand.createdAt).toLocaleDateString()}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-200/50">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onEdit?.();
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white/50 hover:bg-white rounded-lg transition-smooth"
                    >
                        <Edit2 className="w-4 h-4" />
                        Edit
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete?.();
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-smooth"
                    >
                        <Trash2 className="w-4 h-4" />
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
