// Global type definitions for the mobile app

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