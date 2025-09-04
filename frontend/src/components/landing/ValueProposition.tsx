export const ValueProposition = () => {
  const benefits = [
    {
      title: "Рост конверсии рекламы",
      description: "в 5–10 раз выше CTR",
      icon: "📈",
      color: "from-green-500 to-green-600",
      progress: 85,
      before: "3%",
      after: "25%"
    },
    {
      title: "Только целевые лиды",
      description: "с конкретной проблемой",
      icon: "🎯",
      color: "from-blue-500 to-blue-600",
      progress: 95,
      before: "30%",
      after: "95%"
    },
    {
      title: "Экономия времени",
      description: "ассистентов клиники",
      icon: "⚡",
      color: "from-purple-500 to-purple-600",
      progress: 80,
      before: "2 часа",
      after: "15 мин"
    },
    {
      title: "Имидж инновационной клиники",
      description: "привлекает больше пациентов",
      icon: "🏆",
      color: "from-orange-500 to-orange-600",
      progress: 90,
      before: "Стандарт",
      after: "Инновации"
    }
  ];

  return (
    <section className="bg-gradient-to-t from-slate-100 to-white dark:from-slate-900/40 dark:to-transparent py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4">
            Ценность для клиники
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Конкретные преимущества внедрения SkinSense AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, i) => (
            <div key={i} className="group">
              <div className="rounded-2xl border border-white/40 bg-white/70 p-6 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 hover:shadow-lg transition-all duration-300 hover:scale-105">
                {/* Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${benefit.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold font-sans text-slate-800 dark:text-slate-200">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-sans">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-sans mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Эффективность</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">{benefit.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${benefit.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${benefit.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Before/After Comparison */}
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <div className="text-center">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-sans mb-1">ДО</div>
                    <div className="text-sm font-semibold text-red-600 dark:text-red-400 font-sans">
                      {benefit.before}
                    </div>
                  </div>
                  <div className="text-2xl text-slate-400">→</div>
                  <div className="text-center">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-sans mb-1">ПОСЛЕ</div>
                    <div className="text-sm font-semibold text-green-600 dark:text-green-400 font-sans">
                      {benefit.after}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ROI Calculator Preview */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 backdrop-blur-md border border-white/40 dark:border-slate-700/50">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-sans mb-2 text-slate-800 dark:text-slate-200">
              Окупаемость инвестиций
            </h3>
            <p className="text-slate-600 dark:text-slate-300 font-sans">
              Средние результаты через 3 месяца использования
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: "Новые пациенты", value: "+150", icon: "👥", color: "from-green-500 to-green-600" },
              { label: "Экономия времени", value: "75%", icon: "⏱️", color: "from-blue-500 to-blue-600" },
              { label: "ROI", value: "320%", icon: "💰", color: "from-purple-500 to-purple-600" }
            ].map((metric, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/60 dark:bg-slate-800/50 backdrop-blur-md border border-white/40 dark:border-slate-700/30">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${metric.color} flex items-center justify-center text-white text-xl mx-auto mb-3`}>
                  {metric.icon}
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-slate-200 font-sans mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-sans">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700 dark:text-green-300 font-sans">
                Полная окупаемость за 2-3 месяца
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


