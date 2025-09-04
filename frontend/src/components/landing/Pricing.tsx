export const Pricing = () => {
  const items = [
    { label: "Абонентская плата", value: "от 500 €/мес." },
    { label: "Pay‑per‑lead", value: "5–15 € за контакт" },
    { label: "White‑label", value: "брендирование под вашу клинику" },
  ];

  return (
    <section className="bg-gradient-to-b from-transparent to-slate-100 dark:to-slate-900/40 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold font-sans">
          Стоимость и модель
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-white/40 bg-white/70 p-6 text-center shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              <div className="text-sm text-slate-500 dark:text-slate-400 font-sans">{it.label}</div>
              <div className="mt-2 text-xl font-semibold font-sans">{it.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


