import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ExploreScreen from '../screens/ExploreScreen';
import HomeScreen from '../screens/HomeScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const iconMap = {
  Home: {
    active: 'home',
    inactive: 'home-outline',
  },
  Explore: {
    active: 'compass',
    inactive: 'compass-outline',
  },
  Notifications: {
    active: 'bell',
    inactive: 'bell-outline',
  },
  Profile: {
    active: 'account',
    inactive: 'account-outline',
  },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0f766e',
        tabBarInactiveTintColor: '#7c8799',
        tabBarStyle: {
          height: 68,
          paddingBottom: 10,
          paddingTop: 8,
          borderTopColor: '#d9e2ef',
          backgroundColor: '#ffffff',
        },
        tabBarIcon: ({ color, size, focused }) => {
          const icons = iconMap[route.name];
          return (
            <MaterialCommunityIcons
              name={focused ? icons.active : icons.inactive}
              color={color}
              size={size}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
