import { useMemo, useRef, useState } from 'react';
import { work as c } from '../../data/ugcContent.js';
import { asset } from '../../utils/ugcLinks.js';
import { track } from '../../utils/ugcTrack.js';
import Icon from './Icon.jsx';
import VideoCard from './VideoCard.jsx';
import VideoModal from './VideoModal.jsx';
import Text from './Text.jsx';

function getInitialAutoplayMode() {
  if (typeof window === 'undefined') return 'none';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) return 'none';
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'hover' : 'inview';
}

function CaseCard({ brand }) {
  return (
    <div className="case">
      <div className="case__head">
        <img className="case__logo" src={asset(brand.logo)} alt={brand.name} width="160" height="48" loading="lazy" />
        <div>
          <h3 className="case__name">{brand.name}</h3>
          <p className="case__cat"><Text>{brand.category}</Text></p>
        </div>
        {brand.videoCount && (
          <p className="case__count">
            <strong><Text>{brand.videoCount}</Text></strong>
            <span>{c.videosLabel}</span>
          </p>
        )}
      </div>
      <dl className="case__details">
        <div>
          <dt>{c.whatWeMadeLabel}</dt>
          <dd><Text>{brand.description}</Text></dd>
        </div>
        <div>
          <dt>{c.formatsLabel}</dt>
          <dd>
            <ul className="chips">
              {brand.formats.map((f, i) => (
                <li key={i} className="chip"><Text>{f}</Text></li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  );
}

function BrandVideoRow({ brand, start, mode, onOpenVideo }) {
  const rowRef = useRef(null);
  const isLandscape = brand.aspect === '16:9';
  const showArrows = isLandscape ? brand.videos.length > 2 : brand.videos.length > 4;

  const scrollRow = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 260);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="vgrid-shell">
      {showArrows && (
        <>
          <button
            type="button"
            className="vgrid-arrow vgrid-arrow--prev"
            onClick={() => scrollRow(-1)}
            aria-label={`Scroll ${brand.name} videos left`}
          >
            <Icon name="prev" size={18} />
          </button>
          <button
            type="button"
            className="vgrid-arrow vgrid-arrow--next"
            onClick={() => scrollRow(1)}
            aria-label={`Scroll ${brand.name} videos right`}
          >
            <Icon name="next" size={18} />
          </button>
        </>
      )}
      <ul ref={rowRef} className={`vgrid ${isLandscape ? 'vgrid--landscape' : ''}`}>
        {brand.videos.map((video, i) => (
          <VideoCard
            key={`${brand.id}-${i}`}
            video={video}
            brand={brand}
            isLandscape={isLandscape}
            mode={mode}
            onOpen={() => onOpenVideo(start + i)}
          />
        ))}
      </ul>
    </div>
  );
}

export default function Work({ brands }) {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const [mode] = useState(getInitialAutoplayMode);

  const visible = useMemo(
    () => (filter === 'all' ? brands : brands.filter((b) => b.id === filter)),
    [brands, filter],
  );

  const items = useMemo(
    () => visible.flatMap((brand) => brand.videos.map((video) => ({ brand, video }))),
    [visible],
  );

  const choose = (id) => {
    setFilter(id);
    track('work_filter', { filter: id });
  };

  const starts = visible.map((_, bi) => visible.slice(0, bi).reduce((n, b) => n + b.videos.length, 0));

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="work-title" className="section__title">{c.title}</h2>
        <p className="section__intro">{c.intro}</p>

        <div className="filters" role="group" aria-label="Filter videos by brand">
          {[{ id: 'all', name: c.allLabel }, ...brands].map((b) => (
            <button
              key={b.id}
              type="button"
              className="filter"
              aria-pressed={filter === b.id}
              onClick={() => choose(b.id)}
            >
              {b.name}
            </button>
          ))}
        </div>

        {visible.map((brand, bi) => (
          <div key={brand.id} className="brand-block">
            <CaseCard brand={brand} />
            <BrandVideoRow
              brand={brand}
              start={starts[bi]}
              mode={mode}
              onOpenVideo={setOpenIndex}
            />
          </div>
        ))}
      </div>

      <VideoModal
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNav={(d) => setOpenIndex((i) => (i === null ? i : (i + d + items.length) % items.length))}
      />
    </section>
  );
}
