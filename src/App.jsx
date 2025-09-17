import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNavigation from './components/BottomNavigation';
import PhoDiscovery from './pages/PhoDiscovery';
import Profile from './pages/Profile';
import Matches from './pages/Matches';
import PhoPedia from './pages/PhoPedia';
import TopSpots from './pages/TopSpots';
import PhoQuiz from './pages/PhoQuiz';
import Welcome from './pages/Welcome';
import DailyMatches from './pages/DailyMatches';
import PostDateRating from './pages/PostDateRating';
import { mockUsers, generateMockDateData } from './data/mockData';

function App() {
  const [currentUser, setCurrentUser] = useState(mockUsers[0]); // Maya as current user
  const [activeTab, setActiveTab] = useState('matches');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingDateRating, setPendingDateRating] = useState(null);
  const [showDateRating, setShowDateRating] = useState(false);

  // Check user status on app load
  useEffect(() => {
    const checkUserStatus = () => {
      const hasVisitedBefore = localStorage.getItem('hasVisitedBefore');
      const userQuizData = localStorage.getItem('userQuizData');
      const pendingRating = localStorage.getItem('pendingDateRating');
      
      // Check for pending date rating first
      if (pendingRating === 'true') {
        const savedDateData = localStorage.getItem('pendingDateData');
        if (savedDateData) {
          setPendingDateRating(JSON.parse(savedDateData));
          setShowDateRating(true);
          setIsLoading(false);
          return;
        }
      }
      
      if (!hasVisitedBefore) {
        // First time visitor
        setIsFirstTime(true);
        setHasCompletedQuiz(false);
        setActiveTab('welcome');
      } else if (userQuizData) {
        // Returning user with quiz completed
        const quizData = JSON.parse(userQuizData);
        setHasCompletedQuiz(true);
        
        // Update current user with saved quiz data
        setCurrentUser(prev => ({
          ...prev,
          quizAnswers: quizData.answers,
          phoPersonality: quizData.personality
        }));
        
        setActiveTab('matches'); // Go to daily matches
      } else {
        // Returning user but no quiz completed
        setIsFirstTime(false);
        setHasCompletedQuiz(false);
        setActiveTab('quiz');
      }
      
      setIsLoading(false);
    };

    checkUserStatus();
  }, []);

  const handleWelcomeComplete = () => {
    localStorage.setItem('hasVisitedBefore', 'true');
    setIsFirstTime(false);
    setActiveTab('quiz');
  };

  const handleSkipToApp = () => {
    localStorage.setItem('hasVisitedBefore', 'true');
    setIsFirstTime(false);
    setActiveTab('discovery');
  };

  const handleQuizComplete = (answers, personality) => {
    // Save quiz data
    const quizData = {
      answers,
      personality,
      completedAt: new Date().toISOString()
    };
    
    localStorage.setItem('userQuizData', JSON.stringify(quizData));
    localStorage.setItem('hasVisitedBefore', 'true');
    
    // Update current user
    setCurrentUser(prev => ({
      ...prev,
      quizAnswers: answers,
      phoPersonality: personality
    }));
    
    setHasCompletedQuiz(true);
    setActiveTab('matches'); // Go to daily matches after quiz
  };

  const handleSwitchToQuiz = () => {
    setActiveTab('quiz');
  };

  const handleDateRatingComplete = (ratingData) => {
    console.log('Date rating completed:', ratingData);
    
    // Clear pending rating
    localStorage.removeItem('pendingDateRating');
    localStorage.removeItem('pendingDateData');
    
    // Hide rating screen and continue to app
    setShowDateRating(false);
    setPendingDateRating(null);
    
    // Show a success message or update UI as needed
    // For now, just continue to the main app
  };

  const handleDateRatingSkip = () => {
    localStorage.setItem('pendingDateRating', 'false');
    setShowDateRating(false);
    setPendingDateRating(null);
  };

  // Demo function to simulate a date happening
  const simulateDate = () => {
    // Get a random user from the available matches
    const availableMatches = mockUsers.filter(user => user.id !== currentUser.id);
    const randomMatch = availableMatches[Math.floor(Math.random() * availableMatches.length)];
    
    // Generate mock date data
    const dateData = generateMockDateData(randomMatch);
    
    // Save to localStorage to simulate app detecting the date
    localStorage.setItem('pendingDateRating', 'true');
    localStorage.setItem('pendingDateData', JSON.stringify(dateData));
    
    // For demo, immediately show the rating (in real app, this would happen on next app launch)
    alert('🍜 Date detected! We noticed you visited ' + dateData.restaurant.name + ' with ' + dateData.match.name + '! Refresh the page to rate your experience.');
  };

  // Loading state
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🍜</div>
        <h2 style={{ color: 'white', marginBottom: '10px' }}>Loading Pho Mate...</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>Getting everything ready for you!</p>
      </div>
    );
  }

  // Date rating flow
  if (showDateRating && pendingDateRating) {
    return (
      <PostDateRating
        dateData={pendingDateRating}
        onRatingComplete={handleDateRatingComplete}
        onSkip={handleDateRatingSkip}
      />
    );
  }

  // Welcome flow for first-time users
  if (isFirstTime) {
    return (
      <Welcome 
        onStartQuiz={handleWelcomeComplete}
        onSkipToApp={handleSkipToApp}
      />
    );
  }

  // Quiz flow for users who haven't completed it or are retaking it
  if (activeTab === 'quiz') {
    return (
      <Router>
        <div className="App">
          <PhoQuiz 
            currentUser={currentUser} 
            onQuizComplete={handleQuizComplete}
          />
        </div>
      </Router>
    );
  }

  // Main app for users who have completed the quiz
  return (
    <Router>
      <div className="App">
        <Header currentUser={currentUser} />
        
        {/* Demo Button for Testing Date Rating */}
        <div style={{ 
          position: 'fixed', 
          top: '80px', 
          right: '20px', 
          zIndex: 1000,
          background: 'rgba(255, 107, 107, 0.9)',
          backdropFilter: 'blur(10px)',
          padding: '8px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          color: 'white',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(255, 107, 107, 0.3)'
        }}
        onClick={simulateDate}
        >
          🍜 Simulate Date
        </div>
        
        <main style={{ paddingBottom: '80px' }}>
          <Routes>
            <Route path="/" element={
              activeTab === 'matches' ? <DailyMatches currentUser={currentUser} /> :
              activeTab === 'discovery' ? <PhoDiscovery currentUser={currentUser} /> :
              activeTab === 'quiz' ? <PhoQuiz currentUser={currentUser} onQuizComplete={handleQuizComplete} /> :
              activeTab === 'profile' ? <Profile currentUser={currentUser} onSwitchToQuiz={handleSwitchToQuiz} /> :
              activeTab === 'phopedia' ? <PhoPedia /> :
              activeTab === 'spots' ? <TopSpots /> :
              <DailyMatches currentUser={currentUser} />
            } />
          </Routes>
        </main>

        <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </Router>
  );
}

export default App;
