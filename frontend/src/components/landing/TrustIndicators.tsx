export const TrustIndicators = () => {
  const certifications = [
    {
      title: "GDPR Compliant",
      description: "Полное соответствие требованиям защиты данных",
      icon: "🔒",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "HIPAA Ready",
      description: "Подготовлено для медицинских стандартов конфиденциальности",
      icon: "🏥",
      color: "from-green-500 to-green-600"
    },
    {
      title: "SSL Encrypted",
      description: "256-bit шифрование всех передаваемых данных",
      icon: "🛡️",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "ISO 27001",
      description: "Международные стандарты информационной безопасности",
      icon: "✅",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const securityFeatures = [
    { label: "Шифрование данных", status: "AES-256", icon: "🔐" },
    { label: "Безопасное хранение", status: "Cloudflare", icon: "☁️" },
    { label: "Двухфакторная аутентификация", status: "Включена", icon: "👤" },
    { label: "Регулярные аудиты", status: "Ежемесячно", icon: "📊" },
    { label: "Резервное копирование", status: "24/7", icon: "💾" },
    { label: "Мониторинг угроз", status: "Real-time", icon: "👁️" }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4 text-slate-800 dark:text-slate-200">
            Доверие и безопасность
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
            Ваши данные в безопасности с медицинскими стандартами защиты
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, i) => (
            <div key={i} className="group">
              <div className="text-center p-6 rounded-2xl border border-white/40 bg-white/70 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {cert.icon}
                </div>
                <h3 className="text-lg font-semibold font-sans mb-2 text-slate-800 dark:text-slate-200">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Features */}
        <div className="bg-white/70 dark:bg-slate-800/50 rounded-2xl p-8 backdrop-blur-md border border-white/40 dark:border-slate-700/50 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-sans mb-2 text-slate-800 dark:text-slate-200">
              Система безопасности
            </h3>
            <p className="text-slate-600 dark:text-slate-300 font-sans">
              Многоуровневая защита ваших медицинских данных
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-white/40 dark:border-slate-700/30">
                <div className="text-2xl">{feature.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold font-sans text-slate-800 dark:text-slate-200">
                    {feature.label}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-sans">
                    {feature.status}
                  </div>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Signals */}
        <div className="text-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-full border border-white/40 dark:border-slate-700/50 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-green-700 dark:text-green-300 font-sans">
                99.9% uptime
              </span>
            </div>
            <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
            <div className="flex items-center gap-2">
              <div className="text-lg">🔒</div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-sans">
                Bank-level security
              </span>
            </div>
            <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
            <div className="flex items-center gap-2">
              <div className="text-lg">🇪🇺</div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-sans">
                EU data protection
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400 font-sans max-w-2xl mx-auto">
            Все данные хранятся в соответствии с европейскими стандартами защиты персональных данных.
            Мы никогда не передаём вашу информацию третьим сторонам без вашего согласия.
          </p>
        </div>
      </div>
    </section>
  );
};
