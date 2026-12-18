export function WebsiteMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="relative pb-20 sm:pb-16">
        <div className="absolute -right-4 top-8 h-32 w-32 rounded-full bg-[#2563EB]/30 blur-3xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[20px] border border-white/20 bg-white text-[#0F172A] shadow-[0_28px_70px_rgba(0,0,0,0.32)]">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FDE68A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]" />
            <span className="ml-3 flex h-7 flex-1 items-center rounded-full bg-white px-3 text-[11px] text-[#64748B] ring-1 ring-[#E2E8F0]">
              yourbusiness.com
            </span>
          </div>
          <div className="bg-gradient-to-b from-[#EFF6FF] via-white to-white px-5 pb-5 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold">Your business</span>
              <span className="hidden gap-3 text-[11px] font-medium text-[#64748B] sm:flex">
                <span>Services</span>
                <span>Work</span>
                <span>Contact</span>
              </span>
            </div>
            <p className="mt-6 max-w-[16rem] font-display text-[1.65rem] font-semibold leading-[1.15] tracking-tight">
              A clear offer. One next step.
            </p>
            <p className="mt-3 max-w-[14rem] text-xs leading-5 text-[#475569]">
              What you do, who it is for, and how to enquire — visible without scrolling for long.
            </p>
            <span className="mt-4 inline-flex rounded-full bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white">Enquire</span>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {["Offer", "Proof", "Next step"].map((label) => (
                <span key={label} className="rounded-xl bg-white px-2 py-3 text-center text-[11px] font-semibold text-[#0F172A] shadow-sm">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="device-float absolute bottom-0 right-1 w-[9.25rem] overflow-hidden rounded-[26px] border border-white/25 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.32)] sm:right-0">
          <div className="bg-[#0F172A] px-3 pb-2 pt-2.5">
            <span className="mx-auto block h-1 w-10 rounded-full bg-white/35" />
          </div>
          <div className="bg-gradient-to-b from-[#EFF6FF] to-white p-3">
            <span className="block font-display text-[11px] font-semibold">Your business</span>
            <p className="mt-2 font-display text-sm font-semibold leading-tight">Same path on a phone</p>
            <span className="mt-3 block h-7 rounded-full bg-[#2563EB]" />
            <span className="mt-2 block h-9 rounded-lg bg-[#F8FAFC] ring-1 ring-[#E2E8F0]" />
          </div>
        </div>
      </div>
      <figcaption className="text-xs leading-5 text-[#CBD5E1]">
        Illustrative concept. Not a client website and not a result.
      </figcaption>
    </figure>
  );
}
