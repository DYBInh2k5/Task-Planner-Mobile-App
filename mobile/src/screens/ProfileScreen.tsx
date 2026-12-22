import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  List,
  Avatar,
  Divider,
} from 'react-native-paper';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

export default function ProfileScreen({ navigation }: { navigation: any }) {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc muốn đăng xuất?',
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

  if (!user) {
    return (
      <View style={styles.container}>
        <Paragraph>Không tìm thấy thông tin người dùng</Paragraph>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.profileCard}>
        <Card.Content style={styles.profileContent}>
          <Avatar.Text
            size={80}
            label={user.name.charAt(0).toUpperCase()}
            style={styles.avatar}
          />
          <Title style={styles.name}>{user.name}</Title>
          <Paragraph style={styles.email}>{user.email}</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Cài đặt</Title>
          
          <List.Item
            title="Cài đặt"
            description="Tùy chỉnh ứng dụng"
            left={(props) => <List.Icon {...props} icon="settings" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => navigation.navigate('Settings')}
          />
          
          <Divider />
          
          <List.Item
            title="Thông báo"
            description="Quản lý thông báo ứng dụng"
            left={(props) => <List.Icon {...props} icon="bell" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to notification settings
            }}
          />
          
          <Divider />
          
          <List.Item
            title="Giao diện"
            description="Chọn chủ đề sáng/tối"
            left={(props) => <List.Icon {...props} icon="palette" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to theme settings
            }}
          />
          
          <Divider />
          
          <List.Item
            title="Ngôn ngữ"
            description="Tiếng Việt"
            left={(props) => <List.Icon {...props} icon="translate" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to language settings
            }}
          />
          
          <Divider />
          
          <List.Item
            title="Sao lưu & Đồng bộ"
            description="Quản lý dữ liệu của bạn"
            left={(props) => <List.Icon {...props} icon="cloud-sync" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to backup settings
            }}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Hỗ trợ</Title>
          
          <List.Item
            title="Trợ giúp"
            description="Hướng dẫn sử dụng ứng dụng"
            left={(props) => <List.Icon {...props} icon="help-circle" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to help
            }}
          />
          
          <Divider />
          
          <List.Item
            title="Phản hồi"
            description="Gửi ý kiến đóng góp"
            left={(props) => <List.Icon {...props} icon="message-text" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // Navigate to feedback
            }}
          />
          
          <Divider />
          
          <List.Item
            title="Về ứng dụng"
            description="Thông tin phiên bản"
            left={(props) => <List.Icon {...props} icon="information" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              Alert.alert(
                'Task Planner',
                'Phiên bản 1.0.0\n\nỨng dụng quản lý công việc và lập kế hoạch học tập cá nhân.'
              );
            }}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Button
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutButton}
            buttonColor={theme.colors.error}
            icon="logout"
          >
            Đăng xuất
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  profileCard: {
    margin: 16,
    elevation: 4,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    backgroundColor: theme.colors.primary,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: theme.colors.text,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  logoutButton: {
    marginTop: 8,
  },
});