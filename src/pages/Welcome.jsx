import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Utensils, Users, Star } from 'lucide-react';

const Welcome = ({ onStartQuiz, onSkipToApp }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const welcomeSteps = [
    {
      emoji: '🍜',
      title: 'Welcome to Pho Mate!',
      subtitle: 'Where pho lovers find their perfect match',
      description: 'The dating app that brings together people who share a passion for authentic pho and meaningful connections.',
      action: 'Next',
      gradient: 'linear-gradient(135deg, #ff6b6b, #ff8e53)'
    },
    {
      emoji: '💕',
      title: 'Find Your Pho Soulmate',
      subtitle: 'Love at first slurp',
      description: 'Connect with fellow pho enthusiasts who share your taste for rich broths, perfect noodles, and authentic Vietnamese cuisine.',
      action: 'Continue',
      gradient: 'linear-gradient(135deg, #ff8e53, #ff6b6b)'
    },
    {
      emoji: '🎯',
      title: 'Discover Your Pho Personality',
      subtitle: 'Take our fun quiz to get started',
      description: 'Answer 8 quick questions about your pho preferences to discover your personality type and find compatible matches who share your tastes!',
      action: 'Take Quiz',
      isLast: true,
      gradient: 'linear-gradient(135deg, #ff6b6b, #E91E63)'
    }
  ];

  const currentWelcome = welcomeSteps[currentStep];

  const handleNext = () => {
    if (currentStep < welcomeSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onStartQuiz();
    }
  };

  const features = [
    { icon: <Heart size={24} />, text: 'Pho-focused matching algorithm' },
    { icon: <Users size={24} />, text: 'Connect with fellow pho lovers' },
    { icon: <Utensils size={24} />, text: 'Discover new pho spots together' },
    { icon: <Star size={24} />, text: 'Share your pho journey' }
  ];

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        background: currentWelcome.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
        style={{
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center'
        }}
      >
        {/* Logo/Emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          style={{ 
            fontSize: '120px', 
            marginBottom: '20px',
            textShadow: '0 4px 20px rgba(0,0,0,0.2)'
          }}
        >
          {currentWelcome.emoji}
        </motion.div>

        {/* Content Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card"
          style={{ 
            padding: '40px 30px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            marginBottom: '30px'
          }}
        >
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            color: '#333', 
            marginBottom: '8px',
            lineHeight: '1.2'
          }}>
            {currentWelcome.title}
          </h1>
          
          <h2 style={{ 
            fontSize: '18px', 
            color: '#ff6b6b', 
            marginBottom: '20px',
            fontWeight: '500'
          }}>
            {currentWelcome.subtitle}
          </h2>
          
          <p style={{ 
            fontSize: '16px', 
            color: '#666', 
            lineHeight: '1.6',
            marginBottom: currentStep === 0 ? '30px' : '20px'
          }}>
            {currentWelcome.description}
          </p>

          {/* Features list for first step */}
          {currentStep === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ marginBottom: '30px' }}
            >
              <div style={{ 
                display: 'grid', 
                gap: '12px',
                textAlign: 'left'
              }}>
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      color: '#555',
                      fontSize: '15px'
                    }}
                  >
                    <span style={{ color: '#ff6b6b' }}>{feature.icon}</span>
                    {feature.text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary"
              onClick={handleNext}
              style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                fontSize: '16px',
                minWidth: '140px'
              }}
            >
              {currentWelcome.action}
              <ArrowRight size={20} />
            </motion.button>

            {/* Skip option */}
            {!currentWelcome.isLast && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-secondary"
                onClick={onSkipToApp}
                style={{ 
                  padding: '14px 28px',
                  fontSize: '16px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  color: '#666',
                  border: '2px solid rgba(255, 107, 107, 0.3)'
                }}
              >
                Skip for now
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Step indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '8px'
          }}
        >
          {welcomeSteps.map((_, index) => (
            <div
              key={index}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: index === currentStep ? 'white' : 'rgba(255, 255, 255, 0.4)',
                transition: 'all 0.3s ease',
                boxShadow: index === currentStep ? '0 2px 8px rgba(0,0,0,0.3)' : 'none'
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;
