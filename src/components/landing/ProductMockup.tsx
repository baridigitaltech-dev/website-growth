export function ProductMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-[#7C3AED]/40 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[20px] border border-white/15 bg-white/[0.04] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
        <div className="grid grid-cols-[5.6rem_1fr] gap-3 sm:grid-cols-[6.5rem_1fr]">
          <div className="device-float overflow-hidden rounded-[22px] border border-[#EDE9FE] bg-[#21153E] text-white shadow-[0_16px_36px_rgba(33,21,62,0.28)]">
            <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-white/20" />
            <div className="px-2.5 pb-3 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#DDD6FE]">Today</p>
              <p className="mt-1 font-display text-sm font-semibold leading-tight">Core task</p>
              <div className="mt-3 space-y-1.5">
                <span className="block h-7 rounded-lg bg-white/10" />
                <span className="block h-7 rounded-lg bg-[#7C3AED]" />
                <span className="block h-7 rounded-lg bg-white/10" />
              </div>
              <span className="mt-3 block rounded-full bg-white py-1.5 text-center text-[10px] font-semibold text-[#21153E]">Continue</span>
            </div>
          </div>
          <div className="overflow-hidden rounded-[16px] border border-[#EDE9FE] bg-white text-[#21153E]">
            <div className="flex items-center gap-1.5 border-b border-[#EDE9FE] bg-[#F5F3FF] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#FCA5A5]" />
              <span className="h-2 w-2 rounded-full bg-[#FDE68A]" />
              <span className="h-2 w-2 rounded-full bg-[#86EFAC]" />
              <span className="ml-2 text-[10px] font-medium text-[#625B73]">Dashboard</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-3">
              {["Users", "Tasks", "Status", "Next"].map((label) => (
                <span key={label} className="rounded-xl bg-[#F5F3FF] px-2 py-2.5">
                  <span className="block text-[10px] font-medium text-[#625B73]">{label}</span>
                  <span className="mt-2 block h-1.5 w-8 rounded-full bg-[#7C3AED]/70" />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_1.4fr] gap-3">
          <div className="rounded-[14px] border border-dashed border-white/25 p-3" aria-hidden="true">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DDD6FE]">Wireframe</p>
            <span className="mt-2 block h-2 w-16 rounded-full bg-white/30" />
            <span className="mt-2 block h-2 w-24 rounded-full bg-white/15" />
            <span className="mt-2 block h-6 rounded-md border border-white/20" />
          </div>
          <ol className="grid grid-cols-3 gap-1.5" aria-label="Idea to launch">
            {["Idea", "Build", "Launch"].map((step, index) => (
              <li key={step} className="rounded-xl bg-white/10 px-2 py-2 text-center">
                <span className="block text-[10px] font-semibold text-[#C4B5FD]">0{index + 1}</span>
                <span className="mt-0.5 block text-[11px] font-semibold text-white">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative concept. Not a client product and not a result.
      </figcaption>
    </figure>
  );
}
