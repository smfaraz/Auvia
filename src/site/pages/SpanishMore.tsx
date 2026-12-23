// Spanish versions of the remaining pages. Translated from the approved English copy for Auvia's review
// (the handoff approved Spanish copy only for the 8 pages in SpanishPages.tsx).
import React from 'react';
import { Link } from 'react-router-dom';
import { Story, Trail, Scene, AreaPicture, ROUTINE_SCENES, STANDARD_SCENES } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, TourLink, LinkCard } from '../ui';
import { LeadForm } from '../LeadForm';
import { ReferralForm } from '../ReferralForm';
import { inClinicFaqsEs, dailyLivingFaqsEs, parentCoachingFaqsEs, whatIsAbaFaqsEs, whatIsAutismFaqsEs } from '../faqs';
import { ADDRESS, EMAIL, PHONE, PHONE_TEL } from '../facts';
import { JOB_ROLES } from '../routes';
import { REVIEW_MODE } from '../../lib/review';

const L = 'es' as const;
const tel = <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a>;
const CTA = `Llame al ${PHONE} o llene el formulario, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.`;

const ServiceLinksEs = () => (
  <section className="section-tight"><div className="wrap">
    <div className="card card-sky"><p>Vea los <Link className="prose-link" to="/es/seguro-medicaid">planes que aceptamos</Link> o <Link className="prose-link" to="/es/centro-irving">agende una visita al centro de Irving</Link>.</p></div>
  </div></section>
);

export function EnElCentro() {
  const path = '/es/terapia-en-el-centro';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA en el centro en Las Colinas, Irving"
        lead={<p>Para niños de 18 meses a 10 años. Su hijo trabaja uno a uno con un terapeuta capacitado en nuestro centro de Irving, con supervisión de un BCBA, en un espacio tranquilo para aprender jugando. El centro abre de lunes a viernes, de 8 a. m. a 4:30 p. m., en 3100 Premier Dr, Suite 208.</p>}>
        <div className="btn-row"><StartLink lang={L} /><TourLink lang={L} /></div>
      </Hero>
      <Story title="Cómo es la terapia ABA en el centro de Auvia" id="como-es" scene="clipboard">
        <p>La terapia ABA en el centro reúne terapia, juego y otros niños en un solo lugar. Cada plan empieza con una evaluación de un Analista de Conducta Certificado (BCBA), quien conoce lo que le gusta a su hijo, lo que le resulta fácil y lo que todavía le cuesta. El BCBA escribe las metas con usted, y un Técnico de Conducta Registrado (RBT) o técnico de conducta trabaja uno a uno con su hijo en cada sesión. El BCBA supervisa las sesiones, revisa los datos y ajusta el plan a medida que su hijo crece.</p>
      </Story>
      <Story title="En qué trabaja su hijo" id="metas" scene="ball" tone="sun" flip>
        <ul className="ticks">
          <li>Pedir lo que necesita, con palabras, señas, imágenes o un dispositivo</li>
          <li>Jugar y tomar turnos con otros niños</li>
          <li>Seguir rutinas y pasar de una actividad a otra</li>
          <li>Manejar los cambios y las emociones fuertes</li>
          <li>Esperar, compartir y unirse a un grupo</li>
          <li>Habilidades para el preescolar y la escuela, como escuchar un cuento o seguir una instrucción sencilla</li>
        </ul>
      </Story>
      <Section title="Un día típico" id="dia">
        <Trail items={[
          ['arrive', 'Llegada y un inicio tranquilo'],
          ['play', 'Aprendizaje a través del juego con Auvie y sus amigos, los personajes de Auvia en nuestros materiales'],
          ['circle', 'Círculo, refrigerio y tiempo social'],
          ['ball', 'Juego en grupo con otros niños'],
          ['quiet', 'Tiempo tranquilo'],
          ['pickup', 'Un breve resumen para usted a la hora de recogerlo'],
        ]} />
        <p style={{ marginTop: 40, textAlign: 'center', fontWeight: 600 }}>La duración de las sesiones y las horas por semana siguen el plan de su hijo y lo que apruebe su seguro.</p>
      </Section>
      <Story title="Por qué las familias eligen el centro" id="por-que" scene="circle" tone="mint">
        <p>Otros niños con quienes practicar cada día, para que las metas sociales pasen en el juego real. Un equipo en un solo lugar, para que su BCBA vea a su hijo en acción. Una rutina predecible que ayuda a muchos niños a prepararse para el preescolar o la escuela. Y si su hijo ya recibe terapia del habla u ocupacional, sus terapeutas pueden dar esas sesiones en nuestro centro, para que la atención quede en un lugar conocido.</p>
      </Story>
      <Section title="Sus primeras semanas en el centro" id="primeras-semanas">
        <div className="grid-2">
          <div className="card card-pink"><Scene name="play" /><p>En las primeras dos semanas, su hijo conoce a su terapeuta con mucho juego, para que el centro se sienta seguro y divertido. La enseñanza de las primeras metas empieza en las semanas tres y cuatro, y su primera sesión con el BCBA es en el primer mes. Nuestra guía de <Link className="prose-link" to="/es/primeros-90-dias">los primeros 90 días</Link> explica cada etapa.</p></div>
          <div className="card"><Scene name="arrive" /><h3>Cómo llegar</h3><p>Estamos en 3100 Premier Dr en Las Colinas, cerca de la SH-114; busque la Suite 208 en la puerta. Las visitas son de lunes a viernes, entre 8 a. m. y 4:30 p. m., para que vea los salones, conozca a un BCBA y haga todas sus preguntas.</p></div>
        </div>
      </Section>
      <Faqs items={inClinicFaqsEs} title="Preguntas sobre la terapia en el centro" id="preguntas" />
      <ServiceLinksEs />
      <Band title="Agende una visita al centro de Irving." text={CTA} lang={L} tour />
    </>
  );
}

