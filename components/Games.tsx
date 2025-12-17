import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface GamesProps {
  onComplete: () => void;
}

const FloatingSparkles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
        animate={{ y: "-10vh", opacity: [0, 0.4, 0] }}
        transition={{ duration: Math.random() * 10 + 20, repeat: Infinity, delay: Math.random() * 5 }}
        className="absolute text-gold/30 text-xs"
      >
        ✦
      </motion.div>
    ))}
  </div>
);

export const Games: React.FC<GamesProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);

  const questions = [
    {
      question: "Би хэдэн экстэй вэ?",
      options: ['1', '2', '3', '4'],
      correctAnswer: '2'
    },
    {
      question: "Би чамайг ихэвчлэн юу гэж дууддаг вэ?",
      options: ['Эрхсараан', 'Царай муут', 'Хөөрхөнөө', 'Аль нь ч биш'],
      correctAnswer: 'Хөөрхөнөө'
    },
    {
      question: "Анх уулзахдаа би чамайг юу гэж бодсон бэ?",
      options: ['Хорт могой', 'Гавал', 'Далдага', 'Ааш муут'],
      correctAnswer: 'Далдага'
    }
  ];

  const handleQuizAnswer = (selectedAnswer: string) => {
    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      // Trigger mini confetti for correct answer
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const colors = ['#d4af37', '#ffffff', '#ffd700'];
      confetti({ ...defaults, particleCount: 50, colors, origin: { x: 0.5, y: 0.7 } });

      if (currentQuestionIndex < questions.length - 1) {
        setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 500);
      } else {
        // Final completion logic
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          confetti({ ...defaults, particleCount, colors, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, colors, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        setTimeout(onComplete, 2000);
      }
    } else {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(200);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0f]"
    >
      <FloatingSparkles />
      
      {/* Cinematic Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <motion.div 
            key={currentQuestionIndex}
            initial={{ scale: 0.95, opacity: 0, x: 20 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0.95, opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-black/60 backdrop-blur-xl p-10 border-y border-gold/20 shadow-2xl relative"
        >
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/50" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/50" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/50" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/50" />

          <h2 className="font-cinematic text-3xl text-gold mb-8 text-center drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)] tracking-wide">
            The Final Key {currentQuestionIndex + 1}/{questions.length}
          </h2>

          <div className="space-y-8">
            <p className="text-center text-xl text-white/80 font-serif italic leading-relaxed">
              "{currentQuestion.question}"
            </p>
            
            <div className="grid gap-4">
              {currentQuestion.options.map((opt) => (
                <motion.button
                  key={opt}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(212,175,55,0.1)", borderColor: "rgba(212,175,55,0.6)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleQuizAnswer(opt)}
                  className="w-full p-4 border border-white/5 text-white/70 hover:text-gold transition-all duration-300 font-cinematic tracking-[0.1em] text-sm uppercase bg-black/40"
                >
                  {opt}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};