import { useEffect, useMemo, useState } from 'react'
import { sampleNotes } from './sampleNotes.js'

const STORAGE_KEY = 'react-notes-app-notes-v1'

export const NOTE_COLORS = [
  { id: 'yellow', name: 'Yellow', card: '#fefce8', strip: '#facc15' },
  { id: 'pink', name: 'Pink', card: '#fdf2f8', strip: '#f472b6' },
  { id: 'blue', name: 'Blue', card: '#eff6ff', strip: '#60a5fa' },
  { id: 'green', name: 'Green', card: '#f0fdf4', strip: '#4ade80' },
  { id: 'purple', name: 'Purple', card: '#faf5ff', strip: '#a78bfa' },
  { id: 'white', name: 'White', card: '#ffffff', strip: '#cbd5e1' },
]

function colorById(id) {
  return NOTE_COLORS.find((c) => c.id === id) || NOTE_COLORS[5]
}

function loadNotes() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved !== null) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Corrupt or unavailable storage — fall through to the sample notes.
  }
  return sampleNotes()
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function wordCount(text) {
  const words = text.trim().split(/\s+/).filter(Boolean)
  return words.length
}

function newId() {
  return `note-${Date.now()}-${Math.floor(Math.random() * 10000)}`
}

export default function App() {
  const [notes, setNotes] = useState(loadNotes)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest') // 'newest' | 'oldest' | 'title'
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [color, setColor] = useState('yellow')

  // Notes are saved in the browser, so they survive a refresh.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
      // localStorage may be unavailable — notes still work on screen.
    }
  }, [notes])

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase()
    const filtered = notes.filter(
      (note) =>
        query === '' ||
        note.title.toLowerCase().includes(query) ||
        note.body.toLowerCase().includes(query),
    )
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'oldest') return a.updatedAt - b.updatedAt
      if (sort === 'title') return a.title.localeCompare(b.title)
      return b.updatedAt - a.updatedAt
    })
    // Pinned notes always come first, in the chosen sort order.
    return [...sorted.filter((n) => n.pinned), ...sorted.filter((n) => !n.pinned)]
  }, [notes, search, sort])

  const pinnedCount = notes.filter((n) => n.pinned).length

  function openNewNote() {
    setEditingId(null)
    setTitle('')
    setBody('')
    setColor('yellow')
    setEditorOpen(true)
  }

  function openEditNote(note) {
    setEditingId(note.id)
    setTitle(note.title)
    setBody(note.body)
    setColor(note.color)
    setEditorOpen(true)
  }

  function closeEditor() {
    setEditorOpen(false)
    setEditingId(null)
    setTitle('')
    setBody('')
  }

  function saveNote() {
    const cleanTitle = title.trim()
    const cleanBody = body.trim()
    if (cleanTitle === '' && cleanBody === '') return
    const now = Date.now()
    if (editingId === null) {
      const note = {
        id: newId(),
        title: cleanTitle === '' ? 'Untitled note' : cleanTitle,
        body: cleanBody,
        color,
        pinned: false,
        createdAt: now,
        updatedAt: now,
      }
      setNotes((prev) => [note, ...prev])
    } else {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: cleanTitle === '' ? 'Untitled note' : cleanTitle,
                body: cleanBody,
                color,
                updatedAt: now,
              }
            : note,
        ),
      )
    }
    closeEditor()
  }

  function deleteNote(note) {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return
    setNotes((prev) => prev.filter((n) => n.id !== note.id))
    if (editingId === note.id) closeEditor()
  }

  function togglePin(note) {
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, pinned: !n.pinned } : n)),
    )
  }

  const canSave = title.trim() !== '' || body.trim() !== ''

  return (
    <div className="page">
      <header className="hero">
        <h1>My Notes</h1>
        <p>Create, edit, search and pin your notes — everything is saved in your browser.</p>
        <div className="stat-cards">
          <div className="stat">
            <span className="stat-label">Total notes</span>
            <span className="stat-value">{notes.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Pinned</span>
            <span className="stat-value">{pinnedCount}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Showing</span>
            <span className="stat-value">
              {visibleNotes.length} of {notes.length}
            </span>
          </div>
        </div>
      </header>

      <main className="content">
        <div className="toolbar">
          <input
            className="search-input"
            type="search"
            placeholder="Search notes by title or text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search notes"
          />
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort notes"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
          <button className="btn-primary" type="button" onClick={openNewNote}>
            + New Note
          </button>
        </div>

        {editorOpen && (
          <section className="editor" aria-label="Note editor">
            <h2>{editingId === null ? 'New note' : 'Edit note'}</h2>
            <input
              className="editor-title"
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
            <textarea
              className="editor-body"
              placeholder="Write your note here..."
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <div className="editor-row">
              <div className="color-picker" role="group" aria-label="Note colour">
                <span className="color-label">Colour:</span>
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`color-swatch ${color === c.id ? 'color-selected' : ''}`}
                    style={{ backgroundColor: c.strip }}
                    title={c.name}
                    aria-label={`${c.name} note colour`}
                    aria-pressed={color === c.id}
                    onClick={() => setColor(c.id)}
                  >
                    {color === c.id ? '✓' : ''}
                  </button>
                ))}
              </div>
              <span className="muted word-count">
                {wordCount(body)} {wordCount(body) === 1 ? 'word' : 'words'}
              </span>
            </div>
            <div className="editor-actions">
              <button
                className="btn-primary"
                type="button"
                onClick={saveNote}
                disabled={!canSave}
              >
                {editingId === null ? 'Save Note' : 'Save Changes'}
              </button>
              <button className="btn-ghost" type="button" onClick={closeEditor}>
                Cancel
              </button>
            </div>
          </section>
        )}

        {visibleNotes.length === 0 && notes.length > 0 && (
          <div className="empty-state">
            <p className="empty-icon">No matching notes</p>
            <p className="muted">
              Nothing matches “{search}”. Try a different word, or clear the search.
            </p>
            <button className="btn-ghost" type="button" onClick={() => setSearch('')}>
              Clear search
            </button>
          </div>
        )}

        {notes.length === 0 && (
          <div className="empty-state">
            <p className="empty-icon">No notes yet</p>
            <p className="muted">
              Click “+ New Note” above to write your first note. Notes are saved
              automatically in your browser.
            </p>
          </div>
        )}

        <div className="notes-grid">
          {visibleNotes.map((note) => {
            const c = colorById(note.color)
            return (
              <article
                key={note.id}
                className="note-card"
                style={{ backgroundColor: c.card, borderTopColor: c.strip }}
              >
                <div className="note-top">
                  <h3>{note.title}</h3>
                  {note.pinned && <span className="pinned-badge">Pinned</span>}
                </div>
                <p className="note-body">{note.body}</p>
                <p className="note-meta">
                  {wordCount(note.body)} {wordCount(note.body) === 1 ? 'word' : 'words'}
                  {' · '}Edited {formatDate(note.updatedAt)}
                </p>
                <div className="note-actions">
                  <button
                    type="button"
                    className="note-btn"
                    onClick={() => togglePin(note)}
                  >
                    {note.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    className="note-btn"
                    onClick={() => openEditNote(note)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="note-btn note-btn-danger"
                    onClick={() => deleteNote(note)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <footer className="footer">
        Built with React 19 + Vite — Project #12 in Mirza Zubair&apos;s GitHub portfolio
      </footer>
    </div>
  )
}
