import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Pipette } from 'lucide-react';

interface ColorPickerProps {
    color: string;
    onChange: (color: string) => void;
    label: string;
    showInput?: boolean;
}

export function ColorPicker({ color, onChange, label, showInput = true }: ColorPickerProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                {label}
            </label>

            <div className="relative">
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="group flex items-center gap-4 w-full px-5 py-4 bg-white/50 border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-lg transition-smooth"
                >
                    <div className="relative">
                        <div
                            className="w-12 h-12 rounded-xl border-4 border-white shadow-lg group-hover:scale-110 transition-transform"
                            style={{ backgroundColor: color }}
                        />
                        <div className="absolute -bottom-1 -right-1 p-1 bg-white rounded-full shadow-md">
                            <Pipette className="w-3 h-3 text-purple-600" />
                        </div>
                    </div>
                    <div className="flex-1 text-left">
                        <span className="block text-xs text-gray-500 font-medium">Selected Color</span>
                        <span className="block text-lg font-bold font-mono text-gray-900">{color.toUpperCase()}</span>
                    </div>
                </button>

                {isOpen && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setIsOpen(false)}
                        />
                        <div className="absolute z-20 mt-3 p-4 glass rounded-2xl shadow-2xl border border-white/20 animate-fadeIn">
                            <HexColorPicker color={color} onChange={onChange} />
                            {showInput && (
                                <input
                                    type="text"
                                    value={color}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                                            onChange(value);
                                        }
                                    }}
                                    className="mt-4 w-full px-4 py-3 text-sm font-mono font-bold bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth"
                                    placeholder="#000000"
                                />
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
