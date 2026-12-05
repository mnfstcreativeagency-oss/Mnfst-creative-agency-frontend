import { useEffect, useMemo, useState } from 'react'
import { work as c } from '../../data/content.js'
import { asset } from '../lib/links.js'
import { track } from '../lib/track.js'
import VideoCard from './VideoCard.jsx'
import VideoModal from './VideoModal.jsx'
import Text from './Text.jsx'

function useAutoplayMode() {
  const [mode, setMode] = useState('none') // server render + first paint: posters only
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = navigator.connection && navigator.connection.saveData
    if (reduce || saveData) return setMode('none')
    setMode(window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'hover' : 'inview')
  }, [])
  return mode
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
        <p className="case__count">
          <strong><Text>{brand.videoCount}</Text></strong>
          <span>{c.videosLabel}</span>
        </p>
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
  )
}

export default function Work({ brands }) {
  const [filter, setFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(null)
  const mode = useAutoplayMode()

  const visible = filter === 'all' ? brands : brands.filter((b) => b.id === filter)
  const items = useMemo(
    () => visible.flatMap((brand) => brand.videos.map((video) => ({ brand, video }))),
    [visible],
  )

  const choose = (id) => {
    setFilter(id)
    track('work_filter', { filter: id })
  }

  // Index of each brand's first video in the flat list the player steps through.
  const starts = visible.map((_, bi) => visible.slice(0, bi).reduce((n, b) => n + b.videos.length, 0))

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

        {visible.map((brand, bi) => {
          const start = starts[bi]
          return (
            <div key={brand.id} className="brand-block">
              <CaseCard brand={brand} />
              <ul className="vgrid">
                {brand.videos.map((video, i) => (
                  <VideoCard
                    key={`${brand.id}-${i}`}
                    video={video}
                    brand={brand}
                    mode={mode}
                    onOpen={() => setOpenIndex(start + i)}
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <VideoModal
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNav={(d) => setOpenIndex((i) => (i === null ? i : (i + d + items.length) % items.length))}
      />
    </section>
  )
}
