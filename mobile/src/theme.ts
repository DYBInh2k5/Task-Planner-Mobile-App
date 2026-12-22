import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#6200EE',
    primaryDark: '#23114D',
    accent: '#03DAC6',
    background: '#F6F7F8',
    surface: '#FFFFFF',
    text: '#111827',
    onBackground: '#111827',
    onSurface: '#111827',
    disabled: '#BDBDBD',
    placeholder: '#6B7280',
    backdrop: 'rgba(17, 24, 39, 0.5)',
    error: '#B00020',
    success: '#146251',
    warning: '#854808',
    info: '#2196F3',
  },
  roundness: 12,
};
