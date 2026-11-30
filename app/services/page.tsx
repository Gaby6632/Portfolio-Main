// import { services } from '@/lib/services';
// import { h1 } from '@/lib/ui';
// import Image from 'next/image'

// export default function Services() {
//   return (
//     <section className="container-x min-h-[70vh] py-16">
//       <h1 className={h1}>Services</h1>
//       <div className="mt-5 grid gap-8">
//         {services.map((s) => (
//           <article key={s.title} className="grid gap-10 rounded-[18px] border border-line bg-surface p-4 md:grid-cols-2">
//             <Image
//               src={s.image}
//               alt={s.title}
//               width={600}
//               height={400}
//               className="order-first h-56 w-full rounded-xl object-cover md:order-0 md:h-full"
//             />
//             <div className="flex flex-col items-start">
//               <h2 className="mb-3 text-3xl font-bold">{s.title}</h2>
//               <h5 className="mb-3 text-1xl font-bold">{s.highlight}</h5>
//               <p className="mb-6 text-muted">{s.description}</p>
//               <p className="mb-6 text-muted">{s.description2}</p>
//               <a
//                 href={s.orderUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-auto self-end rounded-[10px] border-2 border-accent bg-accent px-7 py-2.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-transparent hover:text-accent hover:shadow-lg hover:shadow-accent/25"
//               >
//                 Order
//               </a>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }



import { services } from '@/lib/services';
import { h1 } from '@/lib/ui';
import Image from 'next/image';

export default function Services() {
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
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          0{services.length} Packages Available
        </span>
      </div>

      {/* Tabel Head */}
      <div className="hidden grid-cols-12 gap-5 border-b border-line pb-3 font-mono text-xs uppercase tracking-wider text-muted lg:grid">
        <div className="col-span-1">No.</div>
        <div className="col-span-3">Preview</div>
        <div className="col-span-6">Service & Scope</div>
        <div className="col-span-2 text-right">Action</div>
      </div>

      <div className="divide-y divide-line border-b border-line">
        {services.map((s, index) => (
          <div
            key={s.title}
            className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-surface/40 lg:grid-cols-12 lg:items-center lg:px-2"
          >
            {/* 01. Number */}
            <div className="flex items-center justify-start lg:col-span-1 lg:block">
              <span className="font-mono text-sm font-semibold text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* 02. Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black/5 lg:col-span-3 lg:aspect-[16/10]">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* 03. Title, Highlight & Descriptions */}
            <div className="lg:col-span-6 lg:pl-3 lg:pr-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
                  {s.title}
                </h2>
                {s.highlight && (
                  <span className="hidden text-sm font-semibold text-accent-soft lg:inline-block">
                    {s.highlight}
                  </span>
                )}
              </div>

              {/* Highlight on mobile */}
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

            {/* Order Btn */}
            <div className="flex items-end justify-start pt-4 lg:col-span-2 lg:justify-end lg:self-stretch lg:pt-0">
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
