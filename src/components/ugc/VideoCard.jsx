import { useEffect, useRef, useState } from 'react';
import { asset, videoUrl } from '../../utils/ugcLinks.js';
import Icon from './Icon.jsx';
import Text from './Text.jsx';

export default function VideoCard({ video, brand, isLandscape = false, mode, onOpen }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    if (mode !== 'inview' || !cardRef.current) return;
    const el = cardRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.intersectionRatio >= 0.6;
        if (entry.isIntersecting) setMounted(true);
        const v = videoRef.current;
        if (!v) return;
        if (inViewRef.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: [0, 0.6], rootMargin: '150px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => {
    if (mounted && mode === 'inview' && inViewRef.current) videoRef.current?.play().catch(() => {});
  }, [mounted, mode]);

  const onEnter = () => {
    if (mode !== 'hover') return;
    if (!mounted) setMounted(true);
    else videoRef.current?.play().catch(() => {});
  };
  const onLeave = () => {
    if (mode !== 'hover') return;
    videoRef.current?.pause();
  };

  return (
    <li className="vcard-wrap">
      <button
        ref={cardRef}
        type="button"
        className={`vcard ${isLandscape ? 'vcard--landscape' : ''} ${playing ? 'is-playing' : ''}`}
        onClick={onOpen}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        aria-label={`Play ${brand.name} video${video.title ? `: ${video.title}` : ''} with sound`}
      >
        <img
          className="vcard__poster"
          src={asset(video.poster)}
          alt=""
          loading="lazy"
          decoding="async"
          width={540}
          height={isLandscape ? 304 : 960}
        />
        {mounted && (
          <video
            ref={videoRef}
            className="vcard__video"
            src={videoUrl(video.src)}
            muted
            loop
            playsInline
            preload="metadata"
            autoPlay={mode === 'hover'}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
        <span className="vcard__play" aria-hidden="true">
          <Icon name="play" size={18} />
        </span>
        <span className="vcard__meta" aria-hidden="true">
          <span className="vcard__brand">{brand.name}</span>
          {video.type && <span className="vcard__type"><Text>{video.type}</Text></span>}
        </span>
      </button>
    </li>
  );
}
