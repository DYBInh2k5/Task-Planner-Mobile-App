declare module 'react' {
  export = React;
  export as namespace React;

  namespace React {
    type ReactNode = string | number | boolean | ReactElement | ReactFragment | ReactPortal | null | undefined;
    type ReactElement = any;
    type ReactFragment = any;
    type ReactPortal = any;
    
    interface Component<P = {}, S = {}> {
      props: P;
      state: S;
    }
    
    interface ComponentType<P = {}> {
      (props: P): ReactElement | null;
    }
    
    interface ForwardRefExoticComponent<P> extends ComponentType<P> {}
    
    interface RefObject<T> {
      readonly current: T | null;
    }
    
    type FC<P = {}> = ComponentType<P>;
    type FunctionComponent<P = {}> = ComponentType<P>;
    
    function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
    function useEffect(effect: () => void | (() => void), deps?: any[]): void;
    function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T;
    function useRef<T>(initialValue: T | null): RefObject<T>;
    function createElement(type: any, props?: any, ...children: any[]): ReactElement;
    
    const Fragment: ComponentType<{ children?: ReactNode }>;
  }
}