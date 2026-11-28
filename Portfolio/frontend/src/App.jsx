import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { ContentProvider } from './content/ContentProvider';
import { PreviewBanner } from './content/PreviewBanner';
import { FloatingWhatsApp } from './components/whatsapp/FloatingWhatsApp';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import './App.css';

// The dashboard is its own chunk: public visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'));
// Case studies load on demand, so the listing pages stay light.
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const PageFallback = () => <div className="min-h-screen bg-[#05070a]" />;

const PublicSite = ({ children }) => (
  <ContentProvider>
    {children}
    <FloatingWhatsApp />
    <PreviewBanner />
  </ContentProvider>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicSite><Home /></PublicSite>} />
        <Route path="/about" element={<PublicSite><About /></PublicSite>} />
        <Route path="/contact" element={<PublicSite><Contact /></PublicSite>} />
        <Route path="/projects" element={<PublicSite><Projects /></PublicSite>} />
        <Route path="/work/:slug" element={<PublicSite><Suspense fallback={<PageFallback />}><CaseStudy /></Suspense></PublicSite>} />
        <Route
          path="/admin/*"
          element={<Suspense fallback={<PageFallback />}><AdminApp /></Suspense>}
        />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