export function RutinasDiarias() {
  const path = '/es/rutinas-diarias';
  const routines = ['Ir al baño', 'Vestirse', 'Lavarse los dientes y la higiene', 'Rutinas de la noche y la mañana', 'Lavarse las manos, bañarse y cortarse el pelo', 'Prepararse para salir de casa'];
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Rutinas diarias para niños con autismo"
        lead={<p>Las rutinas de cada día pueden ser la parte más difícil del día. Nuestros BCBA preparan planes paso a paso para las rutinas en las que su familia quiere ayuda, al ritmo de su hijo.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-rutinas" lang={L} /></div>
      </Hero>
      <Section title="Rutinas con las que ayudamos" id="rutinas">
        <ul className="routines">{routines.map((r, i) => <li key={r}><Scene name={ROUTINE_SCENES[i]} /><span>{r}</span></li>)}</ul>
      </Section>
      <Story title="Cómo enseñamos las rutinas" id="como" scene="stairs" tone="sky">
        <p>Dividimos cada rutina en pasos pequeños y claros. Su hijo aprende un paso a la vez, con imágenes, práctica y mucho ánimo, hasta que la rutina completa sale sola. Empezamos con la rutina que más ayudaría a su familia, y la enseñamos donde pasa: en el centro, o en casa con la <Link className="prose-link" to="/es/terapia-en-casa">terapia ABA en casa</Link>.</p>
      </Story>
      <Section id="ejemplos">
        <div className="grid-3">
          <div className="card card-yellow"><Scene name="potty" /><h3>Ir al baño</h3><p>Es una meta común para las familias. Su BCBA revisa si su hijo está listo, prepara un horario sencillo y enseña cada paso, desde notar las ganas de ir hasta lavarse las manos. Usted recibe el mismo plan para usarlo en casa.</p></div>
          <div className="card card-green"><Scene name="bed" /><h3>Rutinas de la noche y la mañana</h3><p>Mañanas más fáciles y noches más tranquilas ayudan a toda la familia. Su BCBA puede preparar un horario con imágenes, enseñar cada paso y planear los momentos difíciles, como apagar una pantalla o salir a tiempo a la escuela.</p></div>
          <div className="card card-pink"><Scene name="shop" /><h3>Salidas a la comunidad</h3><p>Cortarse el pelo, ir al médico, al supermercado o a un restaurante puede ser difícil para algunos niños. Cuando apoya el plan de su hijo, su BCBA puede incluir estas salidas, practicadas en pasos pequeños, empezando con visitas cortas y fáciles.</p></div>
        </div>
      </Section>
      <Faqs items={dailyLivingFaqsEs} title="Preguntas sobre rutinas diarias" id="preguntas" />
      <ServiceLinksEs />
      <Band title="Díganos qué rutina es la más importante para su familia." text={CTA} lang={L} />
    </>
  );
}

export function SesionesPadres() {
  const path = '/es/sesiones-para-padres';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Sesiones para padres con el BCBA de su hijo"
        lead={<p>Usted conoce a su hijo mejor que nadie. Cada plan de Auvia incluye sesiones con un BCBA para padres, con la frecuencia que se define en la evaluación, para que tenga estrategias claras y prácticas para los momentos importantes en casa.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-padres" lang={L} /></div>
      </Hero>
      <Story title="Por qué importan las sesiones para padres" id="por-que" scene="home" tone="peach">
        <p>Su hijo pasa la mayor parte del tiempo con su familia. Cuando usted conoce las estrategias que su hijo practica en terapia, las habilidades crecen en casa, en la tienda y con los abuelos. Las sesiones también le dan un espacio para hacer preguntas, compartir logros y planear juntos las próximas metas.</p>
      </Story>
      <Section id="detalles">
        <div className="grid-2">
          <div className="card card-yellow"><Scene name="clipboard" /><h3>Qué vemos</h3><ul className="ticks" style={{ marginTop: 12 }}>
            <li>Las metas y los avances de su hijo</li><li>Cómo manejar con calma los momentos difíciles</li><li>Cómo incluir la comunicación en las rutinas diarias</li>
            <li>La preparación para la escuela, las reuniones del IEP y los cambios</li><li>El sueño, las comidas y las salidas</li><li>Cuidarse usted también</li>
          </ul></div>
          <div className="card"><Scene name="plan" /><h3>Cómo funciona</h3><p>La frecuencia se define en la evaluación de su hijo, y su BCBA decide cuándo participan los hermanos u otros cuidadores. Su BCBA le muestra una estrategia, la practica con usted y en la siguiente sesión revisan qué funcionó y qué ajustar.</p></div>
          <div className="card card-green"><Scene name="coach" /><h3>Cómo es una sesión</h3><p>Las sesiones suelen empezar con lo que pasó desde la última vez: logros, momentos difíciles y preguntas. Luego su BCBA le muestra una estrategia, como dar opciones claras antes de un cambio de actividad, y la practica con usted, muchas veces con su hijo. Usted se lleva un plan sencillo para practicar.</p></div>
          <div className="card card-pink"><Scene name="school" /><h3>Para la escuela y el IEP</h3><p>Cuando su hijo se prepara para el preescolar o la escuela, las sesiones le ayudan a preparar las reuniones del IEP, compartir estrategias útiles con los maestros y planear los cambios de rutina, como un nuevo salón o un nuevo año escolar.</p></div>
        </div>
      </Section>
      <Faqs items={parentCoachingFaqsEs} title="Preguntas sobre las sesiones para padres" id="preguntas" />
      <ServiceLinksEs />
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles." lang={L} />
    </>
  );
}

export function Primeros90() {
  const path = '/es/primeros-90-dias';
  const rows = [
    ['Antes de empezar', 'Revisión de beneficios, visita, evaluación del BCBA, plan enviado para autorización', 'Comparta reportes; díganos sus metas principales'],
    ['1 a 2', 'Su hijo conoce a su terapeuta; mucho juego para que se sienta seguro', 'Cuéntenos lo que le encanta a su hijo; haga preguntas'],
    ['3 a 4', 'Empieza la enseñanza de las primeras metas y el registro de datos', 'Primera sesión para padres'],
    ['5 a 8', 'Las rutinas se asientan; el BCBA revisa los datos y ajusta', 'Practique una estrategia en casa cada semana'],
    ['9 a 12', 'Revisión de avances con usted; se acuerdan las próximas metas', 'Sesión del segundo mes; cuéntenos qué cambió en casa'],
    ['Después', 'Actualizaciones del plan y nueva autorización con su seguro', 'Siga compartiendo logros y preocupaciones'],
  ];
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Qué esperar en los primeros 90 días de terapia ABA"
        lead={<p>Semana a semana, lo que pasa en la terapia de su hijo y lo que usted puede hacer. Cada niño avanza a su propio ritmo; su BCBA le explicará cómo se ven los avances para su hijo.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-90" lang={L} /></div>
      </Hero>
      <Section title="Semana a semana" id="semanas">
        <div className="picture-strip"><Scene name="clipboard" /><Scene name="play" /><Scene name="stairs" /><Scene name="chart" /></div>
        <div className="table-card"><table>
          <caption className="sr-only">Los primeros 90 días, semana a semana</caption>
          <thead><tr><th scope="col">Semanas</th><th scope="col">Qué pasa</th><th scope="col">Qué hace usted</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table></div>
      </Section>
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles." lang={L} />
    </>
  );
}

