import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'FazGrana — Educação financeira para jovens',
    template: '%s | FazGrana',
  },
  description:
    'Aprenda a investir, poupar e gerir seu dinheiro de forma inteligente. Guia educacional para jovens de 16 a 25 anos.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
