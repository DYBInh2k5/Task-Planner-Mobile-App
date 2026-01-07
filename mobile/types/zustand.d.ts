declare module 'zustand' {
  export function create<T>(
    stateCreator: (
      set: (partial: T | Partial<T> | ((state: T) => T | Partial<T>)) => void,
      get: () => T
    ) => T
  ): () => T;
}