const SiteShell = () => (
  <div className="min-h-screen bg-gradient-to-b from-brand to-brand-subtle text-white">
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-20">
      <p className="text-sm uppercase tracking-[0.4em] text-slate-300">piely.io</p>
      <h1 className="text-4xl font-semibold sm:text-6xl">
        A founder co-pilot built for resilient product teams.
      </h1>
      <p className="text-lg text-slate-200">
        This placeholder shell keeps the repo bootstrapped while the AI onboarding flow,
        Supabase persistence, and Prisma-backed execution layers come online.
      </p>
      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          className="rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20"
        >
          Launch dev server
        </button>
        <button
          type="button"
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
        >
          Read the docs
        </button>
      </div>
    </div>
  </div>
);

export default SiteShell;
