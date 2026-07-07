import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { assets, languageOptions, translations } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Portfolio } from './sections/Portfolio';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';
import { Technologies } from './sections/Technologies';

const defaultLanguage = 'pt';

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return defaultLanguage;
  }

  const params = new URLSearchParams(window.location.search);
  const lang = params.get('lang')?.toLowerCase();

  if (!lang) {
    return defaultLanguage;
  }

  return (
    languageOptions.find(
      (language) => language.code === lang || language.query.toLowerCase() === lang,
    )?.code || defaultLanguage
  );
}

function App() {
  const [languageCode, setLanguageCode] = useState(getInitialLanguage);
  const [resumeDraft, setResumeDraft] = useState(0);
  const copy = translations[languageCode] || translations[defaultLanguage];
  const currentLanguage =
    languageOptions.find((language) => language.code === languageCode) || languageOptions[0];
  const theme = useTheme(copy);

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const skillRef = useRef(null);
  const portfolioRef = useRef(null);
  const trajectoryRef = useRef(null);
  const contactRef = useRef(null);

  const sectionRefs = useMemo(
    () => ({
      home: homeRef,
      about: aboutRef,
      services: servicesRef,
      skill: skillRef,
      portfolio: portfolioRef,
      trajectory: trajectoryRef,
      contact: contactRef,
    }),
    [],
  );
  const activeSection = useActiveSection(sectionRefs);

  useEffect(() => {
    document.documentElement.lang = currentLanguage.htmlLang;
    document.title = copy.meta.title;

    const description = document.querySelector("meta[name='description']");
    const ogTitle = document.querySelector("meta[property='og:title']");
    const ogDescription = document.querySelector("meta[property='og:description']");
    let ogImage = document.querySelector("meta[property='og:image']");
    let favicon = document.querySelector("link[rel='icon']");

    description?.setAttribute('content', copy.meta.description);
    ogTitle?.setAttribute('content', copy.meta.title);
    ogDescription?.setAttribute('content', copy.meta.ogDescription);

    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }

    if (!favicon) {
      favicon = document.createElement('link');
      favicon.setAttribute('rel', 'icon');
      favicon.setAttribute('type', 'image/png');
      document.head.appendChild(favicon);
    }

    ogImage.setAttribute('content', assets.portfolioOg);
    favicon.setAttribute('href', assets.logo);
  }, [copy.meta.description, copy.meta.ogDescription, copy.meta.title, currentLanguage.htmlLang]);

  const handleLanguageChange = useCallback((nextLanguageCode) => {
    const nextLanguage =
      languageOptions.find((language) => language.code === nextLanguageCode) || languageOptions[0];

    setLanguageCode(nextLanguage.code);

    const url = new URL(window.location.href);
    url.searchParams.set('lang', nextLanguage.query);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipLink}
      </a>

      <Header
        activeSection={activeSection}
        copy={copy}
        currentLanguage={currentLanguage}
        isLight={theme.isLight}
        onLanguageChange={handleLanguageChange}
        onThemeToggle={theme.toggleTheme}
        themeAriaLabel={theme.ariaLabel}
        themeIcon={theme.icon}
      />

      <main id="main-content">
        <Hero
          copy={copy}
          onResumeRequest={() => setResumeDraft((current) => current + 1)}
          sectionRef={homeRef}
        />
        <About copy={copy} sectionRef={aboutRef} />
        <Services copy={copy} sectionRef={servicesRef} />
        <Skills copy={copy} sectionRef={skillRef} />
        <Portfolio copy={copy} sectionRef={portfolioRef} />
        <Experience copy={copy} locale={languageCode} sectionRef={trajectoryRef} />
        <Technologies copy={copy} />
        <Contact copy={copy} resumeDraft={resumeDraft} sectionRef={contactRef} />
      </main>

      <Footer copy={copy} />
    </>
  );
}

export default App;
