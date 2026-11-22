import { useEffect, useState } from 'react'
import images from '../../images'
import { HEADER_LINKS, SECTION_IDS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import Button from '../Button/Button'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="header">
      <div className="header__stripe" aria-hidden="true" />
      <div className="header__inner container">
        <a className="header__brand" href="#inicio" aria-label="Página inicial COFERCAN" onClick={closeMenu}>
          <img
            className="header__logo"
            src={images['logo-cofercan']}
            alt="COFERCAN - Soluções em Aço"
            height="44"
          />
        </a>

        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} id="menu-principal" aria-label="Navegação principal">
          {HEADER_LINKS.map((link) => {
            const isActive = link.href === `#${activeId}`

            return (
              <a
                key={link.href}
                className={`header__link${isActive ? ' header__link--active' : ''}`}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            )
          })}
          <div className="header__menu-cta">
            <Button href="#orcamento" variant="brown" size="sm" chamfer block onClick={closeMenu}>
              FAÇA UM ORÇAMENTO
            </Button>
          </div>
        </nav>

        <div className="header__cta">
          <Button href="#orcamento" variant="brown" size="sm" chamfer lift>
            FAÇA UM ORÇAMENTO
          </Button>
        </div>

        <button
          className={`header__toggle${menuOpen ? ' header__toggle--open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="header__toggle-bar header__toggle-bar--top" />
          <span className="header__toggle-bar header__toggle-bar--middle" />
          <span className="header__toggle-bar header__toggle-bar--bottom" />
        </button>
      </div>
    </header>
  )
}

export default Header
