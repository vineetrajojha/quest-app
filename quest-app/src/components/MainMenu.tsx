// Define the props this component expects
interface MainMenuProps {
  gameTitle: string;
  onSelectView: (view: 'start' | 'regions' | 'quests') => void;
}

export default function MainMenu({ gameTitle, onSelectView }: MainMenuProps) {
  return (
    <div className="menu-container">
      <h2>Main Menu</h2>
      <nav>
        <button onClick={() => onSelectView('start')}>Start Demo</button>
        <button onClick={() => onSelectView('regions')}>View World Regions</button>
        <button onClick={() => onSelectView('quests')}>View Quests</button>
      </nav>
    </div>
  );
}