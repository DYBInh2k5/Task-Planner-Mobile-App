import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Switch,
} from 'react-native';
import {
  Text,
  Surface,
  Avatar,
} from 'react-native-paper';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

interface SettingItem {
  id: string;
  title: string;
  icon: string;
  iconColor: string;
  iconBackground: string;
  type: 'navigation' | 'toggle';
  value?: boolean;
  subtitle?: string;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
}

interface SettingGroup {
  title: string;
  items: SettingItem[];
}

interface Props {
  navigation: any;
}

export default function SettingsScreen({ navigation }: Props) {
  const { user, logout } = useAuthStore();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [faceId, setFaceId] = useState(true);

  const settingGroups: SettingGroup[] = [
    {
      title: 'CHUNG',
      items: [
        {
          id: 'language',
          title: 'Ngôn ngữ',
          icon: 'language',
          iconColor: '#2563eb',
          iconBackground: '#dbeafe',
          type: 'navigation',
          subtitle: 'Tiếng Việt',
          onPress: () => {
            // Navigate to language selection
          },
        },
        {
          id: 'notifications',
          title: 'Thông báo',
          icon: 'notifications',
          iconColor: '#ef4444',
          iconBackground: '#fecaca',
          type: 'toggle',
          value: notifications,
          onToggle: setNotifications,
        },
        {
          id: 'darkMode',
          title: 'Giao diện tối',
          icon: 'dark-mode',
          iconColor: '#7c3aed',
          iconBackground: '#e9d5ff',
          type: 'toggle',
          value: darkMode,
          onToggle: setDarkMode,
        },
      ],
    },
    {
      title: 'BẢO MẬT',
      items: [
        {
          id: 'faceId',
          title: 'Face ID',
          icon: 'face',
          iconColor: '#10b981',
          iconBackground: '#d1fae5',
          type: 'toggle',
          value: faceId,
          onToggle: setFaceId,
        },
        {
          id: 'password',
          title: 'Đổi mật khẩu',
          icon: 'lock',
          iconColor: '#f59e0b',
          iconBackground: '#fef3c7',
          type: 'navigation',
          onPress: () => {
            // Navigate to change password
          },
        },
        {
          id: 'devices',
          title: 'Thiết bị đăng nhập',
          icon: 'devices',
          iconColor: '#0ea5e9',
          iconBackground: '#e0f2fe',
          type: 'navigation',
          onPress: () => {
            // Navigate to logged devices
          },
        },
      ],
    },
    {
      title: 'HỖ TRỢ',
      items: [
        {
          id: 'help',
          title: 'Trung tâm trợ giúp',
          icon: 'help',
          iconColor: '#8b5cf6',
          iconBackground: '#ede9fe',
          type: 'navigation',
          onPress: () => {
            // Navigate to help center
          },
        },
        {
          id: 'privacy',
          title: 'Chính sách quyền riêng tư',
          icon: 'privacy-tip',
          iconColor: '#6b7280',
          iconBackground: '#f3f4f6',
          type: 'navigation',
          onPress: () => {
            // Navigate to privacy policy
          },
        },
      ],
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc muốn đăng xuất khỏi ứng dụng?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const renderSettingItem = (item: SettingItem) => {
    const isToggle = item.type === 'toggle';
    
    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.settingItem,
          !isToggle && styles.settingItemClickable,
        ]}
        onPress={!isToggle ? item.onPress : undefined}
        disabled={isToggle}
        activeOpacity={0.7}
      >
        <Surface
          style={[
            styles.settingIcon,
            { backgroundColor: item.iconBackground },
          ]}
          elevation={0}
        >
          <Icon name={item.icon} size={24} color={item.iconColor} />
        </Surface>
        
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{item.title}</Text>
          {item.subtitle && (
            <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
          )}
        </View>
        
        <View style={styles.settingAction}>
          {isToggle ? (
            <Switch
              value={item.value}
              onValueChange={item.onToggle}
              trackColor={{
                false: '#e2e8f0',
                true: theme.colors.primary,
              }}
              thumbColor="white"
              style={styles.switch}
            />
          ) : (
            <View style={styles.navigationAction}>
              {item.subtitle && (
                <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
              )}
              <Icon name="chevron-right" size={20} color="#cbd5e1" />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderSettingGroup = (group: SettingGroup, index: number) => (
    <View key={index} style={styles.settingGroup}>
      <Text style={styles.groupTitle}>{group.title}</Text>
      <Surface style={styles.groupContainer} elevation={1}>
        {group.items.map((item, itemIndex) => (
          <View key={item.id}>
            {renderSettingItem(item)}
            {itemIndex < group.items.length - 1 && <View style={styles.itemDivider} />}
          </View>
        ))}
      </Surface>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <BlurView
        style={styles.header}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(246, 247, 248, 0.9)"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back-ios" size={24} color={theme.colors.onBackground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cài đặt</Text>
        <View style={styles.headerSpacer} />
      </BlurView>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <TouchableOpacity style={styles.profileHeader} activeOpacity={0.7}>
          <Surface style={styles.profileCard} elevation={1}>
            <View style={styles.profileContent}>
              <View style={styles.avatarContainer}>
                <Avatar.Text
                  size={64}
                  label={user?.name?.charAt(0).toUpperCase() || 'U'}
                  style={styles.avatar}
                />
                <Surface style={styles.editBadge} elevation={2}>
                  <Icon name="edit" size={12} color="white" />
                </Surface>
              </View>
              
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{user?.name || 'Người dùng'}</Text>
                <Text style={styles.profileHandle}>@{user?.name?.toLowerCase().replace(' ', '') || 'user'}.design</Text>
              </View>
              
              <Icon name="chevron-right" size={24} color="#cbd5e1" />
            </View>
          </Surface>
        </TouchableOpacity>

        {/* Setting Groups */}
        {settingGroups.map(renderSettingGroup)}

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Surface style={styles.logoutSurface} elevation={0}>
            <Icon name="logout" size={24} color="#dc2626" />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </Surface>
        </TouchableOpacity>

        {/* Version Info */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Phiên bản 2.4.0 (Build 2024)</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 12 : 28,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226, 232, 240, 0.5)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.onBackground,
    letterSpacing: -0.3,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  profileHeader: {
    marginTop: 8,
    marginBottom: 32,
  },
  profileCard: {
    borderRadius: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: theme.colors.primary,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.onBackground,
  },
  profileHandle: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  settingGroup: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  groupContainer: {
    borderRadius: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  settingItemClickable: {
    // Add hover effect styles if needed
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingContent: {
    flex: 1,
    gap: 2,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.onBackground,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  settingAction: {
    alignItems: 'flex-end',
  },
  switch: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  navigationAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#f8fafc',
    marginLeft: 68,
  },
  logoutButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  logoutSurface: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fef2f2',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#dc2626',
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94a3b8',
  },
});