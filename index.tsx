import { useState } from 'react';
import { RefreshCw, Copy, Check } from 'lucide-react';

export default function ColorPaletteGenerator() {
  const generateColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  };

  const generatePalette = () => {
    return Array.from({ length: 5 }, generateColor);
  };

  const [palette, setPalette] = useState<string[]>(generatePalette());
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = () => {
    setPalette(generatePalette());
    setCopiedIndex(null);
  };

  const handleCopy = (color: string, index: number) => {
    navigator.clipboard.writeText(color);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getLuminance = (hex: string) => {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return lum > 128;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Color Palette Generator</h1>
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              Generate
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {palette.map((color, index) => {
              const isLight = getLuminance(color);
              return (
                <div
                  key={index}
                  className="relative group rounded-lg overflow-hidden shadow-md transition-transform hover:scale-105"
                  style={{ backgroundColor: color, height: '200px' }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      className={`text-lg font-mono font-semibold mb-2 ${
                        isLight ? 'text-gray-800' : 'text-white'
                      }`}
                    >
                      {color.toUpperCase()}
                    </span>
                    <button
                      onClick={() => handleCopy(color, index)}
                      className={`flex items-center gap-1 px-3 py-2 rounded ${
                        isLight
                          ? 'bg-gray-800 text-white hover:bg-gray-700'
                          : 'bg-white text-gray-800 hover:bg-gray-100'
                      } transition-colors`}
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-sm">
              <strong>Tip:</strong> Click the "Generate" button to create a new random palette, 
              or click "Copy" on any color to copy its hex code to your clipboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
