import { services } from "@/data/services";
export function AutomationCases() {
  return (
    <section id="work">
      <div id="services">
        <p className="label">Small business examples</p>
        <h2>What could we automate?</h2>
      </div>
      <div className="grid grid-cols-1 min-[821px]:grid-cols-3 gap-[18px]">
        {services.map((service) => (
          <article key={service.title}>
            <p className="label">{service.category}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
