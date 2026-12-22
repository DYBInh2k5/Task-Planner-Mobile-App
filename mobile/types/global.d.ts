// Global type definitions for the mobile app
declare const __DEV__: boolean;
declare function require(moduleName: string): any;

declare module '*.png' {
  const value: any;
  export = value;
}

declare module '*.jpg' {
  const value: any;
  export = value;
}

declare module '*.jpeg' {
  const value: any;
  export = value;
}

declare module '*.gif' {
  const value: any;
  export = value;
}

declare module '*.svg' {
  const value: any;
  export = value;
}

// React Native Paper icon props
interface IconProps {
  size: number;
  color: string;
}

// Navigation types
interface NavigationProp {
  navigate: (screen: string, params?: any) => void;
  goBack: () => void;
  setParams: (params: any) => void;
}

interface RouteProp {
  params: any;
  name: string;
  key: string;
}

declare module 'react-native-date-picker' {
  import * as React from 'react';
  const DatePicker: React.ComponentType<any>;
  export default DatePicker;
}