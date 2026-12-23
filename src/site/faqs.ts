// Approved FAQ copy (Content Review, Dec 16, 2026). Pages render these and the FAQPage schema reads the same text.
export type Faq = { q: string; a: string; link?: { text: string; to: string } };

export const homeFaqs: Faq[] = [
  { q: 'What ages do you serve?', a: 'In-clinic ABA from 18 months to 10 years and in-home ABA from 18 months to 16 years. Social skills practice with peers is part of our in-clinic sessions.' },
  { q: 'Do you accept Medicaid?', a: 'Yes. We accept Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process.' },
  { q: 'Does my child need a diagnosis first?', a: 'Most insurance plans require an autism diagnosis before ABA starts. If your child does not have one, we can share diagnosis resources near Irving.' },
  { q: 'Is there a waitlist?', a: 'Not right now. Once we check your benefits and your insurance approves your child’s plan, therapy can begin.' },
  { q: 'How do I get started?', a: 'Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days, checks your insurance and sets up a tour.' },
];

export const siteFaqs: Faq[] = [
  { q: 'What is ABA therapy?', a: 'A therapy that teaches skills in small, clear steps and uses praise and favorite activities to make learning rewarding. At Auvia it is play-based and planned by a BCBA around your child’s goals.', link: { text: 'What is ABA therapy?', to: '/what-is-aba' } },
  { q: 'What ages do you serve?', a: 'In-clinic ABA from 18 months to 10 years and in-home ABA from 18 months to 16 years. Social skills practice with peers is part of our in-clinic sessions.', link: { text: 'Our programs', to: '/aba-therapy' } },
  { q: 'Do you accept Medicaid?', a: 'Yes. We accept Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process.', link: { text: 'Insurance and Medicaid', to: '/insurance' } },
  { q: 'Does my child need a diagnosis first?', a: 'Most insurance plans require an autism diagnosis before ABA starts. If your child does not have one, we can share diagnosis resources near Irving.', link: { text: 'Getting an autism diagnosis', to: '/autism-diagnosis' } },
  { q: 'How many hours a week will my child need?', a: 'It depends on your child’s needs and goals. Your BCBA recommends hours after the assessment, and your insurance approves them.', link: { text: 'Your child’s first 90 days', to: '/first-90-days' } },
  { q: 'Is there a waitlist?', a: 'Not right now. Once we check your benefits and your insurance approves your child’s plan, therapy can begin.', link: { text: 'How to start ABA at Auvia', to: '/get-started' } },
  { q: 'Do you offer services in Spanish?', a: 'Yes. Our intake team speaks Spanish, so you can call us or fill out the form in Spanish.', link: { text: 'Español', to: '/es' } },
  { q: 'What are your hours?', a: 'Our Irving center is open Monday to Friday, 8 AM to 4:30 PM, and closed on weekends. In-home sessions can be scheduled from 8 AM to 8 PM, every day of the week.', link: { text: 'Our Irving center', to: '/irving-aba-center' } },
  { q: 'How will I know my child is making progress?', a: 'Therapists record data every session. Your BCBA reviews it with you during your coaching sessions.', link: { text: 'Parent coaching', to: '/aba-therapy/parent-coaching' } },
  { q: 'Do you work with my child’s school or other therapists?', a: 'Yes. With your permission we coordinate with teachers, therapists and your pediatrician, and can help you prepare for IEP meetings. Auvia does not provide speech or occupational therapy, but your child’s own speech and OT therapists are welcome to hold sessions at our center.', link: { text: 'In-clinic ABA', to: '/aba-therapy/in-clinic' } },
  { q: 'Is ABA therapy safe and respectful?', a: 'Our clinicians follow the Behavior Analyst Certification Board (BACB) ethics code and put your child’s comfort and willingness to take part first.', link: { text: 'Our clinical standards', to: '/clinical-standards' } },
  { q: 'How do I get started?', a: 'Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days, checks your insurance and sets up a tour.', link: { text: 'Get started', to: '/get-started' } },
];

