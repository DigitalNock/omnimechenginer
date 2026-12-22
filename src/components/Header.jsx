import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import * as Nav from '@radix-ui/react-navigation-menu'
import * as Dialog from '@radix-ui/react-dialog'
import { ChevronDown, Menu, X, Phone, Mail } from 'lucide-react'
import { company, menu, ranges } from '../data.js'
import { scrollTo } from '../scroll.js'

export default function Header() {
  const { pathname } = useLocation()
  const [sheet, setSheet] = useState(false), [hidden, setHidden] = useState(false), [open, setOpen] = useState('')
  useEffect(() => {
    let last = scrollY
    const f = () => { if (Math.abs(scrollY - last) > 8) { setHidden(scrollY > last && scrollY > innerHeight * 0.6); last = scrollY; setOpen('') } }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => { setOpen(''); setSheet(false); setHidden(false) }, [pathname])

  const onProduct = ranges.some(r => r.items.some(([, p]) => pathname === `/${p}`))
  // clicking the page you are already on goes back to its top
  const again = to => () => { setOpen(''); setSheet(false); if (pathname === to) scrollTo(0) }

  return (
    <header className={`header ${hidden && !open ? 'is-hidden' : ''}`}>
      <Link className="plate" to="/" onClick={again('/')}><img src={company.logo} alt="Omni Mech Engineers, home" width="212" height="60" /></Link>
      <Nav.Root className="nav" value={open} onValueChange={setOpen}>
        <Nav.List className="nav-list">
          {menu.map(([t, to]) => to === null ? (
            <Nav.Item value="products" key={t}>
              <Nav.Trigger className={`nav-link ${onProduct ? 'active' : ''}`}>{t} <ChevronDown size={16} aria-hidden /></Nav.Trigger>
              <Nav.Content className="mega">
                {ranges.map(r => (
                  <div key={r.title}>
                    <h3>{r.title}</h3>
                    <ul>{r.items.map(([name, page]) => <li key={page}><Link to={`/${page}`} onClick={again(`/${page}`)}>{name}</Link></li>)}</ul>
                  </div>
                ))}
              </Nav.Content>
            </Nav.Item>
          ) : (
            <Nav.Item key={t}><NavLink className="nav-link" to={to} end onClick={again(to)}>{t}</NavLink></Nav.Item>
          ))}
        </Nav.List>
        <Nav.Viewport className="nav-view" />
      </Nav.Root>
      <div className="head-contact">
        <a className="btn btn-red" href={`tel:+91${company.phones[0]}`}><Phone size={16} aria-hidden /> <span>+91 {company.phones[0]}</span></a>
      </div>
      <Dialog.Root open={sheet} onOpenChange={setSheet}>
        <Dialog.Trigger className="burger" aria-label="Open menu"><Menu /></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="sheet-bg" />
          <Dialog.Content className="sheet" data-lenis-prevent aria-describedby={undefined}>
            <div className="sheet-top"><Dialog.Title>Menu</Dialog.Title><Dialog.Close aria-label="Close menu"><X /></Dialog.Close></div>
            {menu.map(([t, to]) => to === null ? (
              <details key={t} className="sheet-products"><summary className="big">{t}<ChevronDown size={24} aria-hidden /></summary>
                {ranges.map(r => (
                  <details key={r.title}><summary>{r.title}<ChevronDown size={18} aria-hidden /></summary>
                    <ul>{r.items.map(([name, page]) => <li key={page}><Link to={`/${page}`} onClick={again(`/${page}`)}>{name}</Link></li>)}</ul></details>
                ))}
              </details>
            ) : <NavLink key={t} className="big" to={to} end onClick={again(to)}>{t}</NavLink>)}
            <a href={`mailto:${company.email}`} className="sheet-mail"><Mail size={16} aria-hidden /> {company.email}</a>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  )
}
