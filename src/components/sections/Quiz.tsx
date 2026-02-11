"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useConfetti } from "@/hooks/useConfetti";

type Phase = "idle" | "answering" | "feedback" | "result";

export function Quiz() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const { fireConfetti } = useConfetti();

  const questions = siteData.quiz;
  const currentQuestion = questions[currentIndex];

  const startQuiz = () => {
    setPhase("answering");
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number) => {
    if (phase !== "answering") return;

    const correct = index === currentQuestion.correctIndex;
    setSelectedAnswer(index);
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    setPhase("feedback");

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
        setSelectedAnswer(null);
        setPhase("answering");
      } else {
        setPhase("result");
        const finalScore = correct ? score + 1 : score;
        if (finalScore / questions.length >= 0.8) {
          setTimeout(fireConfetti, 300);
        }
      }
    }, 2000);
  };

  const scorePercentage = Math.round((score / questions.length) * 100);

  return (
    <SectionWrapper id="quiz">
      <SectionHeading title={siteData.quizSectionTitle} />

      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div
              key="idle"
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-muted-foreground mb-6">
                Teste seus conhecimentos sobre a nossa história com{" "}
                {questions.length} perguntas!
              </p>
              <motion.button
                className="bg-burgundy text-white px-8 py-3 rounded-full font-medium hover:bg-burgundy-800 transition-colors shadow-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startQuiz}
              >
                {siteData.quizStartButtonText}
              </motion.button>
            </motion.div>
          )}

          {(phase === "answering" || phase === "feedback") && currentQuestion && (
            <motion.div
              key={`q-${currentIndex}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-muted-foreground">
                  Pergunta {currentIndex + 1} de {questions.length}
                </span>
                <span className="text-sm font-medium text-burgundy">
                  {score} acerto{score !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-blush-100 rounded-full mb-6">
                <motion.div
                  className="h-full bg-burgundy rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${((currentIndex + 1) / questions.length) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <h3 className="font-serif text-xl md:text-2xl text-foreground font-bold mb-6">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3">
                {currentQuestion.options.map((option, i) => {
                  let buttonClass =
                    "w-full text-left px-5 py-3.5 rounded-xl border transition-all text-sm md:text-base ";

                  if (phase === "feedback") {
                    if (i === currentQuestion.correctIndex) {
                      buttonClass += "bg-green-50 border-green-300 text-green-800";
                    } else if (i === selectedAnswer && !isCorrect) {
                      buttonClass += "bg-red-50 border-red-300 text-red-800";
                    } else {
                      buttonClass += "bg-white border-blush-100 text-muted-foreground opacity-50";
                    }
                  } else {
                    buttonClass +=
                      "bg-white border-blush-100 hover:border-burgundy hover:bg-blush-50 text-foreground";
                  }

                  return (
                    <motion.button
                      key={i}
                      className={buttonClass}
                      onClick={() => handleAnswer(i)}
                      disabled={phase === "feedback"}
                      whileHover={phase === "answering" ? { scale: 1.01 } : {}}
                      whileTap={phase === "answering" ? { scale: 0.99 } : {}}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {phase === "feedback" && i === currentQuestion.correctIndex && (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        )}
                        {phase === "feedback" && i === selectedAnswer && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {phase === "feedback" && currentQuestion.funFact && (
                <motion.p
                  className="mt-4 text-sm text-muted-foreground italic text-center bg-blush-50 p-3 rounded-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {currentQuestion.funFact}
                </motion.p>
              )}
            </motion.div>
          )}

          {phase === "result" && (
            <motion.div
              key="result"
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring" }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-md border border-blush-100">
                <Trophy className="w-12 h-12 text-burgundy mx-auto mb-4" />
                <h3 className="font-serif text-2xl md:text-3xl text-burgundy font-bold mb-2">
                  {scorePercentage >= 80 ? "Incrível!" : scorePercentage >= 50 ? "Muito Bem!" : "Quase lá!"}
                </h3>
                <p className="text-muted-foreground mb-2">
                  Você acertou {score} de {questions.length} perguntas!
                </p>
                <div className="text-4xl font-bold text-burgundy font-serif mb-6">
                  {scorePercentage}%
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  {scorePercentage >= 80
                    ? "Você realmente nos conhece muito bem! ❤️"
                    : scorePercentage >= 50
                    ? "Nada mal! Mas podemos melhorar juntos 😊"
                    : "Temos muitas histórias ainda pra viver! 💕"}
                </p>
                <motion.button
                  className="bg-burgundy text-white px-6 py-2.5 rounded-full font-medium hover:bg-burgundy-800 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startQuiz}
                >
                  <RotateCcw className="w-4 h-4 inline mr-2" />
                  Jogar de Novo
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
