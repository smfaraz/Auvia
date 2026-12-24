import { Link } from 'react-router-dom';
import { Story, Scene, DayAtHome } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, TourLink, Crumbs, Mascot, PlansAccepted, LinkCard } from '../ui';
import { LeadForm } from '../LeadForm';
import { CenterMap } from './Map';
import { PlanTable } from './InfoEn';
import { inHomeFaqsEs, siteFaqsEs } from '../faqs';
import { ADDRESS, EMAIL, PHONE, PHONE_TEL } from '../facts';

const L = 'es' as const;
const tel = <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a>;

export function HomeEs() {
  const path = '/es';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA en Irving, en español y con Medicaid"
        lead={<p>Auvia Behavior Centers es un centro de terapia ABA en Las Colinas, Irving, para niños con autismo de 18 meses a 16 años. Nuestro equipo de admisión habla español, revisamos su seguro por usted y aceptamos Medicaid de Texas. Por ahora no hay lista de espera.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-home-hero" lang={L} /><TourLink lang={L} /></div>
        <ul className="chips" style={{ marginTop: 22 }} aria-label="Por qué nos llaman las familias">
          <li className="chip chip-green">Medicaid de Texas y BCBS Medicaid</li>
          <li className="chip">BCBS</li><li className="chip">Aetna</li><li className="chip">Curative</li>
          <li className="chip chip-yellow">Sin lista de espera por ahora</li>
          <li className="chip">3100 Premier Dr, Suite 208, Irving</li>
        </ul>
      </Hero>
      <Section title="Lo que ofrecemos" id="programas">
        <div className="grid-4">
          <div className="card card-yellow"><Scene name="circle" /><h3>Terapia ABA en el centro</h3><p><strong>18 meses a 10 años.</strong> Terapia individual basada en el juego, en nuestro centro de Las Colinas.</p></div>
          <div className="card card-green"><Scene name="home" /><h3><Link to="/es/terapia-en-casa">Terapia ABA en casa</Link></h3><p><strong>18 meses a 16 años.</strong> Terapia en su hogar, dentro de las rutinas de cada día, como las comidas y la hora de dormir.</p></div>
          <div className="card card-pink"><Scene name="brush" /><h3>Rutinas diarias</h3><p>Ir al baño, vestirse, la higiene y las rutinas de la mañana y la noche.</p></div>
          <div className="card card-sky"><Scene name="coach" /><h3>Sesiones para padres</h3><p>Un BCBA se reúne con usted en todos los planes, con la frecuencia que se define en la evaluación.</p></div>
        </div>
        <p style={{ marginTop: 16 }}><Link className="prose-link" to="/es/terapia-aba">Conozca nuestros programas →</Link></p>
      </Section>
      <Section title="Empezar es más sencillo de lo que parece" id="pasos">
        <ol className="steps steps-row">
          <li><Scene name="phone" /><h3>Cuéntenos sobre su hijo.</h3><p>Llámenos o llene un formulario corto, en español o en inglés.</p></li>
          <li><Scene name="card" /><h3>Revisamos su seguro.</h3><p>Hablamos con su plan, le explicamos sus beneficios y pedimos la autorización por usted.</p></li>
          <li><Scene name="arrive" /><h3>Conózcanos.</h3><p>Visite el centro y conozca a un BCBA, quien hace la evaluación de su hijo.</p></li>
          <li><Scene name="play" /><h3>Empieza la terapia.</h3><p>Su hijo comienza cuando su plan de seguro la aprueba.</p></li>
        </ol>
      </Section>
      <Story title="¿Su hijo aún no tiene diagnóstico? Empiece aquí también." id="diagnostico" scene="search" tone="peach">
          <p style={{ marginTop: 10 }}>La mayoría de los seguros piden un diagnóstico de autismo antes de la terapia ABA. Si su hijo todavía no lo tiene, le compartimos recursos para el diagnóstico cerca de Irving, incluidas opciones con Medicaid y en español.</p>
          <p style={{ marginTop: 14 }}><Link className="prose-link" to="/es/como-empezar">Cómo empezar →</Link></p>
        </Story>
      <Section title="Por qué las familias de Irving eligen Auvia" id="por-que">
        <div className="grid-3">
          <div className="card"><Scene name="clipboard" /><h3>Las familias con Medicaid son bienvenidas.</h3><p>Aceptamos <Link className="prose-link" to="/es/seguro-medicaid">Medicaid de Texas</Link> y BCBS Medicaid, además de planes comerciales.</p></div>
          <div className="card"><Scene name="plan" /><h3>Usted es parte del equipo.</h3><p>Sesiones con un BCBA en todos los planes, con ideas prácticas para la vida en casa.</p></div>
          <div className="card"><Scene name="teen" /><h3>También atendemos a niños mayores.</h3><p>Terapia en casa hasta los 16 años.</p></div>
          <div className="card"><Scene name="quiet" /><h3>Los otros terapeutas de su hijo son bienvenidos.</h3><p>Si su hijo ya recibe terapia del habla u ocupacional, sus terapeutas pueden dar esas sesiones en nuestro centro.</p></div>
          <div className="card card-yellow"><Scene name="ball" /><h3>Un centro tranquilo y acogedor</h3><p>Un centro tranquilo y acogedor en Las Colinas, cerca de la SH-114.</p></div>
        </div>
      </Section>
      <Section title="Horario" id="horario">
        <div className="card"><p>Centro: lunes a viernes, de 8 a. m. a 4:30 p. m.; cerrado sábado y domingo. Terapia en casa: de 8 a. m. a 8 p. m., todos los días.</p></div>
      </Section>
      <Band title="Estamos listos cuando usted lo esté." text={<>Llame al {PHONE} o llene el formulario, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.</>} lang={L} />
      <section className="section-tight" style={{ paddingTop: 0 }}><div className="wrap"><p style={{ fontFamily: 'var(--font-brand)', fontSize: '1.3rem', fontWeight: 600, textAlign: 'center' }}>¡Di “Ooo” a nuevos descubrimientos!</p></div></section>
    </>
  );
}

