export const Problem = () => {
  const problems = [
    {
      title: "Слабая конверсия",
      description: "Обычные баннеры и формы захвата работают слабо",
      icon: "📉",
      color: "from-red-500 to-red-600",
      stat: "2-5%"
    },
    {
      title: "Отсутствие доверия",
      description: "Пользователи не оставляют контакты, потому что не видят мгновенной пользы",
      icon: "🤔",
      color: "from-orange-500 to-orange-600",
      stat: "15%"
    },
    {
      title: "Длительный процесс",
      description: "От рекламы до записи проходит слишком много времени",
      icon: "⏰",
      color: "from-yellow-500 to-yellow-600",
      stat: "7 дней"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-900/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-sans mb-4">
            Проблема
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Почему традиционные методы привлечения пациентов не работают
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, i) => (
            <div key={i} className="relative">
              {/* Problem Card */}
              <div className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6 shadow-sm backdrop-blur-md hover:shadow-md transition-shadow duration-300">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${problem.color} flex items-center justify-center text-white text-xl mb-4 shadow-lg`}>
                  {problem.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold font-sans mb-3 text-slate-800 dark:text-slate-200">
                  {problem.title}
                </h3>
                <p className="text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-4">
                  {problem.description}
                </p>

                {/* Statistic */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-sans">
                    Текущий показатель
                  </span>
                  <span className="text-lg font-bold text-red-600 dark:text-red-400 font-sans">
                    {problem.stat}
                  </span>
                </div>
              </div>

              {/* Warning Indicator */}
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                !
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="bg-white/70 dark:bg-slate-800/50 rounded-2xl p-8 backdrop-blur-md border border-white/40 dark:border-slate-700/50">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-sans mb-2 text-slate-800 dark:text-slate-200">
              Традиционный подход vs SkinSense AI
            </h3>
            <p className="text-slate-600 dark:text-slate-300 font-sans">
              Сравнение эффективности методов привлечения пациентов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional Method */}
            <div className="text-center p-6 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="text-3xl mb-4">📋</div>
              <h4 className="text-lg font-semibold font-sans mb-2 text-slate-800 dark:text-slate-200">
                Традиционный подход
              </h4>
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-sans">
                <div>❌ Формы захвата: 2-5% конверсии</div>
                <div>❌ Длительный процесс: 7 дней</div>
                <div>❌ Низкое доверие: много отказов</div>
                <div>❌ Высокая стоимость лида</div>
              </div>
            </div>

            {/* SkinSense Method */}
            <div className="text-center p-6 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="text-3xl mb-4">🚀</div>
              <h4 className="text-lg font-semibold font-sans mb-2 text-slate-800 dark:text-slate-200">
                SkinSense AI
              </h4>
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-sans">
                <div>✅ AI-анализ: мгновенный ответ</div>
                <div>✅ Персонализация: точные рекомендации</div>
                <div>✅ Высокое доверие: медицинский подход</div>
                <div>✅ Низкая стоимость лида</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


