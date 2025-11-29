import React from 'react';
import { generatePalette } from '@atomic/tokens';

interface PaletteGeneratorProps {
    baseColor: string;
    label?: string;
}

export function PaletteGenerator({ baseColor, label = 'Generated Palette' }: PaletteGeneratorProps) {
    const palette = generatePalette(baseColor);

    return (
        <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                {label}
            </label>

            <div className="grid grid-cols-5 gap-3">
                {Object.entries(palette).map(([shade, color]) => (
                    <div key={shade} className="group flex flex-col items-center">
                        <div
                            className="w-full aspect-square rounded-xl shadow-lg border-4 border-white hover:scale-110 hover:shadow-2xl transition-all duration-300 cursor-pointer relative overflow-hidden"
                            style={{ backgroundColor: color }}
                            title={`${shade}: ${color}`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <span className="text-xs font-bold text-gray-600 mt-2">{shade}</span>
                        <span className="text-xs text-gray-400 font-mono">{color}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