export function CentroIrving() {
  const path = '/es/centro-irving';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Nuestro centro en Las Colinas, Irving"
        lead={<p>Nuestro centro está en 3100 Premier Dr, Suite 208, en Las Colinas. Atendemos a familias de Irving, Coppell, Farmers Branch, Grapevine, Euless y el noroeste de Dallas con terapia ABA en el centro y sesiones para padres. También ofrecemos <Link className="prose-link" to="/es/terapia-en-casa">terapia ABA en casa</Link> a unas 10 millas del centro, de 8 a. m. a 8 p. m., todos los días.</p>}>
        <div className="btn-row"><a className="btn btn-blue" href="#visita">Agende una visita</a><CallLink where="es-centro-hero" lang={L} /></div>
      </Hero>
      <Section title="Datos del centro" id="datos">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="table-card"><table>
            <caption className="sr-only">Datos del centro</caption>
            <thead><tr><th scope="col">Dato</th><th scope="col">Detalle</th></tr></thead>
            <tbody>
              <tr><th scope="row">Dirección</th><td>{ADDRESS}</td></tr>
              <tr><th scope="row">Teléfono</th><td>{tel}</td></tr>
              <tr><th scope="row">Correo</th><td><a className="prose-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
              <tr><th scope="row">Horario del centro</th><td>Lunes a viernes, de 8 a. m. a 4:30 p. m.; cerrado sábado y domingo</td></tr>
              <tr><th scope="row">Terapia en casa</th><td>De 8 a. m. a 8 p. m., todos los días</td></tr>
              <tr><th scope="row">Programas</th><td>Terapia ABA en el centro y en casa, rutinas diarias, sesiones para padres</td></tr>
              <tr><th scope="row">Edades</th><td>De 18 meses a 16 años (según el programa)</td></tr>
              <tr><th scope="row">Seguros</th><td>Medicaid de Texas, BCBS Medicaid, BCBS, Aetna, Curative; Cigna, Wellpoint y TRICARE en proceso</td></tr>
              <tr><th scope="row">Idiomas</th><td>Español e inglés</td></tr>
            </tbody>
          </table></div>
          <div>
            <CenterMap lang={L} />
            <div className="card card-yellow" style={{ marginTop: 18 }}><Scene name="arrive" /><h2 style={{ fontSize: '1.4rem' }}>Cómo llegar</h2><p style={{ marginTop: 8 }}>Estamos en 3100 Premier Dr, en Las Colinas; busque la Suite 208 en la puerta. Si necesita ayuda para encontrarnos, llame al {tel}.</p></div>
          </div>
        </div>
      </Section>
      <Section title="Agende una visita" id="visita">
        <div className="hero-grid">
          <div className="card card-green">
            <Scene name="coach" /><p>Visite el centro, conozca a un BCBA y haga todas sus preguntas. Las visitas son de lunes a viernes, entre 8 a. m. y 4:30 p. m. Llame al {tel} o use el formulario para elegir una hora.</p>
            <div className="btn-row" style={{ marginTop: 18 }}><a className="btn btn-blue" href="#start-form">Agende una visita</a></div>
          </div>
          <LeadForm lang={L} />
        </div>
      </Section>
    </>
  );
}

