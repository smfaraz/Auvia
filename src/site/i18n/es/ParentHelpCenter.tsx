import { InSpanish } from '../text';
import { shared } from './shared';
import { siteFaqsEs } from '../../faqs';
import { ParentHelpCenter } from '../../../pages/ParentHelpCenter';

const answer = (q: string) => siteFaqsEs.find((f) => f.q === q)!.a;
const words = {
  ...shared,
  'What is ABA therapy?': '¿Qué es la terapia ABA?',
  'A therapy that teaches skills in small, clear steps and uses praise and favorite activities to make learning rewarding. At Auvia it is play-based and planned by a BCBA around your child’s goals.': answer('¿Qué es la terapia ABA?'),
  'How many hours a week will my child need?': '¿Cuántas horas por semana necesitará mi hijo?',
  'It depends on your child’s needs and goals. Your BCBA recommends hours after the assessment, and your insurance approves them.': answer('¿Cuántas horas por semana necesitará mi hijo?'),
  'Do you offer services in Spanish?': '¿Me atienden en español?',
  'Yes. Our intake team speaks Spanish, so you can call us or fill out the form in Spanish.': answer('¿Me atienden en español?'),
  'What are your hours?': '¿Cuál es su horario?',
  'Our Irving center is open Monday to Friday, 8 AM to 4:30 PM, and closed on weekends. In-home sessions can be scheduled from 8 AM to 8 PM, every day of the week.': answer('¿Cuál es su horario?'),
  'How will I know my child is making progress?': '¿Cómo sabré si mi hijo avanza?',
  'Therapists record data every session. Your BCBA reviews it with you during your coaching sessions.': answer('¿Cómo sabré si mi hijo avanza?'),
  'Do you work with my child’s school or other therapists?': '¿Trabajan con la escuela y otros terapeutas de mi hijo?',
  'Yes. With your permission we coordinate with teachers, therapists and your pediatrician, and can help you prepare for IEP meetings. Auvia does not provide speech or occupational therapy, but your child’s own speech and OT therapists are welcome to hold sessions at our center.': answer('¿Trabajan con la escuela y otros terapeutas de mi hijo?'),
  'Is ABA therapy safe and respectful?': '¿La terapia ABA es segura y respetuosa?',
  'Our clinicians follow the Behavior Analyst Certification Board (BACB) ethics code and put your child’s comfort and willingness to take part first.': answer('¿La terapia ABA es segura y respetuosa?'),
  'Parent resources': 'Recursos para padres',
  'ABA therapy questions': 'Preguntas de los padres',
  'from Irving parents': 'sobre la terapia ABA',
  'Clear, practical guides for families in Irving and nearby cities, from your first questions about autism to your first months of ABA therapy.': 'Guías claras y prácticas para familias de Irving y ciudades cercanas, desde sus primeras preguntas sobre el autismo hasta sus primeros meses de terapia ABA.',
  'Common Questions': 'Preguntas frecuentes',
};
export const PreguntasFrecuentes = () => <InSpanish words={words}><ParentHelpCenter /></InSpanish>;
