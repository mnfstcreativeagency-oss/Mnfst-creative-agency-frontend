import { useEffect, useRef } from 'react';
import { videoUrl, asset } from '../../utils/ugcLinks.js';
import { track } from '../../utils/ugcTrack.js';
import Icon from './Icon.jsx';
import Text from './Text.jsx';

/* Full-screen player using the native <dialog> element. */
export default function VideoModal({ items, index, onClose, onNav }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const open = index !== null && items[index];
  const item = open ? items[index] : null;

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

  useEffect(() => {
    if (item) track('video_open', { brand: item.brand.name, video: item.video.title || item.video.src });
  }, [item]);

  const handleClose = () => {
    document.documentElement.classList.remove('no-scroll');
    onClose();
    openerRef.current?.focus?.();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') onNav(1);
    if (e.key === 'ArrowLeft') onNav(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="vmodal"
      aria-label={item ? `${item.brand.name} video` : 'Video player'}
      onClose={handleClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        const t = e.target;
        if (t === dialogRef.current || t.classList.contains('vmodal__inner') || t.classList.contains('vmodal__stage')) {
          dialogRef.current.close();
        }
      }}
    >
      {item && (
        <div className="vmodal__inner">
          <button className="vmodal__close" type="button" onClick={() => dialogRef.current.close()} aria-label="Close video" autoFocus>
            <Icon name="close" size={22} />
          </button>
          <div className="vmodal__stage">
            <video
              key={index}
              className={`vmodal__video ${item.brand.aspect === '16:9' ? 'vmodal__video--landscape' : ''}`}
              src={videoUrl(item.video.src)}
              poster={asset(item.video.poster)}
              controls
              autoPlay
              playsInline
            />
          </div>
          <div className="vmodal__info">
            <p className="vmodal__brand">{item.brand.name}</p>
            {item.video.type && <p className="vmodal__type"><Text>{item.video.type}</Text></p>}
            {item.video.hook && (
              <p className="vmodal__hook">
                <span>Hook:</span> <Text>{item.video.hook}</Text>
              </p>
            )}
          </div>
          {items.length > 1 && (
            <div className="vmodal__nav">
              <button type="button" onClick={() => onNav(-1)} aria-label="Previous video">
                <Icon name="prev" size={22} />
              </button>
              <span aria-live="polite">{index + 1} / {items.length}</span>
              <button type="button" onClick={() => onNav(1)} aria-label="Next video">
                <Icon name="next" size={22} />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
