import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Hand, Carrot, Gun } from 'lucide-react';

const GESTURES = [
  {
    id: 'carrot',
    name: 'Carrot',
    icon: Carrot,
    description: 'Index finger',
    color: 'hsl(var(--carrot))',
    bgColor: 'hsl(var(--carrot) / 0.1)',
    borderColor: 'hsl(var(--carrot) / 0.3)',
    emoji: '🥕'
  },
  {
    id: 'bunny',
    name: 'Bunny',
    icon: Hand,
    description: 'Index + Middle',
    color: 'hsl(var(--bunny))',
    bgColor: 'hsl(var(--bunny) / 0.1)',
    borderColor: 'hsl(var(--bunny) / 0.3)',
    emoji: '🐰'
  },
  {
    id: 'gun',
    name: 'Gun',
    icon: Gun,
    description: 'Thumb + Index + Middle',
    color: 'hsl(var(--gun))',
    bgColor: 'hsl(var(--gun) / 0.1)',
    borderColor: 'hsl(var(--gun) / 0.3)',
    emoji: '🔫'
  }
];

const GestureSelector = ({ onSelect, disabled, selectedGesture }) => {
  return (
    <div className="slide-up">
      <h2 className="text-2xl font-bold text-center mb-6 text-foreground">
        Choose Your Gesture
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {GESTURES.map((gesture) => {
          const Icon = gesture.icon;
          const isSelected = selectedGesture === gesture.id;
          
          return (
            <Card
              key={gesture.id}
              className={`relative overflow-hidden transition-all duration-300 cursor-pointer
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'gesture-card-hover'}
                ${isSelected ? 'ring-4 ring-primary scale-105' : ''}
              `}
              style={{
                backgroundColor: gesture.bgColor,
                borderColor: gesture.borderColor,
                borderWidth: '2px'
              }}
              onClick={() => !disabled && onSelect(gesture.id)}
            >
              <div className="p-6 sm:p-8 text-center flex flex-col items-center">
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: gesture.color }}
                >
                  <span className="text-5xl sm:text-6xl">{gesture.emoji}</span>
                </div>
                
                <h3 className="text-2xl font-bold mb-2" style={{ color: gesture.color }}>
                  {gesture.name}
                </h3>
                
                <p className="text-sm text-muted-foreground">
                  {gesture.description}
                </p>
                
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-bold">
                    Selected
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default GestureSelector;