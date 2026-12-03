import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { useMediaQuery } from 'react-responsive';

import '#/i18n/index.ts'
import { initGlass } from '#/desktop/glass.ts'

import '@css/reset.css'
import '@css/global.scss'
// import '@css/cursors.scss'

// Each device only downloads its own view (the desktop one pulls in GSAP, the mobile one doesn't)
const MacOS = lazy(() => import('./App.tsx'));
const MobileView = lazy(() => import('./mobile.tsx'));

// eslint-disable-next-line react-refresh/only-export-components
const AppSelector = () => {
    const isSmallScreen = useMediaQuery({ maxWidth: 840 });

    return <Suspense fallback={null}>{isSmallScreen ? <MobileView /> : <MacOS />}</Suspense>;
};


initGlass();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppSelector />
    </StrictMode>
);