export function Nosotros() {
  const path = '/es/nosotros';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Sobre Auvia Behavior Centers"
        lead={<p>Auvia nació en Irving con un objetivo: que a las familias les sea fácil empezar una terapia ABA de calidad, sin importar su seguro ni el idioma que hablan en casa.</p>}>
        <div className="btn-row"><StartLink lang={L} /><TourLink lang={L} /></div>
      </Hero>
      <Section title="Lo que creemos" id="creemos">
        <div className="grid-4">
          <div className="card card-yellow"><Scene name="stairs" /><p>Cada niño tiene fortalezas para construir</p></div>
          <div className="card card-green"><Scene name="coach" /><p>Los padres son parte del equipo, no espectadores</p></div>
          <div className="card card-pink"><Scene name="play" /><p>La atención debe ser respetuosa, divertida y basada en evidencia</p></div>
          <div className="card card-sky"><Scene name="phone" /><p>Empezar no debería ser complicado</p></div>
        </div>
      </Section>
      <Section id="equipo">
        <div className="grid-3">
          <div className="card"><Scene name="search" /><h3>Nuestro nombre</h3><p>El “Au” de Auvia es el sonido del asombro: “¡Ooo!”. Nuestra mascota Auvie es un pequeño explorador curioso, como los niños con quienes trabajamos.</p></div>
          <div className="card"><Scene name="clipboard" /><h3>Nuestro equipo</h3><p>El plan de cada niño lo escribe y supervisa un Analista de Conducta Certificado (BCBA), con RBT y técnicos de conducta que trabajan uno a uno bajo su supervisión.</p></div>
          <div className="card"><Scene name="arrive" /><h3>Nuestro centro</h3><p>{ADDRESS}. <Link className="prose-link" to="/es/centro-irving">Visite nuestro centro de Irving</Link>.</p></div>
        </div>
      </Section>
      <Band title="Estamos listos cuando usted lo esté." text={CTA} lang={L} />
    </>
  );
}

export function Referencias() {
  const path = '/es/referencias';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Refiera a una familia a Auvia"
        lead={<p>Para pediatras, evaluadores, escuelas y terapeutas cerca de Irving. Envíe una referencia y nosotros contactamos a la familia, revisamos su seguro y le mantenemos al tanto con su consentimiento.</p>}>
        <div className="btn-row"><CallLink where="es-referencias" lang={L} /></div>
      </Hero>
      <Section id="detalles">
        <div className="grid-2">
          <div className="card"><Scene name="play" /><h3>A quién atendemos</h3><p>Terapia ABA en el centro para niños de 18 meses a 10 años y en casa para niños de 18 meses a 16 años, además de rutinas diarias y sesiones para padres con un BCBA. <Link className="prose-link" to="/es/terapia-aba">Nuestros programas</Link></p></div>
          <div className="card"><Scene name="card" /><h3>Planes aceptados, incluido Medicaid de Texas</h3><p>Medicaid de Texas, BCBS Medicaid, BCBS, Aetna y Curative. Cigna, Wellpoint y TRICARE están en proceso. <Link className="prose-link" to="/es/seguro-medicaid">Planes que aceptamos</Link></p></div>
          <div className="card card-yellow"><Scene name="phone" /><h3>Cómo referir</h3><p>Con el formulario seguro de referencias o llamando al {tel}.</p></div>
          <div className="card card-green"><Scene name="letter" /><h3>Qué le enviamos</h3><p>La confirmación de que contactamos a la familia y del inicio de la atención, con el consentimiento de la familia.</p></div>
        </div>
        <p style={{ marginTop: 22, fontWeight: 700 }}>Nuestro equipo responde a cada referencia dentro de 24 horas en días hábiles.</p>
      </Section>
      <Section id="referir"><div style={{ maxWidth: 760 }}><ReferralForm lang={L} /></div></Section>
      <Band title="Refiera a una familia" text={<>Llame al {PHONE}.</>} lang={L} noStart />
    </>
  );
}

export function Contacto() {
  const path = '/es/contacto';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Contacto de Auvia Behavior Centers en Irving" aside={<LeadForm lang={L} />}>
        <div className="card">
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
            <li><strong>Teléfono:</strong> {tel} (toque para llamar)</li>
            <li><strong>Correo:</strong> <a className="prose-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><strong>Dirección:</strong> {ADDRESS}</li>
            <li><strong>Horario del centro:</strong> lunes a viernes, de 8 a. m. a 4:30 p. m.; cerrado sábado y domingo</li>
            <li><strong>Terapia en casa:</strong> de 8 a. m. a 8 p. m., todos los días</li>
          </ul>
        </div>
        <p style={{ marginTop: 16, fontWeight: 600 }}>Le atendemos en español. Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.</p>
      </Hero>
    </>
  );
}

function SolicitudEs({ role, onRole }: { role: string; onRole: (r: string) => void }) {
  const [f, setF] = React.useState({ firstName: '', lastName: '', email: '', phone: '', resumeUrl: '', message: '' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [error, setError] = React.useState('');
  const doneRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { if (status === 'done') doneRef.current?.focus(); }, [status]);
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (REVIEW_MODE) return;
    if (!f.firstName.trim() || !f.lastName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) || f.phone.replace(/\D/g, '').length < 10) {
      setError('Escriba su nombre, su correo y un teléfono al que podamos llamar.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([import('../../lib/firebase'), import('firebase/firestore')]);
      const job = JOB_ROLES.find((r) => r.id === role) ?? JOB_ROLES[0];
      await addDoc(collection(db, 'job_applications'), {
        firstName: f.firstName.trim().slice(0, 100), lastName: f.lastName.trim().slice(0, 100), email: f.email.trim().slice(0, 200), phone: f.phone.trim().slice(0, 20),
        resumeUrl: f.resumeUrl.trim().slice(0, 500), message: f.message.trim().slice(0, 2000), language: 'Spanish',
        jobId: job.id, jobTitle: job.title, status: 'applied', createdAt: serverTimestamp(),
      });
      setStatus('done');
    } catch (err) {
      console.error('Application failed', err);
      setStatus('failed');
    }
  };
  if (status === 'done') return <div className="form-card" id="aplicar"><div className="form-thanks" ref={doneRef} tabIndex={-1} role="status">Gracias por aplicar a Auvia. Nuestro equipo revisará su solicitud y se comunicará con usted.</div></div>;
  const input = (k: "firstName" | "lastName" | "email" | "phone" | "resumeUrl", label: string, props: React.InputHTMLAttributes<HTMLInputElement>, req = true) => (
    <div className="field"><label htmlFor={`aplicar-${k}`}>{label} <span className="req">({req ? 'obligatorio' : 'opcional'})</span></label>
      <input id={`aplicar-${k}`} value={f[k]} onChange={(e) => set(k, e.target.value)} required={req} {...props} /></div>
  );
  return (
    <form className="form-card" id="aplicar" onSubmit={submit} noValidate aria-labelledby="aplicar-titulo" lang="es">
      <h2 id="aplicar-titulo">Aplicar</h2>
      <div className="form-grid">
        <div className="field"><label htmlFor="aplicar-role">Puesto <span className="req">(obligatorio)</span></label>
          <select id="aplicar-role" value={role} onChange={(e) => onRole(e.target.value)}>{JOB_ROLES.map((r) => <option key={r.id} value={r.id}>{ROLE_ES[r.id] ?? r.title}</option>)}</select></div>
        <div className="half">{input('firstName', 'Nombre', { autoComplete: 'given-name', maxLength: 100 })}{input('lastName', 'Apellido', { autoComplete: 'family-name', maxLength: 100 })}</div>
        <div className="half">{input('email', 'Correo electrónico', { type: 'email', autoComplete: 'email', maxLength: 200 })}{input('phone', 'Teléfono', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 20 })}</div>
        {input('resumeUrl', 'Enlace a su currículum o LinkedIn', { type: 'url', maxLength: 500 }, false)}
        <div className="field"><label htmlFor="aplicar-message">Algo que quiera contarnos <span className="req">(opcional)</span></label>
          <textarea id="aplicar-message" value={f.message} onChange={(e) => set('message', e.target.value)} maxLength={2000} rows={4} style={{ minHeight: 120, paddingBlock: 12 }} /></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {status === 'failed' && <p className="form-error" role="alert">Algo salió mal. Llame al {tel}.</p>}
        <button className="btn btn-blue submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar solicitud'}</button>
      </div>
    </form>
  );
}

