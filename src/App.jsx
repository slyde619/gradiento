import { Sparkles } from "lucide-react";
import GradientBorderCustomizer from "./components/GardientBorderCustomizer";

export const App = () => {
  return (
    <main className="min-h-screen bg-zinc-200">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-16 lg:py-24">
        {/* Background glow effects */}
        {/* <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-1/20 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-2/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        /> */}

        <div className="relative container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 text-muted-foreground text-sm mb-6">
              <Sparkles className="w-4 h-4 text-gradient-2" />
              Interactive CSS Gradient Border Builder
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              <span className="bg-linear-to-r from-gradient-1 via-gradient-2 to-gradient-3 bg-clip-text text-transparent">
                Gradient Border
              </span>
              <br />
              <span className="text-foreground">Customizer</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Build and understand gradient borders visually. Customize colors,
              angles, effects and copy the CSS.
            </p>
          </div>

          {/* Customizer */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <GradientBorderCustomizer />
          </div>
        </div>
      </section>
    </main>
  );
};
