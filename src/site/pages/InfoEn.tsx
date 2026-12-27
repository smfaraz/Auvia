import { Link } from 'react-router-dom';
import { Story, Scene, AreaPicture, STANDARD_SCENES } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, LinkCard, postIsLive } from '../ui';
import type React from 'react';
import { siteFaqs, whatIsAbaFaqs, whatIsAutismFaqs } from '../faqs';
import { PHONE, PHONE_TEL } from '../facts';
import { ReferralForm } from '../ReferralForm';

const PLAN_ROWS = [
  { name: 'Texas Medicaid', logo: '/images/insurers/texas-hhs-logo.png', ok: true },
  { name: 'BCBS Medicaid', logo: '/images/insurers/bcbs-logo.svg', ok: true },
  { name: 'Blue Cross Blue Shield of Texas', logo: '/images/insurers/bcbs-logo.svg', ok: true },
  { name: 'Aetna (commercial)', logo: '/images/insurers/aetna-logo.svg', ok: true },
  { name: 'Curative', logo: '/images/insurers/curative-logo.svg', ok: true },
  { name: 'Cigna', logo: '/images/insurers/cigna-logo.svg', ok: false },
  { name: 'Wellpoint', logo: '/images/insurers/wellpoint-logo.webp', ok: false },
  { name: 'TRICARE', logo: '/images/insurers/tricare-logo.svg', ok: false },
];

