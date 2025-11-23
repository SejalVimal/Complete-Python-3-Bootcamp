import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const GESTURES = [
  {
    id: 'carrot',
    name: 'Carrot',
    description: 'Index finger',
    color: 'hsl(var(--carrot))',
    bgColor: 'hsl(var(--carrot) / 0.1)',
    borderColor: 'hsl(var(--carrot) / 0.3)',
    image: 'https://images.unsplash.com/photo-1655983001070-3d70effc2847?w=400&h=400&fit=crop'
  },
  {
    id: 'bunny',
    name: 'Bunny',
    description: 'Index + Middle',
    color: 'hsl(var(--bunny))',
    bgColor: 'hsl(var(--bunny) / 0.1)',
    borderColor: 'hsl(var(--bunny) / 0.3)',
    image: 'https://images.unsplash.com/photo-1560353063-fa92b58906e5?w=400&h=400&fit=crop'
  },
  {
    id: 'gun',
    name: 'Gun',
    description: 'Thumb + Index + Middle',
    color: 'hsl(var(--gun))',
    bgColor: 'hsl(var(--gun) / 0.1)',
    borderColor: 'hsl(var(--gun) / 0.3)',
    image: 'https://images.unsplash.com/photo-1493851449704-07ee5725d916?w=400&h=400&fit=crop'
  }
];

const GestureSelector = ({ onSelect, disabled, selectedGesture }) => {
  return (
    <div className="slide-up">
      <h2 className="text-2xl font-bold text-center mb-6 text-foreground">
        Choose Your Hand Signal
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
              <div className="p-4 sm:p-6 text-center flex flex-col items-center">
                {/* Hand Signal Image */}
                <div 
                  className="w-full h-48 sm:h-56 rounded-2xl mb-4 overflow-hidden"
                  style={{ backgroundColor: 'white' }}
                >
                  <img 
                    src={gesture.image}
                    alt={`${gesture.name} hand gesture`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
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