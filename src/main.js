/**
 * SpeakEasy AI — Main Application Entry Point
 * 
 * This file initializes the app, handles screen routing,
 * and sets up the global application state.
 */

import { renderHomeScreen } from './screens/home-screen.js';
import { renderCallScreen } from './screens/call-screen.js';

// ── Application State ──
const appState = {
  currentScreen: 'home', // 'home' | 'call' | 'dashboard'
  conversationMode: 'casual', // 'casual' | 'professional' | 'scenario'
};

// ── Screen Router ──
function navigateTo(screen, options = {}) {
  appState.currentScreen = screen;
  Object.assign(appState, options);
  render();
}

// ── Main Render Function ──
function render() {
  const app = document.getElementById('app');
  app.innerHTML = ''; // Clear current screen

  switch (appState.currentScreen) {
    case 'home':
      renderHomeScreen(app, { navigateTo });
      break;
    case 'call':
      renderCallScreen(app, { navigateTo, mode: appState.conversationMode });
      break;
    default:
      renderHomeScreen(app, { navigateTo });
  }
}

// ── Initialize App ──
document.addEventListener('DOMContentLoaded', () => {
  render();
});
