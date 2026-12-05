/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RatingsSection } from './components/RatingsSection';
import { ServicesOverviewSection } from './components/ServicesOverviewSection';
import { ClientReview, INITIAL_REVIEWS, Language } from './data/content';

const REVIEWS_STORAGE_KEY = 'psd_client_reviews_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('ml');
  const [customReviews, setCustomReviews] = useState<ClientReview[]>(() => {
    try {
      const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddReview = (review: ClientReview) => {
    setCustomReviews((prev) => {
      const next = [review, ...prev].slice(0, 20);
      try {
        window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const allReviews = [...customReviews, ...INITIAL_REVIEWS];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header lang={lang} onGoContact={scrollToContact} />

      <main className="flex-1">
        <HeroSection lang={lang} onChangeLang={setLang} />

        <AboutSection lang={lang} />

        <ServicesOverviewSection lang={lang} />

        <RatingsSection
          lang={lang}
          reviews={allReviews}
          onAddReview={handleAddReview}
        />

        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