export function TerapiaAba() {
  const path = '/es/terapia-aba';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA para niños en Irving"
        lead={<p>El Análisis Aplicado de la Conducta (ABA) ayuda a los niños con autismo a desarrollar habilidades de comunicación, sociales, de juego y de la vida diaria, poco a poco. En Auvia, cada plan lo escribe un Analista de Conducta Certificado (BCBA) después de una evaluación completa, lo aplican terapeutas capacitados y se revisa seguido para que siga respondiendo a lo que su hijo necesita.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-aba" lang={L} /></div>
      </Hero>
      <Section title="Cómo trabajamos" id="como">
        <div className="grid-3">
          <div className="card"><Scene name="play" /><h3>Empezamos por su hijo.</h3><p>Conocemos lo que le motiva y enseñamos a través del juego y de sus actividades favoritas.</p></div>
          <div className="card"><Scene name="plan" /><h3>Metas que elige con nosotros.</h3><p>Usted y su BCBA acuerdan metas que importan en casa, en la escuela y en la comunidad.</p></div>
          <div className="card"><Scene name="chart" /><h3>Avances que puede ver.</h3><p>Los terapeutas registran datos en cada sesión; su BCBA los revisa y ajusta el plan.</p></div>
          <div className="card"><Scene name="quiet" /><h3>Respeto ante todo.</h3><p>Si su hijo dice que no o necesita un descanso, lo escuchamos y nos adaptamos.</p></div>
          <div className="card card-yellow" style={{ gridColumn: 'span 2' }}><Scene name="circle" /><h3>Descubrir, comunicarse y convivir.</h3><p>Las sesiones se enfocan en explorar cosas nuevas, comunicarse mejor y disfrutar el tiempo con otros. Auvie y los demás personajes de Auvia aparecen en nuestros materiales, para que aprender se sienta conocido y divertido.</p></div>
        </div>
      </Section>
      <Section title="Nuestros programas" id="programas">
        <div className="grid-2">
          <div className="card card-yellow"><Scene name="arrive" /><h3>Terapia ABA en el centro (18 meses a 10 años)</h3><p>Su hijo trabaja uno a uno con un terapeuta en nuestro centro de Irving, con supervisión de un BCBA, en un espacio tranquilo para aprender jugando. Practica pedir lo que necesita, jugar con otros niños, seguir rutinas y prepararse para la escuela. La práctica de habilidades sociales con otros niños, como el círculo y el juego en grupo, es parte de cada día en el centro. La duración de las sesiones y las horas por semana dependen del plan de su hijo y de lo que apruebe su seguro.</p></div>
          <div className="card card-green"><Scene name="home" /><h3><Link to="/es/terapia-en-casa">Terapia ABA en casa (18 meses a 16 años)</Link></h3><p>Su terapeuta va a su casa y trabaja dentro de las rutinas reales de su familia: las mañanas, las comidas, el juego, el baño y la hora de dormir. Las sesiones se pueden programar de 8 a. m. a 8 p. m., todos los días. Atendemos hogares a unas 10 millas del centro (código postal 75063), incluidos Irving, Coppell, Farmers Branch y partes de Grapevine, Euless y el noroeste de Dallas. ¿No sabe si su casa está dentro del área? Llámenos con su dirección y lo revisamos.</p></div>
          <div className="card card-pink"><Scene name="brush" /><h3>Rutinas diarias</h3><p>Nuestros BCBA preparan planes paso a paso para las rutinas en las que su familia quiere ayuda: ir al baño, vestirse, lavarse los dientes y las rutinas de la mañana y la noche.</p></div>
          <div className="card card-sky"><Scene name="coach" /><h3>Sesiones para padres con un BCBA</h3><p>Usted conoce a su hijo mejor que nadie. Cada plan de Auvia incluye sesiones con un BCBA, con la frecuencia que se define en la evaluación, y estrategias claras para los momentos difíciles, la comunicación en casa y la preparación para la escuela y las reuniones del IEP. El BCBA decide cuándo participan hermanos y otros cuidadores.</p></div>
        </div>
      </Section>
      <Story title="Quién atiende a su hijo" id="quien" scene="clipboard" tone="mint">
        <p>Los BCBA (Analistas de Conducta Certificados) diseñan y supervisan cada plan. Los RBT (Técnicos de Conducta Registrados) y los técnicos de conducta trabajan uno a uno con su hijo bajo la supervisión del BCBA. Auvia no ofrece terapia del habla ni terapia ocupacional, pero los terapeutas que ya atienden a su hijo pueden dar sus sesiones en nuestro centro.</p>
      </Story>
      <Band title={`Llame al ${PHONE} o llene el formulario.`} text="Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles." lang={L} />
    </>
  );
}

