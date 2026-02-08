'use client'

import { useState } from 'react'
import styles from './page.module.css'

const questions = [
  {
    id: 1,
    question: "What's your favorite memory of us? 💭",
    placeholder: "Tell me about it..."
  },
  {
    id: 2,
    question: "What makes you smile the most? 😊",
    placeholder: "Share what brings you joy..."
  },
  {
    id: 3,
    question: "What's the sweetest thing someone has done for you? 🍬",
    placeholder: "I'd love to know..."
  },
  {
    id: 4,
    question: "If you could have any superpower, what would it be? ✨",
    placeholder: "What would you choose?"
  },
  {
    id: 5,
    question: "What's your idea of a perfect day? 🌅",
    placeholder: "Describe your perfect day..."
  }
]

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showSurprise, setShowSurprise] = useState(false)
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleStart = () => {
    setCurrentStep(1)
  }

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer })
  }

  const handleNext = () => {
    if (currentStep <= questions.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleFinish = () => {
    setShowSurprise(true)
    // Create floating hearts
    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }))
    setHearts(newHearts)
  }

  const handleYes = () => {
    alert('💕 YAY! Happy Valentine\'s Day! I love you! 💕')
  }

  const handleNo = () => {
    alert('😢 Are you sure? Maybe click it again? 💕')
  }

  if (showSurprise) {
    return (
      <div className={styles.surpriseContainer}>
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className={styles.floatingHeart}
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              animationDelay: `${heart.id * 0.1}s`,
            }}
          >
            💕
          </div>
        ))}
        <div className={`${styles.surpriseContent} fade-in`}>
          <div className={styles.sparkle}>✨</div>
          <h1 className={`${styles.surpriseTitle} heart-beat`}>
            Will you be my Valentine? 💝
          </h1>
          <p className={styles.surpriseText}>
            You've answered all my questions, and now I have one more for you...
          </p>
          <div className={styles.buttonContainer}>
            <button
              className={`${styles.yesButton} ${styles.surpriseButton}`}
              onClick={handleYes}
            >
              Yes! 💕
            </button>
            <button
              className={`${styles.noButton} ${styles.surpriseButton}`}
              onClick={handleNo}
            >
              No 😢
            </button>
          </div>
          <div className={styles.romanticText}>
            <p>You mean the world to me 🌍</p>
            <p>And I hope to be yours forever 💫</p>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === 0) {
    return (
      <div className={styles.welcomeContainer}>
        <div className={`${styles.welcomeContent} fade-in`}>
          <div className={`${styles.heartIcon} float`}>💕</div>
          <h1 className={styles.welcomeTitle}>A Special Surprise Awaits... ✨</h1>
          <p className={styles.welcomeText}>
            I have something special for you. Are you ready for a little adventure?
          </p>
          <button className={styles.startButton} onClick={handleStart}>
            Let's Begin! 💝
          </button>
        </div>
      </div>
    )
  }

  if (currentStep > questions.length) {
    return (
      <div className={styles.finishContainer}>
        <div className={`${styles.finishContent} fade-in`}>
          <div className={styles.celebration}>🎉</div>
          <h1 className={styles.finishTitle}>You're Amazing! 🌟</h1>
          <p className={styles.finishText}>
            Thank you for sharing your thoughts with me. Now, are you ready for the surprise?
          </p>
          <button className={styles.finishButton} onClick={handleFinish}>
            Show Me the Surprise! 💕
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentStep - 1]
  const currentAnswer = answers[currentQuestion.id] || ''

  return (
    <div className={styles.questionContainer}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${(currentStep / questions.length) * 100}%` }}
        />
      </div>
      <div className={`${styles.questionContent} slide-in`}>
        <div className={styles.questionNumber}>
          Question {currentStep} of {questions.length}
        </div>
        <h2 className={styles.questionText}>{currentQuestion.question}</h2>
        <textarea
          className={styles.answerInput}
          placeholder={currentQuestion.placeholder}
          value={currentAnswer}
          onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
          rows={6}
        />
        <button
          className={styles.nextButton}
          onClick={handleNext}
          disabled={!currentAnswer.trim()}
        >
          {currentStep === questions.length ? 'Finish! 🎉' : 'Next →'}
        </button>
      </div>
    </div>
  )
}

