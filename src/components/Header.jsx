import { useEffect, useRef, useState } from 'react';
import { languageOptions, navItems } from '../data/portfolioData';

export function Header({
  activeSection,
  copy,
  currentLanguage,
  isLight,
  onLanguageChange,
  onThemeToggle,
  themeAriaLabel,
  themeIcon,
}) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const languagePickerRef = useRef(null);

  useEffect(() => {
    function closeMenus(event) {
      if (
        isLanguageOpen &&
        languagePickerRef.current &&
        !languagePickerRef.current.contains(event.target)
      ) {
        setIsLanguageOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsNavOpen(false);
        setIsLanguageOpen(false);
      }
    }

    function closeOnDesktop() {
      if (window.innerWidth > 1040) {
        setIsNavOpen(false);
      }
    }

    document.addEventListener('click', closeMenus);
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktop);

    return () => {
      document.removeEventListener('click', closeMenus);
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [isLanguageOpen]);

  return (
    <header className="site-header" aria-label={copy.aria.siteHeader}>
      <div className="header-shell">
        <a href="#home" className="brand" aria-label={copy.aria.brand}>
          <span className="brand__mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span>Bergkley</span>
        </a>

        <nav
          className={`site-nav${isNavOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label={copy.nav.aria}
        >
          {navItems.map((item) => (
            <a
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => setIsNavOpen(false)}
            >
              {copy.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label={themeAriaLabel}
            aria-pressed={isLight}
            onClick={onThemeToggle}
          >
            <i className={`bx ${themeIcon}`} aria-hidden="true" />
          </button>

          <div className="language-picker" ref={languagePickerRef}>
            <button
              className="language-button"
              type="button"
              aria-label={copy.aria.selectLanguage}
              aria-haspopup="true"
              aria-expanded={isLanguageOpen}
              aria-controls="languageMenu"
              onClick={(event) => {
                event.stopPropagation();
                setIsLanguageOpen((current) => !current);
              }}
            >
              <img
                src={currentLanguage.flag}
                alt=""
                className="flag-icon"
                width="20"
                height="15"
              />
              <span>{currentLanguage.short}</span>
              <i className="bx bx-chevron-down" aria-hidden="true" />
            </button>
            <div className="language-menu" id="languageMenu" hidden={!isLanguageOpen}>
              {languageOptions.map((language) => (
                <a
                  href={`?lang=${language.query}`}
                  key={language.code}
                  aria-current={language.code === currentLanguage.code ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onLanguageChange(language.code);
                    setIsLanguageOpen(false);
                  }}
                >
                  <img src={language.flag} alt="" className="flag-icon" width="20" height="15" />
                  {language.label}
                </a>
              ))}
            </div>
          </div>

          <button
            className="icon-button nav-toggle"
            type="button"
            aria-label={isNavOpen ? copy.theme.closeMenu : copy.theme.openMenu}
            aria-controls="primary-navigation"
            aria-expanded={isNavOpen}
            onClick={() => setIsNavOpen((current) => !current)}
          >
            <i className={`bx ${isNavOpen ? 'bx-x' : 'bx-menu'}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
