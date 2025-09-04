import { GlassButton } from "@/components/ui/glass-button";

export const CTA = () => {
  const benefits = [
    "Персонализированная демонстрация",
    "Анализ ваших текущих показателей",
    "Рекомендации по внедрению",
    "Техническая поддержка 24/7"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4 text-slate-800 dark:text-slate-200">
            Готовы преобразить свою клинику?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Оставьте контакты и получите персонализированную демонстрацию SkinSense AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold font-sans text-slate-800 dark:text-slate-200 mb-6">
              Что вы получите:
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/60 dark:bg-slate-800/50 backdrop-blur-md border border-white/40 dark:border-slate-700/30">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-sans">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="mt-8 p-6 bg-white/70 dark:bg-slate-800/60 rounded-2xl backdrop-blur-md border border-white/40 dark:border-slate-700/40">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
                  🏆
                </div>
                <div>
                  <div className="text-sm font-semibold font-sans text-slate-800 dark:text-slate-200">
                    Более 500 клиник уже выбрали нас
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-sans">
                    Средний рост конверсии: +280%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { value: "4.9/5", label: "Оценка клиентов" },
                  { value: "< 5 сек", label: "Время ответа" },
                  { value: "99.9%", label: "Uptime" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-lg font-bold text-slate-800 dark:text-slate-200 font-sans">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-sans">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:ml-auto lg:max-w-lg">
            <div className="rounded-3xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/10">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold font-sans text-slate-800 dark:text-slate-200 mb-2">
                  Запросить персональное демо
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-sans">
                  Мы свяжемся с вами в течение 1 часа
                </p>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className="rounded-lg border border-white/40 bg-white/90 px-4 py-3 text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-400 transition-colors dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                    placeholder="Имя"
                  />
                  <input
                    className="rounded-lg border border-white/40 bg-white/90 px-4 py-3 text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-400 transition-colors dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                    placeholder="Должность"
                  />
                </div>
                <input
                  className="w-full rounded-lg border border-white/40 bg-white/90 px-4 py-3 text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-400 transition-colors dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                  placeholder="Email"
                  type="email"
                />
                <input
                  className="w-full rounded-lg border border-white/40 bg-white/90 px-4 py-3 text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-400 transition-colors dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                  placeholder="Название клиники"
                />
                <GlassButton className="w-full" size="lg">
                  <span className="flex items-center justify-center gap-2">
                    📧 Запросить демо
                  </span>
                </GlassButton>
              </form>

              <div className="mt-6 text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  Нажимая кнопку, вы соглашаетесь с нашей{' '}
                  <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                    политикой конфиденциальности
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Urgency indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-100 dark:bg-orange-900/30 rounded-full border border-orange-200 dark:border-orange-800">
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-orange-700 dark:text-orange-300 font-sans">
              🔥 Ограниченное предложение: бесплатный месяц использования
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};


