import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, MapPin, Clock, Camera, MessageCircle, ThumbsUp, ThumbsDown } from 'lucide-react';

const PostDateRating = ({ dateData, onRatingComplete, onSkip }) => {
  const [matchRating, setMatchRating] = useState(0);
  const [restaurantRating, setRestaurantRating] = useState(0);
  const [matchReview, setMatchReview] = useState('');
  const [restaurantReview, setRestaurantReview] = useState('');
  const [currentStep, setCurrentStep] = useState(0); // 0: match rating, 1: restaurant rating, 2: complete

  const steps = [
    {
      title: "How Was Your Pho Date?",
      subtitle: "Rate your experience with " + dateData.match.name,
      emoji: "💕",
      component: "match"
    },
    {
      title: "Pho-tastic Restaurant Review!",
      subtitle: "How was " + dateData.restaurant.name + "?",
      emoji: "🍜",
      component: "restaurant"
    }
  ];

  const matchQuickResponses = [
    { emoji: "😍", text: "Amazing chemistry!", value: 5 },
    { emoji: "😊", text: "Great conversation", value: 4 },
    { emoji: "😐", text: "It was okay", value: 3 },
    { emoji: "😕", text: "No spark", value: 2 },
    { emoji: "😬", text: "Not a good match", value: 1 }
  ];

  const restaurantQuickResponses = [
    { emoji: "🤤", text: "Best pho ever!", value: 5 },
    { emoji: "😋", text: "Delicious & authentic", value: 4 },
    { emoji: "🙂", text: "Pretty good", value: 3 },
    { emoji: "😕", text: "Could be better", value: 2 },
    { emoji: "🤢", text: "Not great", value: 1 }
  ];

  const handleNext = () => {
    if (currentStep === 0 && matchRating > 0) {
      setCurrentStep(1);
    } else if (currentStep === 1 && restaurantRating > 0) {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const ratingData = {
      match: {
        rating: matchRating,
        review: matchReview,
        wouldDateAgain: matchRating >= 4
      },
      restaurant: {
        rating: restaurantRating,
        review: restaurantReview,
        wouldRecommend: restaurantRating >= 4
      },
      dateData,
      completedAt: new Date().toISOString()
    };

    // Save to localStorage for demo
    const existingRatings = JSON.parse(localStorage.getItem('dateRatings') || '[]');
    existingRatings.push(ratingData);
    localStorage.setItem('dateRatings', JSON.stringify(existingRatings));

    onRatingComplete(ratingData);
  };

  const handleSkip = () => {
    // Mark as skipped so it doesn't show again
    localStorage.setItem('pendingDateRating', 'false');
    onSkip();
  };

  const StarRating = ({ rating, setRating, size = 32 }) => (
    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '20px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setRating(star)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <Star
            size={size}
            fill={star <= rating ? '#ffd700' : 'transparent'}
            color={star <= rating ? '#ffd700' : '#e0e0e0'}
            style={{ transition: 'all 0.2s ease' }}
          />
        </motion.button>
      ))}
    </div>
  );

  const QuickResponseButtons = ({ responses, onSelect, selectedRating }) => (
    <div style={{ display: 'grid', gap: '8px', marginBottom: '20px' }}>
      {responses.map((response, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(response.value)}
          style={{
            padding: '12px 16px',
            border: '2px solid',
            borderRadius: '12px',
            background: selectedRating === response.value ? '#ff6b6b' : 'white',
            color: selectedRating === response.value ? 'white' : '#333',
            borderColor: selectedRating === response.value ? '#ff6b6b' : '#e0e0e0',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '16px',
            textAlign: 'left'
          }}
        >
          <span style={{ fontSize: '24px' }}>{response.emoji}</span>
          {response.text}
        </motion.button>
      ))}
    </div>
  );

  const currentStepData = steps[currentStep];

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          maxWidth: '500px',
          width: '100%'
        }}
      >
        {/* Header */}
        <motion.div
          style={{
            textAlign: 'center',
            marginBottom: '30px'
          }}
        >
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>
            {currentStepData.emoji}
          </div>
          <h1 style={{ 
            color: 'white', 
            fontSize: '28px', 
            marginBottom: '8px',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            {currentStepData.title}
          </h1>
          <p style={{ 
            color: 'rgba(255,255,255,0.9)', 
            fontSize: '16px',
            textShadow: '0 1px 2px rgba(0,0,0,0.2)'
          }}>
            {currentStepData.subtitle}
          </p>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          key={currentStep}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          className="card"
          style={{
            padding: '30px',
            marginBottom: '20px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)'
          }}
        >
          {currentStep === 0 ? (
            // Match Rating
            <>
              {/* Match Info */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                padding: '16px',
                background: '#f8f9fa',
                borderRadius: '12px'
              }}>
                <img
                  src={dateData.match.mainPhoto}
                  alt={dateData.match.name}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>
                    {dateData.match.name}
                  </h3>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    color: '#666',
                    fontSize: '14px',
                    marginTop: '4px'
                  }}>
                    <MapPin size={14} />
                    {dateData.restaurant.name}
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    color: '#666',
                    fontSize: '14px',
                    marginTop: '2px'
                  }}>
                    <Clock size={14} />
                    {dateData.dateTime}
                  </div>
                </div>
              </div>

              <StarRating rating={matchRating} setRating={setMatchRating} />
              
              <QuickResponseButtons 
                responses={matchQuickResponses}
                onSelect={setMatchRating}
                selectedRating={matchRating}
              />

              <textarea
                value={matchReview}
                onChange={(e) => setMatchReview(e.target.value)}
                placeholder="Tell us more about your date... (optional)"
                className="input"
                rows={3}
                style={{ 
                  fontSize: '14px',
                  marginBottom: '20px',
                  resize: 'vertical'
                }}
              />
            </>
          ) : (
            // Restaurant Rating
            <>
              {/* Restaurant Info */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                padding: '16px',
                background: '#f8f9fa',
                borderRadius: '12px'
              }}>
                <img
                  src={dateData.restaurant.image}
                  alt={dateData.restaurant.name}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '8px',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>
                    {dateData.restaurant.name}
                  </h3>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    color: '#666',
                    fontSize: '14px',
                    marginTop: '4px'
                  }}>
                    <MapPin size={14} />
                    {dateData.restaurant.location}
                  </div>
                  <div style={{ 
                    color: '#666',
                    fontSize: '14px',
                    marginTop: '2px'
                  }}>
                    {dateData.restaurant.cuisine} • {dateData.restaurant.priceRange}
                  </div>
                </div>
              </div>

              <StarRating rating={restaurantRating} setRating={setRestaurantRating} />
              
              <QuickResponseButtons 
                responses={restaurantQuickResponses}
                onSelect={setRestaurantRating}
                selectedRating={restaurantRating}
              />

              <textarea
                value={restaurantReview}
                onChange={(e) => setRestaurantReview(e.target.value)}
                placeholder="How was the pho? Any standout dishes? (optional)"
                className="input"
                rows={3}
                style={{ 
                  fontSize: '14px',
                  marginBottom: '20px',
                  resize: 'vertical'
                }}
              />
            </>
          )}

          {/* Action Buttons */}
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
              disabled={currentStep === 0 ? matchRating === 0 : restaurantRating === 0}
              style={{
                opacity: (currentStep === 0 ? matchRating === 0 : restaurantRating === 0) ? 0.5 : 1,
                cursor: (currentStep === 0 ? matchRating === 0 : restaurantRating === 0) ? 'not-allowed' : 'pointer',
                minWidth: '140px'
              }}
            >
              {currentStep === 0 ? 'Next: Restaurant' : 'Complete Review'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-secondary"
              onClick={handleSkip}
              style={{ 
                background: 'rgba(255, 255, 255, 0.8)',
                color: '#666',
                border: '2px solid rgba(255, 107, 107, 0.3)',
                minWidth: '140px'
              }}
            >
              Skip for now
            </motion.button>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px'
        }}>
          {steps.map((_, index) => (
            <div
              key={index}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: index <= currentStep ? 'white' : 'rgba(255, 255, 255, 0.4)',
                transition: 'all 0.3s ease',
                boxShadow: index <= currentStep ? '0 2px 8px rgba(0,0,0,0.3)' : 'none'
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PostDateRating;
