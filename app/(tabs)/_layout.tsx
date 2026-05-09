import { Tabs } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { Redirect } from 'expo-router';

export default function TabsLayout() {
  const { user } = useAuth();

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#d4af37',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#332a10',
          backgroundColor: '#0d0d0d',
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#0d0d0d',
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          color: '#d4af37',
        },
        sceneStyle: {
          backgroundColor: '#050505',
        }
      }}>
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarLabel: 'Community',
        }}
      />
      <Tabs.Screen
        name="skills"
        options={{
          title: 'Internships',
          tabBarLabel: 'Internships',
        }}
      />
    </Tabs>
  );
}
