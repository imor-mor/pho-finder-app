import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Star, MapPin, Clock, RefreshCw } from 'lucide-react';
import { mockUsers } from '../data/mockData';

const DailyMatches = ({ currentUser }) => {
  const [dailyMatches, setDailyMatches] = useState([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [likedUsers, setLikedUsers] = useState([]);
  const [passedUsers, setPassedUsers] = useState([]);
  const [lastRefreshDate, setLastRefreshDate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Generate daily matches based on user's pho personality
  const generateDailyMatches = () => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('lastRefreshDate');
    const savedMatches = JSON.parse(localStorage.getItem('dailyMatches') || '[]');
    const savedLiked = JSON.parse(localStorage.getItem('likedUsers') || '[]');
    const savedPassed = JSON.parse(localStorage.getItem('passedUsers') || '[]');

    // Check if we need to refresh matches (new day)
    if (savedDate === today && savedMatches.length > 0) {
      setDailyMatches(savedMatches);
      setLikedUsers(savedLiked);
      setPassedUsers(savedPassed);
      setLastRefreshDate(savedDate);
      
      // Find current index (skip already liked/passed users)
      const viewedUsers = [...savedLiked, ...savedPassed];
      const nextIndex = savedMatches.findIndex(match => !viewedUsers.includes(match.id));
      setCurrentMatchIndex(nextIndex >= 0 ? nextIndex : savedMatches.length);
    } else {
      // Generate new matches for today
      const availableUsers = mockUsers.filter(user => user.id !== currentUser.id);
      
      // Enhanced matching algorithm based on pho personality
      const compatibleUsers = availableUsers.map(user => {
        let compatibilityScore = calculateCompatibility(currentUser, user);
        return { ...user, compatibilityScore };
      });

      // Sort by compatibility and select top 10
      const topMatches = compatibleUsers
        .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
        .slice(0, 10);

      // Add some randomization while keeping good matches
      const shuffledMatches = shuffleArray(topMatches);

      setDailyMatches(shuffledMatches);
      setLikedUsers([]);
      setPassedUsers([]);
      setCurrentMatchIndex(0);
      setLastRefreshDate(today);

      // Save to localStorage
      localStorage.setItem('dailyMatches', JSON.stringify(shuffledMatches));
      localStorage.setItem('lastRefreshDate', today);
      localStorage.setItem('likedUsers', JSON.stringify([]));
      localStorage.setItem('passedUsers', JSON.stringify([]));
    }
    
    setIsLoading(false);
  };

  // Calculate compatibility between two users based on pho preferences
  const calculateCompatibility = (user1, user2) => {
    let score = 50; // Base compatibility

    if (!user1.phoPersonality || !user2.phoPersonality) return score;

    // Personality compatibility
    const personalityCompatibility = {
      'pho_purist': ['pho_purist', 'comfort_seeker'],
      'adventurous_explorer': ['adventurous_explorer', 'spice_seeker'],
      'comfort_seeker': ['comfort_seeker', 'pho_purist'],
      'spice_seeker': ['spice_seeker', 'adventurous_explorer'],
      'social_slurper': ['social_slurper', 'comfort_seeker']
    };

    const user1Type = user1.phoPersonality.type;
    const user2Type = user2.phoPersonality.type;
    
    if (personalityCompatibility[user1Type]?.includes(user2Type)) {
      score += 30;
    }

    // Quiz answer compatibility
    if (user1.quizAnswers && user2.quizAnswers) {
      // Broth preference (high weight)
      if (user1.quizAnswers.broth_preference === user2.quizAnswers.broth_preference) {
        score += 15;
      }

      // Spice level compatibility
      const spiceCompatibility = {
        'mild_mannered': ['mild_mannered', 'medium_heat'],
        'medium_heat': ['mild_mannered', 'medium_heat', 'fire_dragon'],
        'fire_dragon': ['medium_heat', 'fire_dragon', 'volcano_level'],
        'volcano_level': ['fire_dragon', 'volcano_level']
      };
      
      if (spiceCompatibility[user1.quizAnswers.spice_level]?.includes(user2.quizAnswers.spice_level)) {
        score += 10;
      }

      // Relationship style compatibility
      if (user1.quizAnswers.relationship_style === user2.quizAnswers.relationship_style) {
        score += 15;
      }

      // Ideal date compatibility
      if (user1.quizAnswers.ideal_date === user2.quizAnswers.ideal_date) {
        score += 10;
      }
    }

    // Random factor for variety
    score += Math.random() * 10 - 5;

    return Math.min(100, Math.max(0, score));
  };

  // Shuffle array utility
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleLike = () => {
    if (currentMatchIndex < dailyMatches.length) {
      const likedUser = dailyMatches[currentMatchIndex];
      const newLiked = [...likedUsers, likedUser.id];
      setLikedUsers(newLiked);
      localStorage.setItem('likedUsers', JSON.stringify(newLiked));
      setCurrentMatchIndex(currentMatchIndex + 1);
    }
  };

  const handlePass = () => {
    if (currentMatchIndex < dailyMatches.length) {
      const passedUser = dailyMatches[currentMatchIndex];
      const newPassed = [...passedUsers, passedUser.id];
      setPassedUsers(newPassed);
      localStorage.setItem('passedUsers', JSON.stringify(newPassed));
      setCurrentMatchIndex(currentMatchIndex + 1);
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    localStorage.removeItem('dailyMatches');
    localStorage.removeItem('lastRefreshDate');
    localStorage.removeItem('likedUsers');
    localStorage.removeItem('passedUsers');
    setTimeout(generateDailyMatches, 1000); // Add slight delay for better UX
  };

  useEffect(() => {
    generateDailyMatches();
  }, [currentUser]);

  if (isLoading) {
    return (
      <div style={{ 
        padding: '20px', 
        maxWidth: '600px', 
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ fontSize: '48px', marginBottom: '20px' }}
        >
          🍜
        </motion.div>
        <h2 style={{ color: '#ff6b6b', marginBottom: '10px' }}>Brewing Your Daily Matches...</h2>
        <p style={{ color: '#666', textAlign: 'center' }}>Finding pho-nomenal people just for you!</p>
      </div>
    );
  }

  const currentMatch = dailyMatches[currentMatchIndex];
  const remainingMatches = dailyMatches.length - currentMatchIndex;

  if (currentMatchIndex >= dailyMatches.length) {
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="card"
          style={{ padding: '40px' }}
        >
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
          <h2 style={{ color: '#ff6b6b', marginBottom: '16px' }}>All Done for Today!</h2>
          <p style={{ color: '#666', marginBottom: '20px', lineHeight: '1.6' }}>
            You've seen all your daily matches! New pho-nomenal people will be available tomorrow.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={handleRefresh}>
              <RefreshCw size={18} style={{ marginRight: '8px' }} />
              Get New Matches
            </button>
          </div>
          <div style={{ marginTop: '20px', color: '#999', fontSize: '14px' }}>
            💕 You liked {likedUsers.length} people today
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#ff6b6b', marginBottom: '8px', fontSize: '28px' }}>
          Daily Pho Matches 🍜
        </h1>
        <p style={{ color: '#666', fontSize: '16px' }}>
          {remainingMatches} matches remaining today
        </p>
      </div>

      {/* Match Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMatch.id}
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: -50 }}
          transition={{ duration: 0.3 }}
          className="card"
          style={{ 
            overflow: 'hidden',
            marginBottom: '20px',
            position: 'relative'
          }}
        >
          {/* Compatibility Badge */}
          <div style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'rgba(255, 107, 107, 0.9)',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '600',
            zIndex: 10,
            backdropFilter: 'blur(10px)'
          }}>
            {Math.round(currentMatch.compatibilityScore)}% Match
          </div>

          {/* Profile Image */}
          <div style={{ position: 'relative' }}>
            <img
              src={currentMatch.mainPhoto}
              alt={currentMatch.name}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Profile Info */}
          <div style={{ padding: '25px' }}>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '8px' }}>
                {currentMatch.name}, {currentMatch.age}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', marginBottom: '12px' }}>
                <MapPin size={16} />
                <span>{currentMatch.location}</span>
              </div>
            </div>

            {/* Pho Personality */}
            {currentMatch.phoPersonality && (
              <div style={{ 
                background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)',
                color: 'white',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '16px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>
                  {currentMatch.phoPersonality.emoji}
                </div>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>
                  {currentMatch.phoPersonality.title}
                </div>
              </div>
            )}

            {/* Bio */}
            <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>
              {currentMatch.bio}
            </p>

            {/* Pho Journey Preview */}
            {currentMatch.phoJourney && currentMatch.phoJourney.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#333', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🍜 Recent Pho Adventure
                </h4>
                <div style={{ 
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  padding: '12px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center'
                }}>
                  <img
                    src={currentMatch.phoJourney[0].image}
                    alt={currentMatch.phoJourney[0].restaurant}
                    style={{
                      width: '60px',
                      height: '60px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', color: '#333', marginBottom: '4px' }}>
                      {currentMatch.phoJourney[0].restaurant}
                    </div>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          fill={star <= currentMatch.phoJourney[0].rating ? '#ffd700' : '#e0e0e0'}
                          color={star <= currentMatch.phoJourney[0].rating ? '#ffd700' : '#e0e0e0'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Buttons */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px',
        marginBottom: '20px'
      }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePass}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '3px solid #ddd',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease'
          }}
        >
          <X size={28} color="#999" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '3px solid #ff6b6b',
            background: '#ff6b6b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(255, 107, 107, 0.3)',
            transition: 'all 0.2s ease'
          }}
        >
          <Heart size={28} color="white" fill="white" />
        </motion.button>
      </div>

      {/* Match Counter */}
      <div style={{ textAlign: 'center', color: '#999', fontSize: '14px' }}>
        {currentMatchIndex + 1} of {dailyMatches.length} • Resets daily at midnight
      </div>
    </div>
  );
};

export default DailyMatches;