export function PlanTable({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const es = lang === 'es';
  const label = (n: string) => !es ? n : n === 'Texas Medicaid' ? 'Medicaid de Texas' : n === 'Blue Cross Blue Shield of Texas' ? 'Blue Cross Blue Shield de Texas' : n === 'Aetna (commercial)' ? 'Aetna (comercial)' : n;
  return (
    <div className="table-card">
      <table>
        <caption className="sr-only">{es ? 'Planes que aceptamos' : 'Plans we accept'}</caption>
        <thead><tr><th scope="col">Plan</th><th scope="col">{es ? 'Estado' : 'Status'}</th></tr></thead>
        <tbody>
          {PLAN_ROWS.map((p) => (
            <tr key={p.name}>
              <th scope="row"><span style={{ display: 'flex', alignItems: 'center', gap: 14 }}><img src={p.logo} alt="" width={56} height={28} loading="lazy" style={{ width: 56, height: 28, objectFit: 'contain' }} />{label(p.name)}</span></th>
              <td>{p.ok ? <span className="status status-ok">{es ? 'Aceptado' : 'Accepted'}</span> : <span className="status status-wait">{es ? 'En proceso: llámenos' : 'In process: call us'}</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Insurance() {
  const path = '/insurance';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Insurance for ABA therapy: Medicaid welcome"
        lead={<p>Paperwork should not stand between your child and care. We check your benefits, explain what your plan covers in plain words, and request authorization for you, at no cost and with no obligation.</p>}>
        <div className="btn-row"><StartLink /><CallLink where="insurance-hero" /></div>
      </Hero>
      <Section title="Plans we accept" id="plans">
        <PlanTable />
        <p style={{ marginTop: 16 }}>Don’t see your plan? Call us anyway. Coverage depends on your plan and on medical necessity, and we will tell you clearly what we find.</p>
      </Section>
      <Section title="Does Texas Medicaid cover ABA therapy?" id="medicaid">
        <div className="card card-green">
          <p>Yes. Texas Medicaid has covered ABA therapy for eligible children with autism since February 2022. Your child needs an autism diagnosis and prior authorization from the plan; we handle the authorization request with you.</p>
          {postIsLive('/blog/texas-medicaid-aba-therapy') && <p style={{ marginTop: 12 }}><Link className="prose-link" to="/blog/texas-medicaid-aba-therapy">Does Texas Medicaid cover ABA therapy? (full guide)</Link></p>}
        </div>
      </Section>
      <Section title="How the benefits check works" id="benefits-check">
        <ol className="steps steps-row">
          <li><p>Share your insurance card and your child’s diagnosis report.</p></li>
          <li><p>We contact your plan and confirm coverage, deductible and co-pays.</p></li>
          <li><p>We explain your costs before anything starts.</p></li>
          <li><p>We submit the authorization request and keep you updated.</p></li>
        </ol>
      </Section>
      <Section title="Is there a private-pay option?" id="private-pay">
        <div className="card"><p>Not at this time. Auvia services are covered through the insurance plans listed above. If your plan is in process, call us and we will tell you where things stand.</p></div>
      </Section>
      <Band title="Questions about your insurance?" text={`Call ${PHONE}, and our team will reach out within 24 hours on business days.`} />
    </>
  );
}

export function AutismDiagnosis() {
  const path = '/autism-diagnosis';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Getting an autism diagnosis near Irving"
        lead={<p>If you think your child may have autism, an evaluation is the first step, and most insurance plans need a diagnosis before ABA therapy can start. Here is how to get one.</p>} />
      <Section title="Four steps to a diagnosis" id="steps">
        <ol className="steps steps-row">
          <li><Scene name="coach" /><h3>Talk to your pediatrician.</h3><p>Share what you have noticed and ask for a referral for an autism evaluation. Not sure what to look for? Read about the <Link className="prose-link" to="/what-is-autism">signs parents often notice</Link>.</p></li>
          <li><Scene name="search" /><h3>Find an evaluator.</h3><p>Developmental pediatricians, child psychologists and some clinics evaluate for autism. Ask whether they accept your insurance, including Medicaid, and whether they offer evaluations in Spanish.</p></li>
          <li><Scene name="questions" /><h3>Ask the right questions.</h3><p>How long is the wait? Will I get a written report? Does the report include a diagnosis and recommendations?</p></li>
          <li><Scene name="phone" /><h3>Call us while you wait.</h3><p>We can check your benefits early so therapy can start sooner once you have the report.</p></li>
        </ol>
      </Section>
      <Story title="We can share diagnosis resources" id="resources" scene="letter" tone="sun">
        <p>Call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> and we will share diagnosis resources near Irving, including options that accept Medicaid and options in Spanish.</p>
      </Story>
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function First90() {
  const path = '/first-90-days';
  const rows = [
    ['Before start', 'Benefits check, tour, BCBA assessment, plan sent for authorization', 'Share reports; tell us your top goals'],
    ['1 to 2', 'Your child meets their therapist; lots of play so they feel safe', 'Share what your child loves; ask questions'],
    ['3 to 4', 'Teaching begins on first goals; data collection starts', 'First parent coaching session'],
    ['5 to 8', 'Routines settle; BCBA reviews data and adjusts', 'Practice one strategy at home each week'],
    ['9 to 12', 'Progress review with you; next goals agreed', 'Second-month coaching; tell us what has changed at home'],
    ['Ongoing', 'Regular plan updates and reauthorization with your insurance', 'Keep sharing wins and worries'],
  ];
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="What to expect in your child’s first 90 days of ABA" />
      <Section title="Week by week" id="weeks">
        <div className="table-card">
          <table>
            <caption className="sr-only">Your child’s first 90 days, week by week</caption>
            <thead><tr><th scope="col">Weeks</th><th scope="col">What happens</th><th scope="col">What you do</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <p style={{ marginTop: 16 }}>Every child moves at their own pace; your BCBA will explain what progress looks like for your child.</p>
      </Section>
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function FaqPage() {
  const path = '/faq';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="ABA therapy questions from Irving parents" />
      <Faqs items={siteFaqs} title="Parent FAQ" />
      <Band title="Have another question?" text={`Call ${PHONE}. Se habla español.`} />
    </>
  );
}

export function About() {
  const path = '/about';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="About Auvia Behavior Centers"
        lead={<p>Auvia was founded in Irving with one goal: make it simple for families to start quality ABA therapy, whatever their insurance and whatever language they speak at home.</p>} />
      <Section title="What we believe" id="believe">
        <div className="grid-4">
          <div className="card card-yellow"><p>Every child has strengths to build on</p></div>
          <div className="card card-green"><p>Parents are partners, not spectators</p></div>
          <div className="card card-pink"><p>Care should be respectful, playful and based on evidence</p></div>
          <div className="card card-sky"><p>Getting started should not be complicated</p></div>
        </div>
      </Section>
      <div className="wrap"><div className="grid-3">
        <div className="card"><h2 style={{ fontSize: '1.5rem' }}>Our name</h2><p style={{ marginTop: 8 }}>The “Au” in Auvia is the sound of wonder: “Ooo!” Our mascot Auvie is a curious little explorer, like the children we work with.</p></div>
        <div className="card"><h2 style={{ fontSize: '1.5rem' }}>Our team</h2><p style={{ marginTop: 8 }}>Every child’s plan is written and supervised by a Board Certified Behavior Analyst (BCBA), with RBTs and behavior technicians working one-on-one under their supervision.</p></div>
        <div className="card"><h2 style={{ fontSize: '1.5rem' }}>Our center</h2><p style={{ marginTop: 8 }}>3100 Premier Dr, Suite 208, Irving, TX 75063. <Link className="prose-link" to="/irving-aba-center">Visit our Irving center</Link>.</p></div>
      </div></div>
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function Referrals() {
  const path = '/referrals';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Refer a family to Auvia"
        lead={<p>For pediatricians, evaluators, schools and therapists near Irving. Send a referral and we contact the family, check their insurance, and keep you updated with their consent.</p>}>
        <div className="btn-row"><CallLink where="referrals" /></div>
      </Hero>
      <Section id="details">
        <div className="grid-2">
          <div className="card"><Scene name="play" /><h2 style={{ fontSize: '1.4rem' }}>Who we serve</h2><p style={{ marginTop: 8 }}>In-clinic ABA for children 18 months to 10 years and in-home ABA for children 18 months to 16 years, plus daily living skills and BCBA parent coaching. <Link className="prose-link" to="/aba-therapy">Our programs</Link></p></div>
          <div className="card"><Scene name="card" /><h2 style={{ fontSize: '1.4rem' }}>Plans accepted, including Texas Medicaid</h2><p style={{ marginTop: 8 }}>Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process. <Link className="prose-link" to="/insurance">Plans we accept</Link></p></div>
          <div className="card card-yellow"><Scene name="phone" /><h2 style={{ fontSize: '1.4rem' }}>How to refer</h2><p style={{ marginTop: 8 }}>The secure referral form or a call to <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a>.</p></div>
          <div className="card card-green"><Scene name="letter" /><h2 style={{ fontSize: '1.4rem' }}>What we send back</h2><p style={{ marginTop: 8 }}>Confirmation that we contacted the family and the start of care, with the family’s consent.</p></div>
        </div>
        <p style={{ marginTop: 18, fontWeight: 600 }}>Our team responds to every referral within 24 hours on business days.</p>
      </Section>
      <Section id="refer"><div className="form-aside"><ReferralForm lang="en" /><Scene name="letter" /></div></Section>
      <Band title="Refer a family" text={`Call ${PHONE}.`} noStart />
    </>
  );
}

export function WhatIsAba() {
  const path = '/what-is-aba';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="What is ABA therapy? A plain-language guide for parents"
        lead={<p>Applied behavior analysis (ABA) is a therapy that helps children learn communication, social, play and daily living skills by breaking them into small, clear steps and making learning rewarding. A Board Certified Behavior Analyst (BCBA) designs each child’s plan, trained therapists deliver it, and progress is measured every session. Here is how it works and what to expect.</p>} />
      <Section title="How ABA works" id="how"><div className="card"><p>ABA looks at what happens before and after a behavior, then uses that understanding to teach new skills. A therapist might set up a favorite toy just out of reach, wait for your child to ask for it in their own way, then hand it over with praise. Over many small moments like this, your child learns that communicating works. The same approach helps with taking turns, following routines, getting dressed or coping with change.</p></div></Section>
      <Section title="Who provides ABA therapy" id="who">
        <div className="grid-3">
          <div className="card card-yellow"><h3>Board Certified Behavior Analyst (BCBA)</h3><p>A clinician with a graduate degree and national certification who assesses your child, writes the plan and supervises every session. In Texas, behavior analysts must also hold a state license.</p></div>
          <div className="card card-green"><h3>Registered Behavior Technician (RBT)</h3><p>A certified therapist who works one-on-one with your child under BCBA supervision.</p></div>
          <div className="card card-pink"><h3>Behavior technician</h3><p>A trained therapist who works under BCBA supervision while building experience.</p></div>
        </div>
      </Section>
      <Section title="What ABA therapy at Auvia looks like" id="auvia"><div className="card"><p>Sessions are play-based. Your child learns through favorite activities, and the Auvia characters appear in our learning materials, so practice feels familiar and fun. Sessions focus on exploring new things, building communication and enjoying time with others. If your child says no or needs a break, we listen and adapt.</p></div></Section>
      <Section title="Goals families often choose" id="goals">
        <div className="card card-sky"><ul className="ticks">
          <li>Asking for what they need</li><li>Playing with other children</li><li>Following routines and transitions</li><li>Coping with big feelings</li><li>Potty training, dressing and mealtimes</li><li>Getting ready for preschool or school</li>
        </ul></div>
      </Section>
      <div className="wrap"><div className="grid-3">
        <div className="card"><h2 style={{ fontSize: '1.4rem' }}>How progress is measured</h2><p style={{ marginTop: 8 }}>Therapists record data every session. Your BCBA reviews it, adjusts the plan and walks you through it during your coaching sessions. Every child moves at their own pace, and goals change as your child grows.</p></div>
        <div className="card"><h2 style={{ fontSize: '1.4rem' }}>Where ABA happens</h2><p style={{ marginTop: 8 }}>At Auvia, ABA happens in our Las Colinas center for children 18 months to 10 years, and at home for children 18 months to 16 years. Social skills practice with peers, including circle time and group play, is part of our in-clinic sessions.</p></div>
        <div className="card"><h2 style={{ fontSize: '1.4rem' }}>Is ABA covered by insurance?</h2><p style={{ marginTop: 8 }}>Most plans that cover autism care include ABA, usually with prior authorization. In Texas, Medicaid covers ABA for eligible children and youth 20 and younger. Auvia accepts Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative, and we check your benefits for you.</p></div>
      </div></div>
      <section className="section-tight"><div className="wrap"><p>Ready to begin? Here is <Link className="prose-link" to="/get-started">how to start ABA at Auvia</Link>.</p></div></section>
      <Faqs items={whatIsAbaFaqs} title="Questions parents ask about ABA" />
      <Band title="Have a question about ABA for your child?" text="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function WhatIsAutism() {
  const path = '/what-is-autism';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Understanding autism: signs, screening and next steps"
        lead={<p>Autism spectrum disorder (autism) affects how a child communicates, plays and experiences the world. Every child with autism is different, with their own strengths and needs. This page explains common signs, how screening and diagnosis work, and where to turn for support in the Irving area.</p>} />
      <Section title="How common is autism?" id="common"><div className="card"><p>The CDC estimates that about 1 in 31 eight-year-olds in its monitoring communities were identified with autism in 2022. Autism occurs in all racial, ethnic and income groups.</p></div></Section>
      <Section title="Signs parents often notice" id="signs" intro={<p>Signs usually appear in early childhood. Every child is different, and having one of these does not mean a child has autism.</p>}>
        <div className="grid-2">
          <div className="card card-yellow"><h3>Communication</h3><p>Few words or gestures for their age, not responding to their name, or not pointing to show you things.</p></div>
          <div className="card card-green"><h3>Social play</h3><p>Limited eye contact, preferring to play alone, or not joining back-and-forth games like peekaboo.</p></div>
          <div className="card card-pink"><h3>Routines and interests</h3><p>Strong need for similar routines (for example, watching the same videos), upset with small changes, or intense focus on specific objects or topics.</p></div>
          <div className="card card-sky"><h3>Movement and senses</h3><p>Repeating movements like hand-flapping or spinning, or strong reactions to sounds, textures or lights.</p></div>
        </div>
      </Section>
      <div className="wrap"><div className="grid-2">
        <div className="card"><h2 style={{ fontSize: '1.4rem' }}>Screening at the pediatrician</h2><p style={{ marginTop: 8 }}>The American Academy of Pediatrics recommends autism screening for all children at the 18- and 24-month well-child visits. If you have a concern at any age, ask your pediatrician for a developmental screening. You do not need to wait for the next checkup.</p></div>
        <div className="card"><h2 style={{ fontSize: '1.4rem' }}>Getting a diagnosis</h2><p style={{ marginTop: 8 }}>A screening is not a diagnosis. If a screening raises concerns, your pediatrician can refer you for a full evaluation with a developmental pediatrician, child psychologist or diagnostic clinic. Most insurance plans need a written diagnosis before ABA therapy can start. Our guide to <Link className="prose-link" to="/autism-diagnosis">Getting an autism diagnosis near Irving</Link> walks you through each step.</p></div>
      </div></div>
      <Section title="Support while you wait" id="support"><div className="card card-green"><p>For children under 3, Texas Early Childhood Intervention (ECI) provides services for developmental delays; you can call the HHS Office of the Ombudsman at 1-877-787-8999 and choose option 3 to make a referral. For children 3 and older, your school district can evaluate your child for special education services. A school evaluation is for school services; insurance plans do not accept it as the autism diagnosis needed for ABA therapy.</p></div></Section>
      <Section title="How ABA therapy can help" id="aba"><div className="card"><p>ABA therapy helps children build communication, social, play and daily living skills in small steps, planned around their strengths and your family’s goals. Auvia provides ABA in Las Colinas, Irving, for children 18 months to 16 years.</p></div></Section>
      <Faqs items={whatIsAutismFaqs} title="Questions parents ask about autism" />
      <section className="section-tight" style={{ paddingTop: 0 }}><div className="wrap"><p className="note">This page is general information for parents and does not replace advice from your child’s doctor.</p></div></section>
      <Band title="Call (945) 758-1087 or start the form" text="Our team will reach out within 24 hours on business days, in English or Spanish." />
    </>
  );
}

export function Resources() {
  const path = '/resources';
  const medicaidLive = postIsLive('/blog/texas-medicaid-aba-therapy');
  const dxLive = postIsLive('/blog/after-autism-diagnosis-next-steps');
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Parent resources: guides and articles from Auvia"
        lead={<p>Clear, practical guides for families in Irving and nearby cities, from your first questions about autism to your first months of ABA therapy.</p>} />
      <Section title="Get started" id="start">
        <div className="grid-3">
          <LinkCard scene="play" to="/what-is-aba" title="What is ABA therapy?" tone="yellow">How ABA works, who provides it and what to expect.</LinkCard>
          <LinkCard scene="search" to="/what-is-autism" title="Understanding autism" tone="green">Common signs, screening and next steps.</LinkCard>
          <LinkCard scene="questions" to="/autism-diagnosis" title="Getting an autism diagnosis near Irving" tone="pink">Steps, questions to ask and options with Medicaid.</LinkCard>
          <LinkCard scene="stairs" to="/get-started" title="How to start ABA at Auvia" tone="sky">Four steps from first call to first session.</LinkCard>
          <LinkCard scene="chart" to="/first-90-days" title="Your child’s first 90 days">What happens week by week.</LinkCard>
          <LinkCard scene="card" to="/insurance" title="Insurance and Medicaid">Plans we accept and how the benefits check works.</LinkCard>
          <LinkCard scene="books" to="/faq" title="Parent FAQ">Answers to the questions families ask most.</LinkCard>
        </div>
      </Section>
      {(medicaidLive || dxLive) && (
        <Section title="Latest articles" id="articles">
          <div className="grid-2">
            {medicaidLive && <LinkCard scene="clipboard" to="/blog/texas-medicaid-aba-therapy" title="Does Texas Medicaid Cover ABA Therapy? A Parent’s Guide" tone="green" />}
            {dxLive && <LinkCard scene="plan" to="/blog/after-autism-diagnosis-next-steps" title="Your Child Was Just Diagnosed With Autism: 7 Next Steps" tone="pink" />}
          </div>
        </Section>
      )}
      <Section title="En español" id="espanol">
        <div className="card card-yellow" lang="es">
          <p>Guías para familias en español:</p>
          <ul className="chips" style={{ marginTop: 12 }}>
            <li><Link className="chip" to="/es">Inicio</Link></li>
            <li><Link className="chip" to="/es/como-empezar">Cómo empezar</Link></li>
            <li><Link className="chip" to="/es/seguro-medicaid">Seguro y Medicaid</Link></li>
            <li><Link className="chip" to="/es/preguntas-frecuentes">Preguntas frecuentes</Link></li>
          </ul>
        </div>
      </Section>
      <Band title="Have a question that is not answered here?" text={`Call ${PHONE}, and our team will reach out within 24 hours on business days.`} />
    </>
  );
}

export function AreasWeServe() {
  const path = '/areas-we-serve';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="ABA therapy for families in Irving, Coppell, Farmers Branch and nearby cities"
        lead={<p>Auvia Behavior Centers is in Las Colinas, Irving, at 3100 Premier Dr, Suite 208, close to SH-114. We welcome families from across the area at our center, and in-home ABA serves homes within about 10 miles of the center.</p>} />
      <div className="wrap"><div className="grid-2">
        <LinkCard scene="arrive" to="/irving-aba-center" title="Our center in Las Colinas" tone="yellow">In-clinic ABA for children 18 months to 10 years, with social skills practice built into every day, and parent coaching, Monday to Friday, 8 AM to 4:30 PM.</LinkCard>
        <LinkCard scene="home" to="/aba-therapy/in-home" title="In-home ABA within about 10 miles" tone="green">In-home ABA for children 18 months to 16 years, with sessions from 8 AM to 8 PM, every day of the week.</LinkCard>
      </div></div>
      <Section title="Cities and neighborhoods we serve" id="cities">
        <AreaPicture />
        <div className="grid-2">
          <div className="card"><h3>Irving, including Las Colinas and Valley Ranch</h3><p>Our center is here, and most Irving homes fall inside our in-home area.</p></div>
          <div className="card"><h3>Coppell</h3><p>In-clinic ABA at our center or in-home ABA.</p></div>
          <div className="card"><h3>Farmers Branch</h3><p>In-clinic ABA at our center or in-home ABA.</p></div>
          <div className="card"><h3>Grapevine and Euless</h3><p>Center visits for all families; in-home ABA for homes within about 10 miles of the center.</p></div>
          <div className="card"><h3>Northwest Dallas</h3><p>Center visits for all families; in-home ABA for homes within about 10 miles of the center.</p></div>
          <div className="card card-pink"><h3>Not sure your home is in range?</h3><p>Call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> with your address and we will check.</p></div>
        </div>
      </Section>
      <div className="wrap"><div className="grid-2">
        <LinkCard scene="card" to="/insurance" title="Insurance for families across the area" tone="sky">We accept Texas Medicaid, BCBS Medicaid, BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process. We check your benefits for you.</LinkCard>
        <LinkCard scene="coach" to="/es" title="Help in English and Spanish" tone="yellow">Our intake team speaks Spanish, so you can call or fill out the form in Spanish.</LinkCard>
      </div></div>
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function ClinicalStandards() {
  const path = '/clinical-standards';
  const items: [string, React.ReactNode][] = [
    ['Every plan is led by a BCBA', 'A Board Certified Behavior Analyst assesses your child, writes the plan with you and supervises every session. In Texas, behavior analysts must also hold a state license. RBTs and behavior technicians work one-on-one with your child under BCBA supervision.'],
    ['We follow the BACB ethics code', 'Our clinicians follow the Behavior Analyst Certification Board (BACB) ethics code. Your child’s comfort and willingness to take part come first: if your child says no or needs a break, we listen and adapt.'],
    ['Goals are set with you', 'You and your BCBA choose goals that matter to your family, and you review them together during your coaching sessions.'],
    ['Progress is measured', 'Therapists record data every session. Your BCBA reviews it and adjusts the plan, and you see the progress in plain language.'],
    ['Privacy comes first', 'Your child’s information is protected under HIPAA. We never share client names, photos or stories without written family consent.'],
    ['How we write and review this website', 'Our articles and guides are written by the Auvia Behavior Centers team for parents. A BCBA on our team reviews clinical information before it is published, and each page shows the date it was last reviewed. We cite public sources, such as the CDC, the American Academy of Pediatrics and Texas Health and Human Services, and we update pages when rules or guidance change. Our website is general information and does not replace advice from your child’s doctor or care team.'],
    ['Reviews and testimonials', 'We invite every family to share feedback the same way. We never write reviews ourselves or offer anything in return for them.'],
  ];
  const tones = ['card-yellow', 'card-green', 'card-pink', 'card-sky', '', '', ''];
  return (
    <>
      <Seo path={path} />
      <Hero path={path} reviewed title="Our clinical standards"
        lead={<p>Families trust us with their children, and we take that seriously. These are the standards behind every Auvia plan and every page on this website.</p>} />
      <Section id="standards">
        <div className="grid-2">
          {items.map(([h, p], i) => <div key={h} className={`card ${tones[i]}`}><Scene name={STANDARD_SCENES[i]} /><h2 style={{ fontSize: '1.4rem' }}>{h}</h2><p style={{ marginTop: 8 }}>{p}</p></div>)}
        </div>
      </Section>
      <Band title="Questions about how we work?" text={`Call ${PHONE}.`} noStart />
    </>
  );
}
