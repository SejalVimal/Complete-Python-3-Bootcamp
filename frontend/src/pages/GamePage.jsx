import { useState, useEffect } from 'react';
import GameHeader from '@/components/game/GameHeader';
import GestureSelector from '@/components/game/GestureSelector';
import GameArena from '@/components/game/GameArena';
import ScoreBoard from '@/components/game/ScoreBoard';
import RulesModal from '@/components/game/RulesModal';
import { toast } from 'sonner';

const GESTURES = {
  CARROT: 'carrot',
  BUNNY: 'bunny',
  GUN: 'gun'
};

const GamePage = () => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [scores, setScores] = useState({ player: 0, computer: 0, ties: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [roundHistory, setRoundHistory] = useState([]);

  // Load scores from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('bunnyCarrotGunScores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
    const savedHistory = localStorage.getItem('bunnyCarrotGunHistory');
    if (savedHistory) {
      setRoundHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save scores to localStorage
  useEffect(() => {
    localStorage.setItem('bunnyCarrotGunScores', JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    localStorage.setItem('bunnyCarrotGunHistory', JSON.stringify(roundHistory));
  }, [roundHistory]);

  const determineWinner = (player, computer) => {
    if (player === computer) return 'tie';
    
    // Game rules: Bunny eats Carrot, Gun shoots Bunny, Carrot jams Gun
    if (
      (player === GESTURES.BUNNY && computer === GESTURES.CARROT) ||
      (player === GESTURES.GUN && computer === GESTURES.BUNNY) ||
      (player === GESTURES.CARROT && computer === GESTURES.GUN)
    ) {
      return 'player';
    }
    
    return 'computer';
  };

  const getResultMessage = (winner, player, computer) => {
    if (winner === 'tie') return "It's a tie!";
    
    const winnerGesture = winner === 'player' ? player : computer;
    const loserGesture = winner === 'player' ? computer : player;
    
    const messages = {
      [`${GESTURES.BUNNY}-${GESTURES.CARROT}`]: 'Bunny eats the Carrot!',
      [`${GESTURES.GUN}-${GESTURES.BUNNY}`]: 'Gun shoots the Bunny!',
      [`${GESTURES.CARROT}-${GESTURES.GUN}`]: 'Carrot jams the Gun!'
    };
    
    const key = `${winnerGesture}-${loserGesture}`;
    return messages[key] || 'You win!';
  };

  const handleGestureSelect = (gesture) => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    setPlayerChoice(gesture);
    setComputerChoice(null);
    setResult(null);

    // Simulate computer thinking
    setTimeout(() => {
      const gestures = Object.values(GESTURES);
      const computerGesture = gestures[Math.floor(Math.random() * gestures.length)];
      setComputerChoice(computerGesture);

      setTimeout(() => {
        const winner = determineWinner(gesture, computerGesture);
        setResult(winner);

        // Update scores
        setScores(prev => {
          const newScores = { ...prev };
          if (winner === 'player') newScores.player += 1;
          else if (winner === 'computer') newScores.computer += 1;
          else newScores.ties += 1;
          return newScores;
        });

        // Add to history
        setRoundHistory(prev => [
          { player: gesture, computer: computerGesture, result: winner, timestamp: Date.now() },
          ...prev.slice(0, 9) // Keep last 10 rounds
        ]);

        // Show toast
        const message = getResultMessage(winner, gesture, computerGesture);
        if (winner === 'player') {
          toast.success(message, { duration: 2000 });
        } else if (winner === 'computer') {
          toast.error(message, { duration: 2000 });
        } else {
          toast.info(message, { duration: 2000 });
        }

        setTimeout(() => {
          setIsPlaying(false);
        }, 2000);
      }, 500);
    }, 1000);
  };

  const handleReset = () => {
    setScores({ player: 0, computer: 0, ties: 0 });
    setRoundHistory([]);
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    localStorage.removeItem('bunnyCarrotGunScores');
    localStorage.removeItem('bunnyCarrotGunHistory');
    toast.success('Game reset!', { duration: 1500 });
  };

  return (
    <div className="min-h-screen game-gradient">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <GameHeader onShowRules={() => setShowRules(true)} />
        
        <div className="mt-8 space-y-8">
          <ScoreBoard 
            scores={scores} 
            onReset={handleReset}
            roundHistory={roundHistory}
          />
          
          <GameArena 
            playerChoice={playerChoice}
            computerChoice={computerChoice}
            result={result}
            isPlaying={isPlaying}
          />
          
          <GestureSelector 
            onSelect={handleGestureSelect}
            disabled={isPlaying}
            selectedGesture={playerChoice}
          />
        </div>
      </div>

      <RulesModal 
        open={showRules} 
        onOpenChange={setShowRules} 
      />
    </div>
  );
};

export default GamePage;