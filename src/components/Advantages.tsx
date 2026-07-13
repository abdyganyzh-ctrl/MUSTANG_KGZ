import { Layers, MapPin, Compass, HeartHandshake, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';

interface AdvantagesProps {
  lang: Language;
}

export default function Advantages({ lang }: AdvantagesProps) {
  const t = TRANSLATIONS[lang];
  const phoneRaw = '996507200697';

  const advantagesList = [
    {
      icon: <Layers className="h-6 w-6 text-white" />,
      title: t.adv_card_1_title,
      desc: t.adv_card_1_desc
    },
    {
      icon: <MapPin className="h-6 w-6 text-white" />,
      title: t.adv_card_2_title,
      desc: t.adv_card_2_desc
    },
    {
      icon: <Compass className="h-6 w-6 text-white" />,
      title: t.adv_card_3_title,
      desc: t.adv_card_3_desc
    }
  ];

  const subStats = [
    { number: '5000+', label: t.stat_clients },
    { number: '100%', label: t.stat_guarantee },
    { number: '10+', label: t.stat_exp }
  ];

  return (
    <section id="advantages" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.03),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4">
            <HeartHandshake className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-semibold text-blue-500 tracking-wider uppercase font-mono">
              {t.adv_badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            {t.adv_title_1}<span className="text-blue-500">{t.adv_title_accent}</span>
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
            {t.adv_subtitle}
          </p>
        </div>

        {/* 3 Grid Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {advantagesList.map((adv, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={index}
              className="relative p-8 rounded-3xl bg-neutral-900/40 border border-neutral-900 hover:border-blue-500/20 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Icon Container with Blue background */}
                <div className="inline-flex p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  {adv.icon}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {adv.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                  {adv.desc}
                </p>
              </div>

              <div className="h-1 w-12 bg-neutral-800 group-hover:bg-blue-500 group-hover:w-full transition-all duration-500 rounded-full mt-6" />
            </motion.div>
          ))}
        </div>

        {/* Stats and Call-to-action Section */}
        <div className="bg-neutral-900/60 border border-neutral-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Stats */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
              {subStats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-3xl sm:text-4xl font-mono font-black text-blue-500">
                    {stat.number}
                  </p>
                  <p className="text-xs font-semibold text-neutral-300 uppercase tracking-wide font-sans leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Support Message */}
            <div className="lg:col-span-5 text-center lg:text-right space-y-4">
              <p className="text-sm text-neutral-400">
                {t.consult_question}
              </p>
              <a
                href={`tel:${phoneRaw}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs tracking-wider uppercase rounded-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4 mr-2" />
                {t.consult_btn}
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
