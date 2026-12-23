import { Link } from 'react-router-dom';
import { Story, Trail, Scene, Discovery, DayAtHome, ROUTINE_SCENES } from '../story';
import { Seo, Hero, Section, Faqs, Band, CallLink, StartLink, TourLink, LinkCard } from '../ui';
import { LeadForm } from '../LeadForm';
import { CenterMap } from './Map';
import { inClinicFaqs, inHomeFaqs, dailyLivingFaqs, parentCoachingFaqs } from '../faqs';
import { ADDRESS, EMAIL, PHONE, PHONE_TEL } from '../facts';

const ServiceLinks = () => (
  <section className="section-tight"><div className="wrap">
    <div className="card card-sky">
      <p>See the <Link className="prose-link" to="/insurance">plans we accept</Link>, or <Link className="prose-link" to="/irving-aba-center">Book a tour of the Irving center</Link>.</p>
    </div>
  </div></section>
);

export function IrvingCenter() {
  const path = '/irving-aba-center';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Auvia Behavior Centers, Irving – ABA therapy in Las Colinas"
        lead={<p>Our Irving center is at 3100 Premier Dr, Suite 208, in Las Colinas. We serve families from Irving, Coppell, Farmers Branch, Grapevine, Euless and northwest Dallas with in-clinic ABA and parent coaching. We also provide <Link className="prose-link" to="/aba-therapy/in-home">in-home ABA</Link> within about 10 miles of the center, with sessions from 8 AM to 8 PM, every day of the week. See all <Link className="prose-link" to="/areas-we-serve">areas we serve</Link>.</p>}>
        <div className="btn-row"><a className="btn btn-blue" href="#book-a-tour">Book a tour</a><CallLink where="irving-hero" /></div>
      </Hero>
      <Section title="Center details" id="details">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="table-card">
            <table>
              <caption className="sr-only">Center details</caption>
              <thead><tr><th scope="col">Detail</th><th scope="col">Value</th></tr></thead>
              <tbody>
                <tr><th scope="row">Address</th><td>{ADDRESS}</td></tr>
                <tr><th scope="row">Phone</th><td><a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a></td></tr>
                <tr><th scope="row">Email</th><td><a className="prose-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
                <tr><th scope="row">Hours</th><td>Center: Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday. In-home sessions: 8 AM to 8 PM, every day</td></tr>
                <tr><th scope="row">Programs</th><td>In-clinic ABA, in-home ABA, daily living skills, parent coaching</td></tr>
                <tr><th scope="row">Ages</th><td>18 months to 16 years (by program)</td></tr>
                <tr><th scope="row">Insurance</th><td>Texas Medicaid, BCBS Medicaid, BCBS, Aetna, Curative; Cigna, Wellpoint and TRICARE in process</td></tr>
                <tr><th scope="row">Languages</th><td>English and Spanish</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <CenterMap />
            <div className="card card-yellow" style={{ marginTop: 18 }}>
              <h2 style={{ fontSize: '1.4rem' }}>Finding us</h2>
              <p style={{ marginTop: 8 }}>We are at 3100 Premier Dr in Las Colinas; look for Suite 208 on the door. If you need help finding us, call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a>.</p>
            </div>
          </div>
        </div>
      </Section>
      <Section title="Book a tour" id="book-a-tour">
        <div className="hero-grid">
          <div className="card card-green">
            <p>Visit the center, meet a BCBA and ask every question you have. Tours run Monday to Friday between 8 AM and 4:30 PM. Call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> or use the form to pick a time.</p>
            <div className="btn-row" style={{ marginTop: 18 }}><a className="btn btn-blue" href="#start-form">Book a tour</a><CallLink where="irving-tour" /></div>
          </div>
          <LeadForm lang="en" />
        </div>
      </Section>
    </>
  );
}

