import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import { fr, type ProjectText } from './locales/fr.ts';
import { en } from './locales/en.ts';

export const LANGUAGES = ['fr', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            fr: { translation: fr },
            en: { translation: en },
        },
        supportedLngs: LANGUAGES,
        nonExplicitSupportedLngs: true,
        fallbackLng: 'fr',
        interpolation: { escapeValue: false },
        detection: {
            order: ['querystring', 'localStorage', 'navigator'],
            lookupQuerystring: 'lang',
            lookupLocalStorage: 'portfolio-lang',
            caches: ['localStorage'],
        },
    });

const syncHtmlLang = (lng: string) => document.documentElement.setAttribute('lang', lng);
syncHtmlLang(i18n.resolvedLanguage ?? 'fr');
i18n.on('languageChanged', syncHtmlLang);

/** Current language, always one of LANGUAGES. */
export const currentLanguage = (): Language =>
    (LANGUAGES as readonly string[]).includes(i18n.resolvedLanguage ?? '')
        ? (i18n.resolvedLanguage as Language)
        : 'fr';

export const setLanguage = (lng: Language) => i18n.changeLanguage(lng);

export const toggleLanguage = () => setLanguage(currentLanguage() === 'fr' ? 'en' : 'fr');

/** Translated texts of a project (subtitle, period, sections…). */
export const getProjectText = (slug: string): ProjectText | undefined =>
    i18n.t(`projects.${slug}`, { returnObjects: true, defaultValue: undefined }) as ProjectText | undefined;

/** Re-renders on language change and returns the project texts. */
export const useProjectText = (slug: string) => {
    useTranslation();
    return getProjectText(slug);
};

export default i18n;
