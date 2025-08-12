import { Mission, GameProgress, ContactMessage } from '@shared/schema';

// Default missions data for frontend-only version
export const defaultMissions: Mission[] = [
  {
    id: "default-mission-1",
    name: "Panique au Môle",
    accessCode: "12345",
    duration: "2-3 heures",
    difficulty: "Intermédiaire",
    recommendedAge: "12+",
    location: "Montagne du Môle (Outdoor)",
    isActive: true,
    createdAt: new Date(),
  }
];

// Local storage keys
const STORAGE_KEYS = {
  MISSIONS: 'mole_missions',
  GAME_PROGRESS: 'mole_game_progress',
  CONTACT_MESSAGES: 'mole_contact_messages',
  UNLOCKED_MISSIONS: 'mole_unlocked_missions'
};

export class LocalStorageService {
  // Missions
  static getMissions(): Mission[] {
    const stored = localStorage.getItem(STORAGE_KEYS.MISSIONS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultMissions;
      }
    }
    // Initialize with default missions
    this.saveMissions(defaultMissions);
    return defaultMissions;
  }

  static saveMissions(missions: Mission[]): void {
    localStorage.setItem(STORAGE_KEYS.MISSIONS, JSON.stringify(missions));
  }

  static getMissionByAccessCode(accessCode: string): Mission | undefined {
    const missions = this.getMissions();
    return missions.find(mission => mission.accessCode === accessCode && mission.isActive);
  }

  // Game Progress
  static getGameProgress(sessionId: string): GameProgress | undefined {
    const stored = localStorage.getItem(STORAGE_KEYS.GAME_PROGRESS);
    if (stored) {
      try {
        const allProgress = JSON.parse(stored);
        return allProgress[sessionId];
      } catch {
        return undefined;
      }
    }
    return undefined;
  }

  static saveGameProgress(sessionId: string, progress: Partial<GameProgress>): void {
    const stored = localStorage.getItem(STORAGE_KEYS.GAME_PROGRESS);
    let allProgress: Record<string, any> = {};
    
    if (stored) {
      try {
        allProgress = JSON.parse(stored);
      } catch {
        allProgress = {};
      }
    }

    allProgress[sessionId] = {
      ...allProgress[sessionId],
      ...progress,
      sessionId,
      updatedAt: new Date(),
    };

    localStorage.setItem(STORAGE_KEYS.GAME_PROGRESS, JSON.stringify(allProgress));
  }

  // Contact Messages
  static saveContactMessage(message: string): { success: boolean; id: string } {
    const stored = localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES);
    let messages = [];
    
    if (stored) {
      try {
        messages = JSON.parse(stored);
      } catch {
        messages = [];
      }
    }

    const newMessage: ContactMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      message,
      createdAt: new Date(),
    };

    messages.push(newMessage);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(messages));

    return { success: true, id: newMessage.id };
  }

  // Unlocked Missions
  static getUnlockedMissions(): string[] {
    const stored = localStorage.getItem(STORAGE_KEYS.UNLOCKED_MISSIONS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  }

  static addUnlockedMission(missionId: string): void {
    const unlocked = this.getUnlockedMissions();
    if (!unlocked.includes(missionId)) {
      unlocked.push(missionId);
      localStorage.setItem(STORAGE_KEYS.UNLOCKED_MISSIONS, JSON.stringify(unlocked));
    }
  }

  // Clear all data (for testing/reset)
  static clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }
}