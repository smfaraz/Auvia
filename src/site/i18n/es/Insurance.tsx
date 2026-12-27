import { InSpanish } from '../text';
import { shared } from './shared';
import { Insurance } from '../../../pages/Insurance';

const words = {
  ...shared,
  'Blue Cross Blue Shield of Texas': 'Blue Cross Blue Shield de Texas',
  'Aetna (commercial)': 'Aetna (comercial)',
  'Insurance and Medicaid': 'Seguro y Medicaid',
  'Insurance for ABA therapy:': 'Seguro médico y Medicaid',
  'Medicaid welcome.': 'para terapia ABA.',
  'Paperwork should not stand between your child and care. We check your benefits, explain what your plan covers in plain words, and request authorization for you, at no cost and with no obligation.': 'Los trámites no deben detener la atención de su hijo. Revisamos sus beneficios, le explicamos con palabras sencillas lo que cubre su plan y pedimos la autorización por usted, sin costo y sin compromiso.',
  'Plans we accept': 'Planes que aceptamos',
  'Don’t see your plan? Call us anyway. Coverage depends on your plan and on medical necessity, and we will tell you clearly what we find.': '¿No ve su plan? Llámenos de todos modos. La cobertura depende de su plan y de la necesidad médica, y le diremos con claridad lo que encontremos.',
  'Accepted': 'Aceptado',
  'In process: call us': 'En proceso: llámenos',
  'Does Texas Medicaid cover ABA therapy?': '¿Medicaid de Texas cubre la terapia ABA?',
  'Yes. Texas Medicaid has covered ABA therapy for eligible children with autism since February 2022. Your child needs an autism diagnosis and prior authorization from the plan; we handle the authorization request with you.': 'Sí. Desde febrero de 2022, Medicaid de Texas cubre la terapia ABA para niños y jóvenes menores de 21 años con diagnóstico de autismo, cuando es médicamente necesaria. Su hijo necesita el diagnóstico y una autorización previa del plan; nosotros hacemos la solicitud de autorización con usted.',
  'Does Texas Medicaid cover ABA therapy? (full guide)': '¿Medicaid de Texas cubre la terapia ABA? Guía para padres',
  'Is there a private-pay option?': '¿Hay opción de pago privado?',
  'Not at this time. Auvia services are covered through the insurance plans listed above. If your plan is in process, call us and we will tell you where things stand.': 'Por ahora no. Los servicios de Auvia se cubren por medio de los planes de seguro de arriba. Si su plan está en proceso, llámenos y le diremos cómo va.',
  'How the benefits check works': 'Cómo revisamos sus beneficios',
  'Free, with no obligation. Here is what happens:': 'Sin costo y sin compromiso.',
  'Share your insurance card and your child’s diagnosis report.': 'Comparta su tarjeta del seguro y el reporte de diagnóstico de su hijo.',
  'We contact your plan and confirm coverage, deductible and copays.': 'Llamamos a su plan y confirmamos la cobertura, el deducible y los copagos.',
  'We explain your costs before anything starts.': 'Le explicamos sus costos antes de empezar.',
  'We submit the authorization request and keep you updated.': 'Enviamos la solicitud de autorización y le mantenemos al tanto.',
  'Start your benefits check': 'Empiece aquí',
};
export const SeguroMedicaid = () => <InSpanish words={words}><Insurance /></InSpanish>;