export const siteFaqsEs: Faq[] = [
  { q: '¿Qué es la terapia ABA?', a: 'Es una terapia que enseña habilidades en pasos pequeños y claros, y usa elogios y actividades favoritas para que aprender sea agradable. En Auvia es basada en el juego y la planea un BCBA según las metas de su hijo.', link: { text: 'Terapia ABA', to: '/es/terapia-aba' } },
  { q: '¿Qué edades atienden?', a: 'Terapia ABA en el centro de 18 meses a 10 años y terapia ABA en casa de 18 meses a 16 años. La práctica de habilidades sociales con otros niños es parte de las sesiones en el centro.', link: { text: 'Nuestros programas', to: '/es/terapia-aba' } },
  { q: '¿Aceptan Medicaid?', a: 'Sí. Aceptamos Medicaid de Texas y BCBS Medicaid, además de BCBS, Aetna y Curative. Cigna, Wellpoint y TRICARE están en proceso.', link: { text: 'Seguro y Medicaid', to: '/es/seguro-medicaid' } },
  { q: '¿Mi hijo necesita un diagnóstico primero?', a: 'La mayoría de los seguros piden un diagnóstico de autismo antes de empezar ABA. Si su hijo no lo tiene, le compartimos recursos para el diagnóstico cerca de Irving.', link: { text: 'Diagnóstico de autismo', to: '/es/diagnostico-autismo' } },
  { q: '¿Cuántas horas por semana necesitará mi hijo?', a: 'Depende de sus necesidades y metas. Su BCBA recomienda las horas después de la evaluación, y su seguro las aprueba.' },
  { q: '¿Hay lista de espera?', a: 'Por ahora no. Cuando revisamos sus beneficios y su seguro aprueba el plan de su hijo, la terapia puede empezar.', link: { text: 'Cómo empezar', to: '/es/como-empezar' } },
  { q: '¿Me atienden en español?', a: 'Sí. Nuestro equipo de admisión habla español, así que puede llamarnos o llenar el formulario en español.' },
  { q: '¿Cuál es su horario?', a: 'El centro abre de lunes a viernes, de 8 a. m. a 4:30 p. m., y cierra los fines de semana. Las sesiones en casa se pueden programar de 8 a. m. a 8 p. m., todos los días.', link: { text: 'Nuestro centro', to: '/es/centro-irving' } },
  { q: '¿Cómo sabré si mi hijo avanza?', a: 'Los terapeutas registran datos en cada sesión. Su BCBA los revisa con usted en las sesiones para padres.' },
  { q: '¿Trabajan con la escuela y otros terapeutas de mi hijo?', a: 'Sí. Con su permiso, coordinamos con maestros, terapeutas y su pediatra, y le ayudamos a preparar las reuniones del IEP. Auvia no ofrece terapia del habla ni ocupacional, pero los terapeutas de su hijo pueden dar sus sesiones en nuestro centro.' },
  { q: '¿La terapia ABA es segura y respetuosa?', a: 'Nuestros clínicos siguen el código de ética de la Junta de Certificación de Analistas de Conducta (BACB) y ponen primero la comodidad de su hijo y su disposición a participar.' },
  { q: '¿Cómo empiezo?', a: 'Llame al (945) 758-1087 o llene el formulario. Nuestro equipo se comunica con usted dentro de 24 horas en días hábiles, revisa su seguro y agenda una visita.', link: { text: 'Cómo empezar', to: '/es/como-empezar' } },
];

export const inClinicFaqs: Faq[] = [
  { q: 'What ages do you serve in the center?', a: 'In-clinic ABA is for children 18 months to 10 years. For older children, ask about in-home ABA, which serves children up to 16.' },
  { q: 'How many hours a week will my child attend?', a: 'Your BCBA recommends hours after the assessment, based on your child’s goals, and your insurance approves them.' },
  { q: 'Is my child with other children?', a: 'Therapy is one-on-one, and the day includes planned group play so your child can practice social skills with peers.' },
  { q: 'What are your hours?', a: 'Monday to Friday, 8 AM to 4:30 PM. The center is closed on weekends.' },
];

export const inHomeFaqs: Faq[] = [
  { q: 'Does Medicaid cover in-home ABA?', a: 'In-home ABA can be authorized when it fits your child’s plan. We check your benefits and request authorization with you.' },
  { q: 'Can sessions happen on weekends?', a: 'Yes. In-home sessions can be scheduled from 8 AM to 8 PM, every day of the week.' },
  { q: 'Do I have to be home?', a: 'Yes. An adult needs to be at home during every session.' },
  { q: 'Can my child do both in-home and in-clinic ABA?', a: 'Ask your BCBA. Some children benefit from both, depending on their goals and what your insurance approves.' },
];

export const inHomeFaqsEs: Faq[] = [
  { q: '¿Medicaid cubre la terapia ABA en casa?', a: 'Se puede autorizar cuando es parte del plan de su hijo. Revisamos sus beneficios y pedimos la autorización con usted.' },
  { q: '¿Puede haber sesiones el fin de semana?', a: 'Sí. Las sesiones en casa se pueden programar de 8 a. m. a 8 p. m., todos los días.' },
  { q: '¿Tengo que estar en casa?', a: 'Sí. Un adulto debe estar en casa durante cada sesión.' },
];

export const dailyLivingFaqs: Faq[] = [
  { q: 'Is daily living support part of ABA therapy?', a: 'Yes. Daily living goals are part of your child’s ABA plan, written by your BCBA.' },
  { q: 'Can this happen at home?', a: 'Yes. With in-home ABA, we teach routines like bedtime and toileting where they actually happen.' },
];

export const parentCoachingFaqs: Faq[] = [
  { q: 'Is parent coaching included?', a: 'Yes. BCBA parent coaching is part of every Auvia plan; how often you meet is set at your child’s assessment.' },
  { q: 'Can other caregivers join?', a: 'Yes, when your BCBA recommends it for your child’s plan.' },
  { q: 'Does insurance cover parent coaching?', a: 'Many plans, including Texas Medicaid, cover parent and caregiver guidance as part of ABA. We confirm your coverage during the benefits check.' },
];

