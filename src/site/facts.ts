// Facts confirmed by Auvia (December 3 and 9, 2026). One source for every page, schema and the prerender.
export const SITE_URL = 'https://www.auviatherapy.com';
export const NAME = 'Auvia Behavior Centers';
export const PHONE = '(945) 758-1087';
export const PHONE_TEL = '+19457581087';
export const EMAIL = 'admin@auviatherapy.com';
export const STREET = '3100 Premier Dr, Suite 208';
export const CITY = 'Irving';
export const REGION = 'TX';
export const ZIP = '75063';
export const ADDRESS = `${STREET}, ${CITY}, ${REGION} ${ZIP}`;
// Google Business Profile pin is not in the handoff package yet; set these when the web team has it.
export const GEO: { latitude: number; longitude: number } | null = null;
export const REVIEWED_DATE_ISO = '2026-12-13';
export const REVIEWED_LINE_EN = 'Clinically reviewed by an Auvia BCBA · December 13, 2026';
export const REVIEWED_LINE_ES = 'Revisado clínicamente por un BCBA de Auvia · 13 de diciembre de 2026';
// Auvia's own social pages. Paste each full address here and its icon appears in the footer; empty ones stay hidden.
export const SOCIAL: { facebook: string; instagram: string; linkedin: string } = { facebook: '', instagram: '', linkedin: '' };
export const ACCEPTED_PLANS = ['Texas Medicaid', 'BCBS Medicaid', 'BCBS', 'Aetna', 'Curative'];
export const IN_PROCESS_PLANS = ['Cigna', 'Wellpoint', 'TRICARE'];
export const LOGO_PATH = '/brand/auvia-logo.png';
export const MASCOT_PATH = '/brand/auvie.webp';
