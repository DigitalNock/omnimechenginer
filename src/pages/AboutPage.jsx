import Banner from '../components/Banner.jsx'
import { CallBand, Industries, Ranges } from '../components/Blocks.jsx'
import About from '../sections/About.jsx'
import Reviews from '../sections/Reviews.jsx'
import { heroSteps } from '../data.js'

export default function AboutPage() {
  return (
    <>
      <Banner title="About us" text="Storage racks, trolleys and institutional furniture, made in Bengaluru." image="home-media/banners/about-us.jpg" />
      <About />
      <Ranges />
      <section className="block grey">
        <h2>How a rack is made</h2>
        <ol className="steps">
          <li><h3>The steel arrives</h3><p>Steel strip comes in a coil and is rolled out flat.</p></li>
          {heroSteps.slice(1, 7).map(s => <li key={s.name}><h3>{s.title.replace(/\.$/, '')}</h3><p>{s.text}</p></li>)}
        </ol>
      </section>
      <Industries />
      <Reviews />
      <CallBand />
    </>
  )
}
