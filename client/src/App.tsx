import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from './store';
import { HomeParticles, ExploreParticles } from './components/Particles';
import AtmosphericHaze from './components/AtmosphericHaze';
import Navigation from './components/Navigation';
import HomeScreen from './components/HomeScreen';
import ExploreScreen from './components/ExploreScreen';
import LibraryScreen from './components/LibraryScreen';
import VibeScreen from './components/VibeScreen';
import ProfileScreen from './components/ProfileScreen';
import CreateFlow from './components/CreateFlow';
import ScenarioScreen from './components/ScenarioScreen';
import CompletionScreen from './components/CompletionScreen';

export default function App() {
  const { activeTab, showCreateFlow, showRoute, showCompletion, theme } = useStore();

  useEffect(() => {
    document.body.classList.remove('theme-dark', 'theme-light');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  const bg = theme === 'dark' ? 'bg-[#1a1614]' : 'bg-[#faf7f4]';

  // Pick background effect per tab
  const isHome = activeTab === 'home';
  const isExplore = activeTab === 'explore';
  const showFog = activeTab === 'vibe' || activeTab === 'library' || activeTab === 'profile';

  return (
    <div className={`relative h-full w-full overflow-hidden ${bg}`}>
      {/* Background effects — per screen */}
      {isHome && <HomeParticles />}
      {isExplore && <ExploreParticles />}
      {showFog && <AtmosphericHaze />}

      <div className="relative z-[2] h-full">
        {activeTab === 'home' && <HomeScreen />}
        {activeTab === 'explore' && <ExploreScreen />}
        {activeTab === 'library' && <LibraryScreen />}
        {activeTab === 'vibe' && <VibeScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </div>
      {!showCreateFlow && !showRoute && !showCompletion && <Navigation />}
      <AnimatePresence>{showCreateFlow && <CreateFlow />}</AnimatePresence>
      <AnimatePresence>{showRoute && <ScenarioScreen />}</AnimatePresence>
      <AnimatePresence>{showCompletion && <CompletionScreen />}</AnimatePresence>
    </div>
  );
}
