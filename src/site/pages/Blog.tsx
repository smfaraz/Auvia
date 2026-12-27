import type React from 'react';
import { Link } from 'react-router-dom';
import { Scene } from '../story';
import { Seo, Crumbs, Band, postIsLive } from '../ui';
import { NotFoundSite } from './NotFoundSite';
import { ROUTE_MAP } from '../routes';
import { PHONE, PHONE_TEL } from '../facts';

function fmt(date: string, lang: 'en' | 'es') {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function Post({ path, children }: { path: string; children: React.ReactNode }) {
  const meta = ROUTE_MAP[path];
  if (!postIsLive(path)) return <NotFoundSite />;
  const es = meta.lang === 'es';
  return (
    <>
      <Seo path={path} />
      <section className="hero"><div className="wrap">
        <article className="article body">
          <Scene name={/diagnos/.test(path) ? "plan" : "card"} />
          <Crumbs path={path} />
          <h1>{meta.article!.headline}</h1>
          <p className="note">{es ? 'Autor: Equipo de Auvia Behavior Centers · Irving, Texas' : 'Byline: Auvia Behavior Centers team · Irving, Texas'} · <time dateTime={meta.article!.datePublished}>{fmt(meta.article!.datePublished, meta.lang)}</time></p>
          <p className="note">{es ? 'Revisado por un BCBA de Auvia antes de publicarse.' : 'Reviewed by an Auvia BCBA before publishing.'}</p>
          {children}
          {meta.twin && <p style={{ marginTop: 28 }}><Link to={meta.twin} hrefLang={es ? 'en' : 'es'} lang={es ? 'en' : 'es'}>{es ? 'Read in English' : 'Leer en español'}</Link></p>}
        </article>
      </div></section>
      <Band title={es ? `Llame al ${PHONE}` : `Call ${PHONE}`} text={es ? 'Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.' : 'Our team will reach out within 24 hours on business days.'} lang={meta.lang} />
    </>
  );
}

const tel = <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>;

export function BlogMedicaidEn() {
  return (
    <Post path="/blog/texas-medicaid-aba-therapy">
      <p>Yes. Texas Medicaid has covered applied behavior analysis (ABA) therapy since February 1, 2022, for children and youth 20 and younger who have an autism diagnosis and meet the medical-necessity criteria. Your child needs the diagnosis and a prior authorization from the health plan before therapy starts, and an ABA provider can request that authorization with you.</p>
      <p>This guide explains who qualifies, what the benefit includes, what to have ready and how to start ABA therapy with Medicaid in Irving.</p>
      <h2>Who qualifies for ABA under Texas Medicaid?</h2>
      <p>Your child can use the Medicaid autism services benefit when three things are true:</p>
      <ul>
        <li><strong>Your child has Texas Medicaid.</strong> Most children in the Dallas area receive Medicaid through a health plan, such as a STAR or STAR Kids plan. The plan name is printed on your child’s card.</li>
        <li><strong>Your child is 20 or younger.</strong> The benefit covers children and youth through age 20.</li>
        <li><strong>Your child has an autism diagnosis.</strong> The diagnosis comes from a qualified professional, usually after a full evaluation, and the written report is part of the authorization request. If you are still waiting, read <Link to="/autism-diagnosis">getting an autism diagnosis near Irving</Link>.</li>
      </ul>
      <p>ABA must also be medically necessary for your child. That is decided from the diagnosis, the ABA evaluation and the treatment plan your child’s Board Certified Behavior Analyst (BCBA) writes.</p>
      <h2>What does the Medicaid ABA benefit include?</h2>
      <p>The benefit covers the main parts of ABA care when they are authorized:</p>
      <ul>
        <li><strong>An ABA evaluation.</strong> A BCBA assesses your child’s skills and needs and writes a treatment plan with goals.</li>
        <li><strong>One-on-one therapy.</strong> A trained behavior technician works with your child under BCBA supervision.</li>
        <li><strong>Group sessions,</strong> when they fit your child’s goals.</li>
        <li><strong>Parent and caregiver guidance,</strong> so you learn strategies that work at home.</li>
        <li><strong>Team meetings,</strong> where the BCBA coordinates with your child’s other providers.</li>
      </ul>
      <p>Some things are not paid under the benefit. For example, Texas Medicaid does not pay for ABA that targets academic goals, and sessions are billed only when your child is present and taking part. Your BCBA writes goals with these rules in mind.</p>
      <h2>How prior authorization works</h2>
      <p>Before therapy starts, the health plan reviews and approves the request. The usual order is:</p>
      <ol>
        <li><strong>Diagnosis.</strong> You share your child’s autism diagnosis report.</li>
        <li><strong>Authorization for the ABA evaluation.</strong> The provider asks the plan to approve the assessment.</li>
        <li><strong>Evaluation and treatment plan.</strong> The BCBA meets your child, talks with you about your goals and writes the plan.</li>
        <li><strong>Authorization for treatment.</strong> The provider sends the plan to the health plan, which approves a number of hours for a set period.</li>
        <li><strong>Therapy starts,</strong> and the BCBA tracks progress and asks the plan to renew the authorization when the period ends.</li>
      </ol>
      <p>Timelines vary by health plan. A good provider tells you what has been sent and what is still pending, so you are never guessing.</p>
      <h2>What to have ready</h2>
      <ul>
        <li>Your child’s Medicaid card (front and back)</li>
        <li>The written autism diagnosis report</li>
        <li>Any school reports, IEP or notes from other therapists (helpful, not required)</li>
        <li>A list of the goals that matter most to your family, such as communication, routines or play</li>
      </ul>
      <p>If your child does not have a diagnosis yet, start with your pediatrician and ask for a referral for an autism evaluation. Ask the evaluator whether they accept Medicaid and how long the wait is.</p>
      <h2>Does my Medicaid plan work at Auvia?</h2>
      <p>Auvia Behavior Centers accepts Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Wellpoint, Cigna and TRICARE are in process. Because Medicaid in Texas is delivered through different health plans, the quickest way to know is to call us with your child’s card in hand. We check your benefits for you, at no cost, and explain what we find in plain words.</p>
      <h2>Common questions from parents</h2>
      <h3>Do I need to pay for the benefits check?</h3>
      <p>No. We check your coverage before anything starts and tell you about any costs first.</p>
      <h3>Can my child get ABA at home with Medicaid?</h3>
      <p>In-home ABA can be authorized when it fits your child’s plan. At Auvia, <Link to="/aba-therapy/in-home">in-home ABA</Link> serves children 18 months to 16 years within about 10 miles of our Las Colinas center, with sessions from 8 AM to 8 PM, every day of the week.</p>
      <h3>My child already gets speech or occupational therapy. Is that a problem?</h3>
      <p>No. ABA works alongside other therapies, and with your permission the BCBA coordinates with your child’s other providers. At Auvia, your child’s own speech and OT therapists are welcome to hold their sessions at our center.</p>
      <h3>Is there a waitlist?</h3>
      <p>Right now, Auvia has no waitlist. Your child can start once the health plan approves the treatment plan.</p>
      <h2>How to start ABA with Medicaid at Auvia</h2>
      <ol>
        <li>Call {tel} or fill out the form. Our team reaches out within 24 hours on business days, in English or Spanish.</li>
        <li>We check your Medicaid benefits and request the authorizations with you.</li>
        <li>You tour our Irving center and meet a BCBA, who completes your child’s evaluation.</li>
        <li>Therapy begins once the plan is approved.</li>
      </ol>
      <p>Ready to ask about your child’s coverage? <Link to="/get-started">Get started</Link> or see the plans we accept on our <Link to="/insurance">insurance page</Link>.</p>
      <p className="note">Coverage rules can change. This article reflects Texas Medicaid policy as of January 2027 and is general information, not a coverage decision for your child.</p>
      <p className="note">Sources: Texas Administrative Code, Title 1, Chapter 354, Subchapter P (Autism Services); Texas Medicaid Provider Procedures Manual, Children’s Services Handbook, Autism Services section; Blue Cross and Blue Shield of Texas Medicaid provider notice on ABA (effective February 1, 2022).</p>
    </Post>
  );
}

export function BlogMedicaidEs() {
  return (
    <Post path="/es/blog/medicaid-texas-terapia-aba">
      <p>Sí. Desde el 1 de febrero de 2022, Medicaid de Texas cubre la terapia de análisis aplicado de la conducta (ABA) para niños y jóvenes de 20 años o menos que tienen un diagnóstico de autismo y cumplen los criterios de necesidad médica. Su hijo necesita el diagnóstico y una autorización previa del plan de salud antes de empezar, y el proveedor de ABA puede pedir esa autorización con usted.</p>
      <h2>¿Quién califica?</h2>
      <ul>
        <li><strong>Su hijo tiene Medicaid de Texas.</strong> En el área de Dallas, la mayoría de los niños reciben Medicaid por medio de un plan de salud, como un plan STAR o STAR Kids. El nombre del plan aparece en la tarjeta de su hijo.</li>
        <li><strong>Su hijo tiene 20 años o menos.</strong> El beneficio cubre a niños y jóvenes hasta los 20 años.</li>
        <li><strong>Su hijo tiene un diagnóstico de autismo.</strong> El diagnóstico lo da un profesional calificado, normalmente después de una evaluación completa, y el reporte escrito forma parte de la solicitud. Lea <Link to="/es/diagnostico-autismo">cómo obtener un diagnóstico de autismo</Link>.</li>
      </ul>
      <p>Además, la terapia ABA debe ser médicamente necesaria para su hijo. Eso se decide con el diagnóstico, la evaluación de ABA y el plan de tratamiento que escribe el Analista de Conducta Certificado (BCBA).</p>
      <h2>¿Qué incluye el beneficio?</h2>
      <ul>
        <li><strong>Una evaluación de ABA.</strong> Un BCBA evalúa las habilidades y necesidades de su hijo y escribe un plan con metas.</li>
        <li><strong>Terapia individual.</strong> Un técnico capacitado trabaja con su hijo bajo la supervisión del BCBA.</li>
        <li><strong>Sesiones en grupo,</strong> cuando ayudan a las metas de su hijo.</li>
        <li><strong>Orientación para padres y cuidadores,</strong> para que usted aprenda estrategias que funcionan en casa.</li>
        <li><strong>Reuniones de equipo,</strong> donde el BCBA coordina con los otros proveedores de su hijo.</li>
      </ul>
      <p>Algunas cosas no se pagan con este beneficio. Por ejemplo, Medicaid de Texas no paga terapia ABA con metas académicas, y las sesiones se facturan solo cuando su hijo está presente y participando.</p>
      <h2>Cómo funciona la autorización previa</h2>
      <ol>
        <li><strong>Diagnóstico.</strong> Usted comparte el reporte de diagnóstico de autismo.</li>
        <li><strong>Autorización para la evaluación de ABA.</strong> El proveedor pide al plan que apruebe la evaluación.</li>
        <li><strong>Evaluación y plan.</strong> El BCBA conoce a su hijo, habla con usted sobre sus metas y escribe el plan.</li>
        <li><strong>Autorización para el tratamiento.</strong> El proveedor envía el plan al seguro, que aprueba un número de horas por un periodo.</li>
        <li><strong>Empieza la terapia,</strong> y el BCBA sigue los avances y pide renovar la autorización cuando termina el periodo.</li>
      </ol>
      <p>Los tiempos cambian según el plan de salud. Un buen proveedor le dice qué se envió y qué está pendiente.</p>
      <h2>Qué tener listo</h2>
      <ul>
        <li>La tarjeta de Medicaid de su hijo (frente y reverso)</li>
        <li>El reporte escrito del diagnóstico de autismo</li>
        <li>Reportes de la escuela, el IEP o notas de otros terapeutas (ayudan, pero no son obligatorios)</li>
        <li>Una lista de las metas más importantes para su familia</li>
      </ul>
      <h2>¿Mi plan de Medicaid funciona en Auvia?</h2>
      <p>Auvia Behavior Centers acepta Medicaid de Texas y BCBS Medicaid, además de BCBS, Aetna y Curative. Wellpoint, Cigna y TRICARE están en proceso. Como Medicaid en Texas funciona por medio de distintos planes, lo más rápido es llamarnos con la tarjeta de su hijo en la mano. Revisamos sus beneficios sin costo y le explicamos lo que encontremos.</p>
      <h2>Cómo empezar con Medicaid en Auvia</h2>
      <ol>
        <li>Llame al {tel} o llene el formulario. Nuestro equipo se comunica con usted dentro de 24 horas en días hábiles, en español o en inglés.</li>
        <li>Revisamos sus beneficios de Medicaid y pedimos las autorizaciones con usted.</li>
        <li>Usted visita nuestro centro en Irving y conoce a un BCBA, quien evalúa a su hijo.</li>
        <li>La terapia empieza cuando se aprueba el plan.</li>
      </ol>
      <p>Por ahora no hay lista de espera. <Link to="/es/como-empezar">Empiece aquí</Link> o vea los planes que aceptamos en <Link to="/es/seguro-medicaid">Seguro y Medicaid</Link>.</p>
      <p className="note">Las reglas de cobertura pueden cambiar. Este artículo refleja la política de Medicaid de Texas en enero de 2027 y es información general, no una decisión de cobertura para su hijo.</p>
      <p className="note">Fuentes: Código Administrativo de Texas, Título 1, Capítulo 354, Subcapítulo P (Servicios de Autismo); Manual de Procedimientos para Proveedores de Medicaid de Texas, sección de Servicios de Autismo; aviso de Blue Cross and Blue Shield of Texas Medicaid sobre ABA (vigente desde el 1 de febrero de 2022).</p>
    </Post>
  );
}

export function BlogDiagnosisEn() {
  return (
    <Post path="/blog/after-autism-diagnosis-next-steps">
      <p>An autism diagnosis gives you a clearer picture of how your child learns and what support can help. The next steps are practical: read the report, check your insurance, choose therapies, connect with early intervention or your school district, and take care of yourself along the way. Here is a simple order to follow.</p>
      <h2>1. Give yourself a moment</h2>
      <p>Many parents feel relief, worry and a long list of questions all at once. All of that is normal. Your child is the same child they were before the evaluation; you now have a name for some of their needs and a path to support them. You do not have to do everything this week.</p>
      <h2>2. Get the written report and read the recommendations</h2>
      <p>Ask the evaluator for the full written report, not only the diagnosis letter. The report usually includes:</p>
      <ul>
        <li>The diagnosis and the tools used to reach it</li>
        <li>Your child’s strengths and areas of need</li>
        <li>Recommended therapies, such as ABA, speech therapy or occupational therapy, and sometimes the suggested number of hours</li>
      </ul>
      <p>Keep a copy. Insurance plans and therapy providers will ask for it, and it helps you explain your child’s needs to others.</p>
      <h2>3. Check what your insurance covers</h2>
      <p>Call the number on your child’s insurance card or ask a provider to check for you. Ask whether ABA therapy is covered, whether prior authorization is needed and whether there is a deductible or copay. In Texas, Medicaid covers ABA therapy for eligible children and youth 20 and younger with an autism diagnosis. Read our guide: {postIsLive('/blog/texas-medicaid-aba-therapy') ? <Link to="/blog/texas-medicaid-aba-therapy">Does Texas Medicaid cover ABA therapy?</Link> : 'Does Texas Medicaid cover ABA therapy?'} See also the <Link to="/insurance">plans we accept</Link>.</p>
      <h2>4. Choose the therapies that fit your child</h2>
      <p>Follow the report’s recommendations and your child’s needs:</p>
      <ul>
        <li><strong><Link to="/aba-therapy">ABA therapy</Link></strong> builds communication, social, play and daily living skills in small steps, planned by a Board Certified Behavior Analyst (BCBA). It can happen in a center, at home or both.</li>
        <li><strong>Speech therapy</strong> supports language and communication.</li>
        <li><strong>Occupational therapy</strong> supports motor skills, sensory needs and everyday tasks.</li>
      </ul>
      <p>When you call providers, these questions help you compare them:</p>
      <ul>
        <li>Do you accept my insurance, and will you check my benefits for me?</li>
        <li>Is there a waitlist, and how soon could my child start after approval?</li>
        <li>Who writes and supervises my child’s plan, and how often will I meet with them?</li>
        <li>How do you set goals with parents, and how will I see progress?</li>
        <li>Do you offer therapy in the center, at home or both, and in which areas?</li>
        <li>Can my child’s other therapists coordinate with your team?</li>
      </ul>
      <p>A provider who welcomes your questions and answers them clearly is a good sign.</p>
      <h2>5. Connect with early intervention or your school district</h2>
      <p><strong>If your child is under 3:</strong> Texas Early Childhood Intervention (ECI) serves children from birth to age 3 with developmental delays or disabilities. To make a referral, call the Texas HHS Office of the Ombudsman at 1-877-787-8999, choose a language, then choose option 3.</p>
      <p><strong>If your child is 3 or older:</strong> Your local public school district can evaluate your child for special education services, including early childhood special education for children 3 to 5. A school evaluation is for school services; insurance plans do not accept it as the autism diagnosis needed for ABA therapy. Ask the school in writing for an evaluation and keep a copy of your request. If your child already has an IEP, share the new diagnosis report with the school team. More on <Link to="/autism-diagnosis">getting an autism diagnosis</Link>.</p>
      <h2>6. Build your child’s team and keep it organized</h2>
      <p>Your child’s team may include your pediatrician, a BCBA, therapists, teachers and you. A simple folder or binder helps:</p>
      <ul>
        <li>Diagnosis report and evaluations</li>
        <li>Insurance cards, authorizations and letters</li>
        <li>Therapy schedules and contact names</li>
        <li>Notes on what you see at home: new words, wins, hard moments</li>
      </ul>
      <p>Bring it to appointments. It saves time and makes sure everyone works from the same information.</p>
      <h2>7. Take care of yourself, too</h2>
      <p>Supporting your child is a long-term journey, and you matter in it. Ask family or friends for specific help, connect with other parents through local groups or your child’s school, and ask your providers about caregiver coaching. At Auvia, every plan includes BCBA parent coaching, so you have practical strategies for daily life and a place to bring your questions.</p>
      <h2>How Auvia can help in the first weeks</h2>
      <p>Auvia Behavior Centers provides ABA therapy in Las Colinas, Irving, for children 18 months to 16 years:</p>
      <ul>
        <li>In-clinic ABA for ages 18 months to 10 years, Monday to Friday, 8 AM to 4:30 PM</li>
        <li>In-home ABA for ages 18 months to 16 years, within about 10 miles of our center, 8 AM to 8 PM, every day</li>
        <li>Parent coaching with a BCBA in every plan</li>
        <li>Insurance help: we check your benefits and request authorization with you, and we accept Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative</li>
      </ul>
      <p>There is no waitlist right now. Call {tel} or <Link to="/get-started">get started</Link>, and our team will reach out within 24 hours on business days, in English or Spanish.</p>
      <p className="note">This article is general information for parents. Talk with your child’s doctor and care team about decisions for your child.</p>
      <p className="note">Sources: Texas Health and Human Services, Early Childhood Intervention: how to make a referral; Texas Education Agency, Early Childhood Intervention and Early Childhood Special Education guidance; Texas Administrative Code, Title 1, Chapter 354, Subchapter P (Autism Services).</p>
    </Post>
  );
}

export function BlogDiagnosisEs() {
  return (
    <Post path="/es/blog/despues-del-diagnostico-de-autismo">
      <p>Un diagnóstico de autismo le da una idea más clara de cómo aprende su hijo y qué apoyo le puede ayudar. Los siguientes pasos son prácticos: leer el reporte, revisar su seguro, elegir terapias, conectarse con la intervención temprana o su distrito escolar, y cuidarse a usted también.</p>
      <h2>1. Tómese un momento</h2>
      <p>Muchos padres sienten alivio, preocupación y muchas preguntas al mismo tiempo. Todo eso es normal. Su hijo es el mismo niño que era antes de la evaluación; ahora usted tiene un nombre para algunas de sus necesidades y un camino para apoyarlo.</p>
      <h2>2. Pida el reporte escrito y lea las recomendaciones</h2>
      <p>Pida el reporte completo, no solo la carta del diagnóstico. Normalmente incluye el diagnóstico y cómo se llegó a él, las fortalezas y necesidades de su hijo, y las terapias recomendadas, como ABA, terapia del habla o terapia ocupacional. Guarde una copia: los seguros y los proveedores la van a pedir.</p>
      <h2>3. Revise lo que cubre su seguro</h2>
      <p>Llame al número de la tarjeta del seguro o pida a un proveedor que lo revise por usted. Pregunte si cubre la terapia ABA, si necesita autorización previa y si hay deducible o copago. En Texas, Medicaid cubre la terapia ABA para niños y jóvenes de 20 años o menos con diagnóstico de autismo que califican. Lea nuestra guía: {postIsLive('/es/blog/medicaid-texas-terapia-aba') ? <Link to="/es/blog/medicaid-texas-terapia-aba">¿Medicaid de Texas cubre la terapia ABA?</Link> : '¿Medicaid de Texas cubre la terapia ABA?'}</p>
      <h2>4. Elija las terapias que le ayudan a su hijo</h2>
      <ul>
        <li><strong><Link to="/es/terapia-aba">Terapia ABA</Link>:</strong> desarrolla habilidades de comunicación, sociales, de juego y de la vida diaria en pasos pequeños, con un plan de un BCBA. Puede ser en un centro, en casa o en ambos.</li>
        <li><strong>Terapia del habla:</strong> apoya el lenguaje y la comunicación.</li>
        <li><strong>Terapia ocupacional:</strong> apoya la motricidad, las necesidades sensoriales y las tareas diarias.</li>
      </ul>
      <p>Al llamar a los proveedores, pregunte si aceptan su seguro, si hay lista de espera, quién supervisa el plan, cómo ponen metas con los padres y si su hijo puede seguir con sus otros terapeutas.</p>
      <h2>5. Conéctese con la intervención temprana o su distrito escolar</h2>
      <p><strong>Si su hijo es menor de 3 años:</strong> el programa de Intervención Temprana en la Infancia de Texas (ECI) atiende a niños desde el nacimiento hasta los 3 años. Para hacer una referencia, llame a la Oficina del Ombudsman de HHS al 1-877-787-8999, elija su idioma y luego la opción 3.</p>
      <p><strong>Si su hijo tiene 3 años o más:</strong> su distrito escolar puede evaluar a su hijo para servicios de educación especial, incluida la educación especial temprana de 3 a 5 años. Esta evaluación es para servicios escolares; los seguros no la aceptan como el diagnóstico de autismo que se necesita para la terapia ABA. Pida la evaluación por escrito y guarde una copia. Más información: <Link to="/es/diagnostico-autismo">diagnóstico de autismo</Link>.</p>
      <h2>6. Organice el equipo de su hijo</h2>
      <p>Una carpeta sencilla ayuda: reportes y evaluaciones, tarjetas y cartas del seguro, horarios de terapia y contactos, y notas sobre lo que ve en casa. Llévela a las citas.</p>
      <h2>7. Cuídese usted también</h2>
      <p>Pida ayuda concreta a familiares o amigos, conéctese con otros padres y pregunte por sesiones para padres. En Auvia, cada plan incluye sesiones con un BCBA, con estrategias prácticas para la vida diaria.</p>
      <h2>Cómo le ayuda Auvia en las primeras semanas</h2>
      <p>Auvia Behavior Centers ofrece terapia ABA en Las Colinas, Irving, para niños de 18 meses a 16 años: en el centro de lunes a viernes de 8 a. m. a 4:30 p. m., y en casa de 8 a. m. a 8 p. m. todos los días, a unas 10 millas del centro. Aceptamos Medicaid de Texas, BCBS Medicaid, BCBS, Aetna y Curative, y por ahora no hay lista de espera. Llame al {tel} o <Link to="/es/como-empezar">empiece aquí</Link>, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.</p>
      <p className="note">Este artículo es información general para padres. Hable con el médico y el equipo de su hijo sobre las decisiones para su hijo.</p>
      <p className="note">Fuentes: Salud y Servicios Humanos de Texas, Intervención Temprana en la Infancia: cómo hacer una referencia; Agencia de Educación de Texas, guía de ECI y educación especial temprana; Código Administrativo de Texas, Título 1, Capítulo 354, Subcapítulo P.</p>
    </Post>
  );
}
