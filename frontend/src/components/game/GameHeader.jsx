import { Button } from '@/components/ui/button';
import { HelpCircle, Sparkles } from 'lucide-react';

const GameHeader = ({ onShowRules }) => {
  return (
    <header className="relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-10 right-1/4 w-40 h-40 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-5 left-1/2 w-24 h-24 bg-secondary/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="relative flex flex-col items-center justify-center gap-6 fade-in py-8">
        {/* BCG Logo */}
        <div className="flex items-center gap-4">
          <div className="relative">
            {/* Logo Circle with Gradient Border */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary via-accent to-secondary p-1 shadow-lg">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <div className="text-3xl sm:text-4xl font-black text-gradient-primary">
                  BCG
                </div>
              </div>
            </div>
            {/* Sparkle Effect */}
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-primary animate-pulse" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gradient-primary mb-2 tracking-tight">
            Bunny · Carrot · Gun
          </h1>
          <div className="flex items-center justify-center gap-3 text-2xl sm:text-3xl">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>🐰</span>
            <span className="text-muted-foreground font-bold">vs</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🥕</span>
            <span className="text-muted-foreground font-bold">vs</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🔫</span>
          </div>
          <p className="text-lg sm:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
            The ultimate hand gesture showdown! Think fast, choose wisely, and dominate the arena!
          </p>
        </div>

        {/* CTA Button */}
        <Button 
          onClick={onShowRules}
          size="lg"
          className="bg-gradient-to-r from-primary via-accent to-secondary text-white font-bold text-base px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-0"
        >
          <HelpCircle className="w-5 h-5 mr-2" />
          Learn the Rules
        </Button>
      </div>
    </header>
  );
};

export default GameHeader;