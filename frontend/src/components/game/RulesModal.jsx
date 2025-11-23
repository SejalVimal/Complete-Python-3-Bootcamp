import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const rules = [
  {
    gesture1: { emoji: '🐰', name: 'Bunny' },
    action: 'eats',
    gesture2: { emoji: '🥕', name: 'Carrot' },
    color: 'hsl(var(--bunny))'
  },
  {
    gesture1: { emoji: '🔫', name: 'Gun' },
    action: 'shoots',
    gesture2: { emoji: '🐰', name: 'Bunny' },
    color: 'hsl(var(--gun))'
  },
  {
    gesture1: { emoji: '🥕', name: 'Carrot' },
    action: 'jams',
    gesture2: { emoji: '🔫', name: 'Gun' },
    color: 'hsl(var(--carrot))'
  }
];

const RulesModal = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-gradient-primary">
            How to Play BCG
          </DialogTitle>
          <DialogDescription className="text-base">
            Master the ultimate hand gesture showdown!
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          {/* Hand Gestures */}
          <div>
            <h3 className="text-xl font-bold mb-4">The Moves</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--bunny) / 0.3)' }}>
                <div className="text-5xl mb-2">🐰</div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--bunny))' }}>Bunny</h4>
                <p className="text-sm text-muted-foreground">Show index + middle fingers</p>
              </Card>
              
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--carrot) / 0.3)' }}>
                <div className="text-5xl mb-2">🥕</div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--carrot))' }}>Carrot</h4>
                <p className="text-sm text-muted-foreground">Point your index finger</p>
              </Card>
              
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--gun) / 0.3)' }}>
                <div className="text-5xl mb-2">🔫</div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--gun))' }}>Gun</h4>
                <p className="text-sm text-muted-foreground">Thumb + index + middle fingers</p>
              </Card>
            </div>
          </div>

          {/* Game Rules */}
          <div>
            <h3 className="text-xl font-bold mb-4">Battle Rules</h3>
            <div className="space-y-3">
              {rules.map((rule, index) => (
                <Card key={index} className="p-4 border-2" style={{ borderColor: `${rule.color} / 0.3` }}>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-4xl">{rule.gesture1.emoji}</span>
                      <span className="font-bold text-lg" style={{ color: rule.color }}>
                        {rule.gesture1.name}
                      </span>
                    </div>
                    
                    <Badge className="text-sm" style={{ backgroundColor: rule.color, color: 'white' }}>
                      {rule.action}
                    </Badge>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-4xl">{rule.gesture2.emoji}</span>
                      <span className="font-bold text-lg">
                        {rule.gesture2.name}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* How to Win */}
          <div>
            <h3 className="text-xl font-bold mb-4">How to Win</h3>
            <Card className="p-4 bg-primary/5 border-2 border-primary/20">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Choose your move by clicking on one of the three gestures</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>The computer will randomly select its move</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>The winner is determined based on the battle rules above</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Keep playing to improve your win rate and become a BCG champion!</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RulesModal;