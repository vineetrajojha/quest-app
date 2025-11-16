// Defines the structure for a single region
export interface Region {
  name: string;
  description: string;
  enemies: string[];
  loot_table: string[];
}

// Defines the structure for a single quest
export interface Quest {
  id: number;
  name: string;
  summary: string;
  reward_gold: number;
  reward_items: string[];
}

// Defines the entire structure of your game_data.json
export interface GameData {
  game_title: string;
  version: string;
  player: {
    starting_health: number;
    starting_gold: number;
    inventory: string[];
  };
  world: {
    regions: Region[];
  };
  quests: Quest[];
  settings: {
    difficulty: string;
    audio: boolean;
    graphics_quality: string;
  };
}