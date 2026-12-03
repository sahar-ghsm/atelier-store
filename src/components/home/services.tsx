import { services } from "@/lib/catalog";

export function Services() {
  return (
    <section aria-label="Client services" className="shell py-section">
      <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.title} className="border-r border-b border-line px-6 py-10 text-center">
            <h3 className="label font-medium">{s.title}</h3>
            <p className="mt-3 text-sm text-mute">{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
