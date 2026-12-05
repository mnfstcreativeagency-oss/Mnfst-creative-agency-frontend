import { useState, useCallback } from 'react';
import { BookCallContext } from './bookCallContext.js';
import CalendlyModal from './CalendlyModal.jsx';

export default function BookCallProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openCalendly = useCallback(() => {
    setOpen(true);
  }, []);

  const closeCalendly = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <BookCallContext.Provider value={{ openCalendly }}>
      {children}
      <CalendlyModal open={open} onClose={closeCalendly} />
    </BookCallContext.Provider>
  );
}
