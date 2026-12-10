import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { Footer } from './components/Footer.tsx';
import { Navbar } from './components/Navbar.tsx';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { AdminLoginPage } from './pages/AdminLoginPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages.tsx';
import { PortfolioPage } from './pages/PortfolioPage.tsx';
import { QuotePage } from './pages/QuotePage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';

function AppShell() {
  const { route, loading } = useApp();

  if (route === '/admin/login') {
    return <AdminLoginPage />;
  }

  if (route === '/admin') {
    return <AdminDashboardPage />;
  }

  let page = <HomePage />;
  if (route === '/about') {
    page = <AboutPage />;
  } else if (route === '/services') {
    page = <ServicesPage />;
  } else if (route.startsWith('/services/')) {
    const slug = route.replace('/services/', '').split('/')[0];
    page = <ServicesPage categorySlug={slug} />;
  } else if (route === '/portfolio') {
    page = <PortfolioPage />;
  } else if (route === '/quote') {
    page = <QuotePage />;
  } else if (route === '/contact') {
    page = <ContactPage />;
  } else if (route === '/privacy-policy') {
    page = <PrivacyPolicyPage />;
  } else if (route === '/terms-and-conditions') {
    page = <TermsPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#17201C]">
      <Navbar />
      <main className="flex-1">
        {loading ? (
          <div className="max-w-7xl mx-auto px-6 py-24 text-center text-sm text-[#6B7280]">
            FAHMI GRAPHICS &amp; DESIGNER...
          </div>
        ) : (
          page
        )}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
