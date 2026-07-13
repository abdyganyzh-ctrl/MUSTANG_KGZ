import React, { useState } from 'react';
import { Search, Eye, MessageSquare, Sparkles, SlidersHorizontal, Check, AlertCircle, ShoppingBag, Send, CheckCircle, Globe, Store, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { Language, TRANSLATIONS } from '../translations';

interface CatalogProps {
  onInsuranceSelect: () => void;
  lang: Language;
  products: Product[];
  onPlaceOrder: (customerName: string, customerPhone: string, product: Product) => void;
}

const PRODUCT_TRANSLATIONS: Record<string, Record<Language, { name: string; description: string; specs: string[] }>> = {
  'monitor-mustang-pro': {
    kg: {
      name: 'Android Monitor "Mustang Pro IPS"',
      description: 'Акыркы үлгүдөгү премиум класс монитору. Абдан ылдам иштейт, сапаттуу экран, унааңыздын интерьерин толук өзгөртөт.',
      specs: [
        'Экран: 9 жана 10 дюйм, IPS Full HD',
        'Эс тутуму: 4GB RAM + 64GB ROM',
        'Операциялык система: Android 13',
        'Функциялар: CarPlay, Android Auto, YouTube, PlayMarket, GPS Навигация',
        'Үн процессору: Камтылган DSP сапаттуу акустика үчүн'
      ]
    },
    ru: {
      name: 'Android Monitor "Mustang Pro IPS"',
      description: 'Современный монитор премиум-класса. Работает очень быстро, качественный IPS-экран, полностью преобразит салон вашего авто.',
      specs: [
        'Экран: 9 и 10 дюймов, IPS Full HD',
        'Память: 4GB RAM + 64GB ROM',
        'Операционная система: Android 13',
        'Функции: CarPlay, Android Auto, YouTube, PlayMarket, GPS Навигация',
        'Звуковой процессор: Встроенный DSP для качественной акустики'
      ]
    },
    en: {
      name: 'Android Monitor "Mustang Pro IPS"',
      description: 'The latest premium monitor. High performance, premium screen, completely transforms your car\'s interior.',
      specs: [
        'Screen: 9 & 10 inches, IPS Full HD',
        'Memory: 4GB RAM + 64GB ROM',
        'Operating system: Android 13',
        'Features: CarPlay, Android Auto, YouTube, PlayMarket, GPS Navigation',
        'Sound processor: Built-in DSP for high-fidelity audio'
      ]
    }
  },
  'monitor-teyes-cc3': {
    kg: {
      name: 'Android Monitor "Teyes CC3 2K"',
      description: 'Дүйнө жүзү боюнча эң белгилүү жана ишенимдүү бренддин премиум монитору. Каныккан түстөр жана жогорку 2K сапат.',
      specs: [
        'Экран: QLED 2K Ultra HD',
        'Эс тутуму: 6GB RAM + 128GB ROM',
        'Байланыш: 4G LTE SIM-карта, Wi-Fi 5G',
        'Акустика: Кош DSP үн процессору (32-тилкелүү эквалайзер)',
        'Кепилдик: Дүкөндөн 1 жыл расмий кепилдик'
      ]
    },
    ru: {
      name: 'Android Monitor "Teyes CC3 2K"',
      description: 'Премиальный монитор от самого известного и надежного бренда в мире. Насыщенные цвета и сверхвысокое разрешение 2K.',
      specs: [
        'Экран: QLED 2K Ultra HD',
        'Память: 6GB RAM + 128GB ROM',
        'Связь: 4G LTE SIM-карта, Wi-Fi 5G',
        'Акустика: Двойной процессор DSP (32-половой эквалайзер)',
        'Гарантия: 1 год официальной гарантии от магазина'
      ]
    },
    en: {
      name: 'Android Monitor "Teyes CC3 2K"',
      description: 'Premium monitor from the most famous and reliable brand in the world. Vibrant colors and high 2K resolution.',
      specs: [
        'Screen: QLED 2K Ultra HD',
        'Memory: 6GB RAM + 128GB ROM',
        'Connectivity: 4G LTE SIM-card, Wi-Fi 5G',
        'Acoustics: Dual DSP sound processor (32-band equalizer)',
        'Warranty: 1 year official warranty'
      ]
    }
  },
  'camera-mustang-nv': {
    kg: {
      name: 'Арткы Көрүнүш Камерасы "Mustang NightVision HD"',
      description: 'Караңгыда да өтө тунук көрсөтүүчү, кең бурчтуу арткы көрүнүш камерасы. Жамгырда жана ылайда да суу өткөрбөйт.',
      specs: [
        'Камера бурчу: 170 градус (кең бурч)',
        'Сапаты: Full HD 1080p, Sony сенсору',
        'Түнкү режим: Ultra Night Vision жарыктандыруу менен',
        'Коргоо деңгээли: IP68 (суу жана чаң өтпөйт)',
        'Динамикалык сызыктар: Руль бурулганда жардамчы сызыктар кошо бурулат'
      ]
    },
    ru: {
      name: 'Камера заднего вида "Mustang NightVision HD"',
      description: 'Камера заднего вида со сверхшироким углом обзора, передающая кристально чистое изображение даже в полной темноте. Водонепроницаема.',
      specs: [
        'Угол обзора: 170 градусов (широкоугольная)',
        'Качество: Full HD 1080p, sensor Sony',
        'Ночной режим: Ultra Night Vision с подсветкой',
        'Уровень защиты: IP68 (пыле- и влагозащита)',
        'Динамические линии: вспомогательные линии поворачиваются вместе с рулем'
      ]
    },
    en: {
      name: 'Rear View Camera "Mustang NightVision HD"',
      description: 'Wide-angle rear view camera showing crystal clear video even in pitch black night. Waterproof and dustproof.',
      specs: [
        'Camera angle: 170 degrees (wide angle)',
        'Quality: Full HD 1080p, Sony sensor',
        'Night mode: Ultra Night Vision with illumination',
        'Protection rating: IP68 (water and dust resistant)',
        'Dynamic lines: guidelines turn together with the steering wheel'
      ]
    }
  },
  'speakers-carrozzeria': {
    kg: {
      name: 'Автоколонкалар "Pioneer Carrozzeria Premium"',
      description: 'Унааңызга тунук жана катуу кооз үн тартуулаган оригиналдуу премиум акустикалык система.',
      specs: [
        'Максималдуу кубаттуулугу: 350W (номиналдуу 80W)',
        'Тиби: Коаксиалдуу 3-тилкелүү',
        'Өлчөмү: 16 см (6.5 дюйм) — эшиктерге ылайыктуу',
        'Жыштык диапазону: 30 Гц - 30 000 Гц',
        'Материал: Сапаттуу неодим магнити жана карбон мембранасы'
      ]
    },
    ru: {
      name: 'Автоколонки "Pioneer Carrozzeria Premium"',
      description: 'Оригинальная премиальная акустическая система, обеспечивающая кристально чистое и глубокое звучание в вашем авто.',
      specs: [
        'Максимальная мощность: 350Вт (номинальная 80Вт)',
        'Тип: Коаксиальные 3-полосные',
        'Размер: 16 см (6.5 дюймов) — стандарт для дверей',
        'Диапазон частот: 30 Гц - 30 000 Гц',
        'Материал: Мощный неодимовый магнит и карбоновый диффузор'
      ]
    },
    en: {
      name: 'Car Speakers "Pioneer Carrozzeria Premium"',
      description: 'Original premium acoustic system delivering pristine clear and loud acoustic stage inside your cabin.',
      specs: [
        'Maximum power: 350W (80W nominal)',
        'Type: Coaxial 3-way',
        'Size: 16 cm (6.5 inches) — perfect fit for doors',
        'Frequency range: 30 Hz - 30,000 Hz',
        'Material: Quality neodymium magnet and carbon fiber cone'
      ]
    }
  },
  'speakers-alphard': {
    kg: {
      name: 'Орто жыштыктагы колонкалар "Deaf Bonce Hannibal"',
      description: 'Катуу жана ураандуу үн чыгаруучу эң белгилүү эстрадалык унаа колонкалары. Авто унаа акустикасынын фанаттары үчүн эң сонун тандоо.',
      specs: [
        'Өлчөмү: 16.5 см (6.5 дюйм)',
        'Номиналдуу кубаттуулугу (RMS): 130W',
        'Максималдуу кубаттуулугу: 260W',
        'Диапазону: 100 Гц - 10 000 Гц',
        'Чуусуздук деңгээли: 94.3 дБ (абдан катуу үн)'
      ]
    },
    ru: {
      name: 'Среднечастотные эстрадные колонки "Deaf Bonce Hannibal"',
      description: 'Громкая эстрадная акустика для тех, кто ценит максимальный уровень звукового давления и чистоту вокала.',
      specs: [
        'Размер: 16.5 см (6.5 дюймов)',
        'Номинальная мощность (RMS): 130Вт',
        'Максимальная мощность: 260Вт',
        'Диапазон: 100 Гц - 10 000 Гц',
        'Чувствительность: 94.3 дБ (очень высокая громкость)'
      ]
    },
    en: {
      name: 'Midrange Speakers "Deaf Bonce Hannibal"',
      description: 'Super-loud professional concert-level car speakers designed for absolute vocal clarity and massive sound pressure.',
      specs: [
        'Size: 16.5 cm (6.5 inches)',
        'Nominal power (RMS): 130W',
        'Maximum power: 260W',
        'Range: 100 Hz - 10,000 Hz',
        'Sensitivity: 94.3 dB (extremely loud)'
      ]
    }
  },
  'speakers-tweeter': {
    kg: {
      name: 'Рупордук пищалкалар "Mustang Silk Dome Tweeter"',
      description: 'Жогорку жыштыктагы (High frequency) тунук жана кооз үндү чыгаруучу рупордук динамиктер.',
      specs: [
        'Тиби: Жогорку жыштыктагы рупор (пищалка)',
        'Номиналдуу кубаттуулугу: 60W',
        'Диапазону: 2 000 Гц - 20 000 Гц',
        'Материалы: Жибек мембрана (жагымдуу жумшак үн)',
        'Дизайн: Өтө кооз жана орнотууга ийкемдүү корпус'
      ]
    },
    ru: {
      name: 'Рупорные твитеры "Mustang Silk Dome Tweeter"',
      description: 'Высокочастотные динамики (пищалки) для идеальной прорисовки верхних музыкальных деталей и прозрачных высоких частот.',
      specs: [
        'Тип: Высокочастотный рупор (твитер)',
        'Номинальная мощность: 60Вт',
        'Диапазон частот: 2 000 Гц - 20 000 Гц',
        'Материал: Шелковый купол для мягкого, не режущего слух звучания',
        'Конструкция: Компактный стильный корпус для легкой установки'
      ]
    },
    en: {
      name: 'Horn Tweeters "Mustang Silk Dome Tweeter"',
      description: 'High-frequency horn tweeters delivering smooth, crystal-clear treble details and magnificent vocal definition.',
      specs: [
        'Type: High frequency horn tweeter',
        'Nominal power: 60W',
        'Frequency range: 2,000 Hz - 20,000 Hz',
        'Material: Premium silk dome for pleasing natural highs',
        'Design: Ultra-compact casing with integrated filters'
      ]
    }
  },
  'chem-grass-foam': {
    kg: {
      name: 'Унаа Шампуну "Grass Active Foam Premium"',
      description: 'Унаанын сыртын тийбей жууганга арналган (бесконтактный) өтө коюу жана сапаттуу супер-концентрат шампуну.',
      specs: [
        'Көлөмү: 1 литр (коюу концентрат)',
        'Касиети: Кирди, чаңды, майды жана курт-кумурскалардын издерин заматта кетирет',
        'Эффектиси: Жалтыратуучу коргоочу пленка калтырат (блекс)',
        'Коопсуздук: Хромдолгон жана желим тетиктерге зыян келтирбейт'
      ]
    },
    ru: {
      name: 'Автошампунь "Grass Active Foam Premium"',
      description: 'Суперконцентрированное средство для бесконтактной мойки автомобилей. Образует обильную стойкую пену высокого очищающего действия.',
      specs: [
        'Объем: 1 литр (высокоэффективный концентрат)',
        'Свойства: Быстро удаляет дорожную грязь, пыль, масляные пятна и следы насекомых',
        'Эффект: Придает лакокрасочному покрытию блеск и создает защитную микропленку',
        'Безопасность: Нейтрален к деталям из хрома, резины и пластика'
      ]
    },
    en: {
      name: 'Car Wash Foam "Grass Active Foam Premium"',
      description: 'Super-concentrated active touchless car shampoo producing active thick foam for rapid and touchless detailing.',
      specs: [
        'Volume: 1 Liter (concentrated formula)',
        'Attributes: Instantly dissolves tough traffic grime, oils, dirt, and bug splatters',
        'Result: Leaves a protective shiny polymer barrier over paint clearcoat',
        'Safety: Completely safe for delicate chrome accents, gaskets, and plastic elements'
      ]
    }
  },
  'chem-leather-cleaner': {
    kg: {
      name: 'Премиум Тери Тазалоочу "Grass Leather Cleaner"',
      description: 'Териден жасалган каптамаларды (отургучтарды, рулду) кылдат тазалоочу жана жумшартуучу атайын каражат.',
      specs: [
        'Көлөмү: 500 мл (спрей түрүндө)',
        'Касиети: Кирди терең тешикчелерден оңой чыгарат',
        'Коргоо: Терини кургап, жарылып кетүүдөн сактайт, UV-нурларынан коргойт',
        'Кошумча: Жагымдуу табигый теринин жытын берет'
      ]
    },
    ru: {
      name: 'Очиститель кожи "Grass Leather Cleaner"',
      description: 'Деликатный очиститель-кондиционер для кожаной обивки салона автомобиля. Эффективно очищает от любых загрязнений и увлажняет.',
      specs: [
        'Объем: 500 мл (готовый к применению спрей)',
        'Свойства: Проникает глубоко в поры кожи, выталкивая даже застарелую грязь',
        'Защита: Смягчает кожу, защищает от растрескивания, пересыхания и солнечного УФ-излучения',
        'Аромат: Оставляет благородный аромат дорогой натуральной кожи'
      ]
    },
    en: {
      name: 'Premium Leather Treatment "Grass Leather Cleaner"',
      description: 'Delicate dynamic leather cleaner and conditioner. Removes tough stains and preserves internal leather upholstery structures.',
      specs: [
        'Volume: 500 ml (easy spray nozzle)',
        'Action: Seeps deep within genuine pores to extract embedded dirt and oil stains',
        'Protection: Softens Turkish or premium leather sheets to prevent cracking and sun fading',
        'Aroma: Emits a natural premium leather interior scent'
      ]
    }
  },
  'chem-eva-mats': {
    kg: {
      name: 'Индивидуалдуу EVA Ковриги',
      description: 'Унааңыздын маркасына жараша атайын тигилген, сууну жана чаңды кармап туруучу өзгөчө уячалуу ковриги.',
      specs: [
        'Материал: Экологиялык таза жана жытсыз EVA полимери',
        'Касиети: Терең уюктары (соталары) сууну жана карды сыртка төкпөйт',
        'Орнотуу: Унаанын полунун ар бир сызыгына так келет, бекиткичтери бар',
        'Түстөр: Коврик жана канттын түсүн өзүңүз тандасаңыз болот'
      ]
    },
    ru: {
      name: 'Индивидуальные EVA Коврики',
      description: 'Современные коврики с ячеистой структурой (соты/ромбы), изготовленные точно по лекалам вашего автомобиля. Удерживают влагу.',
      specs: [
        'Материал: Экологичный, долговечный и не пахнущий EVA полимер',
        'Свойства: Глубокие ячейки задерживают до 2 литров воды, снега и пыли',
        'Фиксация: Оснащены штатными клипсами и липучками для жесткого крепления к полу',
        'Палитра: Широкий выбор расцветок самого коврика и окантовочной ленты'
      ]
    },
    en: {
      name: 'Custom Styled EVA Floor Mats',
      description: 'Cellular honeycombed smart polymer floor mats tailored for the precise geometry of your footwells. Traps liquid debris.',
      specs: [
        'Material: Non-toxic eco-friendly certified polymer compounds',
        'Benefit: High-density diamond cells trap gallons of snowmelt, liquid, and dirt',
        'Fitment: Custom-cut using exact digital laser patterns matching your floorboard contours',
        'Palette: Choose carpet sheet and perimeter binding ribbon colors individually'
      ]
    }
  },
  'chem-massage-beads': {
    kg: {
      name: 'Массаждык жыгач накидка "Mustang Massage Beads"',
      description: 'Натуралдык жыгачтан жасалган классикалык массаждык накидка. Жайкысын белди тердетпей, кан айланууну жакшыртат.',
      specs: [
        'Материал: 100% Табигый жыгач (бук / карагай)',
        'Эффектиси: Узак отурганда массаж жасап турат, тердөөнү болтурбайт',
        'Орнотуу: Каалаган унаа отургучуна 1 мүнөттө оңой бекитилет',
        'Өзгөчөлүгү: Бышык жана ишенимдүү жип менен өрүлгөн'
      ]
    },
    ru: {
      name: 'Массажная деревянная накидка "Mustang Massage Beads"',
      description: 'Классическая накидка из натурального дерева на сиденье. Обеспечивает вентиляцию спины летом и стимулирует кровообращение.',
      specs: [
        'Материал: 100% Натуральное дерево (бук / сосна)',
        'Эффект: Мягкий массажный эффект, предотвращает запотевание спины',
        'Установка: Легко крепится на любое кресло за 1 минуту',
        'Качество: Сплетен прочной, долговечной капроновой нитью'
      ]
    },
    en: {
      name: 'Wooden Bead Massage Cover "Mustang Massage Beads"',
      description: 'Classic seat cover made from premium organic wooden beads. Enhances air circulation and massages key points to prevent fatigue.',
      specs: [
        'Material: 100% natural wood (beechwood / pine)',
        'Benefit: Massages back and thighs, prevents sweating in summer',
        'Installation: Installs easily on any seat in under 1 minute',
        'Build: Tied with heavy-duty reinforced nylon lines'
      ]
    }
  },
  'ins-osago': {
    kg: {
      name: 'Мамлекеттик расмий ОСАГО',
      description: 'Кыргызстандын мыйзамына ылайык милдеттүү унаа камсыздандыруу полиси. Каттоо 10 мүнөттө базага түшүрүлөт.',
      specs: [
        'Каттоо убактысы: Тез арада 10-15 мүнөт ичинде',
        'Документтер: Паспорт жана техпаспорт гана керек (сүрөтүн WhatsApp аркылуу жөнөтүүгө болот)',
        'Мыйзамдуулугу: Мамлекеттик бирдиктүү электрондук базага түз катталат',
        'Кепилдик: Расмий лицензияланган компаниялар менен кызматташабыз'
      ]
    },
    ru: {
      name: 'Государственное официальное ОСАГО',
      description: 'Полис обязательного страхования автогражданской ответственности КР. Моментальное внесение в государственную электронную базу.',
      specs: [
        'Время оформления: Быстро в течение 10-15 минут',
        'Документы: Только паспорт и техпаспорт авто (можно фото на WhatsApp)',
        'Легитимность: Прямая мгновенная регистрация в базе ГРС / Минцифры',
        'Гарантия: Работаем только с официальными лицензированными страховыми компаниями'
      ]
    },
    en: {
      name: 'Official State OSAGO Insurance',
      description: 'Compulsory third-party car liability insurance policy required by Kyrgyz state law. Directly uploaded to the unified database in 10 minutes.',
      specs: [
        'Processing time: Extremely quick, completed in 10-15 minutes',
        'Documents needed: Passport and car registration document (easily send photos via WhatsApp)',
        'Legality: Registered directly in the official national electronic database',
        'Security: Fully backed by top-tier licensed insurance providers'
      ]
    }
  },
  'ins-kasko': {
    kg: {
      name: 'Эркин КАСКО камсыздандыруусу',
      description: 'Сиздин унааңызды ар кандай кырсыктардан (жол кырсыгы, өрт, уурдоо, табият кырсыктары ж.б.) толук коргогон камсыздандыруу.',
      specs: [
        'Жообкерчилик: Кырсыкта күнөөлүү ким экенине карабай, унааңыздын зыянын толук төлөп берет',
        'Төлөмдөр: Унаанын реалдуу баасына жараша ийкемдүү эсептелет',
        'Кошумча бонус: Эвакуатор кызматтары жана укуктук колдоо акысыз кошо берилет',
        'Аймагы: Кыргызстан жана КМШ өлкөлөрүндө иштейт'
      ]
    },
    ru: {
      name: 'Добровольное страхование КАСКО',
      description: 'Полная защита вашего автомобиля от любых рисков (ДТП, пожар, угон, стихийные бедствия, действия вандалов и третьих лиц).',
      specs: [
        'Покрытие: Выплата полной компенсации вне зависимости от того, кто виноват в происшествии',
        'Стоимость: Гибкий расчет на основе реальной рыночной цены и износа авто',
        'Дополнительные бонусы: Бесплатный эвакуатор и круглосуточная юридическая поддержка',
        'Территория действия: Действует на всей территории КР и СНГ'
      ]
    },
    en: {
      name: 'Comprehensive KASKO Insurance',
      description: 'Full coverage protecting your vehicle against any damage, theft, road accidents, fire, vandalism, or natural disasters.',
      specs: [
        'Liability: Full payout for your vehicle damages regardless of who caused the accident',
        'Pricing: Flexible rates calculated dynamically from your car\'s fair value',
        'Included bonuses: Free towing assistance and 24/7 dedicated legal support',
        'Territory: Valid throughout the Kyrgyz Republic and CIS nations'
      ]
    }
  }
};

export default function Catalog({
  onInsuranceSelect,
  lang,
  products,
  onPlaceOrder
}: CatalogProps) {
  // Tabs for dual catalog system: 'offline' vs 'import'
  const [activeCatalogType, setActiveCatalogType] = useState<'offline' | 'import'>('offline');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'electronics' | 'chemistry' | 'insurance'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Quick Checkout Modal States
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+996 ');
  const [orderPlacedSuccess, setOrderPlacedSuccess] = useState(false);

  const t = TRANSLATIONS[lang];

  // Helper to get translated product details
  const getTranslatedProduct = (product: Product): { name: string; description: string; specs: string[] } => {
    const translation = PRODUCT_TRANSLATIONS[product.id];
    if (translation && translation[lang]) {
      return translation[lang];
    }
    return {
      name: product.name,
      description: product.description,
      specs: product.specs
    };
  };

  // Filter products based on search, category, and catalog type
  const filteredProducts = products.filter((product) => {
    const trans = getTranslatedProduct(product);
    const prodCatalogType = product.catalogType || 'offline';
    
    const matchesCatalog = prodCatalogType === activeCatalogType;
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = trans.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          trans.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          trans.specs.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCatalog && matchesCategory && matchesSearch;
  });

  // Calculate dynamic count for each category inside the active catalog tab
  const getCategoryCount = (categoryId: string) => {
    return products.filter(product => {
      const prodCatalogType = product.catalogType || 'offline';
      const matchesCatalog = prodCatalogType === activeCatalogType;
      const matchesCategory = categoryId === 'all' || product.category === categoryId;
      return matchesCatalog && matchesCategory;
    }).length;
  };

  const categories = [
    { id: 'all', name: t.cat_all, desc: t.cat_all_desc, count: getCategoryCount('all') },
    { id: 'electronics', name: t.cat_electronics, desc: t.cat_electronics_desc, count: getCategoryCount('electronics') },
    { id: 'chemistry', name: t.cat_chemistry, desc: t.cat_chemistry_desc, count: getCategoryCount('chemistry') },
    { id: 'insurance', name: t.cat_insurance, desc: t.cat_insurance_desc, count: getCategoryCount('insurance') },
  ];

  // Handle Order button click - opens Checkout Modal instead of direct WhatsApp redirect
  const handleOpenCheckout = (product: Product) => {
    setOrderProduct(product);
    setCustomerName('');
    setCustomerPhone('+996 ');
    setOrderPlacedSuccess(false);
  };

  // Process the final checkout and trigger WhatsApp redirect with customer credentials saved
  const handleFinalCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderProduct) return;

    // Save order in state
    onPlaceOrder(customerName, customerPhone, orderProduct);

    // Build the beautiful detailed WhatsApp order message
    const trans = getTranslatedProduct(orderProduct);
    const phone = '996507200697';
    const catalogLabel = orderProduct.catalogType === 'import' ? 'Чет өлкөдөн заказ (Импорт)' : 'Дүкөндө бар (В наличии)';
    
    const message = lang === 'kg'
      ? `Жаңы заказ! 🛒\n\n*Кардар:* ${customerName}\n*Телефон:* ${customerPhone}\n\n*Товар:* *${trans.name}*\n*Каталог:* ${catalogLabel}\n*Баасы:* *${orderProduct.price.toLocaleString('ru-RU')} сом*\n*Категориясы:* *${orderProduct.category === 'electronics' ? 'Автоэлектроника' : orderProduct.category === 'chemistry' ? 'Автохимия' : 'Камсыздандыруу'}*\n\nСураныч, ушул заказды каттап маалымат берип коюңузчу. Рахмат!`
      : lang === 'ru'
      ? `Новый заказ! 🛒\n\n*Клиент:* ${customerName}\n*Телефон:* ${customerPhone}\n\n*Товар:* *${trans.name}*\n*Каталог:* ${catalogLabel}\n*Цена:* *${orderProduct.price.toLocaleString('ru-RU')} сом*\n*Категория:* *${orderProduct.category === 'electronics' ? 'Автоэлектроника' : orderProduct.category === 'chemistry' ? 'Автохимия' : 'Страхование'}*\n\nПожалуйста, оформите этот заказ и свяжитесь со мной. Спасибо!`
      : `New Order! 🛒\n\n*Customer:* ${customerName}\n*Phone:* ${customerPhone}\n\n*Product:* *${trans.name}*\n*Catalog:* ${catalogLabel}\n*Price:* *${orderProduct.price.toLocaleString('ru-RU')} KGS*\n*Category:* *${orderProduct.category === 'electronics' ? 'Car Electronics' : orderProduct.category === 'chemistry' ? 'Car Care' : 'Insurance'}*\n\nPlease process this order. Thank you!`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    // Set success indicator
    setOrderPlacedSuccess(true);

    // After 1.5 seconds, redirect to WhatsApp
    setTimeout(() => {
      window.open(url, '_blank');
      setOrderProduct(null);
      setOrderPlacedSuccess(false);
    }, 1500);
  };

  return (
    <section id="products" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1a30_1px,transparent_1px),linear-gradient(to_bottom,#0c1a30_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
            <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase font-mono">
              {t.catalog_badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            {t.catalog_title_1}<span className="text-blue-500">{t.catalog_title_accent}</span>
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
            {t.catalog_subtitle}
          </p>
        </div>

        {/* Dual Catalog Toggle Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-neutral-900/80 p-1.5 rounded-2xl border border-neutral-800 shadow-xl w-full max-w-2xl">
            <button
              onClick={() => {
                setActiveCatalogType('offline');
                setSelectedCategory('all');
              }}
              className={`flex-1 flex items-center justify-center space-x-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 ${
                activeCatalogType === 'offline'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 border-b border-blue-400'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Store className="h-4 w-4" />
              <span>{t.cat_offline_tab || 'Дүкөндө бар (Офлайн)'}</span>
            </button>
            <button
              onClick={() => {
                setActiveCatalogType('import');
                setSelectedCategory('all');
              }}
              className={`flex-1 flex items-center justify-center space-x-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 ${
                activeCatalogType === 'import'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20 border-b border-purple-400'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Globe className="h-4 w-4" />
              <span>{t.cat_import_tab || 'Чет өлкөдөн заказ (Импорт)'}</span>
            </button>
          </div>
        </div>

        {/* Catalog Sub-header Message */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h3 className="text-sm font-semibold tracking-wide uppercase text-neutral-400 font-mono">
            {activeCatalogType === 'import' ? (t.cat_import_title || 'Чет өлкөдөн заказ кылуу каталогу') : (t.cat_offline_title || 'Дүкөндө бар товарлар каталогу')}
          </h3>
          <p className="text-xs text-neutral-500 mt-1">
            {activeCatalogType === 'import'
              ? 'Премиум унаа тетиктерин жана аксессуарларын чет өлкөдөн (Корея, Дубай, Кытай) 7-15 күндүн ичинде эң арзан баада түз заказ менен алдырып беребиз.'
              : 'Биздин Военно-Антоновкадагы физикалык автодүкөнүбүздө учурда даяр бар болгон, кепилдиги менен сунушталган эң мыкты автоаксессуарлар.'}
          </p>
        </div>

        {/* Category Big Selection Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as any);
              }}
              className={`p-6 rounded-2xl text-left border transition-all duration-300 relative overflow-hidden group h-full flex flex-col justify-between ${
                selectedCategory === cat.id
                  ? activeCatalogType === 'import'
                    ? 'bg-neutral-900 border-purple-500 shadow-[0_4px_20px_rgba(168,85,247,0.15)]'
                    : 'bg-neutral-900 border-blue-500 shadow-[0_4px_20px_rgba(37,99,235,0.15)]'
                  : 'bg-neutral-900/50 border-neutral-900 hover:border-neutral-800 hover:bg-neutral-900/80'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                    selectedCategory === cat.id
                      ? activeCatalogType === 'import' ? 'bg-purple-600 text-white' : 'bg-blue-600 text-white'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    {cat.count} {lang === 'en' ? 'items' : lang === 'ru' ? 'шт.' : 'даана'}
                  </span>
                  <div className={`w-2 h-2 rounded-full transition-colors ${
                    selectedCategory === cat.id ? activeCatalogType === 'import' ? 'bg-purple-500' : 'bg-blue-500' : 'bg-transparent'
                  }`} />
                </div>
                <h3 className={`text-base font-bold transition-colors ${
                  selectedCategory === cat.id ? activeCatalogType === 'import' ? 'text-purple-400' : 'text-blue-400' : 'text-white'
                }`}>
                  {cat.name}
                </h3>
                <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              {/* Selection Indicator bar */}
              <div className={`h-1 w-full rounded-full mt-5 transition-all duration-300 ${
                selectedCategory === cat.id ? activeCatalogType === 'import' ? 'bg-purple-500' : 'bg-blue-500' : 'bg-neutral-800 group-hover:bg-neutral-700'
              }`} />
            </button>
          ))}
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-neutral-900/40 border border-neutral-900 p-4 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search_placeholder}
              className="w-full bg-neutral-950 border border-neutral-850 py-2.5 pl-10 pr-4 rounded-xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
            <span className="text-xs text-neutral-400 font-mono flex items-center">
              <SlidersHorizontal className="h-3.5 w-3.5 text-blue-500 mr-1.5" />
              {t.found_count} {filteredProducts.length} {lang === 'en' ? 'products' : lang === 'ru' ? 'товаров' : 'товар'}
            </span>
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const trans = getTranslatedProduct(product);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className={`bg-neutral-900/60 rounded-2xl border border-neutral-900 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${
                    activeCatalogType === 'import'
                      ? 'hover:border-purple-500/20 shadow-purple-500/5'
                      : 'hover:border-blue-500/20 shadow-blue-500/5'
                  }`}
                >
                  {/* Product Image */}
                  <div className="relative aspect-video overflow-hidden bg-neutral-950">
                    <img
                      src={product.image}
                      alt={trans.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <span className="absolute top-3 left-3 bg-neutral-950/90 text-neutral-200 border border-neutral-800 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {product.category === 'electronics'
                        ? (lang === 'kg' ? 'Автоэлектроника' : lang === 'ru' ? 'Автоэлектроника' : 'Electronics')
                        : product.category === 'chemistry'
                        ? (lang === 'kg' ? 'Химия & Аксессуар' : lang === 'ru' ? 'Химия & Аксессуары' : 'Care & Care')
                        : (lang === 'kg' ? 'Камсыздандыруу' : lang === 'ru' ? 'Страхование' : 'Insurance')}
                    </span>

                    {/* Stock / Import status badge */}
                    <span className={`absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center ${
                      product.catalogType === 'import'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : product.inStock 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        product.catalogType === 'import'
                          ? 'bg-purple-400 animate-pulse'
                          : product.inStock 
                          ? 'bg-emerald-400' 
                          : 'bg-rose-400'
                      }`} />
                      {product.catalogType === 'import' ? 'Заказга' : product.inStock ? t.in_stock : t.out_of_stock}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-sans font-bold text-base text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                        {trans.name}
                      </h3>
                      <p className="mt-2 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {trans.description}
                      </p>

                      {/* Short Specs (First 2) */}
                      <div className="mt-4 space-y-1.5">
                        {trans.specs.slice(0, 2).map((spec, index) => (
                          <div key={index} className="flex items-start text-[11px] text-neutral-500">
                            <Check className={`h-3 w-3 mr-1.5 mt-0.5 shrink-0 ${activeCatalogType === 'import' ? 'text-purple-400' : 'text-blue-400'}`} />
                            <span className="line-clamp-1">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-neutral-900/80 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">{t.price_label}</p>
                        <p className={`text-lg font-mono font-extrabold ${activeCatalogType === 'import' ? 'text-purple-400' : 'text-blue-400'}`}>
                          {product.price.toLocaleString('ru-RU')} {lang === 'en' ? 'KGS' : 'сом'}
                          {product.category === 'insurance' && <span className="text-xs text-neutral-400 font-normal"> {t.from_label}</span>}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition-colors"
                          title={t.details_btn}
                        >
                          <Eye className="h-4.5 w-4.5" />
                        </button>

                        {product.category === 'insurance' ? (
                          <button
                            onClick={onInsuranceSelect}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all duration-200 transform hover:scale-[1.02] flex items-center"
                          >
                            {t.calc_btn}
                          </button>
                        ) : (
                          <button
                            onClick={() => handleOpenCheckout(product)}
                            className={`px-4 py-2 text-white font-black text-xs rounded-xl transition-all duration-200 transform hover:scale-[1.02] flex items-center ${
                              product.catalogType === 'import'
                                ? 'bg-purple-600 hover:bg-purple-500'
                                : 'bg-blue-600 hover:bg-blue-500'
                            }`}
                          >
                            {t.order_btn}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-neutral-900/20 border border-neutral-900 rounded-2xl max-w-md mx-auto">
            <AlertCircle className="h-10 w-10 text-blue-500/50 mx-auto mb-4" />
            <h3 className="text-base font-bold text-white">{t.empty_title}</h3>
            <p className="mt-1.5 text-xs text-neutral-400">
              {t.empty_desc}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold text-blue-400 rounded-lg border border-blue-500/20 transition-all"
            >
              {t.empty_reset}
            </button>
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (() => {
          const trans = getTranslatedProduct(selectedProduct);
          const isImport = selectedProduct.catalogType === 'import';
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-neutral-950 rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-10 p-2 text-neutral-400 hover:text-white bg-neutral-900/60 rounded-full border border-neutral-800 cursor-pointer"
                >
                  ×
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Left: Product Image */}
                  <div className="relative h-48 md:h-full bg-neutral-900">
                    <img
                      src={selectedProduct.image}
                      alt={trans.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-neutral-950/80 via-transparent to-transparent" />
                  </div>

                  {/* Right: Specs & Order Details */}
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md">
                          {selectedProduct.category === 'electronics'
                            ? (lang === 'kg' ? 'Автоэлектроника' : lang === 'ru' ? 'Автоэлектроника' : 'Electronics')
                            : selectedProduct.category === 'chemistry'
                            ? (lang === 'kg' ? 'Химия' : lang === 'ru' ? 'Химия' : 'Car Care')
                            : (lang === 'kg' ? 'Камсыздандыруу' : lang === 'ru' ? 'Страхование' : 'Insurance')}
                        </span>
                        {isImport && (
                          <span className="text-[10px] font-mono font-bold uppercase text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md">
                            Импорт (Заказга)
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-black text-white mt-2 leading-snug">
                        {trans.name}
                      </h3>
                      
                      <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
                        {trans.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs font-bold text-white mb-2 font-mono uppercase tracking-wider text-neutral-400">{t.specs_label}</p>
                        <ul className="space-y-2">
                          {trans.specs.map((spec, i) => (
                            <li key={i} className="flex items-start text-xs text-neutral-400">
                              <Check className={`h-3.5 w-3.5 mr-2 mt-0.5 shrink-0 ${isImport ? 'text-purple-400' : 'text-blue-400'}`} />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-neutral-900 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[10px] text-neutral-500 font-mono">{t.price_label}</p>
                        <p className={`text-xl font-mono font-black ${isImport ? 'text-purple-400' : 'text-blue-400'}`}>
                          {selectedProduct.price.toLocaleString('ru-RU')} {lang === 'en' ? 'KGS' : 'сом'}
                          {selectedProduct.category === 'insurance' && <span className="text-xs text-neutral-400 font-normal"> {t.from_label}</span>}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedProduct(null)}
                          className="px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded-xl border border-neutral-800 text-xs font-semibold"
                        >
                          {t.close_btn}
                        </button>

                        {selectedProduct.category === 'insurance' ? (
                          <button
                            onClick={() => {
                              setSelectedProduct(null);
                              onInsuranceSelect();
                            }}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl text-xs flex items-center"
                          >
                            {t.calc_btn}
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedProduct(null);
                              handleOpenCheckout(selectedProduct);
                            }}
                            className={`px-5 py-2.5 text-white font-black rounded-xl text-xs flex items-center ${
                              isImport ? 'bg-purple-600 hover:bg-purple-500' : 'bg-blue-600 hover:bg-blue-500'
                            }`}
                          >
                            <MessageSquare className="h-4 w-4 mr-1.5 fill-current" />
                            {t.order_btn}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* Quick Checkout Form Modal */}
      <AnimatePresence>
        {orderProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-neutral-900 border border-blue-500/20 rounded-2xl p-6 shadow-2xl shadow-blue-500/10"
            >
              <button
                onClick={() => setOrderProduct(null)}
                className="absolute top-4 right-4 p-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg transition-all"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center text-center mb-6">
                <div className={`p-3 rounded-full mb-3 ${orderProduct.catalogType === 'import' ? 'bg-purple-600/10 text-purple-400' : 'bg-blue-600/10 text-blue-500'}`}>
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wider">
                  {t.order_modal_title || 'Быстрое оформление заказа'}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {getTranslatedProduct(orderProduct).name} — {orderProduct.price.toLocaleString()} сом
                </p>
              </div>

              {orderPlacedSuccess ? (
                <div className="py-8 flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 animate-bounce">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">Заказ кабыл алынды!</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-[280px]">
                    {t.order_success || 'Заказыңыз кабыл алынды! Оператор WhatsApp аркылуу байланышат.'}
                  </p>
                  <div className="inline-flex items-center space-x-1 text-xs text-blue-400 font-mono animate-pulse">
                    <span>Redirecting to WhatsApp...</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFinalCheckout} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-neutral-400 tracking-wider mb-1">
                      {t.order_customer_name || 'Ваше имя:'}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-blue-500 text-white rounded-xl outline-none text-sm transition-all"
                      placeholder="Адилет Мамытов"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-neutral-400 tracking-wider mb-1">
                      {t.order_customer_phone || 'Ваш телефон:'}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-blue-500 text-white rounded-xl outline-none text-sm transition-all font-mono"
                      placeholder="+996 507 200 697"
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 ${
                      orderProduct.catalogType === 'import'
                        ? 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/10'
                        : 'bg-blue-600 hover:bg-blue-500 shadow-blue-500/10'
                    }`}
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.order_send_btn || 'Отправить заказ в WhatsApp'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
