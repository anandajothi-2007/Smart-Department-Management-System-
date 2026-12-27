import { useMemo, useState } from 'react'
import { FaArrowRight, FaDownload, FaExternalLinkAlt, FaSearch, FaThumbtack } from 'react-icons/fa'
import { announcementSeed } from '../../data/announcementsData'
import './Announcements.css'

const categories = ['All Categories', 'Timetable', 'Semester Examination', 'Lab Examination', 'Model Practical Examination', 'IIT', 'General Academic Notices']

export default function Announcements() {
  const [year, setYear] = useState('All Years')
  const [semester, setSemester] = useState('All Semesters')
  const [category, setCategory] = useState('All Categories')
  const [search, setSearch] = useState('')

  const semesterOptions = {
    'Year 1': ['Semester 1', 'Semester 2'],
    'Year 2': ['Semester 3', 'Semester 4'],
    'Year 3': ['Semester 5', 'Semester 6'],
    'Year 4': ['Semester 7', 'Semester 8'],
  }

  const filtered = useMemo(() => {
    return announcementSeed
      .filter((item) => year === 'All Years' || item.year === year)
      .filter((item) => semester === 'All Semesters' || item.semester === semester)
      .filter((item) => category === 'All Categories' || item.category === category)
      .filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
  }, [year, semester, category, search])

  const pinned = filtered.filter((item) => item.pinned)
  const latest = filtered.filter((item) => !item.pinned)

  const reset = () => {
    setYear('All Years')
    setSemester('All Semesters')
    setCategory('All Categories')
    setSearch('')
  }

  return (
    <div className="announcements-page">
      <section className="newsletter-band">
        <div>
          <p>Department Newsletter</p>
          <h2>Department Newsletter</h2>
        </div>
        <article>
          <h3>RIT CSE (AI &amp; ML) Newsletter</h3>
          <p>Department news, student achievements, academic updates, and institutional initiatives.</p>
          <time dateTime="2026-12-01">Publication date: 01 December 2026</time>
        </article>
        <a href="https://docs.google.com/document/d/1zjqu-OySfVq-X5Ygga8wyhmNFOOO7tQG/edit" target="_blank" rel="noreferrer">
          Read Newsletter <FaExternalLinkAlt />
        </a>
      </section>

      <header className="announcement-header">
        <div>
          <p>Academic Notice Board</p>
          <h1>Department Announcements</h1>
          <span>Stay updated with academic schedules, examination notices, important circulars and department activities.</span>
        </div>
        <div className="announcement-search">
          <FaSearch />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search announcements"
            aria-label="Search announcements"
          />
        </div>
        <div className="announcement-meta">
          <span><b>{filtered.length}</b> announcements</span>
          <span>Latest update: 20 December 2026</span>
        </div>
      </header>

      <section className="announcement-filters">
        <div className="filter-group">
          <h2>Academic Year</h2>
          <div>
            {['All Years', 'Year 1', 'Year 2', 'Year 3', 'Year 4'].map((value) => (
              <button
                type="button"
                key={value}
                className={year === value ? 'filter-active' : ''}
                onClick={() => {
                  setYear(value)
                  setSemester('All Semesters')
                }}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h2>Semester</h2>
          <div>
            {['All Semesters', ...(semesterOptions[year] || ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'])].map((value) => (
              <button
                type="button"
                key={value}
                className={semester === value ? 'filter-active' : ''}
                onClick={() => setSemester(value)}
              >
                {value.replace('Semester ', 'Sem ')}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="reset-filter" onClick={reset}>Reset Filters</button>
      </section>

      <section className="category-filter" aria-label="Announcement categories">
        {categories.map((value) => (
          <button type="button" key={value} className={category === value ? 'category-active' : ''} onClick={() => setCategory(value)}>
            {value}
          </button>
        ))}
      </section>

      {pinned.length > 0 && (
        <section className="announcement-section pinned-section">
          <div className="announcement-section-heading">
            <p>IMPORTANT</p>
            <h2>Pinned Announcements</h2>
          </div>
          <div className="announcement-list">
            {pinned.map((item) => (
              <AnnouncementRow key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      <section className="announcement-section">
        <div className="announcement-section-heading">
          <p>LATEST</p>
          <h2>Latest Announcement Feed</h2>
        </div>
        <div className="announcement-list">
          {latest.length > 0 ? latest.map((item) => <AnnouncementRow key={item.id} item={item} />) : <p className="empty-announcements">No announcements match the selected filters.</p>}
        </div>
      </section>

      <section className="archive-section">
        <h2>Previous Announcements / Archive</h2>
        <button type="button">Open Previous Announcements <FaArrowRight /></button>
      </section>
    </div>
  )
}

function AnnouncementRow({ item }) {
  return (
    <article className="announcement-row">
      <div className="announcement-date">
        <strong>{new Date(`${item.date}T12:00:00`).getDate()}</strong>
        <span>{new Date(`${item.date}T12:00:00`).toLocaleString('en-US', { month: 'short' })}</span>
      </div>
      <div className="announcement-copy">
        <div className="announcement-tags">
          <span>{item.category}</span>
          {item.pinned && <b><FaThumbtack /> Pinned</b>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="announcement-details">
          <span>{item.year}</span>
          <span>{item.semester}</span>
          <span>{item.publisher}</span>
          <span>{item.role}</span>
          <time>{item.date} · {item.time}</time>
        </div>
      </div>
      <div className="attachment-list">
        {item.attachments.map((attachment) => (
          <button type="button" key={attachment.name} title={`Download ${attachment.name}`}>
            <span>{attachment.type}</span>
            <span>{attachment.name}</span>
            <FaDownload />
          </button>
        ))}
      </div>
    </article>
  )
}
