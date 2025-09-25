// Service de stockage local pour les obstacles
// Utilise localStorage en mode web et AsyncStorage sur mobile

import AsyncStorage from '@react-native-async-storage/async-storage';

interface Obstacle {
  id: string;
  title: string;
  description: string;
  latitude?: number;
  longitude?: number;
}

class StorageService {
  private static instance: StorageService;
  private readonly STORAGE_KEY = 'obstacles';

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  async getObstacles(): Promise<Obstacle[]> {
    try {
      // Pour le web, utiliser localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
      }
      
      // Pour React Native, utiliser AsyncStorage
      const stored = await AsyncStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
      return [];
    }
  }

  async saveObstacles(obstacles: Obstacle[]): Promise<void> {
    try {
      // Pour le web, utiliser localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(obstacles));
        return;
      }
      
      // Pour React Native, utiliser AsyncStorage
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(obstacles));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des obstacles:', error);
      throw error;
    }
  }

  async addObstacle(obstacle: Obstacle): Promise<void> {
    const obstacles = await this.getObstacles();
    obstacles.push(obstacle);
    await this.saveObstacles(obstacles);
  }

  async deleteObstacle(id: string): Promise<void> {
    const obstacles = await this.getObstacles();
    const filteredObstacles = obstacles.filter(obstacle => obstacle.id !== id);
    await this.saveObstacles(filteredObstacles);
  }
}

export default StorageService;
export type { Obstacle };