export function AbaHub() {
  const path = '/aba-therapy';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="ABA therapy for children in Irving"
        lead={<p>Applied Behavior Analysis (ABA) helps children with autism build communication, social, play and everyday skills, one small step at a time. At Auvia, every plan is written by a Board Certified Behavior Analyst (BCBA) after a full assessment, delivered by trained therapists (RBTs), and reviewed often so it keeps fitting your child. Learn more about <Link className="prose-link" to="/what-is-aba">what ABA therapy is</Link>.</p>}>
        <div className="btn-row"><StartLink /><CallLink where="aba-hub" /></div>
      </Hero>
      <Section title="How ABA works at Auvia" id="how">
        <div className="grid-3">
          <div className="card"><h3>It starts with your child.</h3><p>We learn what motivates your child, then teach through play and favorite activities.</p></div>
          <div className="card"><h3>Goals you choose with us.</h3><p>You and your BCBA agree on goals that matter at home, at school and in the community.</p></div>
          <div className="card"><h3>Progress you can see.</h3><p>Therapists record data each session; your BCBA reviews it and adjusts the plan.</p></div>
          <div className="card"><h3>Respect and assent.</h3><p>If your child says no or needs a break, we listen and adapt.</p></div>
          <div className="card card-yellow" style={{ gridColumn: 'span 2' }}><h3>Discovery, communication and connection.</h3><p>Sessions focus on exploring new things, building communication and enjoying time with others. Auvie and the other Auvia characters appear in our learning materials, so practice feels familiar and fun.</p></div>
        </div>
      </Section>
      <Section title="Programs" id="programs">
        <div className="grid-2">
          <LinkCard to="/aba-therapy/in-clinic" title="In-clinic ABA (18 months to 10 years)" tone="yellow">One-on-one, play-based therapy at our Las Colinas center.</LinkCard>
          <LinkCard to="/aba-therapy/in-home" title="In-home ABA (18 months to 16 years)" tone="green">Therapy in your home, 8 AM to 8 PM, every day.</LinkCard>
          <LinkCard to="/aba-therapy/daily-living-skills" title="Daily living skills" tone="pink">Step-by-step plans for potty training, dressing, hygiene and bedtime.</LinkCard>
          <LinkCard to="/aba-therapy/parent-coaching" title="Parent coaching" tone="sky">BCBA coaching with you in every plan, on a schedule set at the assessment.</LinkCard>
        </div>
      </Section>
      <Section title="Who provides care" id="who">
        <div className="card">
          <p>BCBAs (Board Certified Behavior Analysts) design and supervise every plan. RBTs (Registered Behavior Technicians) and behavior technicians work one-on-one with your child under BCBA supervision. Auvia does not provide speech or occupational therapy, but your child’s own speech and OT therapists are welcome to hold their sessions at our center.</p>
          <p style={{ marginTop: 12 }}>Read <Link className="prose-link" to="/clinical-standards">our clinical standards</Link>.</p>
        </div>
      </Section>
      <ServiceLinks />
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function InClinic() {
  const path = '/aba-therapy/in-clinic';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="In-clinic ABA therapy in Las Colinas, Irving"
        lead={<p>For children 18 months to 10 years. Your child works one-on-one with a trained therapist in our Irving center, with BCBA supervision, in a calm space built for learning through play. The center is open Monday to Friday, 8 AM to 4:30 PM, at 3100 Premier Dr, Suite 208.</p>}>
        <div className="btn-row"><StartLink /><TourLink /></div>
      </Hero>
      <Story title="What in-clinic ABA looks like at Auvia" id="looks-like" scene="clipboard">
        <p>Center-based ABA brings therapy, play and peers together in one place. Every plan starts with an assessment by a Board Certified Behavior Analyst (BCBA), who learns what your child enjoys, what comes easily and what is still hard. The BCBA writes goals with you, and a Registered Behavior Technician (RBT) or behavior technician works one-on-one with your child each session. The BCBA supervises the sessions, reviews the data and adjusts the plan as your child grows.</p>
      </Story>
      <Story title="What your child works on" id="works-on" scene="ball" tone="sun" flip>
        <ul className="ticks">
          <li>Asking for what they need, with words, signs, pictures or a device</li>
          <li>Playing and taking turns with other children</li>
          <li>Following routines and moving between activities</li>
          <li>Coping with changes and big feelings</li>
          <li>Waiting, sharing and joining a group</li>
          <li>Skills for preschool and school, like sitting for a story or following a simple direction</li>
        </ul>
      </Story>
      <Section title="A typical day" id="day">
        <Trail items={[
          ['arrive', 'Arrival and a calm start'],
          ['play', 'Play-based learning with Auvie and friends, the Auvia characters in our learning materials'],
          ['circle', 'Circle time, snack and social time'],
          ['ball', 'Group play with peers'],
          ['quiet', 'Quiet time'],
          ['pickup', 'A short update for you at pick-up'],
        ]} />
        <p style={{ marginTop: 40, textAlign: 'center', fontWeight: 600 }}>Session length and weekly hours follow your child’s plan and what your insurance approves.</p>
      </Section>
      <Story title="Why families choose the center" id="why" scene="circle" tone="mint">
        <p>Peers to practice with every day, so social goals happen in real play. A team in one place, so your BCBA sees your child in action. A predictable routine that helps many children get ready for preschool or school. And if your child already sees a speech or occupational therapist, those therapists are welcome to hold their sessions at our center, so care stays in one familiar place.</p>
      </Story>
      <Discovery title="Learning through discovery"><p>Sessions focus on exploring new things, building communication and enjoying time with others. Our learning materials feature the Auvia characters, so practice feels familiar and fun, and your child can say “Ooo” to something new each day.</p></Discovery>
      <Story title="Your first weeks in the center" id="first-weeks" scene="play" tone="peach" flip>
        <p>In the first two weeks, your child gets to know their therapist through lots of play, so the center feels safe and fun. Teaching on the first goals begins in weeks three and four, and your first coaching session with the BCBA happens in the first month. Our guide to <Link className="prose-link" to="/first-90-days">your child’s first 90 days</Link> explains each stage.</p>
      </Story>
      <div className="wrap"><div className="grid-2">
        <div className="card"><Scene name="arrive" /><h2 style={{ fontSize: '1.5rem' }}>Getting to the center</h2><p style={{ marginTop: 8 }}>We are at 3100 Premier Dr in Las Colinas, close to SH-114; look for Suite 208 on the door. Tours run Monday to Friday between 8 AM and 4:30 PM, so you can see the rooms, meet a BCBA and ask every question before your child starts.</p></div>
        <div className="card"><Scene name="coach" /><h2 style={{ fontSize: '1.5rem' }}>How parents take part</h2><p style={{ marginTop: 8 }}>Every plan includes BCBA coaching sessions with you. You learn the same strategies your child practices at the center, so new skills carry over to home, the park and family time.</p></div>
      </div></div>
      <Faqs items={inClinicFaqs} title="Questions about in-clinic ABA" />
      <ServiceLinks />
      <Band title="Book a tour of the Irving center." text="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." tour />
    </>
  );
}

