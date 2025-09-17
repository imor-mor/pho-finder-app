import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, Utensils, Clock, Users, Star, MapPin, Coffee } from 'lucide-react';

const PhoQuiz = ({ currentUser, onQuizComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [phoPersonality, setPhoPersonality] = useState(null);

  const questions = [
    {
      id: 'broth_preference',
      title: "What's Your PHO-osophy on Broth?",
      subtitle: "The foundation of every great relationship... and pho bowl!",
      icon: <Utensils color="#ff6b6b" size={32} />,
      type: 'single',
      options: [
        { value: 'rich_beef', label: 'Rich & Beefy', emoji: '🥩', pun: 'I like my relationships like my broth - deep and complex!' },
        { value: 'light_chicken', label: 'Light & Chicken', emoji: '🐔', pun: "I'm not chicken when it comes to love!" },
        { value: 'veggie_power', label: 'Veggie Power', emoji: '🥬', pun: "Let's turnip the romance!" },
        { value: 'seafood_special', label: 'Seafood Special', emoji: '🦐', pun: "I'm hooked on good pho and great company!" }
      ]
    },
    {
      id: 'noodle_texture',
      title: "How Do You Like Your Noodles?",
      subtitle: "This says a lot about your texture-ture in relationships!",
      icon: <Coffee color="#ff8e53" size={32} />,
      type: 'single',
      options: [
        { value: 'al_dente', label: 'Al Dente & Firm', emoji: '💪', pun: "I like my noodles and my commitments strong!" },
        { value: 'soft_tender', label: 'Soft & Tender', emoji: '☁️', pun: "I'm a softie at heart!" },
        { value: 'perfectly_chewy', label: 'Perfectly Chewy', emoji: '✨', pun: "I appreciate the finer things in life!" },
        { value: 'anything_goes', label: 'I Adapt', emoji: '🌊', pun: "Go with the pho!" }
      ]
    },
    {
      id: 'eating_style',
      title: "What's Your Pho-Eating Style?",
      subtitle: "How you slurp says everything about how you love!",
      icon: <Heart color="#ff6b6b" size={32} />,
      type: 'single',
      options: [
        { value: 'loud_proud', label: 'Loud & Proud Slurper', emoji: '🔊', pun: "I'm not a-pho-id to make some noise!" },
        { value: 'quiet_elegant', label: 'Quiet & Elegant', emoji: '🤫', pun: "I prefer intimate pho-ments!" },
        { value: 'chopstick_master', label: 'Chopstick Virtuoso', emoji: '🥢', pun: "I've mastered the art of pho-cision!" },
        { value: 'spoon_and_fork', label: 'Spoon & Fork', emoji: '🥄', pun: "I take the practical ap-pho-ach!" }
      ]
    },
    {
      id: 'spice_level',
      title: "How Much Heat Can You Handle?",
      subtitle: "In pho AND in romance!",
      icon: <Star color="#ff4444" size={32} />,
      type: 'single',
      options: [
        { value: 'mild_mannered', label: 'Mild & Sweet', emoji: '😊', pun: "I like to keep things pho-mily friendly!" },
        { value: 'medium_heat', label: 'Medium Heat', emoji: '🌶️', pun: "I can handle a little spice in my life!" },
        { value: 'fire_dragon', label: 'Fire Dragon', emoji: '🔥', pun: "Bring on the heat - I'm pho-real!" },
        { value: 'volcano_level', label: 'Volcano Level', emoji: '🌋', pun: "I live life on the spicy side!" }
      ]
    },
    {
      id: 'ideal_date',
      title: "Your Perfect Pho Date Would Be...",
      subtitle: "Paint me a picture of pho-mance!",
      icon: <Users color="#9C27B0" size={32} />,
      type: 'single',
      options: [
        { value: 'hole_in_wall', label: 'Hole-in-the-Wall Adventure', emoji: '🏠', pun: "Let's get pho-nky and find hidden gems!" },
        { value: 'fancy_modern', label: 'Modern Pho Bistro', emoji: '🍽️', pun: "I appreciate the pho-ner things!" },
        { value: 'street_food', label: 'Street Food Market', emoji: '🏙️', pun: "Street pho, street love!" },
        { value: 'cooking_together', label: 'Cooking Pho Together', emoji: '👫', pun: "Nothing beats homemade pho-mance!" }
      ]
    },
    {
      id: 'time_preference',
      title: "When Do You Crave Pho Most?",
      subtitle: "Timing is everything in love and lunch!",
      icon: <Clock color="#4CAF50" size={32} />,
      type: 'single',
      options: [
        { value: 'early_bird', label: 'Breakfast Pho', emoji: '🌅', pun: "The early bird gets the pho!" },
        { value: 'lunch_rush', label: 'Lunch Break', emoji: '☀️', pun: "Pho is my midday pick-me-up!" },
        { value: 'dinner_date', label: 'Dinner Time', emoji: '🌆', pun: "Dinner pho-two, please!" },
        { value: 'midnight_snack', label: 'Late Night Cravings', emoji: '🌙', pun: "I'm a night pho-owl!" }
      ]
    },
    {
      id: 'garnish_personality',
      title: "Your Garnish Game Says...",
      subtitle: "How do you dress up your bowl?",
      icon: <MapPin color="#ff6b6b" size={32} />,
      type: 'multiple',
      options: [
        { value: 'herb_heaven', label: 'Herb Heaven', emoji: '🌿', pun: "Fresh is best!" },
        { value: 'lime_lover', label: 'Lime Lover', emoji: '🍋', pun: "Squeeze the day!" },
        { value: 'sprout_enthusiast', label: 'Sprout Enthusiast', emoji: '🌱', pun: "Growing on you!" },
        { value: 'pepper_perfectionist', label: 'Pepper Pro', emoji: '🌶️', pun: "Spicing things up!" },
        { value: 'sauce_scientist', label: 'Sauce Scientist', emoji: '🧪', pun: "Mix it up!" },
        { value: 'minimalist', label: 'Purist', emoji: '✨', pun: "Keep it simple!" }
      ]
    },
    {
      id: 'relationship_style',
      title: "Your Pho-losophy on Relationships?",
      subtitle: "How do you approach matters of the heart?",
      icon: <Heart color="#E91E63" size={32} />,
      type: 'single',
      options: [
        { value: 'slow_simmer', label: 'Slow Simmer', emoji: '🕰️', pun: "Good things take thyme!" },
        { value: 'instant_connection', label: 'Instant Connection', emoji: '⚡', pun: "When you know, you pho!" },
        { value: 'recipe_experimenter', label: 'Always Experimenting', emoji: '🧑‍🍳', pun: "Variety is the spice of life!" },
        { value: 'traditional_classic', label: 'Traditional & Classic', emoji: '👑', pun: "Some recipes never go out of style!" }
      ]
    }
  ];

  const handleAnswer = (questionId, value, isMultiple = false) => {
    setAnswers(prev => {
      if (isMultiple) {
        const currentAnswers = prev[questionId] || [];
        const newAnswers = currentAnswers.includes(value)
          ? currentAnswers.filter(v => v !== value)
          : [...currentAnswers, value];
        return { ...prev, [questionId]: newAnswers };
      }
      return { ...prev, [questionId]: value };
    });
  };

  const calculatePhoPersonality = () => {
    const personalities = {
      'pho_purist': {
        title: 'The Pho Purist',
        description: "You're a traditionalist who appreciates authenticity in both pho and relationships. You believe in the classics and aren't easily swayed by trends.",
        emoji: '👑',
        compatibility: ['pho_purist', 'comfort_seeker'],
        traits: ['Authentic', 'Loyal', 'Refined', 'Consistent']
      },
      'adventurous_explorer': {
        title: 'The Pho Explorer',
        description: "You love trying new flavors and aren't afraid to venture outside your comfort zone. In love and pho, variety is your spice of life!",
        emoji: '🗺️',
        compatibility: ['adventurous_explorer', 'spice_seeker'],
        traits: ['Adventurous', 'Open-minded', 'Curious', 'Spontaneous']
      },
      'comfort_seeker': {
        title: 'The Comfort Pho-natic',
        description: "You find joy in simple pleasures and cozy moments. Your ideal relationship is like a warm bowl of pho - comforting, reliable, and always satisfying.",
        emoji: '🏠',
        compatibility: ['comfort_seeker', 'pho_purist'],
        traits: ['Nurturing', 'Reliable', 'Warm', 'Genuine']
      },
      'spice_seeker': {
        title: 'The Spice Enthusiast',
        description: "You like your pho hot and your relationships passionate! You're not afraid of intensity and you know how to bring the heat to any situation.",
        emoji: '🔥',
        compatibility: ['spice_seeker', 'adventurous_explorer'],
        traits: ['Passionate', 'Bold', 'Energetic', 'Confident']
      },
      'social_slurper': {
        title: 'The Social Slurper',
        description: "Pho is better with friends, and so is life! You're the type who turns every meal into a social event and values connection above all.",
        emoji: '👥',
        compatibility: ['social_slurper', 'comfort_seeker'],
        traits: ['Social', 'Friendly', 'Inclusive', 'Fun-loving']
      }
    };

    // Simple personality calculation based on answers
    let personalityScores = {
      pho_purist: 0,
      adventurous_explorer: 0,
      comfort_seeker: 0,
      spice_seeker: 0,
      social_slurper: 0
    };

    // Scoring logic based on answers
    if (answers.broth_preference === 'rich_beef') personalityScores.pho_purist += 2;
    if (answers.broth_preference === 'veggie_power') personalityScores.adventurous_explorer += 2;
    if (answers.broth_preference === 'light_chicken') personalityScores.comfort_seeker += 2;
    if (answers.broth_preference === 'seafood_special') personalityScores.spice_seeker += 1;

    if (answers.spice_level === 'mild_mannered') personalityScores.comfort_seeker += 2;
    if (answers.spice_level === 'medium_heat') personalityScores.pho_purist += 1;
    if (answers.spice_level === 'fire_dragon' || answers.spice_level === 'volcano_level') personalityScores.spice_seeker += 3;

    if (answers.ideal_date === 'hole_in_wall') personalityScores.adventurous_explorer += 2;
    if (answers.ideal_date === 'fancy_modern') personalityScores.pho_purist += 2;
    if (answers.ideal_date === 'street_food') personalityScores.social_slurper += 2;
    if (answers.ideal_date === 'cooking_together') personalityScores.comfort_seeker += 2;

    if (answers.eating_style === 'loud_proud') personalityScores.social_slurper += 2;
    if (answers.eating_style === 'quiet_elegant') personalityScores.pho_purist += 2;

    if (answers.relationship_style === 'slow_simmer') personalityScores.comfort_seeker += 2;
    if (answers.relationship_style === 'instant_connection') personalityScores.spice_seeker += 2;
    if (answers.relationship_style === 'recipe_experimenter') personalityScores.adventurous_explorer += 2;
    if (answers.relationship_style === 'traditional_classic') personalityScores.pho_purist += 2;

    // Find highest scoring personality
    const topPersonality = Object.keys(personalityScores).reduce((a, b) => 
      personalityScores[a] > personalityScores[b] ? a : b
    );

    return personalities[topPersonality];
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const personality = calculatePhoPersonality();
      setPhoPersonality(personality);
      setShowResults(true);
      if (onQuizComplete) {
        onQuizComplete(answers, personality);
      }
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setPhoPersonality(null);
  };

  const getCurrentAnswer = () => {
    const question = questions[currentQuestion];
    return answers[question.id];
  };

  const isAnswered = () => {
    const answer = getCurrentAnswer();
    return answer !== undefined && answer !== null && 
           (Array.isArray(answer) ? answer.length > 0 : true);
  };

  if (showResults) {
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card"
          style={{ padding: '40px', textAlign: 'center' }}
        >
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>
            {phoPersonality.emoji}
          </div>
          <h1 style={{ color: '#ff6b6b', marginBottom: '16px', fontSize: '32px' }}>
            {phoPersonality.title}
          </h1>
          <p style={{ color: '#666', fontSize: '18px', lineHeight: '1.6', marginBottom: '24px' }}>
            {phoPersonality.description}
          </p>
          
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ color: '#333', marginBottom: '12px' }}>Your Pho-nomenal Traits:</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {phoPersonality.traits.map(trait => (
                <span
                  key={trait}
                  style={{
                    background: '#ff6b6b',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ color: '#333', marginBottom: '12px' }}>Most Compatible With:</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {phoPersonality.compatibility.map(comp => (
                <span
                  key={comp}
                  style={{
                    background: '#4CAF50',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {comp.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={restartQuiz}>
              Take Quiz Again
            </button>
            <button className="btn btn-secondary" onClick={() => window.location.reload()}>
              Start Matching! 💕
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      {/* Progress Bar */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '14px', color: '#666' }}>
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span style={{ fontSize: '14px', color: '#ff6b6b', fontWeight: '600' }}>
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div style={{ 
          background: '#f0f0f0', 
          borderRadius: '10px', 
          height: '8px',
          overflow: 'hidden'
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            style={{ 
              background: 'linear-gradient(90deg, #ff6b6b, #ff8e53)', 
              height: '100%',
              borderRadius: '10px'
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="card"
          style={{ padding: '30px', marginBottom: '20px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ marginBottom: '16px' }}>
              {question.icon}
            </div>
            <h2 style={{ color: '#333', marginBottom: '8px', fontSize: '24px' }}>
              {question.title}
            </h2>
            <p style={{ color: '#666', fontSize: '16px' }}>
              {question.subtitle}
            </p>
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {question.options.map((option, index) => {
              const isSelected = question.type === 'multiple' 
                ? (getCurrentAnswer() || []).includes(option.value)
                : getCurrentAnswer() === option.value;

              return (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleAnswer(question.id, option.value, question.type === 'multiple')}
                  style={{
                    padding: '16px 20px',
                    border: '2px solid',
                    borderRadius: '12px',
                    background: isSelected ? '#ff6b6b' : 'white',
                    color: isSelected ? 'white' : '#333',
                    borderColor: isSelected ? '#ff6b6b' : '#e0e0e0',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transform: isSelected ? 'translateY(-2px)' : 'translateY(0)',
                    boxShadow: isSelected ? '0 4px 20px rgba(255, 107, 107, 0.3)' : '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <span style={{ fontSize: '24px' }}>{option.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                      {option.label}
                    </div>
                    <div style={{ 
                      fontSize: '14px', 
                      opacity: 0.8,
                      fontStyle: 'italic'
                    }}>
                      {option.pun}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: 'white',
            border: '2px solid #e0e0e0',
            borderRadius: '25px',
            cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer',
            color: currentQuestion === 0 ? '#ccc' : '#666',
            fontWeight: '500',
            transition: 'all 0.2s ease'
          }}
        >
          <ArrowLeft size={20} />
          Previous
        </button>

        <button
          onClick={nextQuestion}
          disabled={!isAnswered()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: isAnswered() ? '#ff6b6b' : '#f0f0f0',
            border: 'none',
            borderRadius: '25px',
            cursor: isAnswered() ? 'pointer' : 'not-allowed',
            color: isAnswered() ? 'white' : '#ccc',
            fontWeight: '600',
            transition: 'all 0.2s ease',
            transform: isAnswered() ? 'scale(1)' : 'scale(0.95)'
          }}
        >
          {currentQuestion === questions.length - 1 ? 'See Results' : 'Next'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default PhoQuiz;
