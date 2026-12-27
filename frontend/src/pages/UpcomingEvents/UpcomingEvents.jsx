import { useMemo, useState } from 'react'
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaSearch } from 'react-icons/fa'
import './UpcomingEvents.css'

const events = [
  { id:1,title:'Ethics Debate – Responsible AI Forum',status:'Completed',date:'2026-02-26',time:'Time not provided',venue:'To be confirmed',organizer:'RIT NEURAVERSE',description:'A completed forum focused on responsible Artificial Intelligence and ethical debate.' },
  { id:2,title:'Brainstorming Session on Problem Statements',status:'Completed',date:'2026-07-25',time:'09:30 A.M. to 12:30 P.M.',venue:'A1L04',organizer:'RIT NEURAVERSE',description:'A completed collaborative brainstorming session for framing technical problem statements.' },
]

export default function UpcomingEvents() {
  const [status,setStatus] = useState('All Events')
  const [search,setSearch] = useState('')
  const [date,setDate] = useState('')
  const filtered = useMemo(()=>events.filter(e=>(status==='All Events'||e.status===status)&&e.title.toLowerCase().includes(search.toLowerCase())&&(!date||e.date===date)),[status,search,date])
  const [selected,setSelected] = useState(null)
  const [confirmation,setConfirmation] = useState('')

  return (
    <div className="events-page">
      <header className="events-header"><p>Department Calendar</p><h1>Upcoming Events</h1></header>
      <section className="event-feature">
        <div className="event-feature-poster">Featured Event</div>
        <article><p>EVENT STATUS: UPCOMING</p><h2>Department Event Information</h2><span>Approved upcoming events and featured posters will appear here when supplied.</span><button type="button" onClick={()=>setConfirmation('Demo registration confirmation: your interest has been recorded for this preview.')}>Registration</button></article>
      </section>
      {confirmation && <div className="registration-modal" role="status">{confirmation}<button type="button" onClick={()=>setConfirmation('')}>Close</button></div>}
      <section className="event-filters">
        <div className="event-statuses">{['All Events','Upcoming Events','Ongoing Events','Completed Events'].map(value=><button type="button" key={value} className={status===value?'event-status-active':''} onClick={()=>setStatus(value==='Upcoming Events'?'Upcoming':value==='Ongoing Events'?'Ongoing':value==='Completed Events'?'Completed':'All Events')}>{value}</button>)}</div>
        <div className="event-search"><FaSearch /><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by title" /></div>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} aria-label="Filter by date" />
      </section>
      <section className="event-grid">
        {filtered.map(event=>(
          <article className="event-card" key={event.id}>
            <div className="event-card-poster">RIT AIML</div>
            <div className="event-card-copy"><p>{event.status}</p><h2>{event.title}</h2><span>{event.description}</span>
              <div><small><FaCalendarAlt /> {event.date}</small><small><FaClock /> {event.time}</small><small><FaMapMarkerAlt /> {event.venue}</small></div>
              <button type="button" onClick={()=>setSelected(event)}>View Details</button>
            </div>
          </article>
        ))}
      </section>
      {selected && <div className="event-modal" role="dialog" aria-modal="true"><button type="button" className="event-modal-close" onClick={()=>setSelected(null)}>×</button><div className="event-modal-poster">RIT AIML</div><article><p>{selected.status}</p><h2>{selected.title}</h2><span>{selected.description}</span><div><b>Date:</b> {selected.date}</div><div><b>Time:</b> {selected.time}</div><div><b>Venue:</b> {selected.venue}</div><div><b>Organizer:</b> {selected.organizer}</div><button type="button" onClick={()=>setConfirmation('Demo registration confirmation: registration modal opened successfully.')}>Registration</button></article></div>}
    </div>
  )
}
