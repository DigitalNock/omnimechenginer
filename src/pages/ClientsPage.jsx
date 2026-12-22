import Banner from '../components/Banner.jsx'
import { CallBand, Industries } from '../components/Blocks.jsx'
import Clients, { Logo } from '../sections/Clients.jsx'
import Reviews from '../sections/Reviews.jsx'
import { clients } from '../data.js'

export default function ClientsPage() {
  return (
    <>
      <Banner title="Clients" text="The businesses and institutions that use our racks and furniture." image="home-media/banners/heavy-duty-pallet-rack.jpg" />
      <Clients />
      <section className="block">
        <h2>All our clients</h2>
        <ul className="logo-grid">{clients.map((c, i) => <li key={c.name}><Logo c={c} i={i} /></li>)}</ul>
      </section>
      <Industries />
      <Reviews />
      <CallBand title="Need racks or furniture for your place?" />
    </>
  )
}
