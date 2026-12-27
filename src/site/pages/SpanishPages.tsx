import { Link } from 'react-router-dom';
import { Story, Scene, DayAtHome } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, Crumbs, PlansAccepted } from '../ui';
import { LeadForm } from '../LeadForm';
import { inHomeFaqsEs } from '../faqs';
import { PHONE, PHONE_TEL } from '../facts';

const L = 'es' as const;
const tel = <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a>;

export function TerapiaEnCasa() {
  const path = '/es/terapia-en-casa';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA en casa en Irving y ciudades cercanas"
        lead={<p>Para niños de 18 meses a 16 años. Su terapeuta va a su casa y trabaja dentro de las rutinas reales de su familia: las mañanas, las comidas, el juego, el baño y la hora de dormir. Las sesiones se pueden programar de 8 a. m. a 8 p. m., todos los días de la semana.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-casa" lang={L} /></div>
      </Hero>
      <Story title="Por qué la terapia en casa funciona para muchas familias" id="por-que" scene="kitchen"><p>Lo que se aprende donde se usa es más fácil de mantener. En casa, su hijo practica pedir un refrigerio en su cocina, vestirse en su cuarto y tranquilizarse en su propia cama. Usted ve las estrategias en acción y puede usarlas entre sesiones.</p></Story>
      <Story title="Es una buena opción cuando" id="buena-opcion" scene="home" tone="mint" flip><ul className="ticks">
            <li>su hijo aprende mejor en casa</li><li>las metas son rutinas del hogar, como dormir, ir al baño o comer</li><li>su hijo es mayor y se siente más cómodo en casa</li><li>llegar al centro es difícil para su familia</li><li>su familia necesita sesiones en la tarde o el fin de semana.</li>
          </ul></Story>
      <Section title="Cómo funciona" id="como">
        <ol className="steps steps-row">
          <li><Scene name="clipboard" /><h3>Evaluación.</h3><p>Un BCBA conoce a su hijo y habla con usted sobre las rutinas más importantes.</p></li>
          <li><Scene name="plan" /><h3>El plan de su hijo.</h3><p>El BCBA escribe las metas con usted y enviamos el plan a su seguro para su aprobación.</p></li>
          <li><Scene name="play" /><h3>Sesiones en casa.</h3><p>Un RBT o técnico de conducta trabaja uno a uno con su hijo en los horarios que le convienen, entre 8 a. m. y 8 p. m., cualquier día.</p></li>
          <li><Scene name="coach" /><h3>Supervisión y sesiones para padres.</h3><p>Su BCBA supervisa las sesiones, revisa los avances y se reúne con usted con la frecuencia que se define en la evaluación.</p></li>
        </ol>
      </Section>
      <DayAtHome lang={L} title={'Sesiones de 8\u00a0a.\u00a0m. a 8\u00a0p.\u00a0m.'} />
      <div className="wrap"><div className="grid-2">
        <div className="card card-green"><Scene name="map" /><h2 style={{ fontSize: '1.5rem' }}>Dónde atendemos</h2><p style={{ marginTop: 8 }}>Hogares a unas 10 millas de nuestro centro de Las Colinas (código postal 75063), incluidos Irving, Coppell, Farmers Branch y partes de Grapevine, Euless y el noroeste de Dallas. ¿No sabe si su casa está dentro del área? Llame al {tel} con su dirección y lo revisamos.</p></div>
        <div className="card"><Scene name="quiet" /><h2 style={{ fontSize: '1.5rem' }}>Qué necesita en casa</h2><p style={{ marginTop: 8 }}>Un espacio tranquilo, un adulto en casa durante las sesiones y las cosas que su hijo usa cada día. Su BCBA le explica lo demás en la primera visita.</p></div>
      </div></div>
      <Faqs items={inHomeFaqsEs} title="Preguntas sobre la terapia en casa" id="preguntas" />
      <section className="section-tight"><div className="wrap"><div className="card card-sky"><p>Vea los <Link className="prose-link" to="/es/seguro-medicaid">planes que aceptamos</Link> o <Link className="prose-link" to="/es/centro-irving">visite nuestro centro de Irving</Link>.</p></div></div></section>
      <Band title="Pregunte si su casa está dentro de nuestra área." text={<>Llame al {PHONE} o llene el formulario, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.</>} lang={L} />
    </>
  );
}