const ROLE_ES: Record<string, string> = {
  bcba: 'Analista de Conducta Certificado (BCBA)',
  rbt: 'Técnico de Conducta Registrado (RBT)',
  bt: 'Técnico de conducta (BT)',
};

export function Empleos() {
  const path = '/es/empleos';
  const [role, setRole] = React.useState(JOB_ROLES[0].id);
  const apply = (id: string) => { setRole(id); document.getElementById('aplicar')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); window.setTimeout(() => document.getElementById('aplicar-firstName')?.focus({ preventScroll: true }), 400); };
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Empleos de BCBA, RBT y técnico de conducta en Irving, Texas"
        lead={<p>Únase a un centro de ABA nuevo y en crecimiento en Las Colinas, donde los clínicos tienen tiempo para hacer un gran trabajo y las familias son parte del equipo.</p>} />
      <Section title="Puestos disponibles" id="puestos">
        <div className="grid-3">
          {JOB_ROLES.map((r, i) => (
            <div key={r.id} className={`card ${['card-yellow', 'card-green', 'card-pink'][i]}`} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <Scene name={(['clipboard', 'play', 'circle'] as const)[i]} /><h3>{ROLE_ES[r.id]}</h3>
              <p>Tiempo completo o parcial</p>
              <p>Irving, TX (Las Colinas)</p>
              <button type="button" className="btn btn-blue" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} onClick={() => apply(r.id)}>Aplicar<span className="sr-only"> a {ROLE_ES[r.id]}</span></button>
            </div>
          ))}
        </div>
      </Section>
      <Section id="apoyo">
        <div className="grid-2">
          <div className="card"><Scene name="coach" /><h3>Cómo le apoyamos</h3><p>Supervisión y capacitación de un BCBA.</p></div>
          <div className="card card-sky"><Scene name="books" /><h3>Personas bilingües</h3><p>Se anima a aplicar a personas bilingües (inglés y español).</p></div>
        </div>
      </Section>
      <Section id="formulario"><div style={{ maxWidth: 720 }}><SolicitudEs role={role} onRole={setRole} /></div></Section>
    </>
  );
}

export function QueEsAba() {
  const path = '/es/que-es-aba';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="¿Qué es la terapia ABA? Una guía sencilla para padres"
        lead={<p>El análisis aplicado de la conducta (ABA) es una terapia que ayuda a los niños a aprender habilidades de comunicación, sociales, de juego y de la vida diaria, dividiéndolas en pasos pequeños y claros y haciendo que aprender sea agradable. Un Analista de Conducta Certificado (BCBA) diseña el plan de cada niño, terapeutas capacitados lo aplican y los avances se miden en cada sesión.</p>} />
      <Story title="Cómo funciona la terapia ABA" id="como" scene="play">
        <p>La terapia ABA observa lo que pasa antes y después de una conducta, y usa eso para enseñar nuevas habilidades. Por ejemplo, un terapeuta puede poner un juguete favorito un poco fuera del alcance, esperar a que su hijo lo pida a su manera y dárselo con un elogio. Con muchos momentos pequeños como este, su hijo aprende que comunicarse funciona. El mismo enfoque ayuda a tomar turnos, seguir rutinas, vestirse o manejar los cambios.</p>
      </Story>
      <Section title="Quién ofrece la terapia ABA" id="quien">
        <div className="grid-3">
          <div className="card card-yellow"><Scene name="clipboard" /><h3>Analista de Conducta Certificado (BCBA)</h3><p>Un clínico con maestría y certificación nacional que evalúa a su hijo, escribe el plan y supervisa cada sesión. En Texas, los analistas de conducta también deben tener licencia del estado.</p></div>
          <div className="card card-green"><Scene name="ball" /><h3>Técnico de Conducta Registrado (RBT)</h3><p>Un terapeuta certificado que trabaja uno a uno con su hijo bajo la supervisión del BCBA.</p></div>
          <div className="card card-pink"><Scene name="books" /><h3>Técnico de conducta</h3><p>Un terapeuta capacitado que trabaja bajo la supervisión del BCBA mientras gana experiencia.</p></div>
        </div>
      </Section>
      <Story title="Cómo es la terapia ABA en Auvia" id="auvia" scene="circle" tone="mint" flip>
        <p>Las sesiones se basan en el juego. Su hijo aprende con sus actividades favoritas, y los personajes de Auvia aparecen en nuestros materiales, para que practicar se sienta conocido y divertido. Las sesiones se enfocan en explorar cosas nuevas, comunicarse y disfrutar el tiempo con otros. Si su hijo dice que no o necesita un descanso, lo escuchamos y nos adaptamos.</p>
      </Story>
      <Section id="detalles">
        <div className="grid-3">
          <div className="card"><Scene name="chart" /><h3>Cómo se miden los avances</h3><p>Los terapeutas registran datos en cada sesión. Su BCBA los revisa, ajusta el plan y se los explica en las sesiones para padres. Cada niño avanza a su propio ritmo.</p></div>
          <div className="card"><Scene name="home" /><h3>Dónde se hace</h3><p>En Auvia, la terapia ABA se hace en nuestro centro de Las Colinas para niños de 18 meses a 10 años, y en casa para niños de 18 meses a 16 años.</p></div>
          <div className="card"><Scene name="card" /><h3>¿El seguro la cubre?</h3><p>La mayoría de los planes que cubren el autismo incluyen ABA, normalmente con autorización previa. En Texas, Medicaid cubre ABA para niños y jóvenes de 20 años o menos que califican. Auvia acepta Medicaid de Texas, BCBS Medicaid, BCBS, Aetna y Curative.</p></div>
        </div>
        <p style={{ marginTop: 22 }}>¿Listo para empezar? Vea <Link className="prose-link" to="/es/como-empezar">cómo empezar la terapia ABA en Auvia</Link>.</p>
      </Section>
      <Faqs items={whatIsAbaFaqsEs} title="Preguntas de los padres sobre ABA" id="preguntas" />
      <Band title="¿Tiene una pregunta sobre ABA para su hijo?" text={CTA} lang={L} />
    </>
  );
}

