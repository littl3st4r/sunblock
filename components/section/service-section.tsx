import React from "react";
import { SERVICES } from "@/lib/content";

const ServiceSection = () => {
  return (
    <section
      className="wrap grid gap-10 py-24 md:py-36 lg:grid-cols-[1fr_1.6fr] lg:gap-20"
      id="services"
    >
      <div className="self-start lg:sticky lg:top-28">
        <h2 className="display text-[clamp(2.6rem,5.4vw,4.75rem)]">
          {SERVICES.title}
        </h2>
        <p className="mt-4 max-w-[34ch] leading-relaxed text-soft">
          {SERVICES.text}
        </p>
      </div>
      <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {SERVICES.items.map((service) => (
          <div key={service.title}>
            <dt className="text-xl font-medium leading-snug">
              {service.title}
            </dt>
            <dd className="mt-2 leading-relaxed text-soft">
              {service.description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ServiceSection;
