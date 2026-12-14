import { I18nProvider } from './i18n/I18nContext';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  return (
    <I18nProvider>
      <LandingPage />
    </I18nProvider>
  );
}
