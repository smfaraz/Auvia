import React from 'react';
import { GoogleCenterMap } from './GoogleCenterMap';
export const LocationMap = ({ lang = 'en' }: { lang?: 'en' | 'es' }) => <GoogleCenterMap lang={lang} name={lang === 'es' ? 'Centro de Auvia en Irving' : 'Auvia Irving center'} address="3100 Premier Dr, Suite 208, Irving, TX 75063" />;
