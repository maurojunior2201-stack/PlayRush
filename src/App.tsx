/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Deals from "@/pages/Deals";
import Creators from "@/pages/Creators";
import Community from "@/pages/Community";
import Profile from "@/pages/Profile";
import GameDetail from "@/pages/GameDetail";
import SplashScreen from "@/components/SplashScreen";
import Onboarding from "@/components/Onboarding";
import Auth from "@/components/Auth";

export default function App() {
  const [appState, setAppState] = useState<'splash' | 'onboarding' | 'auth' | 'main'>('splash');

  useEffect(() => {
    // Check if user has seen onboarding
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    const isAuthenticated = localStorage.getItem('isAuthenticated');

    if (appState === 'splash') {
      // Splash screen handles its own transition via onAnimationComplete
    }
  }, [appState]);

  const handleSplashComplete = () => {
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (hasSeenOnboarding) {
      const isAuthenticated = localStorage.getItem('isAuthenticated');
      setAppState(isAuthenticated ? 'main' : 'auth');
    } else {
      setAppState('onboarding');
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setAppState('auth');
  };

  const handleAuthComplete = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setAppState('main');
  };

  if (appState === 'splash') return <SplashScreen onComplete={handleSplashComplete} />;
  if (appState === 'onboarding') return <Onboarding onComplete={handleOnboardingComplete} />;
  if (appState === 'auth') return <Auth onComplete={handleAuthComplete} />;

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/creators" element={<Creators />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}
