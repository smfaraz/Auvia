import type { Words } from '../text';

// Words used on more than one page. Spanish from the approved handoff copy wherever it exists.
const same = ['Auvia', 'BCBS', 'BCBS Medicaid', 'Aetna', 'Curative', 'Cigna', 'Wellpoint', 'TRICARE', 'Irving', 'Auvia Behavior Centers', 'Se habla español', 'admin@auviatherapy.com', '3100 Premier Dr, Suite 208', '3100 Premier Dr, Suite 208, Irving, TX 75063', 'Irving, TX (Las Colinas)'];
export const shared: Words = {
  ...Object.fromEntries(same.map((s) => [s, s])),
  'Texas Medicaid': 'Medicaid de Texas',
  'Get started': 'Empiece aquí',
  'Book a tour': 'Agende una visita',
  'Call (945) 758-1087': 'Llame al (945) 758-1087',
  'No waitlist right now': 'Sin lista de espera por ahora',
  'Medicaid welcome': 'Aceptamos Medicaid de Texas',
  'Your Privacy Matters': 'Su privacidad es importante',
  'and': 'y',
  'or': 'o',
  'Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days.': 'Llame al (945) 758-1087 o llene el formulario, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles.',
  'Call (945) 758-1087 or start the form, and our team will reach out within 24 hours on business days, in English or Spanish.': 'Llame al (945) 758-1087 o llene el formulario, y nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles, en español o en inglés.',
  'What ages do you serve?': '¿Qué edades atienden?',
  'In-clinic ABA from 18 months to 10 years and in-home ABA from 18 months to 16 years. Social skills practice with peers is part of our in-clinic sessions.': 'Terapia ABA en el centro de 18 meses a 10 años y terapia ABA en casa de 18 meses a 16 años. La práctica de habilidades sociales con otros niños es parte de las sesiones en el centro.',
  'Do you accept Medicaid?': '¿Aceptan Medicaid?',
  'Yes. We accept Texas Medicaid and BCBS Medicaid, as well as BCBS, Aetna and Curative. Cigna, Wellpoint and TRICARE are in process.': 'Sí. Aceptamos Medicaid de Texas y BCBS Medicaid, además de BCBS, Aetna y Curative. Cigna, Wellpoint y TRICARE están en proceso.',
  'Does my child need a diagnosis first?': '¿Mi hijo necesita un diagnóstico primero?',
  'Most insurance plans require an autism diagnosis before ABA starts. If your child does not have one, we can share diagnosis resources near Irving.': 'La mayoría de los seguros piden un diagnóstico de autismo antes de empezar ABA. Si su hijo no lo tiene, le compartimos recursos para el diagnóstico cerca de Irving.',
  'Is there a waitlist?': '¿Hay lista de espera?',
  'Not right now. Once we check your benefits and your insurance approves your child’s plan, therapy can begin.': 'Por ahora no. Cuando revisamos sus beneficios y su seguro aprueba el plan de su hijo, la terapia puede empezar.',
  'How do I get started?': '¿Cómo empiezo?',
  'Call (945) 758-1087 or fill out the form. Our team reaches out within 24 hours on business days, checks your insurance and sets up a tour.': 'Llame al (945) 758-1087 o llene el formulario. Nuestro equipo se comunica con usted dentro de 24 horas en días hábiles, revisa su seguro y agenda una visita.',
};
