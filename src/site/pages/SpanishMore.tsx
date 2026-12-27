// Spanish versions of the remaining pages. Translated from the approved English copy for Auvia's review
// (the handoff approved Spanish copy only for the 8 pages in SpanishPages.tsx).
import React from 'react';
import { Link } from 'react-router-dom';
import { Story, Trail, Scene, AreaPicture, ROUTINE_SCENES, STANDARD_SCENES } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, TourLink, LinkCard } from '../ui';
import { ReferralForm } from '../ReferralForm';
import { inClinicFaqsEs, dailyLivingFaqsEs, parentCoachingFaqsEs } from '../faqs';
import { PHONE, PHONE_TEL } from '../facts';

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
        lead={<p>Para niños de 18 meses a 10 años. Su hijo trabaja uno a uno con un terapeuta capacitado en nuestro centro de Irving, con supervisión de un BCBA, en un espacio tranquilo para aprender jugando. El centro abre de lunes a viernes, de 8 a. m. a 4:30 p. m., en 3100 Premier Dr, Suite 208.</p>}>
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
          <div className="card"><Scene name="arrive" /><h3>Cómo llegar</h3><p>Estamos en 3100 Premier Dr en Las Colinas, cerca de la SH-114; busque la Suite 208 en la puerta. Las visitas son de lunes a viernes, entre 8 a. m. y 4:30 p. m., para que vea los salones, conozca a un BCBA y haga todas sus preguntas.</p></div>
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
      <Section id="referir"><div className="form-aside"><ReferralForm lang={L} /><Scene name="letter" /></div></Section>
      <Band title="Refiera a una familia" text={<>Llame al {PHONE}.</>} lang={L} noStart />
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
          <LinkCard scene="arrive" to="/es/centro-irving" title="Nuestro centro en Las Colinas" tone="yellow">Terapia ABA en el centro para niños de 18 meses a 10 años, con práctica de habilidades sociales cada día, y sesiones para padres, de lunes a viernes, de 8 a. m. a 4:30 p. m.</LinkCard>
          <LinkCard scene="home" to="/es/terapia-en-casa" title="Terapia ABA en casa a unas 10 millas" tone="green">Para niños de 18 meses a 16 años, con sesiones de 8 a. m. a 8 p. m., todos los días.</LinkCard>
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


