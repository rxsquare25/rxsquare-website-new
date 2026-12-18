export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading page content">
      {/* Diagonal White & Warm Cream Hero Skeleton */}
      <section className="bg-hero-diagonal pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5 animate-pulse">
            <div className="h-3.5 w-36 rounded-full bg-gold/25" />
            <div className="h-12 w-3/4 rounded-2xl bg-navy/10" />
            <div className="h-12 w-1/2 rounded-2xl bg-gold/25" />
            <div className="h-5 w-5/6 rounded-xl bg-navy/5" />
            <div className="flex gap-4 pt-3">
              <div className="h-12 w-36 rounded-full bg-gold/30" />
              <div className="h-12 w-40 rounded-full bg-navy/10" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 rounded-3xl bg-white border border-navy/10 shadow-lg animate-pulse" />
          </div>
        </div>
      </section>

      {/* Content Cards Skeleton */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-x space-y-8">
          <div className="space-y-3 max-w-xl mx-auto animate-pulse">
            <div className="h-3 w-24 mx-auto rounded-full bg-gold/25" />
            <div className="h-9 w-80 mx-auto rounded-xl bg-navy/10" />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="glass rounded-2xl p-6 space-y-4 animate-pulse"
              >
                <div className="h-11 w-11 rounded-xl bg-gold/20" />
                <div className="h-6 w-2/3 rounded-lg bg-navy/10" />
                <div className="h-4 w-full rounded bg-navy/5" />
                <div className="h-4 w-4/5 rounded bg-navy/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
