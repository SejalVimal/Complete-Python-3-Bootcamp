import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Award, Equal, RotateCcw, History } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

const gestureEmojis = {
  carrot: '🥕',
  bunny: '🐰',
  gun: '🔫'
};

const ScoreBoard = ({ scores, onReset, roundHistory }) => {
  const totalGames = scores.player + scores.computer + scores.ties;
  const winRate = totalGames > 0 ? ((scores.player / totalGames) * 100).toFixed(0) : 0;

  return (
    <div className="fade-in">
      <Card className="bg-card/80 backdrop-blur-sm border-2 shadow-lg">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Score Board
            </h2>
            
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <History className="w-4 h-4" />
                    History
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[80vh] overflow-auto">
                  <DialogHeader>
                    <DialogTitle>Game History</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3 mt-4">
                    {roundHistory.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No games played yet</p>
                    ) : (
                      roundHistory.map((round, index) => (
                        <Card key={round.timestamp} className="p-3 border">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{gestureEmojis[round.player]}</span>
                              <span className="text-muted-foreground">vs</span>
                              <span className="text-2xl">{gestureEmojis[round.computer]}</span>
                            </div>
                            <Badge
                              variant={round.result === 'player' ? 'default' : round.result === 'tie' ? 'secondary' : 'destructive'}
                            >
                              {round.result === 'player' ? 'Win' : round.result === 'tie' ? 'Tie' : 'Loss'}
                            </Badge>
                          </div>
                        </Card>
                      ))
                    )}
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button 
                onClick={onReset} 
                variant="outline" 
                size="sm"
                className="gap-2 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-primary/10 rounded-xl p-4 text-center border-2 border-primary/20">
              <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-primary">{scores.player}</p>
              <p className="text-sm text-muted-foreground mt-1">Your Wins</p>
            </div>
            
            <div className="bg-accent/10 rounded-xl p-4 text-center border-2 border-accent/20">
              <Award className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-3xl font-bold text-accent">{scores.computer}</p>
              <p className="text-sm text-muted-foreground mt-1">Computer Wins</p>
            </div>
            
            <div className="bg-secondary/10 rounded-xl p-4 text-center border-2 border-secondary/20">
              <Equal className="w-8 h-8 text-secondary-foreground mx-auto mb-2" />
              <p className="text-3xl font-bold text-secondary-foreground">{scores.ties}</p>
              <p className="text-sm text-muted-foreground mt-1">Ties</p>
            </div>
            
            <div className="bg-success/10 rounded-xl p-4 text-center border-2 border-success/20">
              <div className="text-3xl font-bold mb-2">📊</div>
              <p className="text-3xl font-bold text-success">{winRate}%</p>
              <p className="text-sm text-muted-foreground mt-1">Win Rate</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ScoreBoard;