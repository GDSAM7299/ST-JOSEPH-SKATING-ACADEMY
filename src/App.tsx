import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { RouterProvider, useRoute } from './components/router';
import About from './pages/About';
import Basketball from './pages/Basketball';
import Contact from './pages/Contact';
import Coaches from './pages/Coaches';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Programmes from './pages/Programmes';
import Skating from './pages/Skating';
import Store from './pages/Store';

const PAGES: Record<string, () => JSX.Element> = {
  '/': Home,
  '/about': About,
  '/basketball': Basketball,
  '/skating': Skating,
  '/programmes': Programmes,
  '/coaches': Coaches,
  '/gallery': Gallery,
  '/contact': Contact,
  '/store': Store,
};

function Shell() {
  const route = useRoute();
  const Page = route.startsWith('/coaches/') ? Coaches : PAGES[route] ?? Home;
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Header />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
