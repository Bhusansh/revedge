import { Boxes, ShieldCheck, Store, Truck } from "lucide-react";
import { ServiceItem, SERVICES_LIST } from "@/data/home";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";

const SERVICE_ICONS: Record<ServiceItem["iconKey"], typeof Store> = {
  store: Store,
  wholesale: Boxes,
  guidance: ShieldCheck,
  shipping: Truck,
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-black border-b border-neutral-800 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
            What We Do
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Services
          </h2>
        </FadeIn>

        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES_LIST.map((service) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <StaggerItem key={service.id} className="h-full">
                <div className="flex h-full flex-col border border-neutral-800 bg-black p-6">
                  <Icon className="h-7 w-7 stroke-[1.5] text-white" />
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white">
                    {service.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
