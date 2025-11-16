import type { Quest } from '../types'; // Import our Quest type

// Define the props
interface ViewQuestsProps {
  quests: Quest[]; // The prop is an array of Quest objects
  onBack: () => void;
}

export default function ViewQuests({ quests, onBack }: ViewQuestsProps) {
  return (
    <div className="view-container">
      <h2>Available Quests</h2>
      {quests.map((quest) => (
        <div key={quest.id} className="card">
          <h3>Quest {quest.id}: {quest.name}</h3>
          <p><strong>Summary:</strong> {quest.summary}</p>
          <p><strong>Rewards:</strong> {quest.reward_gold} gold, Items: {quest.reward_items.join(', ')}</p>
        </div>
      ))}
      <button onClick={onBack} className="back-button">&larr; Back to Menu</button>
    </div>
  );
}