export function QueEsAutismo() {
  const path = '/es/que-es-autismo';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Entender el autismo: señales, pruebas y próximos pasos"
        lead={<p>El trastorno del espectro autista (autismo) afecta cómo un niño se comunica, juega y vive el mundo. Cada niño con autismo es diferente, con sus propias fortalezas y necesidades. Esta página explica las señales comunes, cómo funcionan las pruebas y el diagnóstico, y dónde buscar apoyo cerca de Irving.</p>} />
      <Story title="¿Qué tan común es el autismo?" id="comun" scene="map">
        <p>Los CDC calculan que cerca de 1 de cada 31 niños de 8 años en sus comunidades de seguimiento fueron identificados con autismo en 2022. El autismo se presenta en todos los grupos raciales, étnicos y económicos.</p>
      </Story>
      <Section title="Señales que muchos padres notan" id="senales" intro={<p>Las señales suelen aparecer en la primera infancia. Cada niño es diferente, y tener una de estas señales no significa que un niño tenga autismo.</p>}>
        <div className="grid-2">
          <div className="card card-yellow"><Scene name="kitchen" /><h3>Comunicación</h3><p>Pocas palabras o gestos para su edad, no responder a su nombre o no señalar para mostrarle cosas.</p></div>
          <div className="card card-green"><Scene name="ball" /><h3>Juego social</h3><p>Poco contacto visual, preferir jugar solo o no unirse a juegos de ida y vuelta como “¿dónde está?”.</p></div>
          <div className="card card-pink"><Scene name="stairs" /><h3>Rutinas e intereses</h3><p>Necesitar rutinas muy parecidas (por ejemplo, ver los mismos videos), molestarse con cambios pequeños o un interés muy intenso en ciertos objetos o temas.</p></div>
          <div className="card card-sky"><Scene name="teen" /><h3>Movimiento y sentidos</h3><p>Repetir movimientos como aletear las manos o girar, o reacciones fuertes a sonidos, texturas o luces.</p></div>
        </div>
      </Section>
      <Section id="pruebas">
        <div className="grid-2">
          <div className="card"><Scene name="clipboard" /><h3>Pruebas con el pediatra</h3><p>La Academia Americana de Pediatría recomienda hacer pruebas de autismo a todos los niños en las consultas de los 18 y 24 meses. Si tiene una preocupación a cualquier edad, pida a su pediatra una prueba del desarrollo. No tiene que esperar a la siguiente consulta.</p></div>
          <div className="card"><Scene name="search" /><h3>Cómo se obtiene un diagnóstico</h3><p>Una prueba de detección no es un diagnóstico. Si la prueba muestra preocupaciones, su pediatra puede referirle a una evaluación completa. La mayoría de los seguros piden un diagnóstico por escrito antes de la terapia ABA. Nuestra guía para <Link className="prose-link" to="/es/diagnostico-autismo">obtener un diagnóstico de autismo cerca de Irving</Link> le explica cada paso.</p></div>
        </div>
      </Section>
      <Story title="Apoyo mientras espera" id="apoyo" scene="school" tone="mint">
        <p>Para niños menores de 3 años, el programa de Intervención Temprana en la Infancia de Texas (ECI) ofrece servicios para retrasos en el desarrollo; llame a la Oficina del Ombudsman de HHS al 1-877-787-8999 y elija la opción 3 para hacer una referencia. Para niños de 3 años o más, su distrito escolar puede evaluar a su hijo para servicios de educación especial. Esa evaluación es para servicios escolares; los seguros no la aceptan como el diagnóstico de autismo que se necesita para la terapia ABA.</p>
      </Story>
      <Faqs items={whatIsAutismFaqsEs} title="Preguntas de los padres sobre el autismo" id="preguntas" />
      <section className="section-tight" style={{ paddingTop: 0 }}><div className="wrap"><p className="note">Esta página es información general para padres y no reemplaza el consejo del médico de su hijo.</p></div></section>
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles, en español o en inglés." lang={L} />
    </>
  );
}

export function Recursos() {
  const path = '/es/recursos';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Recursos para padres: guías y artículos de Auvia"
        lead={<p>Guías claras y prácticas para familias de Irving y ciudades cercanas, desde sus primeras preguntas sobre el autismo hasta sus primeros meses de terapia ABA.</p>} />
      <Section title="Empiece aquí" id="guias">
        <div className="grid-3">
          <LinkCard scene="play" to="/es/que-es-aba" title="¿Qué es la terapia ABA?" tone="yellow">Cómo funciona, quién la ofrece y qué esperar.</LinkCard>
          <LinkCard scene="search" to="/es/que-es-autismo" title="Entender el autismo" tone="green">Señales comunes, pruebas y próximos pasos.</LinkCard>
          <LinkCard scene="questions" to="/es/diagnostico-autismo" title="Cómo obtener un diagnóstico de autismo" tone="pink">Pasos, preguntas y opciones con Medicaid.</LinkCard>
          <LinkCard scene="stairs" to="/es/como-empezar" title="Cómo empezar la terapia ABA en Auvia" tone="sky">Cuatro pasos desde la primera llamada.</LinkCard>
          <LinkCard scene="chart" to="/es/primeros-90-dias" title="Los primeros 90 días">Qué pasa semana a semana.</LinkCard>
          <LinkCard scene="card" to="/es/seguro-medicaid" title="Seguro y Medicaid">Planes que aceptamos y cómo revisamos sus beneficios.</LinkCard>
          <LinkCard scene="books" to="/es/preguntas-frecuentes" title="Preguntas frecuentes">Respuestas a lo que más preguntan las familias.</LinkCard>
        </div>
      </Section>
      <Band title="¿Tiene una pregunta que no está aquí?" text={<>Llame al {PHONE}. Le atendemos en español.</>} lang={L} />
    </>
  );
}

