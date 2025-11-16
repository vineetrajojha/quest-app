'use client';
import { useState, useEffect } from 'react';

// Define the props
interface StartDemoProps {
  onBack: () => void;
}

// Define the shape of a script line
interface ScriptLine {
  text: string;
  delay: number;
}

export default function StartDemo({ onBack }: StartDemoProps) {
  const [dialogue, setDialogue] = useState<string[]>([]);
  
  const demoScript: ScriptLine[] = [
    { text: "Starting demo adventure...", delay: 1000 },
    { text: "You wake up in Elderwood Village.", delay: 1000 },
    { text: "A villager approaches you with a worried look...", delay: 2000 },
    { text: "Villager: 'Please help us! A precious heirloom is lost in the forest!'", delay: 2000 },
    { text: "Demo complete — this is where the full game begins! :)", delay: 2000 }
  ];

  useEffect(() => {
    let currentLine = 0;
    
    const showNextLine = () => {
      if (currentLine < demoScript.length) {
        const { text, delay } = demoScript[currentLine];
        // Note: No type changes needed for setTimeout
        setTimeout(() => {
          setDialogue(prev => [...prev, text]);
          currentLine++;
          showNextLine();
        }, delay);
      }
    };
    
    showNextLine();
  }, []); // Empty array ensures this runs only once on mount

  return (
    <div className="view-container">
      <h2>Demo Adventure</h2>
      <div className="dialogue-box">
        {dialogue.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
      <button onClick={onBack} className="back-button">&larr; Back to Menu</button>
    </div>
  );
}