export const whatIsAbaFaqs: Faq[] = [
  { q: 'Is ABA only for young children?', a: 'No. ABA can help children and teens. Auvia serves children 18 months to 16 years, depending on the program.' },
  { q: 'How many hours a week does ABA take?', a: 'Your BCBA recommends hours after the assessment, and your insurance approves them. Hours depend on your child’s goals.' },
  { q: 'Will I be involved?', a: 'Yes. Every Auvia plan includes BCBA coaching with parents.' },
  { q: 'Does my child need a diagnosis?', a: 'Most insurance plans require an autism diagnosis before ABA starts. See our guide to getting an autism diagnosis.', link: { text: 'Getting an autism diagnosis', to: '/autism-diagnosis' } },
];

export const whatIsAutismFaqs: Faq[] = [
  { q: 'At what age can autism be identified?', a: 'Signs can appear before age 2, and pediatricians screen at 18 and 24 months. Some children are identified later, often when school brings new social demands.' },
  { q: 'What should I do if I am worried?', a: 'Talk with your pediatrician, ask for a screening and, if needed, a referral for an evaluation. You can also call us; we can share diagnosis resources near Irving.', link: { text: 'Getting an autism diagnosis', to: '/autism-diagnosis' } },
];

// Spanish versions of the page FAQs (translated from the approved English; for Auvia's review).
export const inClinicFaqsEs: Faq[] = [
  { q: '¿Qué edades atienden en el centro?', a: 'La terapia ABA en el centro es para niños de 18 meses a 10 años. Para niños mayores, pregunte por la terapia ABA en casa, que atiende hasta los 16 años.' },
  { q: '¿Cuántas horas por semana asistirá mi hijo?', a: 'Su BCBA recomienda las horas después de la evaluación, según las metas de su hijo, y su seguro las aprueba.' },
  { q: '¿Mi hijo estará con otros niños?', a: 'La terapia es uno a uno, y el día incluye juego en grupo planeado para que su hijo practique habilidades sociales con otros niños.' },
  { q: '¿Cuál es su horario?', a: 'De lunes a viernes, de 8 a. m. a 4:30 p. m. El centro cierra los fines de semana.' },
];

export const dailyLivingFaqsEs: Faq[] = [
  { q: '¿Las rutinas diarias son parte de la terapia ABA?', a: 'Sí. Las metas de rutinas diarias son parte del plan ABA de su hijo, escrito por su BCBA.' },
  { q: '¿Esto se puede hacer en casa?', a: 'Sí. Con la terapia ABA en casa, enseñamos rutinas como la hora de dormir e ir al baño donde realmente pasan.' },
];

export const parentCoachingFaqsEs: Faq[] = [
  { q: '¿Las sesiones para padres están incluidas?', a: 'Sí. Las sesiones con un BCBA para padres son parte de cada plan de Auvia; la frecuencia se define en la evaluación de su hijo.' },
  { q: '¿Pueden participar otros cuidadores?', a: 'Sí, cuando su BCBA lo recomienda para el plan de su hijo.' },
  { q: '¿El seguro cubre las sesiones para padres?', a: 'Muchos planes, incluido Medicaid de Texas, cubren la orientación para padres y cuidadores como parte de la terapia ABA. Confirmamos su cobertura al revisar sus beneficios.' },
];

export const whatIsAbaFaqsEs: Faq[] = [
  { q: '¿La terapia ABA es solo para niños pequeños?', a: 'No. La terapia ABA puede ayudar a niños y adolescentes. Auvia atiende a niños de 18 meses a 16 años, según el programa.' },
  { q: '¿Cuántas horas por semana requiere la terapia ABA?', a: 'Su BCBA recomienda las horas después de la evaluación, y su seguro las aprueba. Las horas dependen de las metas de su hijo.' },
  { q: '¿Voy a participar?', a: 'Sí. Cada plan de Auvia incluye sesiones con un BCBA para los padres.' },
  { q: '¿Mi hijo necesita un diagnóstico?', a: 'La mayoría de los seguros piden un diagnóstico de autismo antes de empezar ABA. Vea nuestra guía para obtener un diagnóstico de autismo.', link: { text: 'Cómo obtener un diagnóstico de autismo', to: '/es/diagnostico-autismo' } },
];

export const whatIsAutismFaqsEs: Faq[] = [
  { q: '¿A qué edad se puede identificar el autismo?', a: 'Las señales pueden aparecer antes de los 2 años, y los pediatras hacen pruebas a los 18 y 24 meses. A algunos niños se les identifica más tarde, a menudo cuando la escuela trae nuevas exigencias sociales.' },
  { q: '¿Qué hago si estoy preocupado?', a: 'Hable con su pediatra, pida una prueba de detección y, si hace falta, una referencia para una evaluación. También puede llamarnos; le compartimos recursos para el diagnóstico cerca de Irving.', link: { text: 'Cómo obtener un diagnóstico de autismo', to: '/es/diagnostico-autismo' } },
];
