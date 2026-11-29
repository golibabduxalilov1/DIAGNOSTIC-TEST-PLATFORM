'use client';

import {usePreferences} from './preferences';

export default function MobileSiteNav({active}:{active:'test'|'dashboard'}) {
  const {t} = usePreferences();
  return <nav className="site-mobile-bottom" aria-label={t('Mobil navigatsiya')}>
    <a href="/" aria-current={active==='test'?'page':undefined} className={active==='test'?'active':''}><span aria-hidden="true">▤</span><small>{t('Test')}</small></a>
    <a href="/dashboard" aria-current={active==='dashboard'?'page':undefined} className={active==='dashboard'?'active':''}><span aria-hidden="true">◈</span><small>{t('Boshqaruv')}</small></a>
  </nav>;
}
