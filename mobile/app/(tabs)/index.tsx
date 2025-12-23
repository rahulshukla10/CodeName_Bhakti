import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocationStore } from '../../stores/locationStore';
import { useEffect } from 'react';
import Icon from '@expo/vector-icons/MaterialIcons';

export default function HomeScreen() {
  const { t } = useTranslation();
  const { getCurrentLocation, location } = useLocationStore();

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>{t('home.greeting')}</Text>
        <Text style={styles.location}>
          {location ? `${location.latitude}, ${location.longitude}` : t('home.loadingLocation')}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('home.nearbyMandirs')}</Text>
        {/* TODO: Implement nearby mandirs list */}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('home.upcomingEvents')}</Text>
        {/* TODO: Implement upcoming events list */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});

