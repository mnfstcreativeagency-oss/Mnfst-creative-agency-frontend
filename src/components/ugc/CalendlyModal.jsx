import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import CalendlyEmbed from './CalendlyEmbed.jsx';

export default function CalendlyModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      openerRef.current = document.activeElement;
      d.showModal();
      document.documentElement.classList.add('no-scroll');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  const handleClose = () => {
    document.documentElement.classList.remove('no-scroll');
    onClose();
    openerRef.current?.focus?.();
  };

  return (
    <dialog
      ref={dialogRef}
      className="cmodal"
      aria-label="Book a strategy call"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
    >
      {open && (
        <div className="cmodal__card">
          <div className="cmodal__head">
            <div>
              <p className="eyebrow cmodal__eyebrow">MNFST Creative Agency</p>
              <h2 className="cmodal__title">Pick a time</h2>
            </div>
            <button
              className="cmodal__close"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close booking calendar"
              autoFocus
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="cmodal__body">
            <CalendlyEmbed minHeight={650} />
          </div>
        </div>
      )}
    </dialog>
  );
}
