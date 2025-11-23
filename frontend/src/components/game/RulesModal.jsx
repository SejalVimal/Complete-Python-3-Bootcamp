import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const gestureImages = {
  carrot: 'https://images.unsplash.com/photo-1655983001070-3d70effc2847?w=200&h=200&fit=crop',
  bunny: 'https://images.unsplash.com/photo-1560353063-fa92b58906e5?w=200&h=200&fit=crop',
  gun: 'https://images.unsplash.com/photo-1493851449704-07ee5725d916?w=200&h=200&fit=crop'
};

const rules = [
  {
    gesture1: { image: gestureImages.bunny, name: 'Bunny' },
    action: 'eats',
    gesture2: { image: gestureImages.carrot, name: 'Carrot' },
    color: 'hsl(var(--bunny))'
  },
  {
    gesture1: { image: gestureImages.gun, name: 'Gun' },
    action: 'shoots',
    gesture2: { image: gestureImages.bunny, name: 'Bunny' },
    color: 'hsl(var(--gun))'
  },
  {
    gesture1: { image: gestureImages.carrot, name: 'Carrot' },
    action: 'jams',
    gesture2: { image: gestureImages.gun, name: 'Gun' },
    color: 'hsl(var(--carrot))'
  }
];

const RulesModal = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-gradient-primary">
            How to Play
          </DialogTitle>
          <DialogDescription className="text-base">
            Learn the rules of Bunny Carrot Gun
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          {/* Hand Gestures */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hand Signals</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--carrot) / 0.3)' }}>
                <div className="w-full h-32 mb-3 rounded-lg overflow-hidden bg-white">
                  <img 
                    src={gestureImages.carrot}
                    alt="Carrot hand gesture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--carrot))' }}>Carrot</h4>
                <p className="text-sm text-muted-foreground">Point your index finger</p>
              </Card>
              
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--bunny) / 0.3)' }}>
                <div className="w-full h-32 mb-3 rounded-lg overflow-hidden bg-white">
                  <img 
                    src={gestureImages.bunny}
                    alt="Bunny hand gesture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--bunny))' }}>Bunny</h4>
                <p className="text-sm text-muted-foreground">Show index + middle fingers</p>
              </Card>
              
              <Card className="p-4 text-center border-2" style={{ borderColor: 'hsl(var(--gun) / 0.3)' }}>
                <div className="w-full h-32 mb-3 rounded-lg overflow-hidden bg-white">
                  <img 
                    src={gestureImages.gun}
                    alt="Gun hand gesture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'hsl(var(--gun))' }}>Gun</h4>
                <p className="text-sm text-muted-foreground">Thumb + index + middle fingers</p>
              </Card>
            </div>
          </div>

          {/* Game Rules */}
          <div>
            <h3 className="text-xl font-bold mb-4">Game Rules</h3>
            <div className="space-y-3">
              {rules.map((rule, index) => (
                <Card key={index} className="p-4 border-2" style={{ borderColor: `${rule.color} / 0.3` }}>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-white">
                        <img 
                          src={rule.gesture1.image}
                          alt={rule.gesture1.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-bold text-lg" style={{ color: rule.color }}>
                        {rule.gesture1.name}
                      </span>
                    </div>
                    
                    <Badge className="text-sm" style={{ backgroundColor: rule.color, color: 'white' }}>
                      {rule.action}
                    </Badge>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-white">
                        <img 
                          src={rule.gesture2.image}
                          alt={rule.gesture2.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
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
                  <span>Choose your hand signal by clicking on one of the three options</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>The computer will randomly select its gesture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>The winner is determined based on the rules above</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Keep playing to improve your win rate!</span>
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