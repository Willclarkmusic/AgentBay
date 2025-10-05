import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 overflow-visible">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;