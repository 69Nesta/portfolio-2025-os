import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useMediaQuery } from 'react-responsive';

import '#/i18n/index.ts'
import { initGlass } from '#/desktop/glass.ts'

import '@css/reset.css'
import '@css/global.scss'
// import '@css/cursors.scss'

import MacOS from './App.tsx'
import MobileView from './mobile.tsx';

// eslint-disable-next-line react-refresh/only-export-components
const AppSelector = () => {
    const isSmallScreen = useMediaQuery({ maxWidth: 840 });

    return isSmallScreen ? <MobileView /> : <MacOS />;
};


initGlass();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppSelector />
    </StrictMode>
);

