import { useContext } from 'react';
import { ProgressContext } from '../context/progressContextValue';

export function useProgress() {
  return useContext(ProgressContext);
}
