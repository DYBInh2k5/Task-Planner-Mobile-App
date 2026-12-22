declare module 'react-native' {
  import * as React from 'react';

  export interface ViewStyle {
    [key: string]: any;
  }

  export interface TextStyle {
    [key: string]: any;
  }

  export interface ViewProps {
    style?: ViewStyle | ViewStyle[];
    children?: React.ReactNode;
    [key: string]: any;
  }

  export interface TextProps {
    style?: TextStyle | TextStyle[];
    children?: React.ReactNode;
    [key: string]: any;
  }

  export interface TouchableOpacityProps {
    onPress?: () => void;
    style?: ViewStyle | ViewStyle[];
    activeOpacity?: number;
    disabled?: boolean;
    children?: React.ReactNode;
    [key: string]: any;
  }

  export interface ScrollViewProps {
    style?: ViewStyle | ViewStyle[];
    contentContainerStyle?: ViewStyle | ViewStyle[];
    horizontal?: boolean;
    pagingEnabled?: boolean;
    showsHorizontalScrollIndicator?: boolean;
    showsVerticalScrollIndicator?: boolean;
    onMomentumScrollEnd?: (event: any) => void;
    children?: React.ReactNode;
    ref?: React.RefObject<any>;
    [key: string]: any;
  }

  export interface StyleSheetStatic {
    create<T extends { [key: string]: ViewStyle | TextStyle }>(styles: T): T;
  }

  export interface DimensionsStatic {
    get(dimension: 'window' | 'screen'): { width: number; height: number };
  }

  export interface StatusBarStatic {
    currentHeight?: number;
  }

  export interface PlatformStatic {
    OS: 'ios' | 'android';
    select<T>(specifics: { ios?: T; android?: T; default?: T }): T;
  }

  export interface AlertStatic {
    alert(title: string, message?: string, buttons?: any[]): void;
  }

  export const View: React.ComponentType<ViewProps>;
  export const Text: React.ComponentType<TextProps>;
  export const TouchableOpacity: React.ComponentType<TouchableOpacityProps>;
  export const ScrollView: React.ForwardRefExoticComponent<ScrollViewProps>;
  export const StyleSheet: StyleSheetStatic;
  export const Dimensions: DimensionsStatic;
  export const StatusBar: React.ComponentType<{ barStyle?: string; backgroundColor?: string; translucent?: boolean }> & {
    currentHeight?: number;
  };
  export const Platform: PlatformStatic;
  export const Alert: AlertStatic;
  export const KeyboardAvoidingView: React.ComponentType<any>;
  export const FlatList: React.ComponentType<any>;
  export const Image: React.ComponentType<any>;
  export const Switch: React.ComponentType<any>;
  export const RefreshControl: React.ComponentType<any>;
}