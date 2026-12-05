'use client';

import { useState } from 'react';
import { services, type Currency } from '@/lib/services';
import { h1 } from '@/lib/ui';
import Image from 'next/image';

const currencyLocales: Record<Currency, string> = {
  GBP: 'en-GB',
  USD: 'en-US',
  EUR: 'de-DE',
  RON: 'ro-RO',
};

function formatPrice(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currencyLocales[currency], {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function Services() {
  const [currency, setCurrency] = useState<Currency>('GBP');

  return (
    <section className="container-x min-h-[70vh] py-12 sm:py-16 lg:py-20">
      {/* Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 sm:mb-12 md:flex-row md:items-end">
        <div>
          <h1 className={h1}>Services</h1>
          <p className="mt-3 max-w-xl text-base text-muted sm:text-lg">
            Fixed-price packages built for speed, clarity, and zero surprises.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center md:ml-auto">
          <label
            htmlFor="services-currency"
            className="font-mono text-xs uppercase tracking-widest text-muted"
          >
            Prices in
          </label>
          <select
            id="services-currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value as Currency)}
            className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-black outline-none focus:border-accent"
          >
            <option value="GBP">£ GBP</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
            <option value="RON">RON — Romanian leu</option>
          </select>
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          0{services.length} Packages Available
        </span>
      </div>

      {/* Table Head */}
      <div className="hidden grid-cols-12 gap-5 border-b border-line pb-3 font-mono text-xs uppercase tracking-wider text-muted lg:grid">
        <div className="col-span-1">No.</div>
        <div className="col-span-3">Preview</div>
        <div className="col-span-6">Service &amp; Scope</div>
        <div className="col-span-2 text-right">Action</div>
      </div>

      <div className="divide-y divide-line border-b border-line">
        {services.map((s, index) => (
          <div
            key={s.title}
            className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-surface/40 lg:grid-cols-12 lg:items-center lg:px-2"
          >
            {/* Number */}
            <div className="flex items-center justify-start lg:col-span-1 lg:block">
              <span className="font-mono text-sm font-semibold text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black/5 lg:col-span-3 lg:aspect-[16/10]">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Title, Highlight & Descriptions */}
            <div className="lg:col-span-6 lg:pl-3 lg:pr-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className='text-2xl font-bold tracking-tight text-accent sm:text-3xl'>
                  {s.titlehighlight}
                </h2>
                <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
                  {s.title}
                </h2>
                {s.highlight && (
                  <span className="hidden text-sm font-semibold text-accent-soft lg:inline-block">
                    {s.highlight}
                  </span>
                )}
              </div>

              {s.highlight && (
                <p className="mt-1 text-xs font-semibold text-accent-soft lg:hidden">
                  {s.highlight}
                </p>
              )}

              <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted sm:text-base">
                <p>{s.description}</p>
                {s.description2 && <p>{s.description2}</p>}
              </div>
            </div>

            {/* Price and Order button */}
            <div className="flex flex-col items-start justify-center gap-3 pt-4 lg:col-span-2 lg:items-end lg:self-stretch lg:pt-0">
              <p className="text-xl font-bold tracking-tight text-accent">
                {formatPrice(s.prices[currency], currency)}
                {s.priceSuffix && (
                  <span className="ml-1 text-sm font-normal text-muted">
                    {s.priceSuffix}
                  </span>
                )}
              </p>

              <a
                href={s.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-accent bg-accent px-15 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-transparent hover:text-accent sm:w-auto"
              >
                <span>Order</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
