import { createContext, useContext } from 'react';

export const BookCallContext = createContext({
  openCalendly: () => {},
});

export function useBookCall() {
  return useContext(BookCallContext);
}
