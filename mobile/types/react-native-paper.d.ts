declare module 'react-native-paper' {
  import * as React from 'react';
  import { ViewStyle, TextStyle } from 'react-native';

  export interface ButtonProps {
    mode?: 'text' | 'outlined' | 'contained';
    icon?: string | ((props: { size: number; color: string }) => React.ReactNode);
    loading?: boolean;
    disabled?: boolean;
    children?: React.ReactNode;
    onPress?: () => void;
    style?: ViewStyle | ViewStyle[];
    contentStyle?: ViewStyle | ViewStyle[];
    labelStyle?: TextStyle | TextStyle[];
    buttonColor?: string;
    [key: string]: any;
  }

  export interface TextProps {
    children?: React.ReactNode;
    style?: TextStyle | TextStyle[];
    onPress?: () => void;
    [key: string]: any;
  }

  export interface SurfaceProps {
    elevation?: number;
    children?: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
  }

  export const Button: React.ComponentType<ButtonProps>;
  export const Text: React.ComponentType<TextProps>;
  export const Surface: React.ComponentType<SurfaceProps>;
  export const Title: React.ComponentType<TextProps>;
  export const Paragraph: React.ComponentType<TextProps>;
  export const TextInput: React.ComponentType<any> & {
    Icon: React.ComponentType<any>;
  };
  export const Avatar: {
    Text: React.ComponentType<any>;
    Image: React.ComponentType<any>;
  };
  export const ProgressBar: React.ComponentType<any>;
  export const ActivityIndicator: React.ComponentType<any>;
  export const Searchbar: React.ComponentType<any>;
  export const Chip: React.ComponentType<any>;
  export const Card: React.ComponentType<any> & {
    Content: React.ComponentType<any>;
  };
  export const FAB: React.ComponentType<any>;
  export const IconButton: React.ComponentType<any>;
  export const Menu: React.ComponentType<any> & {
    Item: React.ComponentType<any>;
  };
  export const List: {
    Item: React.ComponentType<any>;
    Icon: React.ComponentType<any>;
  };
  export const Divider: React.ComponentType<any>;
  export const Switch: React.ComponentType<any>;
  export const Modal: React.ComponentType<any>;
  export const Portal: React.ComponentType<any>;

  export const DefaultTheme: any;
  export const Provider: React.ComponentType<{ theme?: any; children: React.ReactNode }>;
}