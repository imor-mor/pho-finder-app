// Utility script to reset the app for testing purposes
// Run this in the browser console to clear all data and start fresh

console.log('🍜 Resetting Pho Mate app...');

// Clear all localStorage data
localStorage.removeItem('hasVisitedBefore');
localStorage.removeItem('userQuizData');
localStorage.removeItem('dailyMatches');
localStorage.removeItem('lastRefreshDate');
localStorage.removeItem('likedUsers');
localStorage.removeItem('passedUsers');

console.log('✅ All app data cleared!');
console.log('🔄 Refresh the page to start fresh as a first-time user');

// Optionally refresh the page
if (confirm('Refresh the page now to start fresh?')) {
  window.location.reload();
}