export function AreasAtendemos() {
  const path = '/es/areas-que-atendemos';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA para familias de Irving, Coppell, Farmers Branch y ciudades cercanas"
        lead={<p>Auvia Behavior Centers está en Las Colinas, Irving, en 3100 Premier Dr, Suite 208, cerca de la SH-114. Recibimos a familias de toda la zona en nuestro centro, y la terapia ABA en casa atiende hogares a unas 10 millas del centro.</p>} />
      <Section id="opciones">
        <div className="grid-2">
          <LinkCard scene="arrive" to="/es/centro-irving" title="Nuestro centro en Las Colinas" tone="yellow">Terapia ABA en el centro para niños de 18 meses a 10 años, con práctica de habilidades sociales cada día, y sesiones para padres, de lunes a viernes, de 8 a. m. a 4:30 p. m.</LinkCard>
          <LinkCard scene="home" to="/es/terapia-en-casa" title="Terapia ABA en casa a unas 10 millas" tone="green">Para niños de 18 meses a 16 años, con sesiones de 8 a. m. a 8 p. m., todos los días.</LinkCard>
        </div>
      </Section>
      <Section title="Ciudades y vecindarios que atendemos" id="ciudades">
        <AreaPicture lang={L} />
        <div className="grid-2">
          <div className="card"><h3>Irving, incluidos Las Colinas y Valley Ranch</h3><p>Nuestro centro está aquí, y la mayoría de los hogares de Irving están dentro de nuestra área de terapia en casa.</p></div>
          <div className="card"><h3>Coppell</h3><p>Terapia ABA en nuestro centro o en casa.</p></div>
          <div className="card"><h3>Farmers Branch</h3><p>Terapia ABA en nuestro centro o en casa.</p></div>
          <div className="card"><h3>Grapevine y Euless</h3><p>Visitas al centro para todas las familias; terapia en casa para hogares a unas 10 millas del centro.</p></div>
          <div className="card"><h3>Noroeste de Dallas</h3><p>Visitas al centro para todas las familias; terapia en casa para hogares a unas 10 millas del centro.</p></div>
          <div className="card card-pink"><h3>¿No sabe si su casa está dentro del área?</h3><p>Llame al {tel} con su dirección y lo revisamos.</p></div>
        </div>
      </Section>
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles." lang={L} />
    </>
  );
}

export function EstandaresClinicos() {
  const path = '/es/estandares-clinicos';
  const items: [string, string][] = [
    ['Cada plan lo dirige un BCBA', 'Un Analista de Conducta Certificado evalúa a su hijo, escribe el plan con usted y supervisa cada sesión. En Texas, los analistas de conducta también deben tener licencia del estado. Los RBT y técnicos de conducta trabajan uno a uno con su hijo bajo la supervisión del BCBA.'],
    ['Seguimos el código de ética de la BACB', 'Nuestros clínicos siguen el código de ética de la Junta de Certificación de Analistas de Conducta (BACB). La comodidad de su hijo y su disposición a participar van primero: si su hijo dice que no o necesita un descanso, lo escuchamos y nos adaptamos.'],
    ['Las metas se ponen con usted', 'Usted y su BCBA eligen metas que importan para su familia, y las revisan juntos en las sesiones para padres.'],
    ['Los avances se miden', 'Los terapeutas registran datos en cada sesión. Su BCBA los revisa y ajusta el plan, y usted ve los avances en palabras sencillas.'],
    ['La privacidad va primero', 'La información de su hijo está protegida por la ley HIPAA. Nunca compartimos nombres, fotos ni historias de clientes sin el consentimiento por escrito de la familia.'],
    ['Cómo escribimos y revisamos este sitio', 'Nuestros artículos y guías los escribe el equipo de Auvia Behavior Centers para los padres. Un BCBA de nuestro equipo revisa la información clínica antes de publicarla, y cada página muestra la fecha de su última revisión. Citamos fuentes públicas, como los CDC, la Academia Americana de Pediatría y Salud y Servicios Humanos de Texas. Este sitio es información general y no reemplaza el consejo del médico de su hijo.'],
    ['Reseñas y testimonios', 'Invitamos a todas las familias a opinar de la misma manera. Nunca escribimos reseñas nosotros mismos ni ofrecemos nada a cambio de ellas.'],
  ];
  const tones = ['card-yellow', 'card-green', 'card-pink', 'card-sky', '', '', ''];
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Nuestros estándares clínicos"
        lead={<p>Las familias nos confían a sus hijos, y lo tomamos en serio. Estos son los estándares detrás de cada plan de Auvia y de cada página de este sitio.</p>} />
      <Section id="estandares">
        <div className="grid-2">{items.map(([h, p], i) => <div key={h} className={`card ${tones[i]}`}><Scene name={STANDARD_SCENES[i]} /><h3>{h}</h3><p>{p}</p></div>)}</div>
      </Section>
      <Band title="¿Preguntas sobre cómo trabajamos?" text={<>Llame al {PHONE}.</>} lang={L} noStart />
    </>
  );
}

// Legal pages: translated so Spanish-speaking families can read them; the English version prevails if they differ.
const LEGAL_NOTE = 'Esta es una traducción para su comodidad. Si hay alguna diferencia, la versión en inglés prevalece.';
function LegalPage({ path, title, updated, sections, englishPath }: { path: string; title: string; updated: string; sections: { h: string; body: React.ReactNode }[]; englishPath: string }) {
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title={title} lead={<p>{updated}</p>} />
      <Section id="texto">
        <article className="article body" style={{ maxWidth: 900 }}>
          <p className="note">{LEGAL_NOTE} <Link to={englishPath} hrefLang="en" lang="en">Read in English</Link></p>
          {sections.map((s) => <React.Fragment key={s.h}><h2>{s.h}</h2>{s.body}</React.Fragment>)}
        </article>
      </Section>
    </>
  );
}

const contact = <ul><li>{PHONE}</li><li>{EMAIL}</li><li>{ADDRESS}</li></ul>;

