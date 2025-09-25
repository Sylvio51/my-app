import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import StorageService, { Obstacle } from '@/services/storage';

export default function ObstaclesScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const colorScheme = useColorScheme();

  // Charger les obstacles depuis le stockage local
  useEffect(() => {
    loadObstacles();
  }, []);

  // Recharger les obstacles quand l'écran redevient actif
  useFocusEffect(
    React.useCallback(() => {
      loadObstacles();
    }, [])
  );

  const loadObstacles = async () => {
    try {
      const storageService = StorageService.getInstance();
      const obstacles = await storageService.getObstacles();
      setObstacles(obstacles);
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
    }
  };

  const deleteObstacle = (id: string) => {
    Alert.alert(
      'Supprimer l\'obstacle',
      'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              const storageService = StorageService.getInstance();
              await storageService.deleteObstacle(id);
              await loadObstacles(); // Recharger la liste
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer l\'obstacle');
            }
          },
        },
      ]
    );
  };

  const renderObstacle = ({ item }: { item: Obstacle }) => (
    <ThemedView style={styles.obstacleCard}>
      <ThemedView style={styles.obstacleHeader}>
        <ThemedText type="subtitle" style={styles.obstacleTitle}>
          {item.title}
        </ThemedText>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteObstacle(item.id)}
        >
          <IconSymbol name="trash.fill" size={20} color={Colors[colorScheme ?? 'light'].text} />
        </TouchableOpacity>
      </ThemedView>
      <ThemedText style={styles.obstacleDescription}>
        {item.description}
      </ThemedText>
      {item.latitude && item.longitude && (
        <ThemedText style={styles.coordinates}>
          📍 {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
        </ThemedText>
      )}
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Obstacles du Parcours
        </ThemedText>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/modal')}
        >
          <IconSymbol name="plus" size={24} color="white" />
        </TouchableOpacity>
      </ThemedView>

      {obstacles.length === 0 ? (
        <ThemedView style={styles.emptyState}>
          <IconSymbol name="exclamationmark.triangle" size={64} color={Colors[colorScheme ?? 'light'].text} />
          <ThemedText type="subtitle" style={styles.emptyText}>
            Aucun obstacle enregistré
          </ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Appuyez sur le bouton + pour ajouter votre premier obstacle
          </ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={obstacles}
          renderItem={renderObstacle}
          keyExtractor={(item) => item.id}
          style={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 60,
  },
  title: {
    flex: 1,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF6B35', // Couleur orange visible
    borderWidth: 2,
    borderColor: '#E55A2B',
  },
  list: {
    flex: 1,
  },
  obstacleCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  obstacleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  obstacleTitle: {
    flex: 1,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 8,
  },
  obstacleDescription: {
    marginBottom: 8,
    lineHeight: 20,
  },
  coordinates: {
    fontSize: 12,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    textAlign: 'center',
    opacity: 0.7,
  },
});
