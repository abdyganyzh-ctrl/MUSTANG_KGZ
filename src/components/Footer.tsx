import { Instagram, MessageSquare, Phone, MapPin, Clock, Navigation, Compass, ExternalLink, ShieldCheck } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';
import Logo from './Logo';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const phoneRaw = '996507200697';
  const phoneFormatted = '+996 (507) 20-06-97';

  const whatsappUrl = `https://wa.me/${phoneRaw}?text=${encodeURIComponent(
    lang === 'kg' 
      ? 'Саламатсызбы, Mustang_kgz! Сайтыңыздан дарегиңизди көрдүм, дүкөнүңүзгө бара жатам.' 
      : lang === 'ru' 
      ? 'Здравствуйте, Mustang_kgz! Нашел ваш адрес на сайте, еду в ваш магазин.'
      : 'Hello, Mustang_kgz! Found your address on the website, I am on my way to your shop.'
  )}`;
  const instagramUrl = 'https://www.instagram.com/mustang_kgz/';

  // Precise Location Details (Mustang auto shop, Voenno-Antonovka, Frunze 148)
  const lat = 42.873268;
  const lon = 74.456641;
  const addressName = lang === 'en'
    ? 'Chuy region, Voenno-Antonovka village, Frunze street 148 (along the main highway).'
    : lang === 'ru'
    ? 'Чуйская область, с. Военно-Антоновка, ул. Фрунзе 148 (вдоль центральной трассы).'
    : 'Чүй облусу, Военно-Антоновка айылы, Фрунзе көчөсү 148 (борбордук трассанын боюнда).';

  // Navigation Links with exact, verified locations
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=42.873268,74.456641`;
  const yandexMapsUrl = `https://yandex.ru/maps/?rtext=~42.873268,74.456641`;
  const doubleGisUrl = `https://2gis.kg/search/Военно-Антоновка%20Фрунзе%20148`;

  // Explicit query with exact label on Yandex map to show exact location pin
  const yandexEmbedUrl = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=16&pt=${lon}%2C${lat}%2Cpm2rdm~${lon}%2C${lat}%2Ctext%2CMUSTANG_KGZ%20%D0%90%D0%B2%D1%82%D0%BE%D0%B4%D2%AF%D0%BA%D3%A9%D0%BD&mode=search`;

  return (
    <footer id="contacts" className="bg-neutral-950 border-t border-neutral-900 pt-20 pb-12 relative overflow-hidden">
      {/* Background blue glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Info & Contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2.5">
              <Logo className="h-10 w-10" showText={false} />
              <div className="flex flex-col">
                <span className="font-sans font-black text-xl tracking-wider text-white">
                  MUSTANG<span className="text-blue-500">_KGZ</span>
                </span>
                <span className="text-[9px] text-blue-500/80 tracking-widest uppercase font-mono font-semibold -mt-1">
                  {lang === 'kg' ? 'Автоаксессуар дүкөнү & Камсыздандыруу' : lang === 'ru' ? 'Автоаксессуары & Страхование' : 'Car Accessories & Insurance'}
                </span>
              </div>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {t.footer_desc}
            </p>

            <div className="space-y-4 pt-4 border-t border-neutral-900">
              <div className="flex items-start space-x-3 text-neutral-300">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-white mb-0.5">{t.footer_address_title}</p>
                  <p className="text-neutral-400 leading-snug">{addressName}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-neutral-300">
                <Clock className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-white mb-0.5">{t.footer_hours_title}</p>
                  <p className="text-neutral-400">{t.work_hours_all}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-neutral-300">
                <Phone className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-white mb-0.5">{t.footer_phones_title}</p>
                  <p className="text-neutral-400 font-mono">
                    <a href={`tel:${phoneRaw}`} className="hover:text-blue-400 transition-colors block text-base font-extrabold text-white mt-1">
                      {phoneFormatted}
                    </a>
                    <span className="text-[10px] text-neutral-500 font-mono block">
                      {lang === 'kg' ? '(Чалуу жана WhatsApp)' : lang === 'ru' ? '(Звонки и WhatsApp)' : '(Calls & WhatsApp)'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons Row */}
            <div className="flex space-x-3 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-900 text-green-400 hover:text-black hover:bg-green-500 border border-neutral-800 rounded-xl transition-all duration-300"
                title="WhatsApp"
              >
                <MessageSquare className="h-5 w-5 fill-current" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-900 text-pink-500 hover:text-black hover:bg-gradient-to-tr hover:from-blue-600 hover:to-pink-500 border border-neutral-800 rounded-xl transition-all duration-300"
                title="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Interactive Yandex Maps Embed */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center justify-between">
              <span>{t.map_view}</span>
              <span className="text-[10px] text-blue-500 font-mono uppercase font-black bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Фрунзе 148</span>
            </h3>

            {/* Clear, interactive Map Widget with explicit red marker pin */}
            <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-950">
              <iframe
                src={yandexEmbedUrl}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen={true}
                title="Mustang KGZ Location Map"
                className="w-full h-full brightness-95 contrast-105"
              />
            </div>

            {/* Map Launcher buttons for standard Kyrgyz navigators */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href={doubleGisUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center py-2.5 px-3 bg-neutral-900 hover:bg-neutral-850 hover:text-blue-400 text-neutral-300 border border-neutral-850 rounded-xl text-xs font-semibold transition-all"
              >
                <Navigation className="h-3.5 w-3.5 text-emerald-400 mr-1.5" />
                2GIS
                <ExternalLink className="h-2.5 w-2.5 text-neutral-600 ml-1 shrink-0" />
              </a>
              <a
                href={yandexMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center py-2.5 px-3 bg-neutral-900 hover:bg-neutral-850 hover:text-blue-400 text-neutral-300 border border-neutral-850 rounded-xl text-xs font-semibold transition-all"
              >
                <Navigation className="h-3.5 w-3.5 text-red-500 mr-1.5" />
                Яндекс
                <ExternalLink className="h-2.5 w-2.5 text-neutral-600 ml-1 shrink-0" />
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center py-2.5 px-3 bg-neutral-900 hover:bg-neutral-850 hover:text-blue-400 text-neutral-300 border border-neutral-850 rounded-xl text-xs font-semibold transition-all"
              >
                <Navigation className="h-3.5 w-3.5 text-blue-400 mr-1.5" />
                Google
                <ExternalLink className="h-2.5 w-2.5 text-neutral-600 ml-1 shrink-0" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 mt-12 border-t border-neutral-900/80 text-center flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs gap-4 font-mono">
          <p>© {new Date().getFullYear()} {t.rights_reserved}</p>
          <div className="flex items-center space-x-1">
            <ShieldCheck className="h-4 w-4 text-blue-500/80" />
            <p className="text-[10px] text-neutral-400">
              {t.center_sub}
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
