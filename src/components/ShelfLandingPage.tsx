'use client'

import React, { useEffect } from 'react'
import { initShelf } from './ShelfLogic.js'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import './ShelfLandingPage.css'

interface ShelfLandingPageProps {
  onBack?: () => void
}

export default function ShelfLandingPage({ onBack }: ShelfLandingPageProps) {
  const { repos, loading } = useGitHubRepos()

  useEffect(() => {
    if (loading) return

    const cleanup = initShelf(repos)
    return () => {
      if (typeof cleanup === 'function') cleanup()
    }
  }, [repos, loading])

  return (
    <main className="experience" id="experience">
      <button
        className="back-button"
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 99,
          background: 'transparent',
          border: 'none',
          color: 'var(--ink)',
          cursor: 'pointer',
          fontSize: '16px',
          textDecoration: 'underline',
          fontWeight: 600,
        }}
      >
        ← Back
      </button>
      <div className="scene-shell">
        <canvas id="scene" aria-hidden="true"></canvas>
      </div>

      <div className="pointer-label" id="pointer-label" aria-hidden="true">
        <span id="pointer-label-index">Volume 01</span>
        <strong id="pointer-label-title">Codex</strong>
      </div>

      <section className="browse-ui" id="browse-ui" aria-label="Shelf navigation">
        <div className="selection">
          <span className="counter" id="counter">01 / 07</span>
          <div className="selection__copy">
            <h1 className="selection__title" id="selection-title">Codex</h1>
            <p className="selection__note" id="selection-note">Precise intent, translated into tested systems.</p>
          </div>
        </div>

        <div className="browse-actions">
          <button className="round-button" id="previous" type="button" aria-label="Previous volume">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10.5 3.5-4.5 4.5 4.5 4.5"></path></svg>
          </button>
          <button className="text-button" id="inspect" type="button">Open</button>
          <button className="round-button" id="next" type="button" aria-label="Next volume">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5.5 3.5 4.5 4.5-4.5 4.5"></path></svg>
          </button>
        </div>

        <nav className="index-nav" aria-label="Volume index">
          <div className="markers" id="markers" role="tablist" aria-label="Choose a volume"></div>
          <p className="microcopy">Wheel · arrows · select</p>
        </nav>
      </section>

      <aside
        className="detail-panel"
        id="detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        aria-hidden="true"
        inert={true}
      >
        <p className="eyebrow" id="detail-eyebrow">Volume I · Agentic craft</p>
        <h2 className="detail-title" id="detail-title">Codex</h2>
        <p className="detail-deck" id="detail-deck">
          A field manual for turning clear intent into working software, with verification treated as part of the craft.
        </p>
        <dl className="meta-list">
          <div>
            <dt>Binding</dt>
            <dd id="detail-binding">Evergreen cloth · antique brass foil</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd id="detail-format">148 × 216 mm · imagined edition</dd>
          </div>
          <div>
            <dt>Theme</dt>
            <dd id="detail-theme">Intent into implementation</dd>
          </div>
          <div>
            <dt>Motif</dt>
            <dd id="detail-motif">Nested brackets</dd>
          </div>
        </dl>
        <div className="page-navigation" role="group" aria-label="Browse sample pages">
          <button className="page-button" id="previous-page" type="button" aria-label="Previous sample page" disabled>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10.5 3.5-4.5 4.5 4.5 4.5"></path></svg>
          </button>
          <p className="page-status" aria-live="off">
            <strong id="page-label">Closed</strong>
            <span id="page-counter">Click book to open</span>
          </p>
          <button className="page-button" id="next-page" type="button" aria-label="Next sample page" disabled>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5.5 3.5 4.5 4.5-4.5 4.5"></path></svg>
          </button>
        </div>
        <div className="detail-controls">
          <p className="microcopy">Drag cover or click once to open · Background to orbit</p>
          <div className="detail-buttons">
            <button className="text-button reset-button" id="toggle-book" type="button" aria-pressed="false">Open book</button>
            <button className="text-button reset-button" id="reset-view" type="button">Reset view</button>
          </div>
        </div>
      </aside>
      <button className="close-button" id="close-detail" type="button" aria-label="Return volume to shelf" inert={true} aria-hidden="true">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
      </button>

      <div className="sr-only" id="live-region" aria-live="polite"></div>

      <section className="static-fallback" id="static-fallback" aria-labelledby="fallback-title" hidden>
        <div className="fallback__header">
          <div>
            <p className="fallback__kicker">Working Volumes · Static catalog</p>
            <h2 id="fallback-title">Seven tools for making.</h2>
          </div>
          <p className="fallback__status" id="fallback-status">
            The complete catalog remains readable while the interactive shelf is prepared.
          </p>
        </div>
        <div className="fallback__grid" aria-label="Seven conceptual hardcovers">
          <article className="fallback-book" style={{ '--book-color': '#182a43', '--book-foil': '#c87046', '--book-height': '390px' } as React.CSSProperties}><span>Volume I</span><strong>Codex</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#c24d24', '--book-foil': '#efc16d', '--book-height': '356px' } as React.CSSProperties}><span>Volume II</span><strong>Claude Code</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#afc400', '--book-foil': '#171a16', '--book-height': '374px' } as React.CSSProperties}><span>Volume III</span><strong>Cursor</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#1537a1', '--book-foil': '#dbe8f1', '--book-height': '404px' } as React.CSSProperties}><span>Volume IV</span><strong>Antigravity</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#c83222', '--book-foil': '#efb0aa', '--book-height': '365px' } as React.CSSProperties}><span>Volume V</span><strong>Figma</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#da3b2f', '--book-foil': '#ff8eab', '--book-height': '385px' } as React.CSSProperties}><span>Volume VI</span><strong>Framer</strong></article>
          <article className="fallback-book" style={{ '--book-color': '#78a7bd', '--book-foil': '#e4e7e5', '--book-height': '398px' } as React.CSSProperties}><span>Volume VII</span><strong>Xcode</strong></article>
        </div>
        <div className="fallback__footer">
          <span>All bindings, motifs, descriptions, geometry, and cover artworks are original to this conceptual study.</span>
          <span>Product names are used editorially and remain the property of their respective owners.</span>
        </div>
      </section>

      <div className="loading" id="loading" aria-live="polite">
        <div className="loading__inner">
          <div className="loading__mark" aria-hidden="true"></div>
          <p>Binding the collection</p>
        </div>
      </div>
    </main>
  )
}
