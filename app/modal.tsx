import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import StorageService, { Obstacle } from '@/services/storage';
import GeolocationService from '@/services/geolocation';

export default function AddObstacleScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [isLoadingGPS, setIsLoadingGPS] = useState(false);
  const colorScheme = useColorScheme();

  const getCurrentLocation = async () => {
    setIsLoadingGPS(true);
    try {
      const geolocationService = GeolocationService.getInstance();
      const position = await geolocationService.getCurrentPosition();
      
      setLatitude(position.latitude.toString());
      setLongitude(position.longitude.toString());
      Alert.alert('Succès', 'Position GPS récupérée avec succès');
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Impossible d\'obtenir la position GPS');
      console.error('Erreur GPS:', error);
    } finally {
      setIsLoadingGPS(false);
    }
  };

  const saveObstacle = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    const newObstacle: Obstacle = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      latitude: latitude ? parseFloat(latitude) : undefined,
      longitude: longitude ? parseFloat(longitude) : undefined,
    };

    try {
      const storageService = StorageService.getInstance();
      await storageService.addObstacle(newObstacle);
      
      Alert.alert('Succès', 'Obstacle ajouté avec succès', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder l\'obstacle');
      console.error('Erreur de sauvegarde:', error);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <IconSymbol name="chevron.left" size={24} color={Colors[colorScheme ?? 'light'].text} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.title}>
          Ajouter un Obstacle
        </ThemedText>
        <ThemedView style={styles.placeholder} />
      </ThemedView>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Titre *</ThemedText>
          <TextInput
            style={[styles.input, { 
              color: Colors[colorScheme ?? 'light'].text,
              borderColor: Colors[colorScheme ?? 'light'].text + '20'
            }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Ex: Feu tricolore à démonter"
            placeholderTextColor={Colors[colorScheme ?? 'light'].text + '60'}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Description *</ThemedText>
          <TextInput
            style={[styles.textArea, { 
              color: Colors[colorScheme ?? 'light'].text,
              borderColor: Colors[colorScheme ?? 'light'].text + '20'
            }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Décrivez l'obstacle en détail..."
            placeholderTextColor={Colors[colorScheme ?? 'light'].text + '60'}
            multiline
            numberOfLines={4}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Coordonnées GPS (optionnel)</ThemedText>
          <ThemedView style={styles.gpsSection}>
            <ThemedView style={styles.coordinateInputs}>
              <ThemedView style={styles.coordinateInput}>
                <ThemedText style={styles.coordinateLabel}>Latitude</ThemedText>
                <TextInput
                  style={[styles.coordinateField, { 
                    color: Colors[colorScheme ?? 'light'].text,
                    borderColor: Colors[colorScheme ?? 'light'].text + '20'
                  }]}
                  value={latitude}
                  onChangeText={setLatitude}
                  placeholder="48.8566"
                  placeholderTextColor={Colors[colorScheme ?? 'light'].text + '60'}
                  keyboardType="numeric"
                />
              </ThemedView>
              <ThemedView style={styles.coordinateInput}>
                <ThemedText style={styles.coordinateLabel}>Longitude</ThemedText>
                <TextInput
                  style={[styles.coordinateField, { 
                    color: Colors[colorScheme ?? 'light'].text,
                    borderColor: Colors[colorScheme ?? 'light'].text + '20'
                  }]}
                  value={longitude}
                  onChangeText={setLongitude}
                  placeholder="2.3522"
                  placeholderTextColor={Colors[colorScheme ?? 'light'].text + '60'}
                  keyboardType="numeric"
                />
              </ThemedView>
            </ThemedView>
            <TouchableOpacity
              style={styles.gpsButton}
              onPress={getCurrentLocation}
              disabled={isLoadingGPS}
            >
              <IconSymbol name={isLoadingGPS ? "arrow.clockwise" : "location.fill"} size={20} color="white" />
              <ThemedText style={styles.gpsButtonText}>
                {isLoadingGPS ? 'Récupération...' : 'Position actuelle'}
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveObstacle}
        >
          <ThemedText style={styles.saveButtonText}>Enregistrer l'obstacle</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  form: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 100,
    textAlignVertical: 'top',
  },
  gpsSection: {
    marginTop: 8,
  },
  coordinateInputs: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  coordinateInput: {
    flex: 1,
  },
  coordinateLabel: {
    fontSize: 14,
    marginBottom: 4,
    opacity: 0.8,
  },
  coordinateField: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
    backgroundColor: '#FF6B35', // Couleur orange visible
    borderWidth: 2,
    borderColor: '#E55A2B',
  },
  gpsButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  saveButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#28A745', // Couleur verte visible
    borderWidth: 2,
    borderColor: '#1E7E34',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