export function Privacidad() {
  return <LegalPage path="/es/privacidad" englishPath="/privacy" title="Política de privacidad" updated="Última actualización: 23 de abril de 2026" sections={[
    { h: 'Introducción', body: <><p>Esta Política de privacidad describe las políticas y los procedimientos de Auvia Behavior Centers sobre la recopilación, el uso y la divulgación de su información cuando usa nuestro servicio, y le explica sus derechos de privacidad y cómo la ley lo protege.</p><p>Usamos sus datos personales para ofrecer y mejorar el Servicio. Al usar el Servicio, usted acepta la recopilación y el uso de información de acuerdo con esta Política de privacidad.</p><p>Auvia Behavior Centers se compromete a proteger la privacidad de sus usuarios. No compartimos su información personal con terceros. Esta política explica cómo recopilamos, usamos y protegemos la información que nos da.</p></> },
    { h: 'Información que recopilamos', body: <p>Recopilamos solo la información necesaria para ofrecer y mejorar nuestros servicios. Puede incluir su nombre, correo electrónico y número de teléfono. No vendemos, alquilamos ni compartimos esta información con terceros.</p> },
    { h: 'Cómo usamos su información', body: <><p>La información se usa solo para comunicarnos con usted. No compartimos ni vendemos su información personal a terceros para mercadeo ni para ningún otro fin.</p><p>Tampoco compartimos con terceros ni afiliados la información de consentimiento para mensajes de texto con fines de mercadeo o promoción. Todas las categorías anteriores excluyen los datos de aceptación y consentimiento para mensajes de texto; esta información no se compartirá con terceros.</p><p>Podemos usar datos personales para:</p><ul><li>Ofrecer y mantener nuestro servicio, incluido el monitoreo de su uso.</li><li>Administrar su cuenta como usuario del Servicio.</li><li>Cumplir un contrato de compra de productos o servicios.</li><li>Comunicarnos con usted por correo, teléfono, SMS u otros medios sobre novedades o información.</li><li>Darle noticias e información general sobre servicios similares a los que consultó.</li><li>Atender y administrar sus solicitudes.</li></ul><p>Los mensajes que envía por el Servicio se guardan en nuestros servidores. Auvia Behavior Centers usa servidores y servicios de terceros para guardar estos mensajes.</p></> },
    { h: 'Mensajes de texto (SMS)', body: <><p>Al comunicarse con nosotros por SMS, acepta recibir mensajes recurrentes de Auvia Behavior Centers. Pueden aplicarse tarifas de mensajes y datos. La frecuencia depende de sus interacciones y preferencias. Puede responder STOP para dejar de recibir mensajes o HELP para más información.</p><p>No compartimos con terceros la información de consentimiento para mensajes con fines de mercadeo o promoción.</p></> },
    { h: 'Divulgación de su información', body: <><p>Auvia Behavior Centers no comparte datos de clientes con terceros para mercadeo, promoción ni otros fines. Su información personal es confidencial y no se divulga a organizaciones externas, salvo cuando lo exige la ley o con su consentimiento explícito.</p><p>Podemos divulgar su información personal solo en estos casos:</p><ul><li>Tenemos su consentimiento.</li><li>Necesitamos hacer cumplir nuestros Términos de servicio.</li><li>Compartimos información con socios que firmaron acuerdos de confidencialidad, solo para darle un servicio específico.</li><li>A una empresa controlada por Auvia Behavior Centers o bajo control común, para cualquier fin permitido por esta Política.</li><li>Respondemos a citaciones, órdenes judiciales o procesos legales.</li><li>Cuando creemos necesario investigar o prevenir actividades ilegales o sospecha de fraude.</li><li>Si Auvia Behavior Centers o sus activos son adquiridos por otra empresa o se fusionan con ella.</li></ul><p>Podemos compartir información agregada que no le identifica sin aviso adicional.</p></> },
    { h: 'Transferencias internacionales de datos', body: <p>Su información personal puede transferirse y procesarse fuera de su estado, provincia o país, donde las leyes de protección de datos pueden ser diferentes.</p> },
    { h: 'Conservación de datos', body: <p>Conservamos su información personal solo el tiempo necesario para los fines de esta Política, salvo que la ley exija o permita un periodo más largo.</p> },
    { h: 'Cookies y tecnologías de seguimiento', body: <p>Nuestro Servicio puede usar cookies y tecnologías similares para mejorar su experiencia. Puede controlar las cookies en la configuración de su navegador, pero desactivarlas puede limitar algunas funciones.</p> },
    { h: 'Sus opciones', body: <><p>Tiene derecho a ver, corregir o borrar su información. Si tiene dudas o preguntas sobre sus datos, comuníquese con nosotros:</p>{contact}</> },
    { h: 'Aviso de prácticas de privacidad (HIPAA)', body: <><p>Auvia Behavior Centers es una entidad cubierta por la Ley de Portabilidad y Responsabilidad del Seguro Médico (HIPAA). La ley nos obliga a proteger la privacidad de su información de salud protegida (PHI), a darle este aviso sobre nuestras obligaciones y prácticas de privacidad, y a cumplir el aviso vigente.</p><p>Cómo podemos usar y divulgar su PHI:</p><ul><li><strong>Tratamiento:</strong> para dar, coordinar o administrar la atención de salud de su hijo, incluido compartir información con otros clínicos que participan en su atención.</li><li><strong>Pago:</strong> para obtener el pago de nuestros servicios, incluido enviar reclamaciones a las aseguradoras en su nombre.</li><li><strong>Operaciones de atención médica:</strong> para mejorar la calidad, capacitar al personal y revisar el cumplimiento.</li><li><strong>Cuando la ley lo exige:</strong> divulgaremos PHI cuando lo exija la ley federal, estatal o local.</li><li><strong>Ningún otro uso sin autorización:</strong> cualquier otro uso o divulgación requiere su autorización por escrito, que puede revocar en cualquier momento.</li></ul><p>Sus derechos sobre su PHI:</p><ul><li><strong>Acceso:</strong> ver y obtener una copia de su PHI.</li><li><strong>Corrección:</strong> pedir que corrijamos la PHI que crea incorrecta o incompleta.</li><li><strong>Lista de divulgaciones:</strong> pedir una lista de ciertas divulgaciones de su PHI.</li><li><strong>Restricción:</strong> pedir límites a cómo usamos o divulgamos su PHI.</li><li><strong>Queja:</strong> presentar una queja ante nosotros o ante la Oficina de Derechos Civiles del Departamento de Salud y Servicios Humanos de EE. UU. si cree que se violaron sus derechos. Presentar una queja no afectará su atención.</li></ul><p>Para ejercer estos derechos o presentar una queja, comuníquese con nuestro responsable de privacidad en {EMAIL} o al {PHONE}.</p></> },
    { h: 'Cambios a esta política', body: <p>Podemos actualizar esta política de vez en cuando. Le informaremos de cualquier cambio, y si sigue usando nuestros servicios, acepta la política actualizada.</p> },
  ]} />;
}

