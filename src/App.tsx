/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-wood-300 selection:text-wood-900">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mau-cua" element={<CatalogPage />} />
          <Route path="/kien-thuc" element={<ArticlesPage />} />
          <Route path="/gioi-thieu" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
