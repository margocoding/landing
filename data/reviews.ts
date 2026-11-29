/**
 * Отзывы с Kwork (https://kwork.ru/user/danil_fullstack).
 * Источник: REVIEWS_DATA.md, предоставлен владельцем сайта.
 * Тексты приведены без изменений. Новые отзывы добавляйте в массив REVIEWS.
 * projectSlug заполняется только для подтверждённых связей с проектами.
 */
export interface Review {
  id: string;
  author: string;
  /** ISO-дата, YYYY-MM-DD */
  date: string;
  rating: number;
  order: string;
  text: string;
  source: "Kwork";
  projectSlug: string | null;
  featured: boolean;
}

export const REVIEWS: Review[] = [
  {
    "id": "REVIEW-01",
    "author": "Lanavp",
    "date": "2026-11-09",
    "rating": 5,
    "order": "Микро-сервис звонков mycoo.io",
    "text": "Задача выполнена. Функционал оказался сложным, но Данил сделал его отказоустойчивым и работоспособность, благодаря чему не пришлось использовать сторонние сервисы.",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": true
  },
  {
    "id": "REVIEW-02",
    "author": "Lanavp",
    "date": "2026-09-24",
    "rating": 5,
    "order": "Dashboard для mycoo.io",
    "text": "Все сделано по заданию. В процессе работы возникают нюансы, но Данил не сдаётся и преодолевая трудности, создаёт качественный продукт. Спасибо за скрупулёзный подход.",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": true
  },
  {
    "id": "REVIEW-03",
    "author": "Lanavp",
    "date": "2026-09-14",
    "rating": 5,
    "order": "Формирование Back-end функционала регистрации, онбординга и опросника",
    "text": "В рамках выполнения задачи Данил предложил варианты улучшение вне ТЗ. Сотрудничеством довольна",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": true
  },
  {
    "id": "REVIEW-04",
    "author": "pavelzd16",
    "date": "2026-09-09",
    "rating": 5,
    "order": "Интернет-магазин под ключ на Next.js",
    "text": "Была задача создать интернет сайт, с отдельными нюансами. Данил выполнил всё отлично и в необходимые сроки! Помог с рекомендациями по работе и доработками. Благодарим за работу и рекомендуем!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": true
  },
  {
    "id": "REVIEW-05",
    "author": "mashamaratova",
    "date": "2026-04-09",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Отлично помог, оперативно разобрался в задаче, предложил грамотные решения и сделал всё на высоком уровне. Результатом полностью довольна! Цена приемлемая и качество идеально!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": true
  },
  {
    "id": "REVIEW-06",
    "author": "nick_soloview",
    "date": "2025-01-04",
    "rating": 5,
    "order": "Правки и доработки NestJS + Prisma + Vue",
    "text": "Данил очень быстро разобрался в текущей кодовой базе + быстро вник в технологию, которая пока ему была не знакома. [...] пара правок, которые я попросил, был сделаны моментально. [...] крайне доволен результатом, рекомендую!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": true
  },
  {
    "id": "REVIEW-07",
    "author": "elkakoz6",
    "date": "2024-12-11",
    "rating": 5,
    "order": "Веб-приложение для театра React JS + Express",
    "text": "Прекрасный специалист и мастер своего дела! Несмотря на очень короткие сроки, Данил реализовал довольно сложную систему с фронтом и бэком в прекрасном рабочем состоянии, всегда был на связи, уточняя детали, и внёс все поправки за самый короткий отрезок времени!! Кроме того бесплатно проконсультировал и объяснил все непонятные моменты. От всей души благодарна Данилу за его работу очень советую данного специалиста!!!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": true
  },
  {
    "id": "REVIEW-08",
    "author": "Kotavr1976",
    "date": "2024-12-30",
    "rating": 5,
    "order": "Веб-приложение React JS + Redux",
    "text": "Срок был 17 дней, справились за 11, сдались с первого раза. Спокойная рабочая обстановка без перекосов и нервотрепки.\n\nРазъясняет непонятные моменты, относится по человечески к заказчику. Понимая, что заказчик НЕ обязан знать досконально все тонкости.\n\nНе быдло-кодер, код хорош и вменяем, что в купе в вменяемой ценой делает надежным исполнителем.\n\nНа него можно рассчитывать. Вежлив, вменяем, адекватен. Очень рекомендую этого товарища.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": true
  },
  {
    "id": "REVIEW-09",
    "author": "pavelzd16",
    "date": "2026-11-27",
    "rating": 5,
    "order": "Дополнительные косметические правки на сайте. Обработка кейсов ИИ",
    "text": "Отличная работа!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-10",
    "author": "Lanavp",
    "date": "2026-11-17",
    "rating": 5,
    "order": "Реферальная система mycoo.io",
    "text": "задача выполнена, работаем дальше",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-11",
    "author": "pavelzd16",
    "date": "2026-10-10",
    "rating": 5,
    "order": "Лендинг под ключ для prorels.ru",
    "text": "Заказал лендинг. Как всегда отличная работа Данила!",
    "source": "Kwork",
    "projectSlug": "prorels",
    "featured": false
  },
  {
    "id": "REVIEW-12",
    "author": "pavelzd16",
    "date": "2026-10-08",
    "rating": 5,
    "order": "Перенос домена traer.ru",
    "text": "Отличная работа как всегда",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-13",
    "author": "Lanavp",
    "date": "2026-10-04",
    "rating": 5,
    "order": "Встречи mycoo.io",
    "text": "Задача сделана, работаем дальше. В процессе сотрудничества с Данилов приходят новые идеи, которые мы сразу воплощать в реальном продукте. Очень повезло, что нашла такого талантливого разработчика.",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-14",
    "author": "Lanavp",
    "date": "2026-10-01",
    "rating": 5,
    "order": "Реферальная система и система оплаты mycoo.io",
    "text": "Решили сложную задачу по пользовательский рискам. Данил предложил 2 варианта. Выбрали и докрутили",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-15",
    "author": "Lanavp",
    "date": "2026-09-26",
    "rating": 5,
    "order": "Уведомления в mycoo.io",
    "text": "Задача выполнена",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-16",
    "author": "Lanavp",
    "date": "2026-09-20",
    "rating": 5,
    "order": "Функционал канбана в MyCOO",
    "text": "Заказ выполнен, замечания учтены, всё супер, работаем дальше",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-17",
    "author": "Lanavp",
    "date": "2026-09-17",
    "rating": 5,
    "order": "Раздел с командой в mycoo.io",
    "text": "Задача выполнена раньше срока без потерь в качестве",
    "source": "Kwork",
    "projectSlug": "mycoo-io",
    "featured": false
  },
  {
    "id": "REVIEW-18",
    "author": "Lanavp",
    "date": "2026-09-02",
    "rating": 5,
    "order": "Создание демо-версии списка встреч в AI CRM",
    "text": "Задача выполнена, вовремя и с учётом ТЗ. Данил молодец, как всегда",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-19",
    "author": "Lanavp",
    "date": "2026-08-24",
    "rating": 5,
    "order": "Демо-версия AI-чата для AI CRM",
    "text": "Задание выполнено быстро, все пожелания учтены",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-20",
    "author": "aleksandr_avr",
    "date": "2026-08-24",
    "rating": 5,
    "order": "Доработка веб приложения",
    "text": "Исполнитель в срок и с качеством выполнил работу. Спасибо!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-21",
    "author": "Lanavp",
    "date": "2026-08-23",
    "rating": 5,
    "order": "Реализация прототипа канбан-доски в AI CRM",
    "text": "Задание выполнено. Результатом довольна",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-22",
    "author": "Lanavp",
    "date": "2026-08-22",
    "rating": 5,
    "order": "Dashboard для AI CRM",
    "text": "Задача выполнена. Функционал одной из частей прототип подготовлен. Работаем дальше. Спасибо Данилу за быстрое выполнение и учёт пожеланий",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-23",
    "author": "Lanavp",
    "date": "2026-08-21",
    "rating": 5,
    "order": "Разработка анбординга и формы создания компании",
    "text": "Задача выполнена раньше срока, соответствует заданию, всё супер",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-24",
    "author": "Lanavp",
    "date": "2026-08-20",
    "rating": 5,
    "order": "Создание регистрации в AI CRM",
    "text": "Супер быстрое выполнение. Результатом довольна.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-25",
    "author": "Lanavp",
    "date": "2026-08-19",
    "rating": 5,
    "order": "Лендинг для CRM",
    "text": "Отличная работа, быстрое выполнение. Все пожелания по заказу были учтены.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-26",
    "author": "mashamaratova",
    "date": "2026-04-18",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Спасибо большое! Очень выручил! И сделал все профессионально!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-27",
    "author": "ALLSMM",
    "date": "2026-03-13",
    "rating": 5,
    "order": "Веб-приложение для новостного сайта",
    "text": "Отлично выполнил работу. Внес все правки, рекомендую!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-28",
    "author": "ALLSMM",
    "date": "2026-03-06",
    "rating": 5,
    "order": "Дизайн новостного сайта в Figma",
    "text": "Отлично выполнил первый этап работу над сайтом. Рекомендую исполнителя к сотрудничеству!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-29",
    "author": "mashamaratova",
    "date": "2026-04-09",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Прекрасно справился с проектом: проявил ответственность, внимательность к деталям и высокий уровень профессионализма. Работа выполнена качественно и в срок. Спасибо!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-30",
    "author": "mashamaratova",
    "date": "2026-04-09",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Отлично помог с IT-проектом: быстро включился в задачу, качественно всё выполнил и довёл результат до конца. Надёжный и профессиональный человек, с которым приятно работать.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-31",
    "author": "mashamaratova",
    "date": "2026-04-09",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Человек профессионал своего дела! И всегда готов помочь, если что-то не устраивает! Очень рада, что нашла такого профессионала! Спасибо огромное! Всем советую!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-32",
    "author": "mashamaratova",
    "date": "2026-03-17",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Спасибо большое! Все отчеты заполнил правильно! Очень рада, что нашла такого хорошего человека, который смог выполнить мою работу без каких либо проблем!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-33",
    "author": "mashamaratova",
    "date": "2026-03-02",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Спасибо большое! Задание выполнено замечательно и очень быстро! Рекомендую!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-34",
    "author": "faa21",
    "date": "2026-01-12",
    "rating": 5,
    "order": "Создам адаптивный сайт под ключ с нуля на JavaScript. React, Next JS",
    "text": "Данил очень выручил меня в очередной раз и справился с задачей, как всегда, быстро! Сделал все четко, по ТЗ!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-35",
    "author": "faa21",
    "date": "2026-01-11",
    "rating": 5,
    "order": "Back-end Сервер под ключ на Nest JS. Серверная часть для сайта",
    "text": "Работа сделана быстро и качественно, исполнитель всегда на связи, что очень радует. Буду обращаться еще!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-36",
    "author": "faa21",
    "date": "2026-01-11",
    "rating": 5,
    "order": "Написание API с внедрением Yandex Cloud",
    "text": "Нужно было написать API с внедрением Yandex Cloud. Данил справился отлично! Спасибо большое за качественную работу.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-37",
    "author": "Kate_UI_UX_design",
    "date": "2025-09-12",
    "rating": 5,
    "order": "Деплой сайта HTML",
    "text": "Заказ был выполнен очень быстро! Спасибо",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-38",
    "author": "wiiw",
    "date": "2025-03-20",
    "rating": 5,
    "order": "Доработка веб-приложения ReactJS",
    "text": "Все супер, остался рад, выполнил все по тз, очень рекомендую! )",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-39",
    "author": "Kotavr1976",
    "date": "2024-10-23",
    "rating": 5,
    "order": "Решение теста по React JS + Jquery",
    "text": "Была маленькая задачка-тест, вставить правильные значения в поля Exel. И хотя первоначально flofeyka определил срок в 1 сутки, комментируя: \"jQuery, там надо повспоминать\". В итоге оперативно выполнил задачу за пару часов. Сдавшись с первой попытки. Чем люто доставил мне и заказчице. Что сказать? — МО-ЛО-ДЕ-Ц!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-40",
    "author": "studio_sova",
    "date": "2024-10-26",
    "rating": 5,
    "order": "Рефакторинг всего проекта Express JS + Prisma + PostgreSQL",
    "text": "Разработчик помог качественно несколько раз с кодом и проконсультировал. Очень добросовестный",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-41",
    "author": "studio_sova",
    "date": "2024-10-15",
    "rating": 5,
    "order": "Правки сайта ReactJS + ExpressJS + PostgreSQL",
    "text": "Выполнил всё качественно, хорошо проконсультировал. Очень добросовестный разработчик",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-42",
    "author": "workalinaaa",
    "date": "2024-07-29",
    "rating": 5,
    "order": "Размещение PDF-файлов на хостинг и настройка сайта React + Vite TS",
    "text": "ответственный и оперативный верстальщик, еще не раз вернемся с заказами!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-43",
    "author": "mezhakovroman",
    "date": "2024-07-14",
    "rating": 5,
    "order": "Решение проблемы с серверной частью",
    "text": "1. Локальный сайт не работал на хостинге.\n2. Все сделал, все работает и не дорого!\n3. Буду обращаться еще!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-44",
    "author": "valldiss",
    "date": "2024-06-23",
    "rating": 5,
    "order": "Веб-приложение с 5-6 страницами",
    "text": "Обратился к Данилу с особой срочностью по срокам выполнения заказа, он взялся и сделал отличный сайт за пару часов, это показывает крутой уровень его мастерства, обращайтесь к нему)",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-45",
    "author": "Sasha_Koroch",
    "date": "2024-06-18",
    "rating": 5,
    "order": "Интернет-магазин full-stack",
    "text": "Я осталась очень довольна выполненной работой этого специалиста. Могу с уверенностью рекомендовать данного разработчика. Работая с ним, я была приятно впечатлена его высоким профессионализмом и компетентностью. Когда у меня возникали вопросы, он всегда быстро и понятно отвечал, вникая в суть проблемы и предлагая эффективные решения.",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-46",
    "author": "seny2219zzz",
    "date": "2024-06-08",
    "rating": 5,
    "order": "Сайт с нуля на JavaScript. React + Express JS or TS",
    "text": "Прекрасный кодер! Сделал всё быстро и качественно в минимальный срок! Все поправки быстро и хорошо выполнял. Рекомендую!",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  },
  {
    "id": "REVIEW-47",
    "author": "Raizy",
    "date": "2024-05-30",
    "rating": 5,
    "order": "Сайт-визитка для университета",
    "text": "1) нужно было доработать сайт с использованием Java, CSS, HTML и react по макету\n2) работа выполнена быстро и качественно рекомендую однозначно",
    "source": "Kwork",
    "projectSlug": null,
    "featured": false
  }
];

/** Все отзывы от новых к старым */
export const reviewsNewestFirst = () =>
  [...REVIEWS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const featuredReviews = () => REVIEWS.filter((r) => r.featured);

/** Статистика считается из данных, а не вводится вручную */
export function reviewStats() {
  const count = REVIEWS.length;
  const avg = count ? REVIEWS.reduce((s, r) => s + r.rating, 0) / count : 0;
  const perAuthor = new Map<string, number>();
  for (const r of REVIEWS) perAuthor.set(r.author, (perAuthor.get(r.author) ?? 0) + 1);
  const repeatCustomers = [...perAuthor.values()].filter((n) => n > 1).length;
  const firstYear = count ? Math.min(...REVIEWS.map((r) => Number(r.date.slice(0, 4)))) : null;
  return { count, avg, customers: perAuthor.size, repeatCustomers, firstYear };
}
