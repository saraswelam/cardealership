import { Navigate, useParams } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import { siteContent } from './data/content.js';

export default function App() {
  const { locale = 'en' } = useParams();

  if (!siteContent[locale]) {
    return <Navigate to="/en" replace />;
  }

  return <HomePage locale={locale} content={siteContent[locale]} />;
}
