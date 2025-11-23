import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const GESTURES = [
  {
    id: 'bunny',
    name: 'Bunny',
    description: 'Index + Middle',
    color: 'hsl(var(--bunny))',
    bgColor: 'hsl(var(--bunny) / 0.1)',
    borderColor: 'hsl(var(--bunny) / 0.3)',
    emoji: '🐰'
  },
  {
    id: 'carrot',
    name: 'Carrot',
    description: 'Index finger',
    color: 'hsl(var(--carrot))',
    bgColor: 'hsl(var(--carrot) / 0.1)',
    borderColor: 'hsl(var(--carrot) / 0.3)',
    emoji: '🥕'
  },
  {
    id: 'gun',
    name: 'Gun',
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
        Choose Your Move
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {GESTURES.map((gesture) => {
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
                  <Badge 
                    className="absolute top-3 right-3 text-xs font-bold"
                    style={{ 
                      backgroundColor: gesture.color,
                      color: 'white'
                    }}
                  >
                    Selected
                  </Badge>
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