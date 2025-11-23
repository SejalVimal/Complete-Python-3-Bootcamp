import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Bot, Loader2 } from 'lucide-react';

const gestureData = {
  carrot: {
    name: 'Carrot',
    image: 'https://images.unsplash.com/photo-1655983001070-3d70effc2847?w=300&h=300&fit=crop'
  },
  bunny: {
    name: 'Bunny',
    image: 'https://images.unsplash.com/photo-1560353063-fa92b58906e5?w=300&h=300&fit=crop'
  },
  gun: {
    name: 'Gun',
    image: 'https://images.unsplash.com/photo-1493851449704-07ee5725d916?w=300&h=300&fit=crop'
  }
};

const GameArena = ({ playerChoice, computerChoice, result, isPlaying }) => {
  const getResultText = () => {
    if (!result) return 'Make your choice!';
    if (result === 'tie') return "It's a Tie!";
    if (result === 'player') return 'You Win! 🎉';
    return 'Computer Wins!';
  };

  const getResultColor = () => {
    if (!result) return 'text-muted-foreground';
    if (result === 'tie') return 'text-accent';
    if (result === 'player') return 'text-success';
    return 'text-destructive';
  };

  return (
    <div className="bounce-in">
      <Card className="bg-card/80 backdrop-blur-sm border-2 shadow-xl">
        <div className="p-6 sm:p-10">
          {/* Result Display */}
          <div className="text-center mb-8">
            <h2 className={`text-3xl sm:text-4xl font-bold ${getResultColor()} transition-all duration-300`}>
              {getResultText()}
            </h2>
          </div>

          {/* Battle Arena */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            {/* Player Side */}
            <div className="flex flex-col items-center space-y-4">
              <Badge className="bg-primary text-primary-foreground text-sm px-4 py-2">
                <User className="w-4 h-4 mr-2" />
                You
              </Badge>
              
              <div className={`w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-white border-4 border-primary/30 flex items-center justify-center overflow-hidden transition-all duration-500 ${
                result === 'player' ? 'scale-110 pulse-glow' : result === 'computer' ? 'shake opacity-50' : ''
              }`}>
                {playerChoice ? (
                  <img 
                    src={gestureData[playerChoice].image}
                    alt={`${gestureData[playerChoice].name} gesture`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl text-muted-foreground">?</span>
                )}
              </div>
              
              {playerChoice && (
                <p className="text-lg font-semibold text-primary">
                  {gestureData[playerChoice].name}
                </p>
              )}
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center">
              <div className="text-4xl sm:text-5xl font-bold text-muted-foreground opacity-50">
                VS
              </div>
            </div>

            {/* Computer Side */}
            <div className="flex flex-col items-center space-y-4">
              <Badge className="bg-accent text-accent-foreground text-sm px-4 py-2">
                <Bot className="w-4 h-4 mr-2" />
                Computer
              </Badge>
              
              <div className={`w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-white border-4 border-accent/30 flex items-center justify-center overflow-hidden transition-all duration-500 ${
                result === 'computer' ? 'scale-110 pulse-glow' : result === 'player' ? 'shake opacity-50' : ''
              }`}>
                {isPlaying && !computerChoice ? (
                  <Loader2 className="w-12 h-12 animate-spin text-accent" />
                ) : computerChoice ? (
                  <img 
                    src={gestureData[computerChoice].image}
                    alt={`${gestureData[computerChoice].name} gesture`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl text-muted-foreground">?</span>
                )}
              </div>
              
              {computerChoice && (
                <p className="text-lg font-semibold text-accent">
                  {gestureData[computerChoice].name}
                </p>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GameArena;