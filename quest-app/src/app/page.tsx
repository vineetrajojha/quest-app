'use client';

import { useState, useEffect } from 'react';

// NEW, correct imports (using path aliases):
import MainMenu from '@/components/MainMenu';
import ViewRegions from '@/components/ViewRegions';
import ViewQuests from '@/components/ViewQuests';
import StartDemo from '@/components/StartDemo';

import type { GameData } from './types'; // This import is still correct

// Define a type for our possible views
type ViewState = 'menu' | 'start' | 'regions' | 'quests';

export default function Home() {
  // Use our types with useState
  const [gameData, setGameData] = useState<GameData | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('menu');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Type the fetch response
    fetch('/api/game-data')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch game data');
        }
        // Tell TypeScript the JSON response will be of type GameData
        return res.json() as Promise<GameData>;
      })
      .then((data) => {
        setGameData(data);
        setIsLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const renderView = () => {
    if (isLoading) {
      return <div className="loading">Loading game data...</div>;
    }
    if (error) {
      return <div className="error">Error: {error}</div>;
    }
    if (!gameData) {
      return null;
    }

    switch (currentView) {
      case 'start':
        return <StartDemo onBack={() => setCurrentView('menu')} />;
      case 'regions':
        return <ViewRegions regions={gameData.world.regions} onBack={() => setCurrentView('menu')} />;
      case 'quests':
        return <ViewQuests quests={gameData.quests} onBack={() => setCurrentView('menu')} />;
      case 'menu':
      default:
        return <MainMenu gameTitle={gameData.game_title} onSelectView={setCurrentView} />;
    }
  };

  return (
    <main className="game-container">
      {gameData && (
        <header className="game-header">
          <h1>Welcome to {gameData.game_title.toUpperCase()} (v{gameData.version})</h1>
        </header>
      )}
      
      <div className="game-content">
        {renderView()}
      </div>
    </main>
  );
}