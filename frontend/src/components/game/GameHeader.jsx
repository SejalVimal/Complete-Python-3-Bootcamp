import { Button } from '@/components/ui/button';
import { HelpCircle } from 'lucide-react';

const GameHeader = ({ onShowRules }) => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 fade-in">
      <div className="text-center sm:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-primary mb-2">
          Bunny Carrot Gun
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground">
          The classic hand gesture showdown!
        </p>
      </div>
      
      <Button 
        onClick={onShowRules}
        variant="outline"
        size="lg"
        className="flex items-center gap-2 border-2 hover:border-primary hover:bg-primary/10 transition-all"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="font-semibold">How to Play</span>
      </Button>
    </header>
  );
};

export default GameHeader;