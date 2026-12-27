import { InSpanish } from '../text';
import { shared } from './shared';
import { About } from '../../../pages/About';

const words = {
  ...shared,
  'About Auvia Behavior Centers': 'Conozca Auvia Behavior Centers',
  'About': 'Sobre',
  'Auvia was founded in Irving with one goal: make it simple for families to start quality ABA therapy, whatever their insurance and whatever language they speak at home.': 'Auvia nació en Irving con un objetivo: que a las familias les sea fácil empezar una terapia ABA de calidad, sin importar su seguro ni el idioma que hablan en casa.',
  'Strengths first': 'Primero, sus fortalezas',
  'Every child has strengths to build on.': 'Cada niño tiene fortalezas para construir.',
  'Parents are partners': 'Los padres son parte del equipo',
  'Parents are partners, not spectators.': 'Los padres son parte del equipo, no espectadores.',
  'Respectful and playful': 'Con respeto y juego',
  'Care should be respectful, playful and based on evidence.': 'La atención debe ser respetuosa, divertida y basada en evidencia.',
  'Simple to start': 'Fácil de empezar',
  'Getting started should not be complicated.': 'Empezar no debería ser complicado.',
  'Our team': 'Nuestro equipo',
  'and our center.': 'y nuestro centro.',
  'Every child’s plan is written and supervised by a Board Certified Behavior Analyst (BCBA), with RBTs and behavior technicians working one-on-one under their supervision.': 'El plan de cada niño lo escribe y supervisa un Analista de Conducta Certificado (BCBA), con RBT y técnicos de conducta que trabajan uno a uno bajo su supervisión.',
  'Our name: the “Au” in Auvia is the sound of wonder: “Ooo!” Our mascot Auvie is a curious little explorer, like the children we work with. Visit our calm, welcoming center at 3100 Premier Dr, Suite 208, in Las Colinas.': 'Nuestro nombre: el “Au” de Auvia es el sonido del asombro: “¡Ooo!”. Nuestra mascota Auvie es un pequeño explorador curioso, como los niños con quienes trabajamos. Visite nuestro centro tranquilo y acogedor en 3100 Premier Dr, Suite 208, en Las Colinas.',
  'Explore Our Programs': 'Conozca nuestros programas',
  'Auvia Behavior Centers clinical therapy environment': 'Espacio de terapia de Auvia Behavior Centers',
};
export const Nosotros = () => <InSpanish words={words}><About /></InSpanish>;