export function Terminos() {
  return <LegalPage path="/es/terminos" englishPath="/terms" title="Términos de uso" updated="Última actualización: 1 de enero de 2026. Lea estos términos con atención antes de usar nuestro sitio web o nuestros servicios." sections={[
    { h: '1. Aceptación de los términos', body: <p>Al entrar y usar el sitio web de Auvia Behavior Centers (auviatherapy.com) y sus servicios, acepta estos Términos de servicio. Si no los acepta, no use nuestro sitio ni nuestros servicios.</p> },
    { h: '2. Descripción de los servicios', body: <p>Auvia Behavior Centers ofrece terapia de Análisis Aplicado de la Conducta (ABA) y servicios relacionados de salud conductual para niños con trastorno del espectro autista. Nuestros servicios incluyen terapia en el centro, terapia en casa, evaluaciones y sesiones para padres y cuidadores. Los servicios clínicos los dan profesionales con licencia y credenciales, como Analistas de Conducta Certificados (BCBA) y Técnicos de Conducta Registrados (RBT).</p> },
    { h: '3. Aviso médico', body: <p>La información de este sitio es solo para fines generales e informativos. No reemplaza el consejo, diagnóstico o tratamiento médico profesional. Consulte siempre a su médico, terapeuta u otro profesional de salud calificado sobre cualquier condición médica. Nunca ignore el consejo médico profesional ni tarde en buscarlo por algo que leyó en este sitio.</p> },
    { h: '4. Citas y cancelaciones', body: <p>Agendar citas por nuestro sitio o por teléfono implica aceptar nuestras políticas de horarios. Pedimos al menos 24 horas de aviso para cancelar o cambiar una cita. Las cancelaciones tardías o ausencias repetidas pueden afectar la prioridad de horarios de su hijo. Revisaremos todas las políticas de cancelación durante la admisión.</p> },
    { h: '5. Seguro y facturación', body: <p>Revisar su cobertura de seguro no tiene costo y no garantiza cobertura ni pago. Usted es responsable de entender los beneficios de su seguro, copagos y deducibles. Cualquier saldo que el seguro no cubra es responsabilidad financiera del paciente o tutor.</p> },
    { h: '6. Privacidad y HIPAA', body: <p>Protegemos su información de salud de acuerdo con la ley HIPAA. Su información de salud solo se usará y divulgará como lo permite la ley y como se describe en nuestra <Link to="/es/privacidad">Política de privacidad</Link>.</p> },
    { h: '7. Uso del sitio y propiedad intelectual', body: <p>Todo el contenido de este sitio, incluidos textos, imágenes, gráficos y logotipos, es propiedad de Auvia Behavior Centers y está protegido por las leyes de derechos de autor y marcas. No puede reproducirlo, distribuirlo ni crear obras derivadas sin nuestro permiso por escrito. Acepta no usar este sitio para fines ilegales ni de forma que dañe o sobrecargue nuestros sistemas.</p> },
    { h: '8. Comunicaciones electrónicas y SMS', body: <p>Al dar su número de teléfono y aceptar recibir mensajes de texto, acepta recibir SMS de Auvia Behavior Centers sobre citas, seguimiento y comunicaciones generales. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para dejar de recibirlos en cualquier momento o HELP para recibir ayuda. La frecuencia de los mensajes puede variar.</p> },
    { h: '9. Limitación de responsabilidad', body: <p>En la medida máxima que permita la ley, Auvia Behavior Centers no será responsable de daños indirectos, incidentales, especiales, consecuentes o punitivos derivados del uso o la imposibilidad de usar nuestro sitio o servicios. Nuestra responsabilidad total por cualquier reclamo no excederá lo que usted pagó por servicios en los tres meses anteriores al reclamo.</p> },
    { h: '10. Cambios a los términos', body: <p>Podemos cambiar estos Términos en cualquier momento. Los cambios entran en vigor al publicarse en nuestro sitio. Si sigue usando el sitio después de un cambio, acepta los términos revisados.</p> },
    { h: '11. Ley aplicable', body: <p>Estos Términos se rigen por las leyes del Estado de Texas. Cualquier disputa estará sujeta a la jurisdicción exclusiva de los tribunales del condado de Dallas, Texas.</p> },
    { h: '12. Información de contacto', body: <><p>Si tiene preguntas sobre estos Términos, comuníquese con nosotros:</p>{contact}</> },
  ]} />;
}

export function Accesibilidad() {
  return <LegalPage path="/es/accesibilidad" englishPath="/accessibility" title="Declaración de accesibilidad" updated="Auvia Behavior Centers quiere que nuestro sitio web sea accesible para todas las personas, incluidas las personas con discapacidad. Buscamos cumplir las pautas WCAG 2.1 nivel AA." sections={[
    { h: 'Nuestro compromiso', body: <p>Atendemos a niños y familias de todo tipo, y muchos pueden tener sus propias necesidades de accesibilidad. Para nosotros es importante que cada padre, madre, cuidador y familiar pueda encontrar información sobre la terapia del autismo, los seguros y nuestros servicios sin barreras. Seguimos mejorando la accesibilidad de nuestro sitio y agradecemos sus comentarios.</p> },
    { h: 'Accesibilidad visual', body: <ul><li>Contraste de color de al menos 4.5:1 en todo el texto</li><li>El texto se puede ampliar hasta 200% sin perder contenido</li><li>Todas las imágenes tienen texto alternativo descriptivo</li><li>Ningún contenido depende solo del color para tener sentido</li><li>Los indicadores de enfoque se ven en todos los elementos interactivos</li></ul> },
    { h: 'Navegación con teclado', body: <ul><li>Todas las funciones se pueden usar solo con el teclado</li><li>Orden lógico de tabulación en todas las páginas</li><li>Enlaces para saltar al contenido</li><li>Ninguna página atrapa el teclado</li><li>Los menús desplegables funcionan con el teclado</li></ul> },
    { h: 'Lectores de pantalla', body: <ul><li>Estructura HTML semántica</li><li>Etiquetas ARIA en los componentes interactivos</li><li>Títulos y encabezados claros</li><li>Los campos de los formularios tienen etiquetas</li><li>Los mensajes de error están asociados a su campo</li></ul> },
    { h: 'Diseño adaptable', body: <ul><li>Se adapta a teléfonos, tabletas y computadoras</li><li>Áreas táctiles de al menos 44 × 44 píxeles en teléfonos</li><li>El contenido se reacomoda a 320 píxeles de ancho</li><li>Sin desplazamiento horizontal en pantallas comunes</li><li>Los videos no se reproducen solos con sonido</li></ul> },
    { h: 'Limitaciones conocidas', body: <ul><li>Algunos mapas de terceros pueden tener soporte limitado para lectores de pantalla</li><li>Algunos documentos PDF pueden no ser totalmente accesibles; pídanos otro formato</li></ul> },
    { h: 'Comentarios sobre accesibilidad', body: <><p>Si encuentra alguna barrera, comuníquese con nosotros y trabajaremos para resolverla pronto y darle la información en otro formato.</p>{contact}</> },
  ]} />;
}
