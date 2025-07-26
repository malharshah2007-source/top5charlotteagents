import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accessibility, Type, ZoomIn, ZoomOut, Eye, EyeOff, Palette } from "lucide-react";

export function AccessibilityTools() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const adjustFontSize = (increment: number) => {
    const newSize = Math.max(75, Math.min(150, fontSize + increment));
    setFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize}%`;
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    if (!highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  const toggleReducedMotion = () => {
    setReducedMotion(!reducedMotion);
    if (!reducedMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  };

  const resetAll = () => {
    setFontSize(100);
    setHighContrast(false);
    setReducedMotion(false);
    document.documentElement.style.fontSize = '100%';
    document.documentElement.classList.remove('high-contrast', 'reduce-motion');
  };

  return (
    <>
      {/* Accessibility Button */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-navy-900 text-white hover:bg-navy-800 p-3 rounded-full shadow-lg"
          aria-label="Open accessibility tools"
          title="Accessibility Tools"
        >
          <Accessibility className="w-5 h-5" />
        </Button>
      </div>

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="fixed left-4 top-1/2 transform -translate-y-1/2 translate-x-16 z-50">
          <Card className="w-64 border-2 border-navy-900 shadow-2xl">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-navy-900 flex items-center">
                  <Accessibility className="w-5 h-5 mr-2" />
                  Accessibility
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                  aria-label="Close accessibility tools"
                >
                  ✕
                </Button>
              </div>

              <div className="space-y-4">
                {/* Font Size Controls */}
                <div>
                  <label className="text-sm font-medium text-navy-900 mb-2 block">
                    Font Size ({fontSize}%)
                  </label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => adjustFontSize(-25)}
                      disabled={fontSize <= 75}
                      aria-label="Decrease font size"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => adjustFontSize(25)}
                      disabled={fontSize >= 150}
                      aria-label="Increase font size"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* High Contrast Toggle */}
                <div>
                  <Button
                    variant={highContrast ? "default" : "outline"}
                    onClick={toggleHighContrast}
                    className="w-full justify-start"
                    aria-pressed={highContrast}
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    High Contrast
                  </Button>
                </div>

                {/* Reduced Motion Toggle */}
                <div>
                  <Button
                    variant={reducedMotion ? "default" : "outline"}
                    onClick={toggleReducedMotion}
                    className="w-full justify-start"
                    aria-pressed={reducedMotion}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Reduce Motion
                  </Button>
                </div>

                {/* Reset Button */}
                <div className="pt-2 border-t">
                  <Button
                    variant="outline"
                    onClick={resetAll}
                    className="w-full text-sm"
                  >
                    Reset All Settings
                  </Button>
                </div>

                <div className="text-xs text-gray-600 pt-2">
                  <p>Use these tools to improve your browsing experience. Changes are saved locally.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}