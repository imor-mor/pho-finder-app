import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Edit3, MapPin, Utensils, Heart } from 'lucide-react';
import { phoPreferences } from '../data/mockData';

const Profile = ({ currentUser, onSwitchToQuiz }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(currentUser);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
    console.log('Profile saved:', editedProfile);
  };

  const addPhoJourneyEntry = () => {
    const newEntry = {
      id: Date.now(),
      restaurant: "New Pho Spot",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
      rating: 5,
      description: "Tell us about this pho experience..."
    };
    setEditedProfile(prev => ({
      ...prev,
      phoJourney: [...prev.phoJourney, newEntry]
    }));
  };

  const updatePhoJourneyEntry = (id, field, value) => {
    setEditedProfile(prev => ({
      ...prev,
      phoJourney: prev.phoJourney.map(entry => 
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    }));
  };

  const removePhoJourneyEntry = (id) => {
    setEditedProfile(prev => ({
      ...prev,
      phoJourney: prev.phoJourney.filter(entry => entry.id !== id)
    }));
  };

  const updatePreference = (category, value) => {
    setEditedProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [category]: value
      }
    }));
  };

  const updateMultiPreference = (category, value, isSelected) => {
    setEditedProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [category]: isSelected 
          ? [...prev.preferences[category], value]
          : prev.preferences[category].filter(item => item !== value)
      }
    }));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ padding: '30px', textAlign: 'center', marginBottom: '20px' }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            src={editedProfile.mainPhoto}
            alt={editedProfile.name}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #ff6b6b'
            }}
          />
          {isEditing && (
            <button
              style={{
                position: 'absolute',
                bottom: '0',
                right: '0',
                background: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
              }}
            >
              <Edit3 size={18} />
            </button>
          )}
        </div>
        
        <h1 style={{ margin: '20px 0 10px 0', fontSize: '28px', color: '#333' }}>
          {isEditing ? (
            <input
              type="text"
              value={editedProfile.name}
              onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
              className="input"
              style={{ textAlign: 'center', fontSize: '28px', fontWeight: 'bold', border: 'none', background: 'transparent' }}
            />
          ) : (
            editedProfile.name
          )}
        </h1>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#666', marginBottom: '20px' }}>
          <MapPin size={16} />
          <span>{editedProfile.location}</span>
        </div>

        <div style={{ marginBottom: '20px' }}>
          {isEditing ? (
            <textarea
              value={editedProfile.bio}
              onChange={(e) => setEditedProfile(prev => ({ ...prev, bio: e.target.value }))}
              className="input"
              rows={3}
              placeholder="Tell us about yourself and your pho journey..."
            />
          ) : (
            <p style={{ color: '#666', lineHeight: '1.6' }}>{editedProfile.bio}</p>
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          {isEditing ? (
            <>
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          )}
        </div>
      </motion.div>

      {/* Pho Journey Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
        style={{ padding: '25px', marginBottom: '20px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333' }}>
            <Utensils color="#ff6b6b" />
            My Pho Journey
          </h2>
          {isEditing && (
            <button
              onClick={addPhoJourneyEntry}
              style={{
                background: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Plus size={20} />
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gap: '20px' }}>
          {editedProfile.phoJourney.map((pho, index) => (
            <motion.div
              key={pho.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '12px',
                padding: '15px',
                position: 'relative'
              }}
            >
              {isEditing && (
                <button
                  onClick={() => removePhoJourneyEntry(pho.id)}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  ×
                </button>
              )}

              <div style={{ display: 'flex', gap: '15px' }}>
                <img
                  src={pho.image}
                  alt={pho.restaurant}
                  style={{
                    width: '100px',
                    height: '80px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    {isEditing ? (
                      <input
                        type="text"
                        value={pho.restaurant}
                        onChange={(e) => updatePhoJourneyEntry(pho.id, 'restaurant', e.target.value)}
                        className="input"
                        style={{ fontSize: '16px', fontWeight: '600', padding: '4px 8px' }}
                      />
                    ) : (
                      <h3 style={{ margin: 0, fontSize: '16px', color: '#333' }}>{pho.restaurant}</h3>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          fill={star <= pho.rating ? '#ffd700' : '#e0e0e0'}
                          color={star <= pho.rating ? '#ffd700' : '#e0e0e0'}
                          style={{ cursor: isEditing ? 'pointer' : 'default' }}
                          onClick={() => isEditing && updatePhoJourneyEntry(pho.id, 'rating', star)}
                        />
                      ))}
                    </div>
                  </div>
                  {isEditing ? (
                    <textarea
                      value={pho.description}
                      onChange={(e) => updatePhoJourneyEntry(pho.id, 'description', e.target.value)}
                      className="input"
                      rows={2}
                      style={{ fontSize: '14px', padding: '8px' }}
                    />
                  ) : (
                    <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.4' }}>{pho.description}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pho Personality */}
      {editedProfile.phoPersonality ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
          style={{ padding: '25px', marginBottom: '20px', textAlign: 'center' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>
            {editedProfile.phoPersonality.emoji}
          </div>
          <h2 style={{ color: '#ff6b6b', marginBottom: '12px', fontSize: '24px' }}>
            {editedProfile.phoPersonality.title}
          </h2>
          <p style={{ color: '#666', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
            {editedProfile.phoPersonality.description}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
            {editedProfile.phoPersonality.traits.map(trait => (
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
          <button
            className="btn btn-secondary"
            onClick={() => onSwitchToQuiz && onSwitchToQuiz()}
            style={{ fontSize: '14px' }}
          >
            🍜 Retake Pho Quiz
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
          style={{ padding: '30px', marginBottom: '20px', textAlign: 'center' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🍜</div>
          <h2 style={{ color: '#ff6b6b', marginBottom: '12px', fontSize: '24px' }}>
            Discover Your Pho Personality!
          </h2>
          <p style={{ color: '#666', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
            Take our fun pho quiz to discover your dating personality and find your perfect pho mate!
          </p>
          <button
            className="btn btn-primary"
            onClick={() => onSwitchToQuiz && onSwitchToQuiz()}
          >
            🍜 Take Pho Quiz
          </button>
        </motion.div>
      )}

      {/* Pho Quiz Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
        style={{ padding: '25px' }}
      >
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333', marginBottom: '20px' }}>
          <Heart color="#ff6b6b" />
          My Pho Profile
        </h2>

        <div style={{ display: 'grid', gap: '20px' }}>
          {/* Broth Preference */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              🍲 Broth Philosophy
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.brothTypes.map(type => {
                const isSelected = editedProfile.quizAnswers?.broth_preference === type.value;
                return (
                  <button
                    key={type.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#ff6b6b' : 'white',
                      color: isSelected ? 'white' : '#ff6b6b',
                      borderColor: '#ff6b6b',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{type.emoji}</span>
                    {type.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Noodle Texture */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              🍜 Noodle Preference
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.noodleTextures.map(texture => {
                const isSelected = editedProfile.quizAnswers?.noodle_texture === texture.value;
                return (
                  <button
                    key={texture.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#ff8e53' : 'white',
                      color: isSelected ? 'white' : '#ff8e53',
                      borderColor: '#ff8e53',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{texture.emoji}</span>
                    {texture.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Eating Style */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              🥄 Eating Style
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.eatingStyles.map(style => {
                const isSelected = editedProfile.quizAnswers?.eating_style === style.value;
                return (
                  <button
                    key={style.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#4CAF50' : 'white',
                      color: isSelected ? 'white' : '#4CAF50',
                      borderColor: '#4CAF50',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{style.emoji}</span>
                    {style.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spice Level */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              🌶️ Heat Tolerance
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.spiceLevels.map(level => {
                const isSelected = editedProfile.quizAnswers?.spice_level === level.value;
                return (
                  <button
                    key={level.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#ff4444' : 'white',
                      color: isSelected ? 'white' : '#ff4444',
                      borderColor: '#ff4444',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{level.emoji}</span>
                    {level.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ideal Date */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              💕 Ideal Pho Date
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.idealDates.map(date => {
                const isSelected = editedProfile.quizAnswers?.ideal_date === date.value;
                return (
                  <button
                    key={date.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#9C27B0' : 'white',
                      color: isSelected ? 'white' : '#9C27B0',
                      borderColor: '#9C27B0',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{date.emoji}</span>
                    {date.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Preference */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              ⏰ Pho Time
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.timePreferences.map(time => {
                const isSelected = editedProfile.quizAnswers?.time_preference === time.value;
                return (
                  <button
                    key={time.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#2196F3' : 'white',
                      color: isSelected ? 'white' : '#2196F3',
                      borderColor: '#2196F3',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{time.emoji}</span>
                    {time.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Garnish Style */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              🌿 Garnish Game
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {phoPreferences.garnishStyles.map(garnish => {
                const isSelected = editedProfile.quizAnswers?.garnish_personality?.includes(garnish.value);
                return (
                  <button
                    key={garnish.value}
                    style={{
                      padding: '8px 12px',
                      border: '2px solid',
                      borderRadius: '16px',
                      background: isSelected ? '#FF9800' : 'white',
                      color: isSelected ? 'white' : '#FF9800',
                      borderColor: '#FF9800',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{garnish.emoji}</span>
                    {garnish.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Relationship Style */}
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600', color: '#333', fontSize: '16px' }}>
              💖 Love Philosophy
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {phoPreferences.relationshipStyles.map(relationship => {
                const isSelected = editedProfile.quizAnswers?.relationship_style === relationship.value;
                return (
                  <button
                    key={relationship.value}
                    style={{
                      padding: '10px 16px',
                      border: '2px solid',
                      borderRadius: '20px',
                      background: isSelected ? '#E91E63' : 'white',
                      color: isSelected ? 'white' : '#E91E63',
                      borderColor: '#E91E63',
                      cursor: 'default',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '600' : '400'
                    }}
                  >
                    <span>{relationship.emoji}</span>
                    {relationship.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
