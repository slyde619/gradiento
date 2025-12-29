import { useState, useMemo } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";

const defaultConfig = {
  color1: "#8b5cf6",
  color2: "#06b6d4",
  color3: "#ec4899",
  useThirdColor: false,
  angle: 135,
  gradientType: "linear",
  borderWidth: 2,
  borderRadius: 16,
  animated: false,
  glow: false,
  glowIntensity: 30,
};

export default function GradientBorderCustomizer() {
  const [config, setConfig] = useState(defaultConfig);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState("");

  const updateConfig = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const resetConfig = () => {
    setConfig(defaultConfig);
    showToast("Reset to defaults");
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2000);
  };

  const gradientString = useMemo(() => {
    const colors = config.useThirdColor
      ? `${config.color1}, ${config.color2}, ${config.color3}`
      : `${config.color1}, ${config.color2}`;

    switch (config.gradientType) {
      case "conic":
        return `conic-gradient(from ${config.angle}deg, ${colors})`;
      case "radial":
        return `radial-gradient(circle, ${colors})`;
      default:
        return `linear-gradient(${config.angle}deg, ${colors})`;
    }
  }, [config]);

  const animationStyles = config.animated
    ? `
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}`
    : "";

  const cssCode = useMemo(() => {
    const glowShadow = config.glow
      ? `\n  box-shadow: 0 0 ${config.glowIntensity}px ${config.color1}40;`
      : "";

    const animationPart = config.animated
      ? `\n  background-size: 300% 300%;
  animation: gradient-shift 4s ease infinite;`
      : "";

    return `.gradient-border-card {
  position: relative;
  background: hsl(225 20% 9%);
  border-radius: ${config.borderRadius}px;${glowShadow}
}

.gradient-border-card::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: ${config.borderWidth}px;
  border-radius: inherit;
  background: ${gradientString};${animationPart}
  -webkit-mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}${animationStyles}`;
  }, [config, gradientString, animationStyles]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(cssCode);
    setCopied(true);
    showToast("CSS copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const previewCardStyle = useMemo(() => {
    const base = {
      position: "relative",
      background: "hsl(225 20% 9%)",
      borderRadius: `${config.borderRadius}px`,
      padding: "2rem",
    };

    if (config.glow) {
      base.boxShadow = `0 0 ${config.glowIntensity}px ${config.color1}40`;
    }

    return base;
  }, [config]);

  const previewBeforeStyle = useMemo(() => {
    const base = {
      content: '""',
      position: "absolute",
      inset: 0,
      padding: `${config.borderWidth}px`,
      borderRadius: "inherit",
      background: gradientString,
      WebkitMask:
        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
      WebkitMaskComposite: "xor",
      maskComposite: "exclude",
      pointerEvents: "none",
    };

    if (config.animated) {
      base.backgroundSize = "300% 300%";
      base.animation = "gradient-shift 4s ease infinite";
    }

    return base;
  }, [config, gradientString]);

  return (
    <div className="min-h-screen rounded-xl bg-slate-950 text-white p-8">
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>

      {toast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Gradient Border Customizer
          </h1>
          <p className="text-slate-400">
            Create stunning gradient borders with CSS
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls Panel */}
          <div className="space-y-6 p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Customize</h3>
              <button
                onClick={resetConfig}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>

            {/* Colors */}
            <div className="space-y-4">
              <label className="text-slate-400 text-sm uppercase tracking-wide">
                Colors
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="color1" className="text-sm block">
                    Color 1
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="w-10 h-10 rounded-lg border border-slate-700 cursor-pointer relative overflow-hidden"
                      style={{ background: config.color1 }}
                    >
                      <input
                        type="color"
                        id="color1"
                        value={config.color1}
                        onChange={(e) => updateConfig("color1", e.target.value)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <input
                      type="text"
                      value={config.color1}
                      onChange={(e) => updateConfig("color1", e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="color2" className="text-sm block">
                    Color 2
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="w-10 h-10 rounded-lg border border-slate-700 cursor-pointer relative overflow-hidden"
                      style={{ background: config.color2 }}
                    >
                      <input
                        type="color"
                        id="color2"
                        value={config.color2}
                        onChange={(e) => updateConfig("color2", e.target.value)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <input
                      type="text"
                      value={config.color2}
                      onChange={(e) => updateConfig("color2", e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Third Color Toggle */}
              <div className="flex items-center justify-between pt-2">
                <label htmlFor="thirdColor" className="text-sm">
                  Use third color
                </label>
                <button
                  id="thirdColor"
                  onClick={() =>
                    updateConfig("useThirdColor", !config.useThirdColor)
                  }
                  className={`w-11 h-6 rounded-full transition-colors ${
                    config.useThirdColor ? "bg-blue-600" : "bg-slate-700"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      config.useThirdColor ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              {config.useThirdColor && (
                <div className="space-y-2 animate-fade-in">
                  <label htmlFor="color3" className="text-sm block">
                    Color 3
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="w-10 h-10 rounded-lg border border-slate-700 cursor-pointer relative overflow-hidden"
                      style={{ background: config.color3 }}
                    >
                      <input
                        type="color"
                        id="color3"
                        value={config.color3}
                        onChange={(e) => updateConfig("color3", e.target.value)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <input
                      type="text"
                      value={config.color3}
                      onChange={(e) => updateConfig("color3", e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Gradient Type */}
            <div className="space-y-3">
              <label className="text-slate-400 text-sm uppercase tracking-wide">
                Gradient Type
              </label>
              <div className="flex gap-2">
                {["linear", "conic", "radial"].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateConfig("gradientType", type)}
                    className={`capitalize px-4 py-2 rounded-lg text-sm transition-colors ${
                      config.gradientType === type
                        ? "bg-blue-600 text-white"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Angle */}
            {config.gradientType !== "radial" && (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm">Angle</label>
                  <span className="text-sm text-slate-400">
                    {config.angle}°
                  </span>
                </div>
                <input
                  type="range"
                  value={config.angle}
                  onChange={(e) =>
                    updateConfig("angle", parseInt(e.target.value))
                  }
                  min="0"
                  max="360"
                  step="1"
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                      (config.angle / 360) * 100
                    }%, #334155 ${(config.angle / 360) * 100}%, #334155 100%)`,
                  }}
                />
              </div>
            )}

            {/* Border Width */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <label className="text-sm">Border Width</label>
                <span className="text-sm text-slate-400">
                  {config.borderWidth}px
                </span>
              </div>
              <input
                type="range"
                value={config.borderWidth}
                onChange={(e) =>
                  updateConfig("borderWidth", parseFloat(e.target.value))
                }
                min="1"
                max="6"
                step="0.5"
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                    ((config.borderWidth - 1) / 5) * 100
                  }%, #334155 ${
                    ((config.borderWidth - 1) / 5) * 100
                  }%, #334155 100%)`,
                }}
              />
            </div>

            {/* Border Radius */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <label className="text-sm">Border Radius</label>
                <span className="text-sm text-slate-400">
                  {config.borderRadius}px
                </span>
              </div>
              <input
                type="range"
                value={config.borderRadius}
                onChange={(e) =>
                  updateConfig("borderRadius", parseInt(e.target.value))
                }
                min="0"
                max="32"
                step="1"
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                    (config.borderRadius / 32) * 100
                  }%, #334155 ${
                    (config.borderRadius / 32) * 100
                  }%, #334155 100%)`,
                }}
              />
            </div>

            {/* Effects */}
            <div className="space-y-4">
              <label className="text-slate-400 text-sm uppercase tracking-wide">
                Effects
              </label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="animated" className="text-sm">
                    Animated
                  </label>
                  <button
                    id="animated"
                    onClick={() => updateConfig("animated", !config.animated)}
                    className={`w-11 h-6 rounded-full transition-colors ${
                      config.animated ? "bg-blue-600" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        config.animated ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <label htmlFor="glow" className="text-sm">
                    Glow Effect
                  </label>
                  <button
                    id="glow"
                    onClick={() => updateConfig("glow", !config.glow)}
                    className={`w-11 h-6 rounded-full transition-colors ${
                      config.glow ? "bg-blue-600" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        config.glow ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
                {config.glow && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between">
                      <label className="text-sm">Glow Intensity</label>
                      <span className="text-sm text-slate-400">
                        {config.glowIntensity}px
                      </span>
                    </div>
                    <input
                      type="range"
                      value={config.glowIntensity}
                      onChange={(e) =>
                        updateConfig("glowIntensity", parseInt(e.target.value))
                      }
                      min="10"
                      max="60"
                      step="5"
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                          ((config.glowIntensity - 10) / 50) * 100
                        }%, #334155 ${
                          ((config.glowIntensity - 10) / 50) * 100
                        }%, #334155 100%)`,
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="space-y-6">
            {/* Live Preview */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Live Preview</h3>
              <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center min-h-[300px]">
                <div style={previewCardStyle} className="w-full h-70 max-w-sm">
                  <div style={previewBeforeStyle} />
                  <div className="relative z-10">
                    <h4 className="text-lg font-semibold mb-2">
                      Gradient Border
                    </h4>
                    <p className="text-slate-400 text-sm">
                      This is your custom gradient border card. Adjust the
                      controls to see changes in real-time.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Generated CSS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Generated CSS</h3>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-500" />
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
              <div className="relative">
                <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto text-sm font-mono">
                  <code className="text-slate-300 whitespace-pre">
                    {cssCode}
                  </code>
                </pre>
              </div>
            </div>

            {/* How it works */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <h4 className="font-semibold mb-2 text-sm">How It Works</h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>
                  • <code className="text-blue-400">padding</code> on
                  pseudo-element controls border width
                </li>
                <li>
                  •{" "}
                  <code className="text-blue-400">mask-composite: exclude</code>{" "}
                  creates the border by hiding the inner area
                </li>
                <li>
                  •{" "}
                  <code className="text-blue-400">border-radius: inherit</code>{" "}
                  ensures curves match
                </li>
                <li>
                  • <code className="text-blue-400">background-size</code> +{" "}
                  <code className="text-blue-400">animation</code> enables
                  smooth movement
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
