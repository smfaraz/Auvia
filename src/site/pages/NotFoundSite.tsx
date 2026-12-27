import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { CallLink, langOf } from '../ui';
import { Scene } from '../story';

/** Friendly 404 with links to Home, Get started and the phone number (launch checklist). */
export function NotFoundSite() {
  const es = langOf(useLocation().pathname) === 'es';
  return (
    <>
      <Helmet htmlAttributes={{ lang: es ? 'es' : 'en' }}>
        <title>{es ? 'Página no encontrada | Auvia' : 'Page not found | Auvia Behavior Centers'}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section className="hero"><div className="wrap">
        <div className="card card--side">
          <Scene name="search" />
          <div>
          <h1>{es ? 'No encontramos esta página' : 'We couldn’t find that page'}</h1>
          <p className="hero-lead">{es ? 'Puede que la dirección haya cambiado. Estos enlaces le ayudan a seguir.' : 'The address may have changed. These links will get you where you need to go.'}</p>
          <div className="btn-row" style={{ marginTop: 22 }}>
            <Link className="btn btn-blue" to={es ? '/es' : '/'}>{es ? 'Inicio' : 'Home'}</Link>
            <Link className="btn btn-white" to={es ? '/es/como-empezar' : '/get-started'}>{es ? 'Cómo empezar' : 'Get started'}</Link>
            <CallLink where="404" lang={es ? 'es' : 'en'} />
          </div>
          </div>
        </div>
      </div></section>
    </>
  );
}