export function ComoEmpezar() {
  const path = '/es/como-empezar';
  return (
    <>
      <Seo path={path} />
      <section className="hero"><div className="wrap hero-grid">
        <div>
          <Crumbs path={path} />
          <h1>Cómo empezar la terapia ABA en Auvia</h1>
          <p className="hero-lead">Son cuatro pasos, y le acompañamos en cada uno.</p>
          <ul className="chips" style={{ marginTop: 18 }}>
            <li className="chip chip-yellow">Sin lista de espera por ahora</li>
            <li className="chip chip-pink">Se habla español</li>
            <li className="chip chip-green hide-sm">Aceptamos Medicaid de Texas</li>
          </ul>
          <div className="btn-row hide-sm" style={{ marginTop: 22 }}><CallLink where="es-empezar-hero" lang={L} /></div>
          <Scene name="phone" className="hero-scene" />
        </div>
        <LeadForm lang={L} />
      </div></section>
      <Section title="Cuatro pasos" id="pasos">
        <ol className="steps steps-row">
          <li><Scene name="phone" /><h3>Contáctenos.</h3><p>Llame al {tel} o llene el formulario. Cuéntenos sobre su hijo y sus preguntas.</p></li>
          <li><Scene name="card" /><h3>Revisión de beneficios.</h3><p>Confirmamos su cobertura y le explicamos sus costos.</p></li>
          <li><Scene name="arrive" /><h3>Visita y evaluación.</h3><p>Visite el centro y conozca a un BCBA, quien evalúa las habilidades de su hijo y habla con usted sobre sus metas.</p></li>
          <li><Scene name="plan" /><h3>El plan de su hijo.</h3><p>El BCBA escribe el plan, lo enviamos a su seguro y la terapia empieza cuando se aprueba.</p></li>
        </ol>
      </Section>
      <div className="wrap"><div className="grid-2">
        <div className="card"><Scene name="clipboard" /><h2 style={{ fontSize: '1.5rem' }}>Qué tener listo</h2><ul className="ticks" style={{ marginTop: 14 }}>
          <li>El reporte de diagnóstico de autismo de su hijo (o la fecha de su próxima evaluación)</li><li>Su tarjeta del seguro</li><li>Reportes de la escuela, el IEP o notas de terapia (ayudan, pero no son obligatorios)</li>
        </ul></div>
        <div className="card card-green"><Scene name="letter" /><h2 style={{ fontSize: '1.5rem' }}>Cuándo le respondemos</h2><p style={{ marginTop: 14 }}>Nuestro equipo se comunica con usted dentro de 24 horas en días hábiles. Por ahora no hay lista de espera, así que su hijo puede empezar cuando su seguro apruebe el plan.</p></div>
      </div></div>
      <section className="section-tight" style={{ paddingTop: 18 }}><div className="wrap">
        <div className="card card-pink card--side">
          <Scene name="search" /><div><h2 style={{ fontSize: '1.5rem' }}>¿Todavía no tiene diagnóstico?</h2>
          <p style={{ marginTop: 8 }}>La mayoría de los seguros piden un diagnóstico de autismo antes de la terapia ABA. Hable con su pediatra y pida una referencia para una evaluación de autismo. Pregunte si el evaluador acepta su seguro, incluido Medicaid, si evalúa en español y cuánto tiempo hay que esperar. Llámenos mientras espera: podemos revisar sus beneficios antes, y le compartimos recursos para el diagnóstico cerca de Irving.</p>
          <p style={{ marginTop: 12 }}><Link className="prose-link" to="/es/diagnostico-autismo">Cómo obtener un diagnóstico de autismo →</Link></p></div>
        </div>
      </div></section>
      <section className="section-tight"><div className="wrap"><PlansAccepted lang={L} /></div></section>
      <Band title="¿Tiene otra pregunta?" lang={L} tour />
    </>
  );
}

export function DiagnosticoAutismo() {
  const path = '/es/diagnostico-autismo';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Cómo obtener un diagnóstico de autismo cerca de Irving"
        lead={<p>Si cree que su hijo podría tener autismo, el primer paso es una evaluación. La mayoría de los seguros piden un diagnóstico antes de empezar la terapia ABA. Así puede obtenerlo.</p>} />
      <Section title="Cuatro pasos" id="pasos">
        <ol className="steps steps-row">
          <li><Scene name="coach" /><h3>Hable con su pediatra.</h3><p>Cuéntele lo que ha notado y pida una referencia para una evaluación de autismo. La Academia Americana de Pediatría recomienda revisar a todos los niños para detectar autismo en las consultas de los 18 y 24 meses, pero puede pedirlo a cualquier edad.</p></li>
          <li><Scene name="search" /><h3>Busque un evaluador.</h3><p>Pediatras del desarrollo, psicólogos infantiles y algunas clínicas evalúan el autismo. Pregunte si aceptan su seguro, incluido Medicaid, y si hacen evaluaciones en español.</p></li>
          <li><Scene name="questions" /><h3>Haga las preguntas correctas.</h3><p>¿Cuánto hay que esperar? ¿Me darán un reporte por escrito? ¿El reporte incluye el diagnóstico y recomendaciones?</p></li>
          <li><Scene name="phone" /><h3>Llámenos mientras espera.</h3><p>Podemos revisar sus beneficios antes, para que la terapia empiece más pronto cuando tenga el reporte.</p></li>
        </ol>
      </Section>
      <Story title="Señales que muchos padres notan" id="senales" scene="play" tone="sun">
        <p>Pocas palabras o gestos para su edad, no responder a su nombre, poco contacto visual, preferir jugar solo, necesitar rutinas muy parecidas (por ejemplo, ver los mismos videos), molestarse mucho con los cambios o reacciones fuertes a sonidos y texturas. Cada niño es diferente, y tener una de estas señales no significa que su hijo tenga autismo.</p>
      </Story>
      <Story title="Apoyo mientras espera" id="apoyo" scene="school" tone="sky" flip>
        <p>Para niños menores de 3 años, el programa de Intervención Temprana en la Infancia de Texas (ECI) ofrece servicios para retrasos en el desarrollo. Para hacer una referencia, llame a la Oficina del Ombudsman de HHS al 1-877-787-8999, elija su idioma y luego la opción 3. Para niños de 3 años o más, su distrito escolar puede evaluar a su hijo para servicios de educación especial. Esta evaluación es para servicios escolares; los seguros no la aceptan como el diagnóstico de autismo que se necesita para la terapia ABA.</p>
      </Story>
      <Story title="Le compartimos recursos para el diagnóstico" id="recursos" scene="letter" tone="peach">
        <p>Llame al {tel} y le compartimos recursos para obtener un diagnóstico cerca de Irving, incluidas opciones que aceptan Medicaid y opciones en español.</p>
        <p className="note" style={{ marginTop: 18 }}>Esta página es información general y no reemplaza el consejo del médico de su hijo.</p>
      </Story>
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles." lang={L} />
    </>
  );
}

