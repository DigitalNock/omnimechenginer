import Banner from '../components/Banner.jsx'
import { company, openings } from '../data.js'

const mail = role => `mailto:${company.email}?subject=${encodeURIComponent(role ? `Application: ${role}` : 'Job application')}`

export default function CareersPage() {
  return (
    <>
      <Banner title="Careers" text="Work with us in making racks, trolleys and furniture." image="home-media/banners/metal-fabrication.jpg" />
      <section className="block careers">
        <div>
          <h2>Open positions</h2>
          {openings.length
            ? <ul className="jobs">{openings.map(o => <li key={o.title}><div><h3>{o.title}</h3><p>{o.text}</p></div><a className="btn btn-red" href={mail(o.title)}>Apply by email</a></li>)}</ul>
            : <p className="lead">No positions are listed right now. You can still send us your details.</p>}
        </div>
        <div className="apply">
          <h3>How to apply</h3>
          <ol><li>Write your name, phone number and the work you do.</li><li>Attach your resume, if you have one.</li><li>Send it by email or WhatsApp.</li></ol>
          <div className="row"><a className="btn btn-red" href={mail()}>Send by email</a><a className="btn btn-out" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello, I would like to apply for a job.')}`} target="_blank" rel="noreferrer">Send on WhatsApp</a></div>
        </div>
      </section>
    </>
  )
}
