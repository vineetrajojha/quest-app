import type { Region } from '../types'; // Import our Region type
import Image from 'next/image'; // We'll keep the image example

// Define the props
interface ViewRegionsProps {
  regions: Region[]; // The prop is an array of Region objects
  onBack: () => void;
}

export default function ViewRegions({ regions, onBack }: ViewRegionsProps) {
  return (
    <div className="view-container">
      <h2>World Regions</h2>
      {regions.map((region) => (
        <div key={region.name} className="card">
          
          {/* Example image from previous step */}
          {region.name === "Elderwood Forest" && (
            <Image 
              src="/elderwood.png"
              alt="Elderwood Forest"
              width={700}
              height={200}
              style={{ objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }}
            />
          )}

          <h3>{region.name}</h3>
          <p>{region.description}</p>
          <p><strong>Enemies:</strong> {region.enemies.join(', ')}</p>
          <p><strong>Loot:</strong> {region.loot_table.join(', ')}</p>
        </div>
      ))}
      <button onClick={onBack} className="back-button">&larr; Back to Menu</button>
    </div>
  );
}