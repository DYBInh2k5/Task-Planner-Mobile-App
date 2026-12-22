import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from './src/stores/authStore';
import { useOnboardingStore } from './src/stores/onboardingStore';
import { theme } from './src/theme';

// Screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ContentDetailScreen from './src/screens/ContentDetailScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import StatsScreen from './src/screens/StatsScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import TaskListScreen from './src/screens/TaskListScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';
import StudyPlanListScreen from './src/screens/StudyPlanListScreen';
import StudyPlanDetailScreen from './src/screens/StudyPlanDetailScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LoadingScreen from './src/screens/LoadingScreen';

// Components
import BottomNavigation from './src/components/BottomNavigation';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TaskStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="TaskList" 
        component={TaskListScreen}
        options={{ title: 'Công việc' }}
      />
      <Stack.Screen 
        name="TaskDetail" 
        component={TaskDetailScreen}
        options={{ title: 'Chi tiết công việc' }}
      />
    </Stack.Navigator>
  );
}

function StudyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="StudyPlanList" 
        component={StudyPlanListScreen}
        options={{ title: 'Kế hoạch học tập' }}
      />
      <Stack.Screen 
        name="StudyPlanDetail" 
        component={StudyPlanDetailScreen}
        options={{ title: 'Chi tiết kế hoạch' }}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }, // Hide default tab bar
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="ContentDetail" component={ContentDetailScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Tasks" component={TaskStack} />
      <Tab.Screen name="Study" component={StudyStack} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const { isAuthenticated, isLoading, checkAuthStatus } = useAuthStore();
  const { hasSeenOnboarding, checkOnboardingStatus, completeOnboarding } = useOnboardingStore();
  const [activeRoute, setActiveRoute] = React.useState('Dashboard');
  const navigationRef = React.useRef<any>(null);

  useEffect(() => {
    const initializeApp = async () => {
      await checkOnboardingStatus();
      await checkAuthStatus();
    };
    initializeApp();
  }, []);

  const handleOnboardingComplete = () => {
    completeOnboarding();
  };

  const handleNavigate = (route: string) => {
    setActiveRoute(route);
    navigationRef.current?.navigate(route);
  };

  const handleAddPress = () => {
    // Navigate to task creation or show modal
    navigationRef.current?.navigate('Tasks');
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!hasSeenOnboarding) {
    return (
      <PaperProvider theme={theme}>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </PaperProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <AuthStack />
        </NavigationContainer>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1 }}>
        <NavigationContainer ref={navigationRef}>
          <MainTabs />
        </NavigationContainer>
        <BottomNavigation
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onAddPress={handleAddPress}
        />
      </View>
    </PaperProvider>
  );
}