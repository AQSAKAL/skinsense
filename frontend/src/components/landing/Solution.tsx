export const Solution = () => {
  const steps = [
    {
      title: "Пациент видит баннер",
      text: "«Загрузите фото кожи».",
      icon: "👀",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "AI-ассистент анализирует",
      text: "Даёт комментарий и рекомендует специалиста.",
      icon: "🧠",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Запись и контакт",
      text: "Пациент оставляет контакт и попадает к ассистенту клиники.",
      icon: "📱",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4">
            Как это работает
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Простой процесс от первого контакта до записи на приём
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:gap-12 md:grid-cols-3 relative">
            {steps.map((s, i) => (
              <div key={i} className="relative">
                {/* Timeline Dot */}
                <div className={`hidden md:flex absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r ${s.color} items-center justify-center text-white text-xl shadow-lg z-10`}>
                  {s.icon}
                </div>

                {/* Step Card */}
                <div className="rounded-2xl border border-white/30 bg-white/60 p-6 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 hover:shadow-lg transition-shadow duration-300 md:mt-8">
                  {/* Mobile Icon */}
                  <div className={`md:hidden w-12 h-12 rounded-full bg-gradient-to-r ${s.color} flex items-center justify-center text-white text-xl mb-4 mx-auto`}>
                    {s.icon}
                  </div>

                  <div className="text-center md:text-left">
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-sans mb-2">
                      Шаг {i + 1}
                    </div>
                    <div className="text-xl font-semibold font-sans mb-3">{s.title}</div>
                    <p className="text-slate-700 dark:text-slate-300 font-sans leading-relaxed">{s.text}</p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="mt-4 flex justify-center md:justify-start">
                    <div className="flex space-x-1">
                      {steps.map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            idx <= i
                              ? `bg-gradient-to-r ${s.color}`
                              : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


