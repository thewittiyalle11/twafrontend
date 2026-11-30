'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroSlider } from '@/features/home/HeroSlider';
import { CategoryGrid } from '@/features/home/CategoryGrid';
import { ProductCard, ProductScroll } from '@/features/catalog/ProductCard';
import { TestimonialsCarousel } from '@/features/home/TestimonialsCarousel';
import { InstagramShortcut } from '@/features/home/InstagramShortcut';
import { useBanners, useCategories, useProducts, useTestimonials, useSocialSettings } from '@twa/api-client';

export default function HomePage() {
  const bannersQuery = useBanners();
  const categoriesQuery = useCategories();
  const newArrivalsQuery = useProducts({ tag: 'new-arrival', limit: 8 });
  const bestSellersQuery = useProducts({ tag: 'best-seller', limit: 8 });
  const seasonPicksQuery = useProducts({ tag: 'season-top-pick', limit: 6 });
  const testimonialsQuery = useTestimonials();
  const socialQuery = useSocialSettings();

  return (
    <div className="space-y-16 pb-20 md:space-y-24 md:pb-24">
      {bannersQuery.data && <HeroSlider banners={bannersQuery.data} />}

      <section className="bg-brand-50/70 py-14 md:py-20" aria-labelledby="collections-title">
        <div className="container-page space-y-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">
                Made for your every day
              </p>
              <h2 id="collections-title" className="section-title mt-2">
                Shop by category
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-gray-600">
                Thoughtfully picked styles for every part of your wardrobe.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-800 transition hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 md:self-auto"
            >
              View all products
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {categoriesQuery.data ? (
            <CategoryGrid categories={categoriesQuery.data} />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6" aria-hidden="true">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="aspect-[3/4] animate-pulse rounded-lg bg-white/70" />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-page space-y-7" aria-labelledby="new-arrivals-title">
        <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">
              Just landed
            </p>
            <h2 id="new-arrivals-title" className="section-title mt-2">
              Fresh drops for you
            </h2>
          </div>
          <Link
            href="/products?tag=new-arrival"
            className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-800 transition hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 sm:self-auto"
          >
            See all arrivals
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {newArrivalsQuery.data ? (
          <ProductScroll products={newArrivalsQuery.data.data} />
        ) : (
          <div className="h-72 rounded-3xl bg-gray-100" />
        )}
      </section>

      <section className="bg-brand-900 py-14 md:py-16" aria-labelledby="season-picks-title">
        <div className="container-page space-y-7">
          <div className="flex flex-col gap-4 border-b border-white/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-200">
                The season’s edit
              </p>
              <h2 id="season-picks-title" className="section-title mt-2 text-white">
                Pieces to make a moment of
              </h2>
            </div>
            <Link
              href="/products?tag=season-top-pick"
              className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-white transition hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-brand-900 sm:self-auto"
            >
              Explore the edit
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {seasonPicksQuery.data ? (
            <ProductScroll products={seasonPicksQuery.data.data} />
          ) : (
            <div className="flex gap-4 overflow-hidden" aria-hidden="true">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="w-56 flex-shrink-0 md:w-64">
                  <div className="aspect-[3/4] animate-pulse rounded-lg bg-white/10" />
                  <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-white/10" />
                  <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-white/10" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-page space-y-7" aria-labelledby="best-sellers-title">
        <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">
              The favourites
            </p>
            <h2 id="best-sellers-title" className="section-title mt-2">
              Loved by our customers
            </h2>
          </div>
          <Link
            href="/products?tag=best-seller"
            className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-800 transition hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 sm:self-auto"
          >
            Browse best sellers
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {bestSellersQuery.data ? (
          <div className="grid gap-6 md:grid-cols-3">
            {bestSellersQuery.data.data.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} featured />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg border border-gray-100 bg-white"
                aria-hidden="true"
              >
                <div className="aspect-[3/4] animate-pulse bg-gray-100" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-brand-50/70 py-14 md:py-16" aria-labelledby="testimonials-title">
        <div className="container-page space-y-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-700">
              Notes from our community
            </p>
            <h2 id="testimonials-title" className="section-title mt-2">
              What our customers say
            </h2>
          </div>
          {testimonialsQuery.data ? (
            <TestimonialsCarousel testimonials={testimonialsQuery.data} />
          ) : (
            <div className="h-72 rounded-lg bg-white/80" />
          )}
        </div>
      </section>

      {socialQuery.data && <InstagramShortcut social={socialQuery.data} />}
    </div>
  );
}
