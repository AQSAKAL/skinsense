export const Scenario = () => {
  const scenarioSteps = [
    {
      actor: "Анна",
      action: "видит рекламу",
      message: "Загрузите фото кожи для анализа",
      time: "Рекламный баннер",
      color: "from-blue-500 to-blue-600"
    },
    {
      actor: "Анна",
      action: "загружает фото",
      message: "Привет! У меня появились высыпания на щеке",
      time: "Мгновенно",
      color: "from-purple-500 to-purple-600"
    },
    {
      actor: "AI",
      action: "анализирует",
      message: "Есть признаки акне. Рекомендую консультацию косметолога",
      time: "~5 сек",
      color: "from-green-500 to-green-600"
    },
    {
      actor: "Анна",
      action: "записывается",
      message: "Хорошо, хочу записаться на ближайшее время",
      time: "1 клик",
      color: "from-orange-500 to-orange-600"
    },
    {
      actor: "Клиника",
      action: "связывается",
      message: "Здравствуйте Анна! Мы можем принять вас завтра в 14:00",
      time: "~15 мин",
      color: "from-pink-500 to-pink-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-900/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4">
            Пример сценария
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Полный путь пациентки от рекламы до записи на приём
          </p>
        </div>

        {/* Interactive Scenario Flow */}
        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 via-purple-500 via-green-500 via-orange-500 to-pink-500 rounded-full"></div>

          <div className="space-y-6 lg:space-y-8">
            {scenarioSteps.map((step, i) => (
              <div key={i} className={`relative flex items-center gap-6 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className={`hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r ${step.color} shadow-lg z-10`}></div>

                {/* Actor Avatar */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {step.actor === "AI" ? "🤖" : step.actor === "Клиника" ? "🏥" : "👩"}
                </div>

                {/* Message Bubble */}
                <div className={`flex-1 max-w-lg ${i % 2 === 1 ? 'lg:ml-auto lg:mr-12' : 'lg:mr-auto lg:ml-12'}`}>
                  <div className="rounded-2xl border border-white/40 bg-white/70 p-4 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 font-sans">
                        {step.actor}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                        {step.time}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-2">
                      {step.message}
                    </p>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                      {step.action}
                    </div>
                  </div>
                </div>

                {/* Step Number for Mobile */}
                <div className="lg:hidden flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Metrics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Время до ответа", value: "< 5 сек", icon: "⚡" },
            { label: "Конверсия в лиды", value: "15-25%", icon: "📈" },
            { label: "Стоимость лида", value: "5-15 €", icon: "💰" },
            { label: "Удовлетворённость", value: "95%", icon: "😊" }
          ].map((metric, i) => (
            <div key={i} className="text-center p-4 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md dark:border-white/10 dark:bg-white/5 shadow-sm">
              <div className="text-2xl mb-2">{metric.icon}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-sans mb-1">{metric.label}</div>
              <div className="text-lg font-bold text-slate-800 dark:text-slate-200 font-sans">{metric.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


