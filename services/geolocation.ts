// Service de géolocalisation pour React Native et Web

import * as Location from 'expo-location';

interface Position {
  latitude: number;
  longitude: number;
}

interface GeolocationError {
  code: number;
  message: string;
}

class GeolocationService {
  private static instance: GeolocationService;

  public static getInstance(): GeolocationService {
    if (!GeolocationService.instance) {
      GeolocationService.instance = new GeolocationService();
    }
    return GeolocationService.instance;
  }

  async getCurrentPosition(): Promise<Position> {
    try {
      // Vérifier si nous sommes sur le web
      if (typeof window !== 'undefined' && navigator.geolocation) {
        return new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              resolve({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              });
            },
            (error) => {
              reject({
                code: error.code,
                message: this.getErrorMessage(error.code),
              });
            },
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0,
            }
          );
        });
      } else {
        // Pour React Native, utiliser expo-location
        const { status } = await Location.requestForegroundPermissionsAsync();
        
        if (status !== 'granted') {
          throw {
            code: 1,
            message: 'Permission de géolocalisation refusée',
          };
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        return {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
      }
    } catch (error: any) {
      throw {
        code: error.code || 0,
        message: error.message || 'Erreur de géolocalisation',
      };
    }
  }

  private getErrorMessage(code: number): string {
    switch (code) {
      case 1:
        return 'Permission de géolocalisation refusée';
      case 2:
        return 'Position indisponible';
      case 3:
        return 'Délai d\'attente dépassé';
      default:
        return 'Erreur de géolocalisation inconnue';
    }
  }

  // Méthode pour demander la permission (web)
  async requestPermission(): Promise<boolean> {
    if (typeof window !== 'undefined' && navigator.permissions) {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
        return permission.state === 'granted';
      } catch (error) {
        return false;
      }
    }
    return false;
  }
}

export default GeolocationService;
export type { Position, GeolocationError };
