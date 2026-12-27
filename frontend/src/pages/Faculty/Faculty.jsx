import { useMemo,useState } from 'react'
import { FaEnvelope } from 'react-icons/fa'
import { facultyData } from '../../data/facultyData'
import './Faculty.css'

export default function Faculty() {
 const [search,setSearch]=useState(''); const [designation,setDesignation]=useState('All')
 const filtered=useMemo(()=>facultyData.filter(p=>p.type==='Administrative Staff'?true:designation==='All'||p.designation.includes(designation)).filter(p=>`${p.name} ${p.designation} ${p.qualification} ${p.specialization}`.toLowerCase().includes(search.toLowerCase())).filter(p=>designation!=='Junior Assistant'||p.designation.includes('Junior Assistant')),[search,designation])
 const hod=facultyData.find(p=>p.type==='HOD'); const faculty=filtered.filter(p=>p.type==='Faculty'); const staff=filtered.filter(p=>p.type==='Administrative Staff')
 return <div className="faculty-page">
  <header className="faculty-header"><p>Faculty Details</p><h1>Meet Our Faculty</h1><span>Dedicated educators, experienced professionals, and mentors shaping the next generation of AI and ML innovators.</span><b>{facultyData.length} faculty and staff</b></header>
  <section className="faculty-controls"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search faculty by name or specialization..." /><div>{['All','Professor','Assistant Professor-I','Junior Assistant'].map(v=><button type="button" key={v} className={designation===v?'faculty-filter-active':''} onClick={()=>setDesignation(v)}>{v}</button>)}</div></section>
  <section className="faculty-section"><div className="faculty-heading"><p>01</p><h2>Head of the Department</h2></div><article className="hod-feature"><div className="faculty-photo">HOD Photo Placeholder</div><div><p>HOD</p><h2>{hod.name}</h2><h3>{hod.designation}</h3><dl><dt>Qualification</dt><dd>{hod.qualification}</dd><dt>Specialization</dt><dd>{hod.specialization}</dd><dt>Experience</dt><dd>{hod.experience}</dd></dl><a href={`mailto:${hod.email}`}><FaEnvelope /> {hod.email}</a></div></article></section>
  <section className="faculty-section"><div className="faculty-heading"><p>02</p><h2>Faculty Members</h2></div><div className="faculty-grid">{faculty.map(p=><FacultyCard key={p.id} person={p}/>)}</div></section>
  <section className="faculty-section"><div className="faculty-heading"><p>03</p><h2>Administrative Staff</h2></div><div className="faculty-grid">{staff.map(p=><FacultyCard key={p.id} person={p}/>)}</div></section>
 </div>
}
function FacultyCard({person}){return <article className="faculty-card"><div className="faculty-photo">Photo Placeholder</div><p>{person.designation}</p><h2>{person.name}</h2><dl><dt>Qualification</dt><dd>{person.qualification}</dd>{person.specialization&&<><dt>Specialization</dt><dd>{person.specialization}</dd></>}{person.experience&&<><dt>Experience</dt><dd>{person.experience}</dd></>}</dl><a href={`mailto:${person.email}`}><FaEnvelope /> {person.email}</a></article>}
