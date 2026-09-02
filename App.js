import React, { useCallback, useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { View } from 'react-native';
import Text from './src/components/AppText';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { ProgressProvider } from './src/context/ProgressContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { LanguageProvider, useLanguage } from './src/context/LanguageContext';
import { AttendanceProvider } from './src/context/AttendanceContext';
import TabIcon from './src/components/TabIcon';
import AppSplash from './src/components/AppSplash';
import HeaderBackButton from './src/components/HeaderBackButton';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import CourseDetailScreen from './src/screens/CourseDetailScreen';
import LessonScreen from './src/screens/LessonScreen';
import QuizScreen from './src/screens/QuizScreen';
import CertificateScreen from './src/screens/CertificateScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import ChatScreen from './src/screens/ChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Keep the native splash on screen until we've hydrated auth/progress/theme
// from AsyncStorage — otherwise there's a flash of blank/wrong-theme content
// between the native splash disappearing and our own state being ready.
SplashScreen.preventAutoHideAsync().catch(() => { });
SplashScreen.setOptions({ duration: 300, fade: true });

const Stack = createNativeStackNavigator();
const HomeStackNav = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Screens reached by drilling into a course from Home. They're a focused,
// single-purpose flow (with their own back button) — the bottom tab bar
// should get out of the way instead of sitting over their content.
const HOME_DETAIL_ROUTES = ['CourseDetail', 'Lesson', 'Quiz', 'Certificate'];

function getHomeTabBarStyle(route, colors) {
  const routeName = getFocusedRouteNameFromRoute(route) ?? 'HomeMain';
  const base = {
    backgroundColor: colors.surface,
    borderTopColor: colors.primary,
    borderTopWidth: 2,
  };
  return HOME_DETAIL_ROUTES.includes(routeName) ? { ...base, display: 'none' } : base;
}

function HomeStack() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  return (
    <HomeStackNav.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { color: colors.primary, fontWeight: '700', fontSize: 17 },
        // native-stack's title is a native (OS-rendered) view, so it ignores
        // our own no-font-scaling Text wrapper and the device's "larger
        // text" setting can blow it up regardless — render it ourselves
        // with a fixed size instead of letting the OS own it.
        headerTitle: ({ children }) => (
          <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 17 }} numberOfLines={1}>
            {children}
          </Text>
        ),
        headerTintColor: colors.primary,
        headerShadowVisible: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {/* HomeScreen owns its own top area (greeting, progress, hero) —
          the native header would just repeat the brand name right above it. */}
      <HomeStackNav.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStackNav.Screen
        name="CourseDetail"
        component={CourseDetailScreen}
        options={({ navigation }) => ({
          title: t('nav.course'),
          headerLeft: () => <HeaderBackButton onPress={() => navigation.goBack()} />,
        })}
      />
      <HomeStackNav.Screen
        name="Lesson"
        component={LessonScreen}
        options={({ navigation }) => ({
          title: t('nav.lesson'),
          headerLeft: () => <HeaderBackButton onPress={() => navigation.goBack()} />,
        })}
      />
      <HomeStackNav.Screen
        name="Quiz"
        component={QuizScreen}
        options={({ navigation }) => ({
          title: t('nav.quiz'),
          headerLeft: () => <HeaderBackButton onPress={() => navigation.goBack()} />,
        })}
      />
      <HomeStackNav.Screen
        name="Certificate"
        component={CertificateScreen}
        options={({ navigation }) => ({
          title: t('nav.certificate'),
          headerLeft: () => <HeaderBackButton onPress={() => navigation.goBack()} />,
        })}
      />
    </HomeStackNav.Navigator>
  );
}

function MainTabs() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.primary,
          borderTopWidth: 2,
        },
        tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
        tabBarIcon: ({ focused }) => <TabIcon route={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={({ route }) => ({
          tabBarLabel: t('nav.home'),
          tabBarStyle: getHomeTabBarStyle(route, colors),
        })}
      />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ tabBarLabel: t('nav.progress') }} />
      <Tab.Screen name="Chat" component={ChatScreen} options={{ tabBarLabel: t('nav.chat') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: t('nav.profile') }} />
    </Tab.Navigator>
  );
}

function RootNavigator({ onReady }) {
  const { user, loading: authLoading } = useAuth();
  const { colors, isDark, loading: themeLoading } = useTheme();
  const { loading: langLoading } = useLanguage();
  const ready = !authLoading && !themeLoading && !langLoading;

  useEffect(() => {
    if (ready) onReady();
  }, [ready, onReady]);

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  if (!ready) {
    // Native splash is still covering the screen at this point (we only
    // hide it in onReady above), so this just needs to exist — it never
    // actually gets seen mid-transition.
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {user ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function ThemedApp() {
  const { colors, isDark, loading: themeLoading } = useTheme();
  const [showBrandedSplash, setShowBrandedSplash] = useState(true);

  const handleReady = useCallback(() => {
    // Hand off from the native splash to our animated in-JS one, then let
    // AppSplash's own entrance animation play out before revealing the app.
    SplashScreen.hideAsync().catch(() => { });
    setTimeout(() => setShowBrandedSplash(false), 900);
  }, []);

  if (themeLoading) return <View style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootNavigator onReady={handleReady} />
      {showBrandedSplash && (
        <View style={{ ...StyleSheetAbsoluteFill, backgroundColor: colors.background }}>
          <AppSplash />
        </View>
      )}
    </View>
  );
}

const StyleSheetAbsoluteFill = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 };

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ProgressProvider>
            <AttendanceProvider>
              <ThemedApp />
            </AttendanceProvider>
          </ProgressProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
