import { projectDetails } from "@/constants/project-details";
import { TRUST_ITEMS } from "../constants";

function ReadyCTA() {
  const { whatsApp } = projectDetails;
  return (
    <div>
      <section className="border-t border-ring/10 px-6 py-16 lg:px-10 mt-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-3">
          {TRUST_ITEMS.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E]">
                <Icon className="h-4.5 w-4.5 text-[#F6F2E9]" strokeWidth={2} />
              </span>
              <div>
                <p>{label}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#16241C]/65">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-4 pb-24 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-lg bg-[#0F3D2E] px-8 py-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="section-title text-primary-foreground">
              Need something specific ?
            </h2>
            <p className="mt-2 text-sm text-[#F6F2E9]/70 sm:text-base">
              Message us and we'll check what's in stock before you visit.
            </p>
          </div>
          <a
            href={`https://wa.me/${whatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#F6F2E9] px-6 py-3 text-sm font-medium text-[#0F3D2E] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9]"
          >
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

export default ReadyCTA;
