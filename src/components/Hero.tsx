import { ArrowRight, ChevronDown, ShieldCheck, Cpu, Droplet } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';

interface HeroProps {
  onViewCatalogClick: () => void;
  onViewInsuranceClick: () => void;
  lang: Language;
}

export default function Hero({ onViewCatalogClick, onViewInsuranceClick, lang }: HeroProps) {
  const heroImageSrc = '/src/assets/images/mustang_hero_banner_1783843152063.jpg';
  const t = TRANSLATIONS[lang];

  const whatsappNumber = '996507200697';

  // Dynamic values for the running marquee in different languages (using beautiful blue/cyan dots)
  const getTickerContent = () => {
    switch (lang) {
      case 'ru':
        return (
          <>
            <span className="flex items-center gap-2"><span className="text-blue-400">⚡</span> АВТОАКСЕССУАРЫ МУСТАНГ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📍</span> ВОЕННО-АНТОНОВКА</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📱</span> АНДРОИД МОНИТОРЫ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🔊</span> МОЩНАЯ АКУСТИКА</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛡️</span> ОФИЦИАЛЬНОЕ ОСАГО ЗА 5 МИНУТ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛋️</span> КАЧЕСТВЕННАЯ АВТОХИМИЯ И ЧЕХЛЫ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📅</span> ЕЖЕДНЕВНО БЕЗ ВЫХОДНЫХ</span>
            <span className="text-blue-500/60">•</span>
          </>
        );
      case 'en':
        return (
          <>
            <span className="flex items-center gap-2"><span className="text-blue-400">⚡</span> MUSTANG CAR ACCESSORIES</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📍</span> VOENNO-ANTONOVKA</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📱</span> ANDROID MONITORS</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🔊</span> POWERFUL SOUND</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛡️</span> OFFICIAL OSAGO IN 5 MINUTES</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛋️</span> PREMIUM CAR CARE & COVERS</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📅</span> OPEN DAILY NO DAYS OFF</span>
            <span className="text-blue-500/60">•</span>
          </>
        );
      default:
        return (
          <>
            <span className="flex items-center gap-2"><span className="text-blue-400">⚡</span> МУСТАНГ АВТОАКСЕССУАР ДҮКӨНҮ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📍</span> ВОЕННО-АНТОНОВКА</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📱</span> АНДРОИД МОНИТОРЛОР</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🔊</span> КУБАТТУУ КОЛОНКАЛАР</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛡️</span> РАСМИЙ ОСАГО КАМСЫЗДАНДЫРУУ 5 МҮНӨТТӨ</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">🛋️</span> САПАТТУУ АВТОХИМИЯ ЖАНА ЧЕХОЛДОР</span>
            <span className="text-blue-500/60">•</span>
            <span className="flex items-center gap-2"><span className="text-blue-400">📅</span> КҮН САЙЫН ТЫНЫГУУСУЗ ЖАНА ДЕМ АЛЫШСЫЗ</span>
            <span className="text-blue-500/60">•</span>
          </>
        );
    }
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Саламатсызбы, Mustang_kgz! Сиздин сайттын башкы бетинен жазып жатам. Мага автотетиктер же камсыздандыруу боюнча маалымат керек.')}`;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-neutral-950 overflow-hidden pt-16">
      {/* Background Image with Dark & Blue Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImageSrc}
          alt="Mustang KGZ premium car dashboard Android Monitor"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 scale-105"
        />
        {/* Advanced multiple overlay gradients to merge image into seamless premium dark style */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030303_80%)]" />
      </div>

      {/* Running Marquee Track (Бегущая строка) */}
      <div className="absolute top-[80px] left-0 w-full bg-blue-600/10 border-y border-blue-500/20 backdrop-blur-md py-3.5 overflow-hidden z-20 select-none">
        <div className="flex w-[200%] whitespace-nowrap">
          {/* Ticker Part 1 */}
          <div className="flex items-center space-x-12 px-6 text-[11px] font-black uppercase tracking-[0.2em] text-blue-400 font-mono animate-marquee">
            {getTickerContent()}
          </div>
          {/* Ticker Part 2 */}
          <div className="flex items-center space-x-12 px-6 text-[11px] font-black uppercase tracking-[0.2em] text-blue-400 font-mono animate-marquee">
            {getTickerContent()}
          </div>
        </div>
      </div>

      {/* Decorative Blue Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-left w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Section */}
          <div className="lg:col-span-7 space-y-8">
            {/* Store Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
              <span className="text-xs font-black tracking-widest text-blue-400 uppercase font-mono">
                {t.badge_premium}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight"
            >
              {t.hero_title_1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 drop-shadow-md">
                {t.hero_title_accent}
              </span>
              <br />
              {t.hero_title_2}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed font-normal"
            >
              {t.hero_subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-sm tracking-widest uppercase rounded-xl transition-all duration-300 shadow-[0_5px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_25px_rgba(37,99,235,0.5)] transform hover:-translate-y-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                {t.whatsapp_ask}
                <ArrowRight className="ml-2.5 h-5 w-5 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                onClick={onViewCatalogClick}
                className="inline-flex items-center justify-center px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-sm tracking-wider uppercase rounded-xl border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                {t.view_catalog}
              </button>
            </motion.div>

            {/* Simple Features Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-4 pt-10 border-t border-neutral-900/80 max-w-lg"
            >
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-md">
                  <Cpu className="h-4 w-4" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">{t.feature_monitor}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-md">
                  <Droplet className="h-4 w-4" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">{t.feature_chemistry}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-md">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">{t.feature_insurance}</span>
              </div>
            </motion.div>
          </div>

          {/* Glowing Showcase Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:col-span-5 lg:block relative"
          >
            <div className="relative mx-auto w-full max-w-sm rounded-3xl p-1 bg-gradient-to-tr from-blue-500/30 to-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden group">
              <div className="absolute inset-0 bg-neutral-950 rounded-3xl -z-10" />
              <div className="absolute -inset-10 bg-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-20" />
              
              <div className="p-6 bg-neutral-950/95 rounded-3xl border border-neutral-900">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-900">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] font-mono text-blue-400/80 uppercase tracking-widest font-bold">
                    MUSTANG_KGZ LIVE
                  </span>
                </div>

                <div className="py-6 space-y-4">
                  <p className="text-sm font-semibold text-white">{t.popular_products}</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-neutral-900/60 rounded-xl border border-neutral-900 hover:border-blue-500/20 transition-colors">
                      <span className="text-xs font-medium text-neutral-300">Android Teyes CC3 2K</span>
                      <span className="text-xs font-mono font-bold text-blue-400">18 900 сом</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-neutral-900/60 rounded-xl border border-neutral-900 hover:border-blue-500/20 transition-colors">
                      <span className="text-xs font-medium text-neutral-300">{lang === 'kg' ? 'ОСАГО Камсыздандыруу' : lang === 'ru' ? 'Страхование ОСАГО' : 'OSAGO Insurance'}</span>
                      <span className="text-xs font-mono font-bold text-blue-400">{lang === 'en' ? 'from 1 800 KGS' : '1 800 сомдон'}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-neutral-900/60 rounded-xl border border-neutral-900 hover:border-blue-500/20 transition-colors">
                      <span className="text-xs font-medium text-neutral-300">Eikosha Air Spencer (Япония)</span>
                      <span className="text-xs font-mono font-bold text-blue-400">850 сом</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-900 text-center">
                  <p className="text-[10px] text-neutral-500">
                    {t.address_short}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Down Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={onViewCatalogClick}>
        <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-semibold mb-1">
          {t.scroll_down}
        </span>
        <ChevronDown className="h-5 w-5 text-blue-500 animate-bounce" />
      </div>
    </section>
  );
}
