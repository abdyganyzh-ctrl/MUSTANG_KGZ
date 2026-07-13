import { useState, useEffect } from 'react';
import { Shield, HelpCircle, MessageSquare, Car, MapPin, Award, ArrowUpRight } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface CalculatorProps {
  lang: Language;
}

export default function Calculator({ lang }: CalculatorProps) {
  const [vehicleType, setVehicleType] = useState<'passenger' | 'truck' | 'bus' | 'motorcycle'>('passenger');
  const [engineVolume, setEngineVolume] = useState<number>(2000);
  const [region, setRegion] = useState<string>('chuy');
  const [experience, setExperience] = useState<string>('more3');
  const [calculatedPrice, setCalculatedPrice] = useState<number>(1800);

  const t = TRANSLATIONS[lang];
  const phoneFormatted = '+996 (507) 20-06-97';

  // Dynamic OSAGO calculation based on realistic Kyrgyzstan coefficients
  useEffect(() => {
    let basePrice = 1680; // Standard base tariff in KG
    
    // Vehicle type coefficient
    let typeCoeff = 1.0;
    if (vehicleType === 'passenger') typeCoeff = 1.0;
    else if (vehicleType === 'truck') typeCoeff = 1.4;
    else if (vehicleType === 'bus') typeCoeff = 1.3;
    else if (vehicleType === 'motorcycle') typeCoeff = 0.6;

    // Engine volume coefficient
    let volumeCoeff = 1.0;
    if (engineVolume < 1500) volumeCoeff = 0.8;
    else if (engineVolume >= 1500 && engineVolume < 2000) volumeCoeff = 1.0;
    else if (engineVolume >= 2000 && engineVolume < 3000) volumeCoeff = 1.25;
    else if (engineVolume >= 3000 && engineVolume < 4000) volumeCoeff = 1.45;
    else volumeCoeff = 1.7; // > 4000 cc

    // Region coefficient
    let regionCoeff = 1.0;
    if (region === 'bishkek') regionCoeff = 1.2;
    else if (region === 'chuy') regionCoeff = 1.0; // Voenno-Antonovka is Chuy
    else regionCoeff = 0.85; // Other provinces

    // Experience coefficient
    let expCoeff = 1.0;
    if (experience === 'less1') expCoeff = 1.25;
    else if (experience === 'less3') expCoeff = 1.1;
    else expCoeff = 0.9; // Experienced driver discount

    const total = Math.round(basePrice * typeCoeff * volumeCoeff * regionCoeff * expCoeff);
    setCalculatedPrice(total);
  }, [vehicleType, engineVolume, region, experience]);

  const vehicleLabels = {
    passenger: lang === 'kg' ? 'Жеңил унаа' : lang === 'ru' ? 'Легковой автомобиль' : 'Passenger Car',
    truck: lang === 'kg' ? 'Жүк ташуучу унаа' : lang === 'ru' ? 'Грузовой автомобиль' : 'Truck / Freight',
    bus: lang === 'kg' ? 'Микроавтобус / Автобус' : lang === 'ru' ? 'Микроавтобус / Автобус' : 'Minibus / Bus',
    motorcycle: lang === 'kg' ? 'Мотоцикл' : lang === 'ru' ? 'Мотоцикл' : 'Motorcycle'
  };

  const regionLabels: Record<string, string> = {
    bishkek: lang === 'kg' ? 'Бишкек шаары' : lang === 'ru' ? 'город Бишкек' : 'Bishkek city',
    chuy: lang === 'kg' ? 'Чүй облусу (анын ичинде Военно-Антоновка)' : lang === 'ru' ? 'Чуйская область (включая Военно-Антоновку)' : 'Chuy region (including Voenno-Antonovka)',
    osh: lang === 'kg' ? 'Ош облусу / Ош шаары' : lang === 'ru' ? 'Ошская область / город Ош' : 'Osh region / Osh city',
    issyk: lang === 'kg' ? 'Ысык-Көл облусу' : lang === 'ru' ? 'Иссык-Кульская область' : 'Issyk-Kul region',
    jalal: lang === 'kg' ? 'Жалал-Абад облусу' : lang === 'ru' ? 'Джалал-Абадская область' : 'Jalal-Abad region',
    other: lang === 'kg' ? 'Башка аймактар' : lang === 'ru' ? 'Другие регионы КР' : 'Other regions'
  };

  const experienceLabels: Record<string, string> = {
    less1: lang === 'kg' ? '1 жылга чейин (Жаңы айдоочу)' : lang === 'ru' ? 'До 1 года (Новичок)' : 'Under 1 year (Beginner)',
    less3: lang === 'kg' ? '1 жылдан 3 жылга чейин' : lang === 'ru' ? 'От 1 до 3 лет' : '1 to 3 years',
    more3: lang === 'kg' ? '3 жылдан жогору (Тажрыйбалуу)' : lang === 'ru' ? 'Свыше 3 лет (Опытный)' : 'Over 3 years (Experienced)'
  };

  const handleSendRequest = () => {
    const phone = '996507200697';
    
    const message = lang === 'kg'
      ? `Саламатсызбы, Mustang_kgz! Мен унаамдын ОСАГО камсыздандыруу баасын эсептетким келет.\n\n📋 *УНААНЫН МААЛЫМАТТАРЫ:* \n• Унаа тиби: *${vehicleLabels[vehicleType]}*\n• Кыймылдаткыч көлөмү: *${(engineVolume / 1000).toFixed(1)} литр* (${engineVolume} см³)\n• Катталган аймагы: *${regionLabels[region]}*\n• Айдоочулук стажы: *${experienceLabels[experience]}*\n• Калькулятордогу болжолдуу баа: ~*${calculatedPrice.toLocaleString('ru-RU')} сом*\n\nСураныч, мага ушул маалыматтарга ылайык камсыздандыруу полисин каттоого жардам бериңиз! Техпаспорттун сүрөтүн жөнөтөйүнбү?`
      : lang === 'ru'
      ? `Здравствуйте, Mustang_kgz! Я бы хотел рассчитать точную стоимость ОСАГО для моего авто.\n\n📋 *ДАННЫЕ АВТОМОБИЛЯ:* \n• Тип авто: *${vehicleLabels[vehicleType]}*\n• Объем двигателя: *${(engineVolume / 1000).toFixed(1)} литра* (${engineVolume} см³)\n• Регион регистрации: *${regionLabels[region]}*\n• Стаж вождения: *${experienceLabels[experience]}*\n• Предварительный расчет в калькуляторе: ~*${calculatedPrice.toLocaleString('ru-RU')} сом*\n\nПожалуйста, помогите мне оформить страховой полис по этим данным. Отправить вам фото техпаспорта?`
      : `Hello, Mustang_kgz! I would like to get a final quote for OSAGO insurance.\n\n📋 *VEHICLE DATA:* \n• Vehicle Type: *${vehicleLabels[vehicleType]}*\n• Displacement: *${(engineVolume / 1000).toFixed(1)} liters* (${engineVolume} cc)\n• Registration Region: *${regionLabels[region]}*\n• Experience: *${experienceLabels[experience]}*\n• Estimated Price: ~*${calculatedPrice.toLocaleString('ru-RU')} KGS*\n\nPlease help me register my insurance policy. Should I send you the registration photos?`;
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="osago" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4">
            <Shield className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-semibold text-blue-500 tracking-wider uppercase font-mono">
              {t.calc_badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            {t.calc_title_1}<span className="text-blue-500">{t.calc_title_accent}</span>
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
            {t.calc_subtitle}
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Form Panel */}
          <div className="lg:col-span-7 bg-neutral-900/40 border border-neutral-900 p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* 1. Vehicle Type Selection */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3 font-mono">
                  {t.calc_label_type}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['passenger', 'truck', 'bus', 'motorcycle'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVehicleType(type)}
                      className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all duration-300 flex flex-col items-center justify-center space-y-2 text-center h-full ${
                        vehicleType === type
                          ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/10'
                          : 'bg-neutral-950/60 border-neutral-850 text-neutral-300 hover:border-neutral-700 hover:text-white'
                      }`}
                    >
                      <Car className={`h-5 w-5 ${vehicleType === type ? 'text-white' : 'text-blue-500'}`} />
                      <span className="leading-tight">{vehicleLabels[type]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Engine Volume */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">
                    {t.calc_label_volume}
                  </label>
                  <span className="text-blue-500 text-sm font-bold font-mono">
                    {(engineVolume / 1000).toFixed(1)} {lang === 'en' ? 'L' : 'л'} ({engineVolume} {lang === 'en' ? 'cc' : 'см³'})
                  </span>
                </div>
                
                {/* Standard presets buttons */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {[1200, 1600, 2000, 2500, 3000, 4200].map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setEngineVolume(vol)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors ${
                        engineVolume === vol
                          ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                          : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 hover:border-neutral-800'
                      }`}
                    >
                      {(vol / 1000).toFixed(1)} {lang === 'en' ? 'L' : 'л'}
                    </button>
                  ))}
                </div>

                <input
                  type="range"
                  min="500"
                  max="6000"
                  step="100"
                  value={engineVolume}
                  onChange={(e) => setEngineVolume(Number(e.target.value))}
                  className="w-full accent-blue-500 h-1.5 bg-neutral-950 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1.5">
                  <span>0.5 {lang === 'en' ? 'L' : 'л'}</span>
                  <span>2.0 {lang === 'en' ? 'L' : 'л'}</span>
                  <span>4.0 {lang === 'en' ? 'L' : 'л'}</span>
                  <span>6.0 {lang === 'en' ? 'L' : 'л'}</span>
                </div>
              </div>

              {/* 3. Region of registration */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3 font-mono">
                  {t.calc_label_region}
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4.5 w-4.5 text-blue-500" />
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 py-3.5 pl-11 pr-4 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="chuy">{lang === 'kg' ? 'Чүй облусу (Военно-Антоновка ж.б.)' : lang === 'ru' ? 'Чуйская область (Военно-Антоновка и др.)' : 'Chuy region (Voenno-Antonovka, etc.)'}</option>
                    <option value="bishkek">{lang === 'kg' ? 'Бишкек шаары' : lang === 'ru' ? 'город Бишкек' : 'Bishkek city'}</option>
                    <option value="osh">{lang === 'kg' ? 'Ош шаары & Ош облусу' : lang === 'ru' ? 'город Ош & Ошская область' : 'Osh city & Osh region'}</option>
                    <option value="issyk">{lang === 'kg' ? 'Ысык-Көл облусу' : lang === 'ru' ? 'Иссык-Кульская область' : 'Issyk-Kul region'}</option>
                    <option value="jalal">{lang === 'kg' ? 'Жалал-Абад облусу' : lang === 'ru' ? 'Джалал-Абадская область' : 'Jalal-Abad region'}</option>
                    <option value="other">{lang === 'kg' ? 'Башка облустар (Талас, Нарын, Баткен)' : lang === 'ru' ? 'Другие области (Талас, Нарын, Баткен)' : 'Other regions (Talas, Naryn, Batken)'}</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-neutral-500 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* 4. Experience info */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3 font-mono">
                  {t.calc_label_exp}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['less1', 'less3', 'more3'] as const).map((exp) => (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => setExperience(exp)}
                      className={`py-2.5 px-3 rounded-xl border text-left text-xs font-bold transition-all duration-300 flex items-center space-x-2.5 ${
                        experience === exp
                          ? 'bg-blue-600/10 border-blue-500 text-blue-400'
                          : 'bg-neutral-950/60 border-neutral-850 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <Award className="h-4 w-4 shrink-0" />
                      <span>{experienceLabels[exp]}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-neutral-900/80 flex items-center space-x-2 text-neutral-500 text-[11px] leading-relaxed">
              <HelpCircle className="h-4.5 w-4.5 text-blue-500 shrink-0" />
              <span>{t.calc_helper}</span>
            </div>

          </div>

          {/* Right Preview Card Panel */}
          <div className="lg:col-span-5 relative flex flex-col">
            <div className="absolute inset-0 bg-neutral-900 rounded-3xl p-1 bg-gradient-to-br from-blue-500/20 via-neutral-900 to-neutral-900 -z-10 shadow-2xl" />
            
            {/* Visual Header of Card */}
            <div className="relative h-44 rounded-t-2xl overflow-hidden bg-neutral-950">
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black uppercase font-mono tracking-widest px-3 py-1 rounded-full shadow-md">
                {lang === 'kg' ? 'Расмий ОСАГО' : lang === 'ru' ? 'Официальное ОСАГО' : 'Official OSAGO'}
              </div>
            </div>

            {/* Results Details Card */}
            <div className="flex-grow p-6 sm:p-8 bg-neutral-950/95 rounded-b-2xl border-x border-b border-neutral-900 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-lg font-black text-white flex items-center">
                  {t.calc_result_title}
                  <ArrowUpRight className="h-4 w-4 text-blue-500 ml-1.5" />
                </h3>

                <div className="space-y-3 font-mono text-xs text-neutral-300">
                  <div className="flex justify-between items-center py-2 border-b border-neutral-900/80">
                    <span className="text-neutral-500">{lang === 'kg' ? 'Унаа Түрү:' : lang === 'ru' ? 'Тип авто:' : 'Vehicle Type:'}</span>
                    <span className="font-bold text-white">{vehicleLabels[vehicleType]}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-900/80">
                    <span className="text-neutral-500">{lang === 'kg' ? 'Көлөмү:' : lang === 'ru' ? 'Объем:' : 'Engine CC:'}</span>
                    <span className="font-bold text-white">{(engineVolume / 1000).toFixed(1)} {lang === 'en' ? 'liters' : 'литр'}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-900/80">
                    <span className="text-neutral-500">{lang === 'kg' ? 'Аймак:' : lang === 'ru' ? 'Регион:' : 'Region:'}</span>
                    <span className="font-bold text-white truncate max-w-[180px]" title={regionLabels[region]}>
                      {regionLabels[region].split(' ')[0]}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-900/80">
                    <span className="text-neutral-500">{lang === 'kg' ? 'Стаж:' : lang === 'ru' ? 'Стаж:' : 'Experience:'}</span>
                    <span className="font-bold text-white">{experience === 'more3' ? (lang === 'kg' ? 'Тажрыйбалуу' : lang === 'ru' ? 'Опытный' : 'Experienced') : (lang === 'kg' ? 'Стажы аз' : lang === 'ru' ? 'Новичок' : 'Beginner')}</span>
                  </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-xl text-center">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                    {t.calc_average_price}
                  </span>
                  <p className="text-3xl font-mono font-black text-blue-500">
                    ~{calculatedPrice.toLocaleString('ru-RU')} {lang === 'en' ? 'KGS' : 'сом'}
                  </p>
                  <span className="text-[9px] text-neutral-500 block mt-1">{t.calc_valid_year}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={handleSendRequest}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-sm tracking-wider uppercase rounded-xl transition-all duration-300 shadow-[0_5px_15px_rgba(37,99,235,0.2)] hover:shadow-[0_8px_20px_rgba(37,99,235,0.4)] flex items-center justify-center space-x-2 transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="h-5 w-5 fill-current" />
                  <span>{t.calc_send_btn}</span>
                </button>
                <a
                  href={`tel:+996507200697`}
                  className="block w-full text-center py-3 bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-xs rounded-xl border border-neutral-850 hover:border-neutral-700 transition-colors"
                >
                  {t.calc_call_btn} {phoneFormatted}
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
