'use client';

import { Suspense } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FAQList from '../components/FAQList';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useFAQs } from '../hooks/useFAQs';

export default function Home() {
  const { faqs, loading, error, errorDetails } = useFAQs();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-24 md:pt-32 pb-8 md:pb-12">
        <div className="container mx-auto px-4 md:px-6">
          {/* Renderizado condicional basado en el estado de carga */}
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} details={errorDetails} />
          ) : (
            <FAQList faqs={faqs} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
