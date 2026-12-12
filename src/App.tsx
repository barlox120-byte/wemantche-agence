import { I18nProvider } from './i18n/I18nContext';
import { ThemeProvider } from './lib/ThemeContext';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <LandingPage />
      </I18nProvider>
    </ThemeProvider>
  );
}
