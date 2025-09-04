export const FAQ = () => {
  const items = [
    {
      q: "Это медицинская диагностика?",
      a: "Нет, это первичный скрининг и лидогенерация.",
    },
    {
      q: "Насколько точен анализ?",
      a: "Используются обученные модели, но окончательное заключение всегда делает врач.",
    },
    {
      q: "Безопасно ли хранить фото?",
      a: "Да, данные шифруются и могут удаляться сразу после анализа.",
    },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold font-sans">
          FAQ
        </h2>
        <div className="mt-8 space-y-4">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              <div className="text-lg font-semibold font-sans">{it.q}</div>
              <div className="mt-1 text-slate-700 dark:text-slate-300 font-sans">{it.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