export function TerapiaEnCasa() {
  const path = '/es/terapia-en-casa';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Terapia ABA en casa en Irving y ciudades cercanas"
        lead={<p>Para niños de 18 meses a 16 años. Su terapeuta va a su casa y trabaja dentro de las rutinas reales de su familia: las mañanas, las comidas, el juego, el baño y la hora de dormir. Las sesiones se pueden programar de 8 a. m. a 8 p. m., todos los días de la semana.</p>}>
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
          <li><Scene name="play" /><h3>Sesiones en casa.</h3><p>Un RBT o técnico de conducta trabaja uno a uno con su hijo en los horarios que le convienen, entre 8 a. m. y 8 p. m., cualquier día.</p></li>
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

export function SeguroMedicaid() {
  const path = '/es/seguro-medicaid';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Seguro médico y Medicaid para terapia ABA"
        lead={<p>Los trámites no deben detener la atención de su hijo. Revisamos sus beneficios, le explicamos con palabras sencillas lo que cubre su plan y pedimos la autorización por usted, sin costo y sin compromiso.</p>}>
        <div className="btn-row"><StartLink lang={L} /><CallLink where="es-seguro" lang={L} /></div>
      </Hero>
      <Section title="Planes que aceptamos" id="planes">
        <PlanTable lang={L} />
        <p style={{ marginTop: 16 }}>¿No ve su plan? Llámenos de todos modos. La cobertura depende de su plan y de la necesidad médica, y le diremos con claridad lo que encontremos.</p>
      </Section>
      <Story title="¿Medicaid de Texas cubre la terapia ABA?" id="medicaid" scene="card" tone="mint">
        <p>Sí. Desde febrero de 2022, Medicaid de Texas cubre la terapia ABA para niños y jóvenes menores de 21 años con diagnóstico de autismo, cuando es médicamente necesaria. Su hijo necesita el diagnóstico y una autorización previa del plan; nosotros hacemos la solicitud de autorización con usted.</p>
      </Story>
      <Section title="Cómo revisamos sus beneficios" id="beneficios">
        <ol className="steps steps-row">
          <li><Scene name="clipboard" /><p>Comparta su tarjeta del seguro y el reporte de diagnóstico de su hijo.</p></li>
          <li><Scene name="phone" /><p>Llamamos a su plan y confirmamos la cobertura, el deducible y los copagos.</p></li>
          <li><Scene name="coach" /><p>Le explicamos sus costos antes de empezar.</p></li>
          <li><Scene name="letter" /><p>Enviamos la solicitud de autorización y le mantenemos al tanto.</p></li>
        </ol>
      </Section>
      <Story title="¿Hay opción de pago privado?" id="pago-privado" scene="questions" tone="peach" flip>
        <p>Por ahora no. Los servicios de Auvia se cubren por medio de los planes de seguro de arriba. Si su plan está en proceso, llámenos y le diremos cómo va.</p>
      </Story>
      <Band title="¿Preguntas sobre su seguro?" text={<>Llame al {PHONE}. Le atendemos en español.</>} lang={L} />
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
        </div>
        <LeadForm lang={L} />
      </div></section>
      <Section title="Cuatro pasos sencillos" id="pasos">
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
      <Band title="¿Preguntas primero?" lang={L} tour />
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

export function PreguntasFrecuentes() {
  const path = '/es/preguntas-frecuentes';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Preguntas de los padres sobre la terapia ABA" />
      <Faqs items={siteFaqsEs} title="Preguntas frecuentes" id="preguntas" />
      <section className="section-tight"><div className="wrap"><div className="grid-2">
        <LinkCard scene="stairs" to="/es/como-empezar" title="Cómo empezar" tone="yellow" />
        <LinkCard scene="card" to="/es/seguro-medicaid" title="Seguro y Medicaid" tone="green" />
      </div></div></section>
      <Band title="¿Tiene otra pregunta?" text={<>Llame al {PHONE}. Le atendemos en español.</>} lang={L} />
    </>
  );
}
