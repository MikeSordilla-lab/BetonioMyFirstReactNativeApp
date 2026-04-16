import { useEffect, useState } from 'react';
import AuthStack from './AuthStack';
import TabNavigator from './TabNavigator';
import SplashScreen from '../screens/SplashScreen';
import { useAuth } from '../context/AuthContext';

export default function RootNavigator() {
  const { isAuthenticated } = useAuth();
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsSplashVisible(false);
    }, 1800);

    return () => clearTimeout(timeoutId);
  }, []);

  if (isSplashVisible) {
    return <SplashScreen />;
  }

  return isAuthenticated ? <TabNavigator /> : <AuthStack />;
}
