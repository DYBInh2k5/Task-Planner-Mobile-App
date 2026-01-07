import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  TextInput,
  Button,
  Title,
  Paragraph,
  Text,
  Surface,
  ActivityIndicator,
} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

interface Props {
  navigation: any;
}

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const { login } = useAuthStore();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
    } catch (error: any) {
      Alert.alert(
        'Đăng nhập thất bại',
        error.response?.data?.error || 'Có lỗi xảy ra'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Background Decorative Elements */}
      <View style={styles.backgroundDecorations}>
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Navigation */}
          <View style={styles.topNav}>
            <TouchableOpacity style={styles.navButton}>
              <Icon name="arrow-back-ios" size={24} color={theme.colors.onBackground} />
            </TouchableOpacity>
            <View style={styles.spacer} />
            <TouchableOpacity style={styles.navButton}>
              <Icon name="help-outline" size={24} color={theme.colors.onBackground} />
            </TouchableOpacity>
          </View>

          {/* Hero Section */}
          <View style={styles.heroSection}>
            <Surface style={styles.iconContainer} elevation={0}>
              <Icon name="auto-awesome" size={28} color={theme.colors.primary} />
            </Surface>
            <Title style={styles.welcomeTitle}>Chào mừng trở lại</Title>
            <Paragraph style={styles.welcomeSubtitle}>
              Vui lòng nhập thông tin để đăng nhập
            </Paragraph>
          </View>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <Surface style={styles.tabBackground} elevation={0}>
              <View style={[styles.tabIndicator, isLoginMode ? styles.tabIndicatorLeft : styles.tabIndicatorRight]} />
              <TouchableOpacity
                style={styles.tab}
                onPress={() => setIsLoginMode(true)}
              >
                <Text style={[styles.tabText, isLoginMode && styles.activeTabText]}>
                  Đăng nhập
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => setIsLoginMode(false)}
              >
                <Text style={[styles.tabText, !isLoginMode && styles.activeTabText]}>
                  Đăng ký
                </Text>
              </TouchableOpacity>
            </Surface>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Email Field */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Địa chỉ Email</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="name@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.textInput}
                  mode="outlined"
                  outlineStyle={styles.inputOutline}
                  contentStyle={styles.inputContent}
                  disabled={isLoading}
                  right={
                    <TextInput.Icon 
                      icon="email-outline" 
                      iconColor="#9aa2ac"
                    />
                  }
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputContainer}>
              <View style={styles.passwordLabelRow}>
                <Text style={styles.inputLabel}>Mật khẩu</Text>
                {isLoginMode && (
                  <TouchableOpacity>
                    <Text style={styles.forgotPassword}>Quên mật khẩu?</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Nhập mật khẩu của bạn"
                  secureTextEntry={!showPassword}
                  style={styles.textInput}
                  mode="outlined"
                  outlineStyle={styles.inputOutline}
                  contentStyle={styles.inputContent}
                  disabled={isLoading}
                  right={
                    <TextInput.Icon 
                      icon={showPassword ? "eye-off" : "eye"}
                      iconColor="#9aa2ac"
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                />
              </View>
            </View>

            {/* Main Button */}
            <Button
              mode="contained"
              onPress={isLoginMode ? handleLogin : () => navigation.navigate('Register')}
              style={styles.mainButton}
              contentStyle={styles.mainButtonContent}
              labelStyle={styles.mainButtonLabel}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                isLoginMode ? 'Đăng nhập' : 'Đăng ký'
              )}
            </Button>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Hoặc tiếp tục với</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Login */}
            <View style={styles.socialContainer}>
              <TouchableOpacity style={styles.socialButton}>
                <Icon name="g-translate" size={20} color={theme.colors.onSurface} />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Icon name="phone-iphone" size={20} color={theme.colors.onSurface} />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Link */}
            <View style={styles.bottomLinkContainer}>
              <Text style={styles.bottomLinkText}>
                {isLoginMode ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
                <Text 
                  style={styles.bottomLink}
                  onPress={() => isLoginMode ? navigation.navigate('Register') : setIsLoginMode(true)}
                >
                  {isLoginMode ? 'Đăng ký' : 'Đăng nhập'}
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  backgroundDecorations: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blob: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.15,
  },
  blob1: {
    backgroundColor: theme.colors.primary,
    top: -80,
    left: -80,
  },
  blob2: {
    backgroundColor: '#9C27B0',
    bottom: -80,
    right: -80,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 40,
    paddingBottom: 8,
    zIndex: 10,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacer: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    zIndex: 10,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: theme.colors.onBackground,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#617589',
    fontWeight: '500',
  },
  tabContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    zIndex: 10,
  },
  tabBackground: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 4,
    position: 'relative',
  },
  tabIndicator: {
    position: 'absolute',
    top: 4,
    width: '50%',
    height: 'calc(100% - 8px)',
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabIndicatorLeft: {
    left: 4,
  },
  tabIndicatorRight: {
    right: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    zIndex: 10,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#617589',
  },
  activeTabText: {
    color: theme.colors.onBackground,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 20,
    zIndex: 10,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.onBackground,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  inputWrapper: {
    position: 'relative',
  },
  textInput: {
    backgroundColor: 'white',
    fontSize: 16,
  },
  inputOutline: {
    borderColor: '#dbe0e6',
    borderWidth: 1,
    borderRadius: 12,
  },
  inputContent: {
    paddingHorizontal: 15,
  },
  mainButton: {
    height: 56,
    borderRadius: 12,
    marginTop: 8,
    elevation: 4,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  mainButtonContent: {
    height: 56,
  },
  mainButtonLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#dbe0e6',
  },
  dividerText: {
    fontSize: 14,
    color: '#617589',
    fontWeight: '500',
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dbe0e6',
    backgroundColor: 'white',
    gap: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.onSurface,
  },
  bottomLinkContainer: {
    alignItems: 'center',
    paddingBottom: 32,
    marginTop: 'auto',
  },
  bottomLinkText: {
    fontSize: 14,
    color: '#617589',
    fontWeight: '500',
  },
  bottomLink: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
});