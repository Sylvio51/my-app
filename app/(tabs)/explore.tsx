import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Linking } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Contact {
  id: string;
  name: string;
  phone: string;
  role: string;
}

const contacts: Contact[] = [
  {
    id: '1',
    name: 'Service de Police',
    phone: '17',
    role: 'Urgences'
  },
  {
    id: '2',
    name: 'Pompiers',
    phone: '18',
    role: 'Urgences'
  },
  {
    id: '3',
    name: 'SAMU',
    phone: '15',
    role: 'Urgences médicales'
  },
  {
    id: '4',
    name: 'DDE (Direction Départementale de l\'Équipement)',
    phone: '01 23 45 67 89',
    role: 'Routes et infrastructure'
  },
  {
    id: '5',
    name: 'SNCF',
    phone: '3635',
    role: 'Passages à niveau'
  },
  {
    id: '6',
    name: 'EDF',
    phone: '09 69 32 15 15',
    role: 'Lignes électriques'
  },
  {
    id: '7',
    name: 'France Télécom',
    phone: '1014',
    role: 'Lignes téléphoniques'
  },
  {
    id: '8',
    name: 'Gendarmerie',
    phone: '17',
    role: 'Sécurité routière'
  },
  {
    id: '9',
    name: 'Théo',
    phone: '06 47 27 84 37',
    role: 'Juste le boss'
  }
];

export default function ContactsScreen() {
  const colorScheme = useColorScheme();

  const callContact = (phone: string) => {
    const phoneUrl = `tel:${phone}`;
    Linking.openURL(phoneUrl).catch(err => {
      console.error('Erreur lors de l\'appel:', err);
    });
  };

  const renderContact = ({ item }: { item: Contact }) => (
    <ThemedView style={styles.contactCard}>
      <ThemedView style={styles.contactInfo}>
        <ThemedText type="subtitle" style={styles.contactName}>
          {item.name}
        </ThemedText>
        <ThemedText style={styles.contactRole}>
          {item.role}
        </ThemedText>
        <ThemedText style={styles.contactPhone}>
          📞 {item.phone}
        </ThemedText>
      </ThemedView>
      <TouchableOpacity
        style={styles.callButton}
        onPress={() => callContact(item.phone)}
      >
        <IconSymbol name="phone.fill" size={20} color="white" />
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Contacts Utiles
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Contacts fixes pour les situations d'urgence
        </ThemedText>
      </ThemedView>

      <FlatList
        data={contacts}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
    paddingTop: 60,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.7,
    fontSize: 16,
  },
  list: {
    flex: 1,
  },
  contactCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  contactRole: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 16,
    fontWeight: '500',
  },
  callButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    backgroundColor: '#28A745', // Couleur verte visible
    borderWidth: 2,
    borderColor: '#1E7E34',
  },
});
