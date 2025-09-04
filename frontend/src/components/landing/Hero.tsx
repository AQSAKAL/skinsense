import Image from "next/image";
import { GlassButton } from "@/components/ui/glass-button";

export const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-200 via-slate-300 to-slate-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900" />

      {/* soft spotlight */}
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(1200px_600px_at_60%_40%,rgba(255,255,255,0.65),transparent_60%)] dark:[background:radial-gradient(1200px_600px_at_60%_40%,rgba(255,255,255,0.12),transparent_60%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {/* top nav */}
        <div className="flex items-center justify-between py-4 sm:py-6">
          <div className="text-lg sm:text-xl font-semibold">SkinSense</div>
          <div className="hidden gap-4 sm:gap-8 text-xs sm:text-sm text-slate-700 dark:text-slate-300 md:flex font-sans">
            <span>Продукт</span>
            <span className="hidden lg:inline">Кейсы</span>
            <span>Цены</span>
            <span>FAQ</span>
          </div>
          <GlassButton size="sm">Войти</GlassButton>
        </div>

        {/* headline */}
        <div className="mt-4 sm:mt-8 grid flex-1 grid-cols-1 items-center gap-8 sm:gap-12 md:mt-16 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h1 className="mt-4 sm:mt-8 text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight md:text-4xl lg:text-5xl font-sans">
              Больше пациентов из онлайн-рекламы с помощью AI-ассистента
            </h1>

            <p className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-6 sm:leading-7 text-slate-700 dark:text-slate-300 font-sans">
              Пациенты загружают фото кожи, получают первичный анализ и сразу записываются к врачу вашей клиники.
            </p>

            <div className="mt-6 sm:mt-10">
              <GlassButton size="lg">Получить демо</GlassButton>
            </div>
          </div>

          <div className="relative flex h-[400px] sm:h-[450px] lg:h-[520px] items-center justify-center order-1 lg:order-2">
            <div className="absolute inset-0 rounded-3xl border border-white/40 bg-white/40 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/10" />
            <div className="relative z-10 flex h-full w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-[520px] lg:h-[460px] flex-col gap-2 sm:gap-3 overflow-hidden rounded-2xl p-3 sm:p-4">
              <div className="mx-auto mb-2 text-xs text-slate-600 dark:text-slate-300 font-sans">Диалог с ассистентом</div>
              <div className="flex-1 space-y-2 sm:space-y-3 overflow-auto px-1">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-indigo-600 text-white text-xs sm:text-sm font-sans">AI</div>
                  <div className="max-w-[75%] sm:max-w-[70%] rounded-2xl bg-white/80 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-800 shadow-sm backdrop-blur-md dark:bg-white/10 dark:text-slate-100 font-sans">
                    Привет! Я SkinSense. Пожалуйста, загрузите фото участка кожи, который вас беспокоит.
                  </div>
                </div>
                <div className="flex items-start justify-end gap-2 sm:gap-3">
                  <div className="max-w-[75%] sm:max-w-[70%] space-y-1 sm:space-y-2">
                    <div className="rounded-2xl bg-slate-900/80 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm leading-5 sm:leading-6 text-white shadow-sm backdrop-blur-md dark:bg-slate-800/80 font-sans">
                      Здравствуйте! Появились красные высыпания на щеке. Отправляю фото.
                    </div>
                    <div className="rounded-2xl bg-slate-900/80 p-2 sm:p-3 shadow-sm backdrop-blur-md dark:bg-slate-800/80 max-w-[100px] sm:max-w-[120px]">
                      <Image src="/image2.jpeg" alt="user skin photo" width={75} height={56} className="rounded-lg w-full h-auto object-cover" />
                    </div>
                  </div>
                  <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-slate-800 text-white text-xs sm:text-sm font-sans">Вы</div>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-indigo-600 text-white text-xs sm:text-sm font-sans">AI</div>
                  <div className="max-w-[75%] sm:max-w-[70%] rounded-2xl bg-white/80 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-800 shadow-sm backdrop-blur-md dark:bg-white/10 dark:text-slate-100 font-sans">
                    На фото есть признаки акне. Рекомендую консультацию косметолога. Удобно записать вас на ближайшее время?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
