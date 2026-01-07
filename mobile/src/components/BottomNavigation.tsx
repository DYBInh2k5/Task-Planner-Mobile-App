import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {
  Text,
  Surface,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../theme';

// Remove BlurView import for now to avoid dependency issues
// import { BlurView } from '@react-native-community/blur';

interface NavItem {
  key: string;
  title: string;
  icon: string;
  isActive?: boolean;
}

interface Props {
  activeRoute: string;
  onNavigate: (route: string) => void;
  onAddPress: () => void;
}

export default function BottomNavigation({ activeRoute, onNavigate, onAddPress }: Props) {
  const navItems: NavItem[] = [
    {
      key: 'Dashboard',
      title: 'Trang chủ',
      icon: 'home',
      isActive: activeRoute === 'Dashboard',
    },
    {
      key: 'Explore',
      title: 'Khám phá',
      icon: 'explore',
      isActive: activeRoute === 'Explore',
    },
    {
      key: 'center', // Placeholder for center button
      title: '',
      icon: '',
    },
    {
      key: 'Stats',
      title: 'Thống kê',
      icon: 'assessment', // Changed to valid Material Icons name
      isActive: activeRoute === 'Stats',
    },
    {
      key: 'Profile',
      title: 'Cá nhân',
      icon: 'person',
      isActive: activeRoute === 'Profile',
    },
  ];

  const renderNavItem = (item: NavItem, index: number) => {
    if (item.key === 'center') {
      return (
        <View key={item.key} style={styles.centerButtonContainer}>
          <TouchableOpacity
            style={styles.centerButton}
            onPress={onAddPress}
            activeOpacity={0.8}
          >
            <Surface style={styles.centerButtonSurface} elevation={8}>
              <Icon name="add" size={28} color="white" />
            </Surface>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <TouchableOpacity
        key={item.key}
        style={styles.navItem}
        onPress={() => onNavigate(item.key)}
        activeOpacity={0.7}
      >
        <Icon
          name={item.icon}
          size={24}
          color={item.isActive ? theme.colors.primary : '#9ca3af'}
          style={item.isActive ? styles.activeIcon : undefined}
        />
        <Text
          style={[
            styles.navLabel,
            item.isActive ? styles.activeLabel : styles.inactiveLabel,
          ]}
        >
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Surface style={styles.androidContainer} elevation={8}>
        <View style={styles.navContainer}>
          {navItems.map(renderNavItem)}
        </View>
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  blurContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(229, 231, 235, 0.5)',
  },
  androidContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  navContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingBottom: Platform.OS === 'ios' ? 34 : 8, // Safe area for iOS
    paddingTop: 8,
    height: Platform.OS === 'ios' ? 88 : 72,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
  },
  activeIcon: {
    // Add any active icon styles if needed
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  activeLabel: {
    color: theme.colors.primary,
  },
  inactiveLabel: {
    color: '#9ca3af',
  },
  centerButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20, // Elevate the button
  },
  centerButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButtonSurface: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
});