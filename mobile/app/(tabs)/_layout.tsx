import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Icon from '@expo/vector-icons/MaterialIcons';

export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#4CAF50',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('navigation.home'),
          tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mandirs"
        options={{
          title: t('navigation.mandirs'),
          tabBarIcon: ({ color, size }) => <Icon name="temple-hindu" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="shorts"
        options={{
          title: t('navigation.shorts'),
          tabBarIcon: ({ color, size }) => <Icon name="play-circle" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="donations"
        options={{
          title: t('navigation.donations'),
          tabBarIcon: ({ color, size }) => <Icon name="favorite" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('navigation.profile'),
          tabBarIcon: ({ color, size }) => <Icon name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