export function InHome() {
  const path = '/aba-therapy/in-home';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="In-home ABA therapy in Irving and nearby cities"
        lead={<p>For children 18 months to 16 years. Your therapist comes to your home and works inside your family’s real routines: mornings, mealtimes, play, bath and bedtime. Sessions can be scheduled from 8 AM to 8 PM, every day of the week, so therapy fits your family’s day.</p>}>
        <div className="btn-row"><StartLink /><CallLink where="in-home-hero" /></div>
      </Hero>
      <Story title="Why therapy at home works for many families" id="why" scene="kitchen"><p>Skills learned where they are used are easier to keep. At home, your child practices asking for a snack in your kitchen, getting dressed in their own room and winding down in their own bed. You see the strategies in action and can use them between sessions, and brothers and sisters can join in when it helps.</p></Story>
      <Story title="Good fit when" id="good-fit" scene="home" tone="mint" flip><ul className="ticks">
            <li>your child learns best at home</li>
            <li>the goals are home routines like sleep, toileting or mealtimes</li>
            <li>your child is older and more comfortable at home</li>
            <li>getting to the center is hard for your family</li>
            <li>your family needs sessions in the evening or on weekends.</li>
          </ul></Story>
      <Section title="How in-home ABA works" id="how">
        <ol className="steps steps-row">
          <li><Scene name="clipboard" /><h3>Assessment.</h3><p>A BCBA meets your child and talks with you about the routines that matter most.</p></li>
          <li><Scene name="plan" /><h3>Your child’s plan.</h3><p>The BCBA writes goals with you and sends the plan to your insurance for approval.</p></li>
          <li><Scene name="play" /><h3>Sessions at home.</h3><p>An RBT or behavior technician works one-on-one with your child at times that suit your family, between 8 AM and 8 PM, any day of the week.</p></li>
          <li><Scene name="coach" /><h3>Supervision and coaching.</h3><p>Your BCBA supervises the sessions, reviews progress and coaches you on a schedule set at the assessment.</p></li>
        </ol>
      </Section>
      <DayAtHome title="Sessions can be scheduled from 8 AM to 8 PM" />
      <Story title="A typical in-home session" id="session" scene="pickup">
        <p>Your therapist arrives at the time you agreed and starts with a short, fun warm-up your child enjoys. The session follows your child’s plan inside real routines: asking for help at snack time, practicing getting dressed, playing a game with a sibling or getting ready for bed. Your therapist records progress as they go and, before leaving, shares what went well and one thing to practice.</p>
      </Story>
      <div className="wrap"><div className="grid-2">
        <div className="card card-green" id="where"><Scene name="map" /><h2 style={{ fontSize: '1.5rem' }}><Link to="/areas-we-serve">Where we serve</Link></h2><p style={{ marginTop: 8 }}>Homes within about 10 miles of our Las Colinas center (ZIP 75063), including Irving, Coppell, Farmers Branch and parts of Grapevine, Euless and northwest Dallas. Not sure your home is in range? Call <a className="prose-link" href={`tel:${PHONE_TEL}`}>{PHONE}</a> with your address and we will check.</p></div>
        <div className="card"><Scene name="quiet" /><h2 style={{ fontSize: '1.5rem' }}>What you need at home</h2><p style={{ marginTop: 8 }}>A quiet space, an adult at home during sessions, and the everyday items your child uses. Your BCBA explains the rest at the first visit.</p></div>
      </div></div>
      <Story title="Older children and teens" id="older" scene="teen" tone="lavender" flip>
        <p>In-home ABA serves children up to 16, an age many nearby centers do not reach. Goals for older children often focus on independence: morning and bedtime routines, self-care, communication with family, and handling changes in the day.</p>
      </Story>
      <Faqs items={inHomeFaqs} title="Questions about in-home ABA" />
      <ServiceLinks />
      <Band title="Ask whether your home is in our area." text="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function DailyLiving() {
  const path = '/aba-therapy/daily-living-skills';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Daily living skills for children with autism"
        lead={<p>Everyday routines can be the hardest part of the day. Our BCBAs build step-by-step plans for the routines your family wants help with, at your child’s pace.</p>}>
        <div className="btn-row"><StartLink /><CallLink where="daily-living-hero" /></div>
      </Hero>
      <Section title="Routines we help with" id="routines">
        <ul className="routines">
          {['Potty training', 'Dressing', 'Tooth brushing and hygiene', 'Bedtime and morning routines', 'Hand washing, bathing and haircuts', 'Getting ready to leave the house'].map((r, i) => <li key={r}><Scene name={ROUTINE_SCENES[i]} /><span>{r}</span></li>)}
        </ul>
      </Section>
      <Story title="How we teach daily routines" id="how" scene="stairs" tone="sky">
        <p>We break each routine into small, clear steps. Your child learns one step at a time, with pictures, practice and lots of encouragement, until the whole routine comes together. We start with the routine that would make the biggest difference for your family, and we teach it where it happens: at the center, or at home with <Link className="prose-link" to="/aba-therapy/in-home">in-home ABA</Link>.</p>
      </Story>
      <div className="wrap"><div className="grid-3">
        <div className="card card-yellow"><Scene name="potty" /><h2 style={{ fontSize: '1.4rem' }}>Potty training</h2><p style={{ marginTop: 8 }}>Potty training is a common goal for families. Your BCBA looks at your child’s readiness, sets a simple schedule and teaches each step, from noticing the need to go to washing hands after. You get the same plan to use at home, so practice stays consistent.</p></div>
        <div className="card card-green"><Scene name="bed" /><h2 style={{ fontSize: '1.4rem' }}>Bedtime and morning routines</h2><p style={{ marginTop: 8 }}>Smooth mornings and calmer bedtimes help the whole family. Your BCBA can build a simple picture schedule, teach each step and plan how to handle the hard moments, like turning off a screen or leaving for school on time.</p></div>
        <div className="card card-pink"><Scene name="shop" /><h2 style={{ fontSize: '1.4rem' }}>Out in the community</h2><p style={{ marginTop: 8 }}>Haircuts, doctor visits, grocery trips and restaurants can be hard for some children. When it supports your child’s plan and needs, your BCBA may include outings like these, practiced in small steps, starting with short, easy visits.</p></div>
      </div></div>
      <Faqs items={dailyLivingFaqs} title="Questions about daily living skills" />
      <ServiceLinks />
      <Band title="Tell us which routine matters most to your family." text="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}

export function ParentCoaching() {
  const path = '/aba-therapy/parent-coaching';
  return (
    <>
      <Seo path={path} />
      <Hero path={path} title="Parent coaching with your child’s BCBA"
        lead={<p>You know your child best. Every Auvia plan includes BCBA parent coaching, scheduled at your child’s assessment, so you have clear, practical strategies for the moments that matter at home.</p>}>
        <div className="btn-row"><StartLink /><CallLink where="coaching-hero" /></div>
      </Hero>
      <Story title="Why parent coaching matters" id="why" scene="home" tone="peach">
        <p>Your child spends most of their time with family. When you know the strategies your child practices in therapy, skills grow at home, at the store and with grandparents too. Coaching also gives you a regular place to ask questions, share wins and plan the next goals together.</p>
      </Story>
      <div className="wrap"><div className="grid-2">
        <div className="card card-yellow"><Scene name="clipboard" /><h2 style={{ fontSize: '1.5rem' }}>What we cover</h2><ul className="ticks" style={{ marginTop: 12 }}>
          <li>Your child’s goals and progress</li><li>Handling challenging moments calmly</li><li>Building communication into daily routines</li>
          <li>Getting ready for school, IEP meetings and transitions</li><li>Sleep, mealtimes and outings</li><li>Taking care of yourself too</li>
        </ul></div>
        <div className="card"><Scene name="plan" /><h2 style={{ fontSize: '1.5rem' }}>How it works</h2><p style={{ marginTop: 8 }}>How often you meet is set at your child’s assessment, and your BCBA decides when siblings or other caregivers join. Your BCBA shows a strategy, practices it with you and checks in at the next session on what worked and what to adjust.</p></div>
      </div></div>
      <Story title="What a coaching session looks like" id="session" scene="coach" tone="mint" flip>
        <p>Sessions usually start with what has happened since last time: wins, hard moments and questions. Your BCBA then shows one strategy, such as giving clear choices before a transition, and practices it with you, often with your child. You leave with a simple plan to practice and review it together at your next session.</p>
      </Story>
      <div className="wrap"><div className="grid-2">
        <div className="card"><Scene name="school" /><h2 style={{ fontSize: '1.5rem' }}>Coaching for school and IEP meetings</h2><p style={{ marginTop: 8 }}>As your child gets ready for preschool or school, coaching can help you prepare for IEP meetings, share helpful strategies with teachers and plan for changes in routine, like a new classroom or a new school year.</p></div>
        <div className="card card-pink"><Scene name="chart" /><h2 style={{ fontSize: '1.5rem' }}>What families take away</h2><ul className="ticks" style={{ marginTop: 12 }}>
          <li>A short list of strategies that fit your routines</li><li>A clear picture of your child’s goals and progress</li><li>Confidence for hard moments</li><li>Ideas for working with your child’s school and other therapists</li>
        </ul></div>
      </div></div>
      <Faqs items={parentCoachingFaqs} title="Questions about parent coaching" />
      <ServiceLinks />
      <Band title="Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days." />
    </>
  );
}
