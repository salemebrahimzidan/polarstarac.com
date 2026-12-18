import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { posts } from '../content/posts.ts';
import { projectCategories, projects, serviceAreas, showcase } from '../content/projects.ts';
import { services } from '../content/services.ts';
import { about, aboutTimeline, company, copperPoints, copperSpecs, extraServices, faqPageItems, homeFaqs, partners, privacySections, qualitySpecs, stats, termsSections, values, warranties, workSteps, } from '../content/site.ts';
import { copy } from './dictionary.ts';
import { areaEn, projectCategoriesEn, projectDetailEn, projectNameEn, serviceAreasEn, showcaseEn } from './projects.en.ts';
import { servicesEn } from './services.en.ts';
import { aboutEn, aboutTimelineEn, companyEn, copperPointsEn, copperSpecsEn, extraServicesEn, faqPageItemsEn, homeFaqsEn, partnersEn, privacySectionsEn, qualitySpecsEn, statsEn, termsSectionsEn, valuesEn, warrantiesEn, workStepsEn, } from './site.en.ts';
import { postsEn } from './posts.en.ts';
const PreferencesContext = createContext(null);
function applyLocale(locale) {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('polarstar-locale', locale);
}
function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('polarstar-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
        meta.setAttribute('content', theme === 'dark' ? '#07111c' : '#0a192f');
}
export function PreferencesProvider({ children }) {
    const [locale, setLocale] = useState('ar');
    const [theme, setTheme] = useState('light');
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const savedLocale = localStorage.getItem('polarstar-locale');
        const savedTheme = localStorage.getItem('polarstar-theme');
        if (savedLocale === 'en' || savedLocale === 'ar')
            setLocale(savedLocale);
        if (savedTheme === 'dark' || savedTheme === 'light')
            setTheme(savedTheme);
        setReady(true);
    }, []);
    useEffect(() => {
        if (!ready)
            return;
        applyLocale(locale);
        applyTheme(theme);
    }, [locale, theme, ready]);
    const value = useMemo(() => ({
        locale,
        theme,
        setLocale,
        setTheme,
        toggleLocale: () => setLocale((current) => (current === 'ar' ? 'en' : 'ar')),
        toggleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
    }), [locale, theme]);
    return _jsx(PreferencesContext.Provider, { value: value, children: children });
}
export function usePreferences() {
    const value = useContext(PreferencesContext);
    if (!value)
        throw new Error('usePreferences must be used within PreferencesProvider');
    return value;
}
export function useCopy() {
    const { locale } = usePreferences();
    return copy[locale];
}
export function useLocalized() {
    const { locale } = usePreferences();
    return useMemo(() => {
        if (locale === 'ar') {
            return {
                company,
                stats,
                homeFaqs,
                faqPageItems,
                qualitySpecs,
                copperPoints,
                copperSpecs,
                warranties,
                extraServices,
                workSteps,
                aboutTimeline,
                values,
                about,
                privacySections,
                termsSections,
                partners,
                services,
                posts,
                projects,
                projectCategories,
                showcase,
                serviceAreas,
            };
        }
        return {
            company: { ...company, ...companyEn },
            stats: statsEn,
            homeFaqs: homeFaqsEn,
            faqPageItems: faqPageItemsEn,
            qualitySpecs: qualitySpecsEn,
            copperPoints: copperPointsEn,
            copperSpecs: copperSpecsEn,
            warranties: warrantiesEn,
            extraServices: extraServices.map((item, index) => ({ ...item, ...extraServicesEn[index] })),
            workSteps: workStepsEn,
            aboutTimeline: aboutTimelineEn,
            values: valuesEn,
            about: aboutEn,
            privacySections: privacySectionsEn,
            termsSections: termsSectionsEn,
            partners: partners.map((item, index) => ({ ...item, ...partnersEn[index] })),
            services: services.map((service) => ({ ...service, ...servicesEn[service.slug] })),
            posts: posts.map((post) => ({ ...post, ...postsEn[post.slug] })),
            projects: projects.map((project) => {
                const detail = project.slug === 'makkah-wali-alahd-9' ? projectDetailEn : null;
                return {
                    ...project,
                    name: projectNameEn[project.name] ?? project.name,
                    area: areaEn[project.area] ?? project.area,
                    summary: detail?.summary ?? project.summary,
                    facts: detail?.facts ?? project.facts,
                    sections: detail?.sections ?? project.sections,
                };
            }),
            projectCategories: projectCategoriesEn,
            showcase: showcase.map((item, index) => ({ ...item, ...showcaseEn[index] })),
            serviceAreas: serviceAreas.map((area, index) => ({
                ...serviceAreasEn[index],
                items: area.items.map((item) => projectNameEn[item] ?? item),
            })),
        };
    }, [locale]);
}
