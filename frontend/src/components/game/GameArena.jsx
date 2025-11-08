import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Bot, Loader2 } from 'lucide-react';

const gestureEmojis = {
  carrot: '🥕',
  bunny: '🐰',
  gun: '🔫'
};

const gestureNames = {
  carrot: 'Carrot',
  bunny: 'Bunny',
  gun: 'Gun'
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
              
              <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border-4 border-primary/30 flex items-center justify-center transition-all duration-500 ${
                result === 'player' ? 'scale-110 pulse-glow' : result === 'computer' ? 'shake opacity-50' : ''
              }`}>
                {playerChoice ? (
                  <span className="text-7xl sm:text-8xl">{gestureEmojis[playerChoice]}</span>
                ) : (
                  <span className="text-4xl text-muted-foreground">?</span>
                )}
              </div>
              
              {playerChoice && (
                <p className="text-lg font-semibold text-primary">
                  {gestureNames[playerChoice]}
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
              
              <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 border-4 border-accent/30 flex items-center justify-center transition-all duration-500 ${
                result === 'computer' ? 'scale-110 pulse-glow' : result === 'player' ? 'shake opacity-50' : ''
              }`}>
                {isPlaying && !computerChoice ? (
                  <Loader2 className="w-12 h-12 animate-spin text-accent" />
                ) : computerChoice ? (
                  <span className="text-7xl sm:text-8xl">{gestureEmojis[computerChoice]}</span>
                ) : (
                  <span className="text-4xl text-muted-foreground">?</span>
                )}
              </div>
              
              {computerChoice && (
                <p className="text-lg font-semibold text-accent">
                  {gestureNames[computerChoice]}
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