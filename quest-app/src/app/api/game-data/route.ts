import { NextResponse } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';
import type { GameData } from '@/app/types'; // Import our new type

export async function GET() {
  try {
    const dataDirectory = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDirectory, './game_data.json');
    
    const fileContents = await fs.readFile(filePath, 'utf8');
    
    // Parse the JSON data and tell TypeScript it matches the GameData interface
    const data: GameData = JSON.parse(fileContents);
    
    // Send the typed data
    return NextResponse.json(data);

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error loading game data" }, { status: 500 });
  }
}