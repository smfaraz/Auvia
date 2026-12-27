import { InSpanish } from '../text';
import { shared } from './shared';
import { Contact } from '../../../pages/Contact';

const words = {
  ...shared,
  'Connect with Us': 'Comuníquese con nosotros',
  'Contact Auvia': 'Contacto de Auvia',
  'Behavior Centers in Irving.': 'Behavior Centers en Irving.',
  'Call (945) 758-1087 or send the form. Our team will reach out within 24 hours on business days. Prefer Spanish? Se habla español.': 'Llame al (945) 758-1087 o envíe el formulario. Nuestro equipo se comunicará con usted dentro de 24 horas en días hábiles. Le atendemos en español.',
  'Prefer Spanish? Choose Español on the form.': 'Le atendemos en español.',
  'Get in Touch': 'Hable con nosotros',
  'Call Us': 'Llámenos',
  'Center hours: Monday to Friday, 8 AM to 4:30 PM; closed Saturday and Sunday. In-home sessions: 8 AM to 8 PM, every day.': 'Horario del centro: lunes a viernes, de 8 a. m. a 4:30 p. m.; cerrado sábado y domingo. Terapia en casa: de 8 a. m. a 8 p. m., todos los días.',
  'Email Us': 'Escríbanos',
  'We reply within 24 hours on business days.': 'Respondemos dentro de 24 horas en días hábiles.',
  'Visit Us': 'Visítenos',
  'Our center is in Las Colinas; look for Suite 208 on the door.': 'Nuestro centro está en Las Colinas; busque la Suite 208 en la puerta.',
  'Refer a family to Auvia': 'Refiera a una familia a Auvia',
  'For pediatricians, evaluators, schools and therapists near Irving. Send a referral and we contact the family, check their insurance, and keep you updated with their consent. Our team responds to every referral within 24 hours on business days.': 'Para pediatras, evaluadores, escuelas y terapeutas cerca de Irving. Envíe una referencia y nosotros contactamos a la familia, revisamos su seguro y le mantenemos al tanto con su consentimiento. Nuestro equipo responde a cada referencia dentro de 24 horas en días hábiles.',
  'Refer a family': 'Refiera a una familia',
};
export const Contacto = () => <InSpanish words={words}><Contact /></InSpanish>;
