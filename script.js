// ============================================
// ОШ АВТОВОКЗАЛ — JAVASCRIPT (FIXED VERSION)
// ============================================

const translations = {
    kg: {
        siteTitle: "Ош Автовокзалы", navSearch: "Рейстерди издөө", navTickets: "Менин билеттерим",
        navAbout: "Биз жөнүндө", navHelp: "Жардам",
        heroTitle: "Ош шаарынын автовокзалы",
        heroSubtitle: "Кыргызстан боюнча жана анын чегинен тышкары саякаттоодо ишенимдүү өнөктөшүңүз. Заманбап автобустар, ыңгайлуу орундар, кооптуу саякат.",
        oshBadge: "Кыргызстандын түштүк борбору", labelFrom: "Кайдан", labelTo: "Кайда",
        selectDestination: "Багытты тандаңыз же жазыңыз", labelDate: "Саякат күнү",
        labelTime: "Убакыт (саат)", selectTime: "Убакытты тандаңыз",
        btnSearch: "🔍 Издөө", resultsTitle: "🚌 Алынган рейстер",
        aboutTitle: "Ош автовокзалы жөнүндө",
        aboutSubtitle: "1965-жылдан бери Кыргызстандын түштүгүнүн негизги транспорттук борбору",
        aboutItem1Title: "Заманбап терминал",
        aboutItem1Text: "Автовокзалдын жаңы имараты 2020-жылы ачылды. Кондиционер системасы, Wi-Fi, буюмдарды сактоо камералары жана ыңгайлуу күтүү залдары менен жабдылган.",
        aboutItem2Title: "Күнүнө 50+ рейс",
        aboutItem2Text: "Ошту Кыргызстандын, Өзбекстандын, Казакстандын жана Россиянын шаарлары менен байланыштырабыз. Эл аралык рейстер жайгашкан жерде бажы расмилештирилген.",
        aboutItem3Title: "Коопсуздук баарынан жогору",
        aboutItem3Text: "Бардык автобустар күн сайын техникалык текшерүүдөн өтөт. 10 жылдан ашык тажрыйбасы бар айдоочулар. Ар бир жүрүшүнүн камсыздандыруу баасына киргизилген.",
        aboutStoryTitle: "Тарых жана миссия",
        aboutStoryText1: "Ош автовокзалы — бул жөн гана транспорттук инфраструктура эмес, бул Улуу Жибек Жолунун байыркы соода жолдору кайышкан Кыргызстандын түштүк аймагынын дарбазасы.",
        aboutStoryText2: "Биздин миссиябыз — аймак тургундары жана коноктору үчүн жеткиликтүү жана сапаттуу транспорттук байланышты камсыз кылуу. Биз жылына 2 миллиондон ашык жүрүшүн ташыйбыз, үй-бүлөлөрдү, досторду ишкерлерди байланыштырабыз.",
        labelAddress: "Дарек:", addressValue: "Ош ш., Масалиев проспекти, 1",
        labelPhone: "Телефон:", labelHours: "Иш режими:", hoursValue: "түндүк-боюнча",
        myTicketsTitle: "🎫 Менин билеттерим", seatSelectionTitle: "Автобуста орун тандоо",
        driverLabel: "АЙДООЧУ", legendAvailable: "Бош", legendSelected: "Тандалды",
        legendOccupied: "Ээленген", summaryRoute: "Багыт:", summarySeat: "Тандалган орун:",
        summaryPrice: "Баасы:", btnCancel: "Болдурбоо", btnBook: "Орун брондоо",
        btnDownloadPDF: "PDF чек", helpTitle: "Маалыматтык кызмат",
        helpSubtitle: "Суроо бериңиз же көйгөйдү сүрөттөп бериңиз", labelName: "Сиздин атыңыз",
        labelEmail: "Email (кошумча)", labelProblem: "Көйгөйдүн сүрөттөмөсү",
        btnSend: "Кайрылуу жөнөтүү", btnCall: "Чалуу",
        footerContacts: "Байланыштар", footerRoutes: "Багыттар", footerServices: "Кызматтар",
        footerInfo: "Маалымат", footerLuggage: "Буюмдарды сактоо камерасы",
        footerParking: "Унаа токтотуучу жай", footerCafe: "Кафе жана дүкөндөр",
        footerRules: "Ташуу эрежелери", footerRefund: "Билетти кайтаруу",
        footerPrivacy: "Купуялык саясаты",
        copyright: "© 2026 Ош автовокзалы. Бардык укуктар корголгон.",
        toastSeatBooked: "№{seat} орун ийгиликтүү брондалды!",
        toastFormSent: "✅ Кайрылуу жөнөтүлдү! Биз жакынкы убакытта сиз менен байланышабыз.",
        toastFormSentEmail: "📧 Кошумча: Сиздин почтаңызга кабар келди!",
        toastFillAllFields: "Сураныч, бардык талааларды толтуруңуз",
        toastSelectDestination: "Сураныч, багытты, датаны жана убакытты тандаңыз",
        toastNoRoutesForTime: "Тандаган убакытта рейстер жок. Башка убакытты тандап көрүңүз.",
        emptyTicketsTitle: "Сизде активдүү билеттер жок",
        emptyTicketsText: "Рейстерди издөө аркылуу билет брондоңуз",
        btnFindRoute: "Рейс издөө", priceSuffix: "сом", seatsAvailable: "бош орун",
        seatsWarning: "Аз орун калды!",
        adminTitle: "👤 Админ панели", adminSubtitle: "системасына кирүү",
        adminLoginLabel: "Логин", adminPasswordLabel: "Пароль", adminEnterBtn: "Кирүү",
        adminWrong: "Логин же пароль туура эмес!", adminSuccess: "Админ панелине кирдиниз!",
        adminPanelSubtitle: "Автовокзал башкаруу системасы",
        adminTabDashboard: "Башкы бет", adminTabRoutes: "Рейстер",
        adminTabBookings: "Брондоолор", adminTabAdd: "+ Рейс кошуу",
        adminTabLogs: "📝 Логдар", adminLogout: "Чыгуу",
        statTotalRoutes: "Бардык рейстер", statTotalBookings: "Брондоолор",
        statTotalRevenue: "Киреше (сом)", statTodayRoutes: "Бүгүнкү рейстер",
        statActiveRoutes: "Активдүү рейстер", statOccupancy: "Бош орундар %",
        quickActions: "Тез аракеттер", btnExportCSV: "📊 CSV экспорт",
        btnClearBookings: "🗑 Бардык брондоолорду тазалоо",
        adminRoutesTitle: "Бардык рейстер", adminBookingsTitle: "Бардык брондоолор",
        adminAddTitle: "Жаңы рейс кошуу", adminLogsTitle: "Системалык логдар",
        btnClearLogs: "Логдарды тазалоо", thRoute: "Багыт", thTime: "Убакыт",
        thPrice: "Баа", thOccupancy: "Толуктук", thActions: "Аракеттер",
        thTicket: "Билет №", thSeat: "Орун", thDate: "Дата", thStatus: "Статус",
        btnAddRoute: "Рейс кошуу", freqDaily: "Күн сайын", freqNight: "Түнкү",
        freqIntl: "Эл аралык", freq2Hours: "Ар бир 2 саат",
        btnDelete: "Өчүрүү", btnEdit: "Өзгөртүү", btnSave: "Сактоо",
        statusConfirmed: "Тастыкталды", statusCancelled: "Жокко чыгарылды",
        statusCompleted: "Аяктады", labelDuration: "Узактыгы",
        labelDistance: "Аралык", labelFrequency: "Жыштыгы",
        labelBusType: "Автобус түрү", labelSeatsCount: "Орундар саны",
        editRouteTitle: "Рейс өзгөртүү",
        toastRouteAdded: "Жаңы рейс ийгиликтүү кошулду!",
        toastRouteUpdated: "Рейс ийгиликтүү жаңыланды!",
        toastRouteDeleted: "Рейс ийгиликтүү өчүрүлдү!",
        toastBookingCancelled: "Брондоо жокко чыгарылды!",
        toastBookingCompleted: "Брондоо аяктады!",
        toastPasswordChanged: "Пароль ийгиликтүү өзгөртүлдү!",
        toastPasswordWrong: "Учурдагы пароль туура эмес!",
        toastPasswordMismatch: "Жаңы паролдор дал келбейт!",
        toastSessionExpired: "Сессия аяктады. Кайра кириниз.",
        toastExportSuccess: "CSV файлы ийгиликтүү экспортталды!",
        toastClearConfirm: "Бардык брондоолор тазаланды!",
        confirmDeleteRoute: "Бул рейсти чын эле өчүргүңүз келеби?",
        confirmDeleteBooking: "Бул брондону чын эле өчүргүңүз келеби?",
        confirmClearBookings: "Бардык брондоолорду тазалоо? Бул аракетти кайра кайтаруу мүмкүн эмес!"
    },
    ru: {
        siteTitle: "Автовокзал Ош", navSearch: "Поиск рейсов", navTickets: "Мои билеты",
        navAbout: "О нас", navHelp: "Справка",
        heroTitle: "Автовокзал города Ош",
        heroSubtitle: "Ваш надёжный партнёр в путешествиях по Кыргызстану и за его пределами. Современные автобусы, комфортные места, безопасная поездка.",
        oshBadge: "Южная столица Кыргызстана", labelFrom: "Откуда", labelTo: "Куда",
        selectDestination: "Выберите или введите направление", labelDate: "Дата поездки",
        labelTime: "Время (час)", selectTime: "Выберите время",
        btnSearch: "🔍 Найти рейсы", resultsTitle: "🚌 Доступные рейсы",
        aboutTitle: "О Автовокзале Ош",
        aboutSubtitle: "Главный транспортный узел юга Кыргызстана с 1965 года",
        aboutItem1Title: "Современный терминал",
        aboutItem1Text: "Новое здание автовокзала открыто в 2020 году. Оснащено системой кондиционирования, Wi-Fi, камерами хранения и комфортными залами ожидания.",
        aboutItem2Title: "50+ ежедневных рейсов",
        aboutItem2Text: "Соединяем Ош с городами Кыргызстана, Узбекистана, Казахстана и России. Международные рейсы с таможенным оформлением на месте.",
        aboutItem3Title: "Безопасность превыше всего",
        aboutItem3Text: "Все автобусы проходят ежедневный техосмотр. Водители с опытом работы от 10 лет. Страхование каждого пассажира включено в стоимость билета.",
        aboutStoryTitle: "История и миссия",
        aboutStoryText1: "Автовокзал Ош — это не просто транспортная инфраструктура, это ворота в южный регион Кыргызстана, где сходятся древние торговые пути Великого Шёлкового пути.",
        aboutStoryText2: "Наша миссия — обеспечить доступное и качественное транспортное сообщение для жителей и гостей региона. Мы гордимся тем, что ежегодно перевозим более 2 миллионов пассажиров, связывая семьи, друзей и деловых партнёров.",
        labelAddress: "Адрес:", addressValue: "г. Ош, проспект Масалиева, 1",
        labelPhone: "Телефон:", labelHours: "Режим работы:", hoursValue: "круглосуточно",
        myTicketsTitle: "🎫 Мои билеты", seatSelectionTitle: "Выбор места в автобусе",
        driverLabel: "ВОДИТЕЛЬ", legendAvailable: "Свободно", legendSelected: "Выбрано",
        legendOccupied: "Занято", summaryRoute: "Маршрут:", summarySeat: "Выбранное место:",
        summaryPrice: "Стоимость:", btnCancel: "Отмена", btnBook: "Забронировать место",
        btnDownloadPDF: "PDF чек", helpTitle: "Справочная служба",
        helpSubtitle: "Задайте вопрос или опишите проблему", labelName: "Ваше имя",
        labelEmail: "Email (дополнительно)", labelProblem: "Описание проблемы",
        btnSend: "Отправить обращение", btnCall: "Позвонить",
        footerContacts: "Контакты", footerRoutes: "Направления", footerServices: "Услуги",
        footerInfo: "Информация", footerLuggage: "Камера хранения",
        footerParking: "Парковка", footerCafe: "Кафе и магазины",
        footerRules: "Правила перевозки", footerRefund: "Возврат билетов",
        footerPrivacy: "Политика конфиденциальности",
        copyright: "© 2026 Автовокзал Ош. Все права защищены.",
        toastSeatBooked: "Место №{seat} успешно забронировано!",
        toastFormSent: "✅ Обращение отправлено! Мы свяжемся с вами в ближайшее время.",
        toastFormSentEmail: "📧 Также: проверьте вашу почту!",
        toastFillAllFields: "Пожалуйста, заполните все поля",
        toastSelectDestination: "Пожалуйста, выберите направление, дату и время",
        toastNoRoutesForTime: "На выбранное время рейсов нет. Попробуйте другое время.",
        emptyTicketsTitle: "У вас нет активных билетов",
        emptyTicketsText: "Забронируйте билет через поиск рейсов",
        btnFindRoute: "Найти рейс", priceSuffix: "сом", seatsAvailable: "мест свободно",
        seatsWarning: "Осталось мало мест!",
        adminTitle: "👤 Панель администратора", adminSubtitle: "Вход в систему",
        adminLoginLabel: "Логин", adminPasswordLabel: "Пароль", adminEnterBtn: "Войти",
        adminWrong: "Неверный логин или пароль!", adminSuccess: "Вы вошли в админ-панель!",
        adminPanelSubtitle: "Система управления автовокзалом",
        adminTabDashboard: "Главная", adminTabRoutes: "Рейсы",
        adminTabBookings: "Бронирования", adminTabAdd: "+ Добавить рейс",
        adminTabLogs: "📝 Логи", adminLogout: "Выйти",
        statTotalRoutes: "Всего рейсов", statTotalBookings: "Бронирований",
        statTotalRevenue: "Доход (сом)", statTodayRoutes: "Рейсов сегодня",
        statActiveRoutes: "Активных рейсов", statOccupancy: "Заполненность %",
        quickActions: "Быстрые действия", btnExportCSV: "📊 CSV экспорт",
        btnClearBookings: "🗑 Очистить все бронирования",
        adminRoutesTitle: "Все рейсы", adminBookingsTitle: "Все бронирования",
        adminAddTitle: "Добавить новый рейс", adminLogsTitle: "Системные логи",
        btnClearLogs: "Очистить логи", thRoute: "Маршрут", thTime: "Время",
        thPrice: "Цена", thOccupancy: "Заполненность", thActions: "Действия",
        thTicket: "Билет №", thSeat: "Место", thDate: "Дата", thStatus: "Статус",
        btnAddRoute: "Добавить рейс", freqDaily: "Ежедневно", freqNight: "Ночной",
        freqIntl: "Международный", freq2Hours: "Каждые 2 часа",
        btnDelete: "Удалить", btnEdit: "Изменить", btnSave: "Сохранить",
        statusConfirmed: "Подтверждён", statusCancelled: "Отменён",
        statusCompleted: "Завершён", labelDuration: "Длительность",
        labelDistance: "Расстояние", labelFrequency: "Частота",
        labelBusType: "Тип автобуса", labelSeatsCount: "Количество мест",
        editRouteTitle: "Изменить рейс",
        toastRouteAdded: "Новый рейс успешно добавлен!",
        toastRouteUpdated: "Рейс успешно обновлён!",
        toastRouteDeleted: "Рейс успешно удалён!",
        toastBookingCancelled: "Бронирование отменено!",
        toastBookingCompleted: "Бронирование завершено!",
        toastPasswordChanged: "Пароль успешно изменён!",
        toastPasswordWrong: "Текущий пароль неверен!",
        toastPasswordMismatch: "Новые пароли не совпадают!",
        toastSessionExpired: "Сессия истекла. Войдите снова.",
        toastExportSuccess: "CSV файл успешно экспортирован!",
        toastClearConfirm: "Все бронирования очищены!",
        confirmDeleteRoute: "Вы действительно хотите удалить этот рейс?",
        confirmDeleteBooking: "Вы действительно хотите удалить это бронирование?",
        confirmClearBookings: "Очистить все бронирования? Это действие нельзя отменить!"
    }
};

// Default routes data
const defaultRoutesData = {
    'Ош': [
        { id: 1, to: 'Бишкек', price: 1200, duration: '12ч', distance: '680 км', departure: '07:00', arrival: '19:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 2, to: 'Бишкек', price: 1200, duration: '12ч', distance: '680 км', departure: '19:00', arrival: '07:00', frequency: 'Ночной', busType: 'lux', seats: 19 },
        { id: 3, to: 'Жалал-Абад', price: 300, duration: '2ч', distance: '90 км', departure: '08:00', arrival: '10:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 4, to: 'Жалал-Абад', price: 300, duration: '2ч', distance: '90 км', departure: '14:00', arrival: '16:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 5, to: 'Баткен', price: 600, duration: '4ч', distance: '180 км', departure: '09:00', arrival: '13:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 6, to: 'Ташкент', price: 800, duration: '5ч', distance: '220 км', departure: '06:00', arrival: '11:00', frequency: 'Международный', busType: 'lux', seats: 19 },
        { id: 7, to: 'Алматы', price: 1500, duration: '10ч', distance: '450 км', departure: '07:30', arrival: '17:30', frequency: 'Международный', busType: 'lux', seats: 19 },
        { id: 8, to: 'Кара-Суу', price: 150, duration: '45м', distance: '25 км', departure: '07:00', arrival: '07:45', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 9, to: 'Узген', price: 200, duration: '1ч 30м', distance: '55 км', departure: '08:30', arrival: '10:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 10, to: 'Нарын', price: 900, duration: '8ч', distance: '380 км', departure: '06:30', arrival: '14:30', frequency: 'Ежедневно', busType: 'comfort', seats: 19 }
    ],
    'Жалал-Абад': [
        { id: 101, to: 'Ош', price: 300, duration: '2ч', distance: '90 км', departure: '09:00', arrival: '11:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 102, to: 'Ош', price: 300, duration: '2ч', distance: '90 км', departure: '15:00', arrival: '17:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 },
        { id: 103, to: 'Бишкек', price: 1000, duration: '8ч', distance: '540 км', departure: '08:00', arrival: '16:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 104, to: 'Баткен', price: 400, duration: '3ч', distance: '120 км', departure: '10:00', arrival: '13:00', frequency: 'Ежедневно', busType: 'standard', seats: 19 }
    ],
    'Бишкек': [
        { id: 201, to: 'Ош', price: 1200, duration: '12ч', distance: '680 км', departure: '08:00', arrival: '20:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 202, to: 'Ош', price: 1200, duration: '12ч', distance: '680 км', departure: '20:00', arrival: '08:00', frequency: 'Ночной', busType: 'lux', seats: 19 },
        { id: 203, to: 'Жалал-Абад', price: 1000, duration: '8ч', distance: '540 км', departure: '09:00', arrival: '17:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 204, to: 'Талас', price: 400, duration: '4ч', distance: '200 км', departure: '10:00', arrival: '14:00', frequency: 'Ежедневно', busType: 'standard', seats: 19 }
    ],
    'Баткен': [
        { id: 301, to: 'Ош', price: 600, duration: '4ч', distance: '180 км', departure: '08:00', arrival: '12:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 },
        { id: 302, to: 'Исфана', price: 250, duration: '1ч 30м', distance: '60 км', departure: '09:30', arrival: '11:00', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 }
    ],
    'Ташкент': [
        { id: 401, to: 'Ош', price: 800, duration: '5ч', distance: '220 км', departure: '14:00', arrival: '19:00', frequency: 'Международный', busType: 'lux', seats: 19 },
        { id: 402, to: 'Фергана', price: 500, duration: '3ч', distance: '150 км', departure: '08:00', arrival: '11:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 }
    ],
    'Алматы': [
        { id: 501, to: 'Ош', price: 1500, duration: '10ч', distance: '450 км', departure: '08:00', arrival: '18:00', frequency: 'Международный', busType: 'lux', seats: 19 },
        { id: 502, to: 'Бишкек', price: 800, duration: '4ч', distance: '240 км', departure: '09:00', arrival: '13:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 }
    ],
    'Кара-Суу': [
        { id: 601, to: 'Ош', price: 150, duration: '45м', distance: '25 км', departure: '08:00', arrival: '08:45', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 }
    ],
    'Узген': [
        { id: 701, to: 'Ош', price: 200, duration: '1ч 30м', distance: '55 км', departure: '09:00', arrival: '10:30', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 }
    ],
    'Нарын': [
        { id: 801, to: 'Ош', price: 900, duration: '8ч', distance: '380 км', departure: '07:00', arrival: '15:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 }
    ],
    'Исфана': [
        { id: 901, to: 'Баткен', price: 250, duration: '1ч 30м', distance: '60 км', departure: '12:00', arrival: '13:30', frequency: 'Каждые 2 часа', busType: 'standard', seats: 19 }
    ],
    'Талас': [
        { id: 1001, to: 'Бишкек', price: 400, duration: '4ч', distance: '200 км', departure: '15:00', arrival: '19:00', frequency: 'Ежедневно', busType: 'standard', seats: 19 }
    ],
    'Фергана': [
        { id: 1101, to: 'Ташкент', price: 500, duration: '3ч', distance: '150 км', departure: '14:00', arrival: '17:00', frequency: 'Ежедневно', busType: 'comfort', seats: 19 }
    ]
};

let routesData = {};

const state = {
    currentRoute: null, selectedSeat: null, bookedSeats: {}, tickets: [],
    darkMode: false, currentLang: 'kg', mobileMenuOpen: false,
    adminSession: null, adminSessionTimer: null, logs: []
};

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const savedRoutes = localStorage.getItem('oshBusRoutes');
    if (savedRoutes) {
        try { routesData = JSON.parse(savedRoutes); }
        catch (e) { routesData = JSON.parse(JSON.stringify(defaultRoutesData)); saveRoutes(); }
    } else { routesData = JSON.parse(JSON.stringify(defaultRoutesData)); saveRoutes(); }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('travelDate').valueAsDate = tomorrow;

    loadFromStorage();

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) toggleTheme();

    const savedLang = localStorage.getItem('oshBusLang');
    if (savedLang === 'ru') { toggleLanguage(); }

    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    createParticles();
    applyTranslations();
    loadLogs();
});

function createParticles() {
    const container = document.querySelector('.bg-animation');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'float-item';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particle.textContent = ['\u2726', '\u2022', '\u25E6', '\u2727'][Math.floor(Math.random() * 4)];
        particle.style.fontSize = (0.5 + Math.random() * 0.5) + 'rem';
        container.appendChild(particle);
    }
}

// ============================================================
// LOGGING SYSTEM
// ============================================================
function addLog(type, user, action, details) {
    const log = { id: Date.now(), timestamp: new Date().toISOString(), type, user, action, details: details || '' };
    state.logs.unshift(log);
    if (state.logs.length > 100) state.logs.pop();
    saveLogs();
}
function saveLogs() { localStorage.setItem('oshBusLogs', JSON.stringify(state.logs)); }
function loadLogs() {
    const saved = localStorage.getItem('oshBusLogs');
    if (saved) { try { state.logs = JSON.parse(saved); } catch (e) { state.logs = []; } }
}
function renderAdminLogs() {
    const tbody = document.getElementById('admin-logs-list');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (state.logs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-light);padding:2rem;">' + (state.currentLang === 'kg' ? 'Логдар жок' : 'Нет логов') + '</td></tr>';
        return;
    }
    state.logs.slice(0, 50).forEach(log => {
        const date = new Date(log.timestamp);
        const tr = document.createElement('tr');
        const typeColor = log.type === 'error' ? 'var(--primary)' : log.type === 'success' ? 'var(--accent)' : 'var(--secondary)';
        tr.innerHTML = '<td>' + date.toLocaleString() + '</td><td><span style="color:' + typeColor + ';font-weight:700;">' + log.type + '</span></td><td>' + log.user + '</td><td>' + log.action + '</td><td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;">' + log.details + '</td>';
        tbody.appendChild(tr);
    });
}
function clearLogs() {
    const t = translations[state.currentLang];
    if (!confirm('Логдарды тазалоо?')) return;
    state.logs = []; saveLogs(); renderAdminLogs();
    showToast(t.toastClearConfirm, 'success');
}

// ============================================================
// MOBILE MENU
// ============================================================
function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    const btn = document.querySelector('.burger-btn');
    const menu = document.getElementById('navMobile');
    const overlay = document.querySelector('.menu-overlay');
    if (state.mobileMenuOpen) {
        btn.classList.add('active'); menu.classList.add('active');
        overlay.classList.add('active'); document.body.style.overflow = 'hidden';
    } else closeMobileMenu();
}
function closeMobileMenu() {
    state.mobileMenuOpen = false;
    document.querySelector('.burger-btn').classList.remove('active');
    document.getElementById('navMobile').classList.remove('active');
    document.querySelector('.menu-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================================
// LANGUAGE
// ============================================================
function toggleLanguage() {
    state.currentLang = state.currentLang === 'kg' ? 'ru' : 'kg';
    localStorage.setItem('oshBusLang', state.currentLang);
    applyTranslations();
    const btn = document.querySelector('.lang-toggle');
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => btn.style.transform = '', 200);
}
function applyTranslations() {
    const t = translations[state.currentLang];
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
            else el.textContent = t[key];
        }
    });
    document.documentElement.lang = state.currentLang === 'kg' ? 'ky' : 'ru';
}

// ============================================================
// TIME OPTIONS UPDATE
// ============================================================
function updateTimeOptions() {
    const dateInput = document.getElementById('travelDate').value;
    const timeSelect = document.getElementById('travelTime');
    if (!dateInput) return;
    const selectedDate = new Date(dateInput);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const isToday = selectedDate.getTime() === today.getTime();
    if (isToday) {
        const currentHour = new Date().getHours();
        timeSelect.querySelectorAll('option').forEach(option => {
            if (option.value) { const hour = parseInt(option.value.split(':')[0]); option.disabled = hour <= currentHour; }
        });
    } else {
        timeSelect.querySelectorAll('option').forEach(option => { option.disabled = false; });
    }
}

// ============================================================
// ROUTES SEARCH
// ============================================================
function updateDestinations() {}

function searchRoutes(e) {
    e.preventDefault();
    const from = document.getElementById('fromCity').value.trim();
    const to = document.getElementById('toCity').value.trim();
    const date = document.getElementById('travelDate').value;
    const time = document.getElementById('travelTime').value;
    const t = translations[state.currentLang];
    if (!from || !to || !date || !time) { showToast(t.toastSelectDestination, 'error'); return; }
    const container = document.getElementById('routes-container');
    document.getElementById('results-title').style.display = 'flex';
    container.innerHTML = '<div class="loader"></div>';
    setTimeout(() => {
        const routes = routesData[from] || [];
        let filtered = routes.filter(r => r.to === to);
        if (time) {
            const selectedHour = parseInt(time.split(':')[0]);
            const selectedMin = parseInt(time.split(':')[1]);
            const selectedTimeMinutes = selectedHour * 60 + selectedMin;
            filtered = filtered.filter(route => {
                const [routeHour, routeMin] = route.departure.split(':').map(Number);
                const routeTimeMinutes = routeHour * 60 + routeMin;
                const diff = routeTimeMinutes - selectedTimeMinutes;
                return diff >= -120 && diff <= 180;
            });
        }
        if (filtered.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><h3>' + (state.currentLang === 'kg' ? 'Рейстер табылган жок' : 'Рейсы не найдены') + '</h3><p>' + t.toastNoRoutesForTime + '</p></div>';
            return;
        }
        renderRoutes(filtered, date, from);
    }, 600);
}

function renderRoutes(routes, date, from) {
    const container = document.getElementById('routes-container');
    const t = translations[state.currentLang];
    const formattedDate = new Date(date).toLocaleDateString(state.currentLang === 'kg' ? 'ky-KG' : 'ru-RU', { day: 'numeric', month: 'long' });
    container.innerHTML = routes.map((route, index) => {
        const bookedForRoute = state.bookedSeats[route.id] || [];
        const totalSeats = route.seats || 19;
        const availableSeats = totalSeats - bookedForRoute.length;
        const occupancyPercent = Math.round((bookedForRoute.length / totalSeats) * 100);
        const busTypeIcon = route.busType === 'lux' ? '⭐' : route.busType === 'comfort' ? '✅' : '○';
        return '<div class="route-card" onclick="openSeatModal(' + route.id + ', \'' + date + '\', \'' + from + '\')" style="animation-delay: ' + (index * 0.1) + 's"><div class="bus-icon">' + busTypeIcon + ' 🚌</div><div class="route-info"><h3>' + from + ' → ' + route.to + '</h3><div class="route-meta"><span>📅 ' + formattedDate + '</span><span>🛣 ' + route.distance + '</span><span>⏱ ' + route.duration + '</span><span style="background:rgba(245,158,11,0.1);padding:0.15rem 0.5rem;border-radius:8px;color:var(--secondary);font-size:0.75rem;">' + route.frequency + '</span></div></div><div class="time-info"><div><div class="departure-time">' + route.departure + '</div><div class="arrival-time">' + route.arrival + '</div></div><div class="duration">⏱ ' + route.duration + '</div></div><div class="price-section"><div class="price">' + route.price + ' ' + t.priceSuffix + '</div><div class="seats-available ' + (availableSeats < 5 ? 'seats-warning' : '') + '">' + (availableSeats < 5 ? '⚠' : '✓') + ' ' + availableSeats + '/' + totalSeats + ' ' + t.seatsAvailable + '</div><div style="font-size:0.75rem;color:var(--text-light);margin-top:0.25rem;">' + occupancyPercent + '% ' + (state.currentLang === 'kg' ? 'толуктуу' : 'заполнено') + '</div></div></div>';
    }).join('');
}

// ============================================================
// SEAT SELECTION
// ============================================================
function openSeatModal(routeId, date, from) {
    const fromCity = from || document.getElementById('fromCity').value;
    const routes = routesData[fromCity] || [];
    const route = routes.find(r => r.id === routeId);
    if (!route) { showToast('Рейс табылган жок', 'error'); return; }
    state.currentRoute = Object.assign({}, route, { date: date, from: fromCity });
    state.selectedSeat = null;
    const t = translations[state.currentLang];
    document.getElementById('modal-route-info').textContent = fromCity + ' → ' + route.to + ', ' + new Date(date).toLocaleDateString(state.currentLang === 'kg' ? 'ky-KG' : 'ru-RU') + ', ' + route.departure;
    renderSeats(routeId, route.seats || 19);
    updateBookingSummary();
    document.getElementById('seatModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function renderSeats(routeId, totalSeats) {
    const container = document.getElementById('seats-container');
    const bookedForRoute = state.bookedSeats[routeId] || [];
    container.innerHTML = '';
    for (let i = 1; i <= totalSeats; i++) {
        const isOccupied = bookedForRoute.includes(i);
        const seat = document.createElement('div');
        seat.className = 'seat ' + (isOccupied ? 'occupied' : '');
        seat.innerHTML = '<span class="seat-number">' + i + '</span>';
        seat.dataset.number = i;
        if (!isOccupied) seat.onclick = () => selectSeat(i, seat);
        container.appendChild(seat);
    }
}

function selectSeat(seatNumber, element) {
    document.querySelectorAll('.seat.selected').forEach(s => s.classList.remove('selected'));
    if (state.selectedSeat === seatNumber) { state.selectedSeat = null; }
    else {
        state.selectedSeat = seatNumber;
        element.classList.add('selected');
        element.style.transform = 'scale(0.9)';
        setTimeout(() => { element.style.transform = 'scale(1.05)'; }, 100);
    }
    updateBookingSummary();
}

function updateBookingSummary() {
    const summary = document.getElementById('booking-summary');
    const bookBtn = document.getElementById('book-btn');
    const t = translations[state.currentLang];
    if (!state.selectedSeat) { summary.style.display = 'none'; bookBtn.disabled = true; return; }
    summary.style.display = 'block'; bookBtn.disabled = false;
    document.getElementById('summary-route').textContent = state.currentRoute.from + ' → ' + state.currentRoute.to;
    document.getElementById('summary-seat').textContent = (state.currentLang === 'kg' ? 'Орун №' : 'Место №') + state.selectedSeat;
    document.getElementById('summary-price').textContent = state.currentRoute.price + ' ' + t.priceSuffix;
}

function bookSeat() {
    if (!state.selectedSeat || !state.currentRoute) return;
    const routeId = state.currentRoute.id;
    const t = translations[state.currentLang];
    if (!state.bookedSeats[routeId]) state.bookedSeats[routeId] = [];
    state.bookedSeats[routeId].push(state.selectedSeat);
    const ticket = { id: 'OSH-' + Date.now(), route: state.currentRoute, seat: state.selectedSeat, bookingTime: new Date().toISOString(), status: 'confirmed' };
    state.tickets.unshift(ticket);
    saveToStorage();
    addLog('success', 'user', 'ticket_booked', ticket.route.from + '->' + ticket.route.to + ', seat ' + ticket.seat);
    createConfetti();
    showToast(t.toastSeatBooked.replace('{seat}', state.selectedSeat), 'success');
    closeModal();
    const from = document.getElementById('fromCity').value;
    const to = document.getElementById('toCity').value;
    const date = document.getElementById('travelDate').value;
    if (from && to && date) {
        const routes = routesData[from] || [];
        const filtered = routes.filter(r => r.to === to);
        renderRoutes(filtered, date, from);
    }
    if (document.getElementById('adminPanelModal').classList.contains('active')) {
        renderAdminDashboard(); renderAdminBookings();
    }
}

function closeModal() {
    document.getElementById('seatModal').classList.remove('active');
    document.body.style.overflow = '';
    state.selectedSeat = null; state.currentRoute = null;
}

// ============================================================
// PDF GENERATION
// ============================================================
function generatePDF(ticket) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const t = translations[state.currentLang];
    const isKg = state.currentLang === 'kg';
    doc.setFillColor(225, 29, 72); doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255); doc.setFontSize(22); doc.setFont('helvetica', 'bold');
    doc.text(isKg ? 'ОШ АВТОВОКЗАЛЫ' : 'АВТОВОКЗАЛ ОШ', 105, 20, { align: 'center' });
    doc.setFontSize(12); doc.setFont('helvetica', 'normal');
    doc.text(isKg ? 'Онлайн билет / Чек' : 'Онлайн билет / Чек', 105, 30, { align: 'center' });
    doc.setTextColor(0, 0, 0); doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    let y = 55; const lineHeight = 12;
    doc.text(isKg ? 'БИЛЕТ НОМЕРИ:' : 'НОМЕР БИЛЕТА:', 20, y); doc.setFont('helvetica', 'normal');
    doc.text(ticket.id, 80, y); y += lineHeight + 5;
    doc.setFont('helvetica', 'bold'); doc.text(isKg ? 'МАРШРУТ:' : 'МАРШРУТ:', 20, y);
    doc.setFont('helvetica', 'normal'); doc.text(ticket.route.from + ' → ' + ticket.route.to, 80, y); y += lineHeight;
    doc.setFont('helvetica', 'bold'); doc.text(isKg ? 'ДАТА:' : 'ДАТА:', 20, y);
    doc.setFont('helvetica', 'normal'); doc.text(new Date(ticket.route.date).toLocaleDateString(isKg ? 'ky-KG' : 'ru-RU'), 80, y); y += lineHeight;
    doc.setFont('helvetica', 'bold'); doc.text(isKg ? 'УБАКЫТ:' : 'ВРЕМЯ:', 20, y);
    doc.setFont('helvetica', 'normal'); doc.text(ticket.route.departure, 80, y); y += lineHeight;
    doc.setFont('helvetica', 'bold'); doc.text(isKg ? 'ОРУН:' : 'МЕСТО:', 20, y);
    doc.setFont('helvetica', 'normal'); doc.text('№' + ticket.seat, 80, y); y += lineHeight;
    doc.setFont('helvetica', 'bold'); doc.text(isKg ? 'БААСЫ:' : 'СТОИМОСТЬ:', 20, y);
    doc.setFont('helvetica', 'normal'); doc.text(ticket.route.price + ' ' + t.priceSuffix, 80, y); y += lineHeight + 5;
    const statusText = ticket.status === 'confirmed' ? (isKg ? 'ТАСТЫКТАЛДЫ' : 'ПОДТВЕРЖДЁН') : ticket.status === 'cancelled' ? (isKg ? 'ЖОККО ЧЫГАРЫЛДЫ' : 'ОТМЕНЁН') : (isKg ? 'АЯКТАДЫ' : 'ЗАВЕРШЁН');
    doc.setFillColor(16, 185, 129); doc.roundedRect(20, y, 60, 10, 3, 3, 'F');
    doc.setTextColor(255, 255, 255); doc.setFontSize(10); doc.text(statusText, 50, y + 7, { align: 'center' }); y += 20;
    doc.setDrawColor(225, 29, 72); doc.setLineWidth(0.5); doc.line(20, y, 190, y); y += 10;
    doc.setFontSize(11); doc.setTextColor(100, 100, 100);
    doc.text(isKg ? 'Дарек: Ош ш., Масалиев проспекти, 1' : 'Адрес: г. Ош, проспект Масалиева, 1', 20, y); y += lineHeight;
    doc.text('Tel: +996 703292926', 20, y); y += lineHeight;
    doc.text(isKg ? 'Билетти отургузуу учурунда көрсөтүңүз' : 'Покажите билет при посадке', 20, y); y += lineHeight + 5;
    doc.setFillColor(240, 240, 240); doc.rect(140, y - 20, 50, 50, 'F');
    doc.setTextColor(0, 0, 0); doc.setFontSize(10); doc.text('QR CODE', 165, y + 5, { align: 'center' });
    doc.setFontSize(9); doc.setTextColor(150, 150, 150);
    doc.text(isKg ? 'Бул документ расмий эмес, текшерүү үчүн гана.' : 'Этот документ не является официальным, только для проверки.', 105, 280, { align: 'center' });
    doc.save('OshBus_Ticket_' + ticket.id + '.pdf');
}

// ============================================================
// HELP MODAL
// ============================================================
function openHelpModal() {
    document.getElementById('helpModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeHelpModal() {
    document.getElementById('helpModal').classList.remove('active');
    document.body.style.overflow = '';
}
async function submitHelpForm(e) {
    e.preventDefault();
    const t = translations[state.currentLang];
    const name = document.getElementById('helpName').value;
    const phone = document.getElementById('helpPhone').value;
    const email = document.getElementById('helpEmail').value;
    const message = document.getElementById('helpMessage').value;
    if (!name || !phone || !message) { showToast(t.toastFillAllFields, 'error'); return; }
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ ...'; btn.disabled = true;
    await new Promise(resolve => setTimeout(resolve, 1500));
    showToast(t.toastFormSent, 'success');
    if (email) setTimeout(() => showToast(t.toastFormSentEmail, 'success'), 2000);
    addLog('info', name, 'help_request', 'Phone: ' + phone + ', Email: ' + (email || 'N/A'));
    closeHelpModal(); e.target.reset();
    btn.innerHTML = originalText; btn.disabled = false;
}

// ============================================================
// SECTION NAVIGATION
// ============================================================
function showSection(section) {
    document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach(a => a.classList.remove('active'));
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('about-section').style.display = 'none';
    document.getElementById('tickets-section').style.display = 'none';
    if (section === 'home') {
        document.getElementById('home-section').style.display = 'block';
        document.getElementById('nav-home').classList.add('active');
        document.getElementById('nav-mobile-home').classList.add('active');
    } else if (section === 'about') {
        document.getElementById('about-section').style.display = 'block';
        document.getElementById('nav-about').classList.add('active');
        document.getElementById('nav-mobile-about').classList.add('active');
    } else if (section === 'tickets') {
        document.getElementById('tickets-section').style.display = 'block';
        document.getElementById('nav-tickets').classList.add('active');
        document.getElementById('nav-mobile-tickets').classList.add('active');
        renderTickets();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// TICKETS
// ============================================================
function renderTickets() {
    const container = document.getElementById('tickets-container');
    const t = translations[state.currentLang];
    if (state.tickets.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🎫</div><h3>' + t.emptyTicketsTitle + '</h3><p>' + t.emptyTicketsText + '</p><button class="btn btn-primary" style="margin-top: 1rem;" onclick="showSection(\'home\')">' + t.btnFindRoute + '</button></div>';
        return;
    }
    container.innerHTML = state.tickets.map((ticket, index) => {
        const statusColors = { confirmed: 'var(--accent)', cancelled: 'var(--primary)', completed: 'var(--gray)' };
        const statusText = ticket.status === 'confirmed' ? t.statusConfirmed : ticket.status === 'cancelled' ? t.statusCancelled : t.statusCompleted;
        const statusColor = statusColors[ticket.status] || 'var(--accent)';
        return '<div class="ticket-card" style="animation-delay: ' + (index * 0.1) + 's"><div class="ticket-info"><div class="ticket-route">' + ticket.route.from + ' → ' + ticket.route.to + '</div><div style="color: ' + statusColor + '; font-weight: 600; margin-top: 0.25rem;">✓ ' + statusText + '</div><div class="ticket-details"><div class="ticket-detail"><strong>' + (state.currentLang === 'kg' ? 'Дата' : 'Дата') + '</strong>' + new Date(ticket.route.date).toLocaleDateString(state.currentLang === 'kg' ? 'ky-KG' : 'ru-RU') + '</div><div class="ticket-detail"><strong>' + (state.currentLang === 'kg' ? 'Убакыт' : 'Время') + '</strong>' + ticket.route.departure + '</div><div class="ticket-detail"><strong>' + (state.currentLang === 'kg' ? 'Орун' : 'Место') + '</strong>№' + ticket.seat + '</div><div class="ticket-detail"><strong>' + (state.currentLang === 'kg' ? 'Баасы' : 'Стоимость') + '</strong>' + ticket.route.price + ' ' + t.priceSuffix + '</div></div><div style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-light);">' + (state.currentLang === 'kg' ? 'Билет номери' : 'Номер билета') + ': <strong>' + ticket.id + '</strong></div><div class="ticket-actions"><button class="btn btn-pdf" onclick="generatePDF(state.tickets[' + index + '])">📥 ' + t.btnDownloadPDF + '</button></div></div><div class="ticket-qr"><div class="qr-code">📱</div><div style="font-size: 0.8rem; text-align: center; position: relative; z-index: 1;">' + (state.currentLang === 'kg' ? 'Отургузуу учурунда көрсөтүңүз' : 'Покажите при посадке') + '</div></div></div>';
    }).join('');
}

function selectDestination(dest, from) {
    document.getElementById('fromCity').value = from;
    document.getElementById('toCity').value = dest;
    showSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function swapCities() {
    const from = document.getElementById('fromCity');
    const to = document.getElementById('toCity');
    if (from.value && to.value) {
        const temp = from.value; from.value = to.value; to.value = temp;
        const btn = document.querySelector('.swap-btn');
        btn.style.transform = 'rotate(360deg)';
        setTimeout(() => btn.style.transform = '', 500);
    } else {
        showToast(state.currentLang === 'kg' ? 'Алгач шаарларды тандаңыз' : 'Сначала выберите города', 'error');
    }
}

function toggleTheme() {
    state.darkMode = !state.darkMode;
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
    const btn = document.querySelector('.theme-toggle');
    btn.style.transform = 'rotate(360deg)';
    setTimeout(() => btn.style.transform = '', 500);
    const logo = document.querySelector('.logo');
    logo.style.color = state.darkMode ? 'var(--text)' : 'white';
}

function saveToStorage() {
    localStorage.setItem('oshBusBookings', JSON.stringify({ bookedSeats: state.bookedSeats, tickets: state.tickets }));
}
function loadFromStorage() {
    const saved = localStorage.getItem('oshBusBookings');
    if (saved) {
        try { const data = JSON.parse(saved); state.bookedSeats = data.bookedSeats || {}; state.tickets = data.tickets || []; }
        catch (e) { state.bookedSeats = {}; state.tickets = []; }
    }
}
function saveRoutes() { localStorage.setItem('oshBusRoutes', JSON.stringify(routesData)); }

function showToast(message, type) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : '⚠';
    toast.innerHTML = '<span style="font-size: 1.5rem;">' + icon + '</span><span style="font-weight: 600;">' + message + '</span>';
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = 'toastSlide 0.4s ease-in-out reverse'; setTimeout(() => toast.remove(), 400); }, 4000);
}

function createConfetti() {
    const colors = ['#e11d48', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

// ============================================================
// ADMIN PANEL — FIXED AND ENHANCED
// ============================================================

// Admin credentials storage
const ADMIN_CREDENTIALS_KEY = 'oshBusAdminCredentials';

function getAdminCredentials() {
    const saved = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
    if (saved) {
        try { return JSON.parse(saved); }
        catch (e) { return { login: 'admin', password: '1234' }; }
    }
    return { login: 'admin', password: '1234' };
}

function saveAdminCredentials(creds) {
    localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(creds));
}

// Session management
const SESSION_DURATION = 15 * 60 * 1000; // 15 minutes

function startAdminSession() {
    state.adminSession = { startTime: Date.now() };
    updateSessionTimer();
    state.adminSessionTimer = setInterval(updateSessionTimer, 1000);
}

function updateSessionTimer() {
    if (!state.adminSession) return;
    const elapsed = Date.now() - state.adminSession.startTime;
    const remaining = Math.max(0, SESSION_DURATION - elapsed);
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const timerEl = document.getElementById('adminSessionTimer');
    if (timerEl) {
        timerEl.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
        if (remaining < 60000) timerEl.style.color = 'var(--primary)';
        else timerEl.style.color = 'var(--text-light)';
    }
    if (remaining <= 0) {
        adminLogout();
        showToast(translations[state.currentLang].toastSessionExpired, 'error');
    }
}

function clearAdminSession() {
    if (state.adminSessionTimer) {
        clearInterval(state.adminSessionTimer);
        state.adminSessionTimer = null;
    }
    state.adminSession = null;
}

function openAdminModal() {
    document.getElementById('adminModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('adminLogin').value = '';
    document.getElementById('adminPass').value = '';
    document.getElementById('adminLoginError').style.display = 'none';
    document.getElementById('changePasswordForm').style.display = 'none';
    document.getElementById('adminLoginForm').style.display = 'block';
}

function closeAdminModal() {
    document.getElementById('adminModal').classList.remove('active');
    document.body.style.overflow = '';
}

function loginAdmin(e) {
    e.preventDefault();
    const login = document.getElementById('adminLogin').value.trim();
    const pass = document.getElementById('adminPass').value;
    const t = translations[state.currentLang];
    const creds = getAdminCredentials();

    if (login === creds.login && pass === creds.password) {
        closeAdminModal();
        startAdminSession();
        openAdminPanel();
        showToast(t.adminSuccess, 'success');
        addLog('success', login, 'admin_login', 'Admin panel accessed');
    } else {
        showToast(t.adminWrong, 'error');
        document.getElementById('adminLoginError').style.display = 'block';
        document.getElementById('adminLoginErrorMsg').textContent = t.adminWrong;
        addLog('error', login, 'admin_login_failed', 'Wrong password attempt');
    }
}

function openChangePasswordForm() {
    document.getElementById('changePasswordForm').style.display = 'block';
    document.getElementById('adminLoginForm').style.display = 'none';
    document.getElementById('changePasswordError').style.display = 'none';
}

function closeChangePasswordForm() {
    document.getElementById('changePasswordForm').style.display = 'none';
    document.getElementById('adminLoginForm').style.display = 'block';
    document.getElementById('changePasswordError').style.display = 'none';
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

function changeAdminPassword() {
    const t = translations[state.currentLang];
    const currentPass = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    const errorEl = document.getElementById('changePasswordError');

    const creds = getAdminCredentials();

    if (currentPass !== creds.password) {
        errorEl.textContent = t.toastPasswordWrong;
        errorEl.style.display = 'block';
        return;
    }
    if (newPass !== confirmPass) {
        errorEl.textContent = t.toastPasswordMismatch;
        errorEl.style.display = 'block';
        return;
    }
    if (newPass.length < 4) {
        errorEl.textContent = state.currentLang === 'kg' ? 'Пароль кеминде 4 символ болушу керек' : 'Пароль должен быть минимум 4 символа';
        errorEl.style.display = 'block';
        return;
    }

    creds.password = newPass;
    saveAdminCredentials(creds);
    showToast(t.toastPasswordChanged, 'success');
    addLog('success', 'admin', 'password_changed', 'Admin password updated');
    closeChangePasswordForm();
}

function openAdminPanel() {
    renderAdminDashboard();
    renderAdminRoutes();
    renderAdminBookings();
    renderAdminLogs();
    document.getElementById('adminPanelModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAdminPanel() {
    document.getElementById('adminPanelModal').classList.remove('active');
    document.body.style.overflow = '';
}

function adminLogout() {
    clearAdminSession();
    closeAdminPanel();
    showToast(translations[state.currentLang].adminLogout + ' - ' + (state.currentLang === 'kg' ? 'Ийгиликтүү' : 'Успешно'), 'success');
    addLog('info', 'admin', 'admin_logout', 'Session ended');
}

function adminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('admin-' + tabName).classList.add('active');
    document.querySelectorAll('.admin-nav button').forEach(b => {
        if (b.getAttribute('onclick') && b.getAttribute('onclick').includes("adminTab('" + tabName + "')")) {
            b.classList.add('active');
        } else if (!b.getAttribute('onclick') || !b.getAttribute('onclick').includes('adminLogout')) {
            b.classList.remove('active');
        }
    });
    if (tabName === 'dashboard') renderAdminDashboard();
    if (tabName === 'routes') renderAdminRoutes();
    if (tabName === 'bookings') renderAdminBookings();
    if (tabName === 'logs') renderAdminLogs();
}

// ============================================================
// ADMIN DASHBOARD
// ============================================================
function renderAdminDashboard() {
    let totalRoutes = 0;
    Object.values(routesData).forEach(arr => totalRoutes += arr.length);
    const totalBookings = state.tickets.length;
    const totalRevenue = state.tickets.reduce((sum, t) => sum + (t.status !== 'cancelled' ? (t.route.price || 0) : 0), 0);
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = state.tickets.filter(t => t.route.date === today && t.status !== 'cancelled').length;

    // Calculate active routes (routes with bookings today or future)
    const activeRouteIds = new Set();
    state.tickets.forEach(t => {
        if (t.status !== 'cancelled' && new Date(t.route.date) >= new Date(today)) {
            activeRouteIds.add(t.route.id);
        }
    });

    // Calculate occupancy
    let totalSeatsAll = 0;
    let occupiedSeats = 0;
    Object.values(routesData).forEach(routes => {
        routes.forEach(route => {
            const seats = route.seats || 19;
            const booked = (state.bookedSeats[route.id] || []).length;
            totalSeatsAll += seats;
            occupiedSeats += booked;
        });
    });
    const occupancyPercent = totalSeatsAll > 0 ? Math.round((occupiedSeats / totalSeatsAll) * 100) : 0;

    document.getElementById('stat-total-routes').textContent = totalRoutes;
    document.getElementById('stat-total-bookings').textContent = totalBookings;
    document.getElementById('stat-total-revenue').textContent = totalRevenue.toLocaleString();
    document.getElementById('stat-today-routes').textContent = todayBookings;
    document.getElementById('stat-active-routes').textContent = activeRouteIds.size;
    document.getElementById('stat-occupancy').textContent = occupancyPercent + '%';
}

// ============================================================
// ADMIN ROUTES MANAGEMENT
// ============================================================
let filteredRoutes = [];

function renderAdminRoutes() {
    const tbody = document.getElementById('admin-routes-list');
    const t = translations[state.currentLang];
    tbody.innerHTML = '';

    const searchTerm = (document.getElementById('routeSearch')?.value || '').toLowerCase();
    const filterFreq = document.getElementById('routeFilter')?.value || 'all';

    filteredRoutes = [];
    Object.entries(routesData).forEach(([from, routes]) => {
        routes.forEach(route => {
            const routeText = (from + ' ' + route.to + ' ' + route.departure + ' ' + route.frequency).toLowerCase();
            const matchesSearch = !searchTerm || routeText.includes(searchTerm);
            const matchesFilter = filterFreq === 'all' || route.frequency === filterFreq;
            if (matchesSearch && matchesFilter) {
                filteredRoutes.push({ from, route });
            }
        });
    });

    if (filteredRoutes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-light);padding:2rem;">' + (state.currentLang === 'kg' ? 'Рейстер жок' : 'Нет рейсов') + '</td></tr>';
        return;
    }

    filteredRoutes.forEach(({ from, route }) => {
        const bookedForRoute = state.bookedSeats[route.id] || [];
        const totalSeats = route.seats || 19;
        const occupancy = Math.round((bookedForRoute.length / totalSeats) * 100);
        const occupancyColor = occupancy >= 80 ? 'var(--primary)' : occupancy >= 50 ? 'var(--secondary)' : 'var(--accent)';

        const tr = document.createElement('tr');
        tr.innerHTML = '<td><strong>' + from + ' → ' + route.to + '</strong><br><small style="color:var(--text-light);">' + route.frequency + '</small></td>' +
            '<td>' + route.departure + '<br><small style="color:var(--text-light);">' + route.duration + '</small></td>' +
            '<td><strong>' + route.price + ' ' + t.priceSuffix + '</strong></td>' +
            '<td><span style="color:' + occupancyColor + ';font-weight:700;">' + bookedForRoute.length + '/' + totalSeats + ' (' + occupancy + '%)</span></td>' +
            '<td><div style="display:flex;gap:0.5rem;">' +
            '<button class="btn" style="padding:0.4rem 0.8rem;font-size:0.85rem;background:var(--secondary);color:white;" onclick="editRoute(\'' + from + '\', ' + route.id + ')">' + t.btnEdit + '</button>' +
            '<button class="btn btn-danger" style="padding:0.4rem 0.8rem;font-size:0.85rem;" onclick="deleteRoute(\'' + from + '\', ' + route.id + ')">' + t.btnDelete + '</button>' +
            '</div></td>';
        tbody.appendChild(tr);
    });
}

function filterAdminRoutes() {
    renderAdminRoutes();
}

function editRoute(from, routeId) {
    const route = routesData[from].find(r => r.id === routeId);
    if (!route) return;

    document.getElementById('editRouteId').value = routeId;
    document.getElementById('editRouteFrom').value = from;
    document.getElementById('editFrom').value = from;
    document.getElementById('editTo').value = route.to;
    document.getElementById('editTime').value = route.departure;
    document.getElementById('editPrice').value = route.price;
    document.getElementById('editDuration').value = route.duration;
    document.getElementById('editDistance').value = route.distance;
    document.getElementById('editFrequency').value = route.frequency;

    document.getElementById('editRouteModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeEditRouteModal() {
    document.getElementById('editRouteModal').classList.remove('active');
    document.body.style.overflow = '';
}

function saveEditRoute(e) {
    e.preventDefault();
    const t = translations[state.currentLang];
    const routeId = parseInt(document.getElementById('editRouteId').value);
    const from = document.getElementById('editRouteFrom').value;
    const to = document.getElementById('editTo').value.trim();
    const time = document.getElementById('editTime').value;
    const price = parseInt(document.getElementById('editPrice').value);
    const duration = document.getElementById('editDuration').value || '—';
    const distance = document.getElementById('editDistance').value || '—';
    const frequency = document.getElementById('editFrequency').value;

    if (!to || !time || !price) {
        showToast(t.toastFillAllFields, 'error');
        return;
    }

    const routeIndex = routesData[from].findIndex(r => r.id === routeId);
    if (routeIndex === -1) return;

    const [hours, mins] = time.split(':');
    const depHour = parseInt(hours);
    const depMin = parseInt(mins);
    const durMatch = duration.match(/(\d+)/);
    const durHours = durMatch ? parseInt(durMatch[1]) : 2;
    const arrHour = (depHour + durHours) % 24;
    const arrival = String(arrHour).padStart(2, '0') + ':' + String(depMin).padStart(2, '0');

    routesData[from][routeIndex] = Object.assign({}, routesData[from][routeIndex], {
        to: to, price: price, duration: duration, distance: distance,
        departure: time, arrival: arrival, frequency: frequency
    });

    saveRoutes();
    renderAdminRoutes();
    renderAdminDashboard();
    closeEditRouteModal();
    showToast(t.toastRouteUpdated, 'success');
    addLog('success', 'admin', 'route_updated', from + '->' + to + ' (ID:' + routeId + ')');
}

function deleteRoute(from, routeId) {
    const t = translations[state.currentLang];
    if (!confirm(t.confirmDeleteRoute)) return;

    routesData[from] = routesData[from].filter(r => r.id !== routeId);
    if (routesData[from].length === 0) delete routesData[from];

    // Also remove associated bookings
    state.tickets = state.tickets.filter(t => t.route.id !== routeId);
    delete state.bookedSeats[routeId];
    saveToStorage();
    saveRoutes();
    renderAdminRoutes();
    renderAdminDashboard();
    renderAdminBookings();
    showToast(t.toastRouteDeleted, 'success');
    addLog('success', 'admin', 'route_deleted', from + ' (ID:' + routeId + ')');
}

// ============================================================
// ADMIN BOOKINGS MANAGEMENT
// ============================================================
function renderAdminBookings() {
    const tbody = document.getElementById('admin-bookings-list');
    const t = translations[state.currentLang];
    tbody.innerHTML = '';

    const dateFilter = document.getElementById('bookingDateFilter')?.value;
    const statusFilter = document.getElementById('bookingStatusFilter')?.value || 'all';

    let filtered = state.tickets;
    if (dateFilter) {
        filtered = filtered.filter(t => t.route.date === dateFilter);
    }
    if (statusFilter !== 'all') {
        filtered = filtered.filter(t => t.status === statusFilter);
    }

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-light);padding:2rem;">' + (state.currentLang === 'kg' ? 'Брондоолор жок' : 'Нет бронирований') + '</td></tr>';
        return;
    }

    filtered.forEach(ticket => {
        const statusColors = { confirmed: 'var(--accent)', cancelled: 'var(--primary)', completed: 'var(--gray)' };
        const statusText = ticket.status === 'confirmed' ? t.statusConfirmed : ticket.status === 'cancelled' ? t.statusCancelled : t.statusCompleted;
        const statusColor = statusColors[ticket.status] || 'var(--accent)';

        const tr = document.createElement('tr');
        tr.innerHTML = '<td><strong>' + ticket.id + '</strong></td>' +
            '<td>' + ticket.route.from + ' → ' + ticket.route.to + '</td>' +
            '<td>№' + ticket.seat + '</td>' +
            '<td>' + new Date(ticket.route.date).toLocaleDateString() + '<br><small>' + ticket.route.departure + '</small></td>' +
            '<td><strong>' + ticket.route.price + ' ' + t.priceSuffix + '</strong></td>' +
            '<td><span style="color:' + statusColor + ';font-weight:700;padding:0.25rem 0.5rem;background:' + statusColor.replace(')', ',0.1)').replace('var(', 'rgba(') + ';border-radius:8px;">' + statusText + '</span></td>' +
            '<td><div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
            (ticket.status === 'confirmed' ? '<button class="btn" style="padding:0.3rem 0.6rem;font-size:0.8rem;background:var(--gray);color:white;" onclick="changeBookingStatus(\'' + ticket.id + '\', \'completed\')">✓</button>' : '') +
            (ticket.status === 'confirmed' ? '<button class="btn" style="padding:0.3rem 0.6rem;font-size:0.8rem;background:var(--primary);color:white;" onclick="changeBookingStatus(\'' + ticket.id + '\', \'cancelled\')">✕</button>' : '') +
            '<button class="btn btn-danger" style="padding:0.3rem 0.6rem;font-size:0.8rem;" onclick="deleteBooking(\'' + ticket.id + '\')">🗑</button>' +
            '</div></td>';
        tbody.appendChild(tr);
    });
}

function filterAdminBookings() {
    renderAdminBookings();
}

function changeBookingStatus(ticketId, newStatus) {
    const t = translations[state.currentLang];
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    ticket.status = newStatus;
    saveToStorage();
    renderAdminBookings();
    renderAdminDashboard();

    if (newStatus === 'cancelled') {
        // Free up the seat
        const routeId = ticket.route.id;
        if (state.bookedSeats[routeId]) {
            state.bookedSeats[routeId] = state.bookedSeats[routeId].filter(s => s !== ticket.seat);
            saveToStorage();
        }
        showToast(t.toastBookingCancelled, 'success');
        addLog('success', 'admin', 'booking_cancelled', ticketId);
    } else if (newStatus === 'completed') {
        showToast(t.toastBookingCompleted, 'success');
        addLog('success', 'admin', 'booking_completed', ticketId);
    }
}

function deleteBooking(ticketId) {
    const t = translations[state.currentLang];
    if (!confirm(t.confirmDeleteBooking)) return;

    const ticket = state.tickets.find(t => t.id === ticketId);
    if (ticket) {
        const routeId = ticket.route.id;
        if (state.bookedSeats[routeId]) {
            state.bookedSeats[routeId] = state.bookedSeats[routeId].filter(s => s !== ticket.seat);
        }
    }

    state.tickets = state.tickets.filter(t => t.id !== ticketId);
    saveToStorage();
    renderAdminBookings();
    renderAdminDashboard();
    showToast(t.toastBookingCancelled, 'success');
    addLog('success', 'admin', 'booking_deleted', ticketId);
}

function clearAllBookings() {
    const t = translations[state.currentLang];
    if (!confirm(t.confirmClearBookings)) return;

    state.tickets = [];
    state.bookedSeats = {};
    saveToStorage();
    renderAdminBookings();
    renderAdminDashboard();
    showToast(t.toastClearConfirm, 'success');
    addLog('success', 'admin', 'all_bookings_cleared', 'All bookings deleted');
}

function exportBookingsToCSV() {
    const t = translations[state.currentLang];
    if (state.tickets.length === 0) {
        showToast(state.currentLang === 'kg' ? 'Экспорттоо үчүн брондоолор жок' : 'Нет бронирований для экспорта', 'error');
        return;
    }

    let csv = 'Ticket ID,Route,From,To,Date,Time,Seat,Price,Status,Booking Time\n';
    state.tickets.forEach(ticket => {
        csv += ticket.id + ',' +
            ticket.route.from + '->' + ticket.route.to + ',' +
            ticket.route.from + ',' + ticket.route.to + ',' +
            ticket.route.date + ',' + ticket.route.departure + ',' +
            ticket.seat + ',' + ticket.route.price + ',' +
            ticket.status + ',' + ticket.bookingTime + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'osh_bus_bookings_' + new Date().toISOString().split('T')[0] + '.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(t.toastExportSuccess, 'success');
    addLog('success', 'admin', 'csv_export', 'Bookings exported to CSV');
}

// ============================================================
// ADD NEW ROUTE
// ============================================================
function addNewRoute(e) {
    e.preventDefault();
    const t = translations[state.currentLang];
    const from = document.getElementById('newFrom').value.trim();
    const to = document.getElementById('newTo').value.trim();
    const time = document.getElementById('newTime').value;
    const price = parseInt(document.getElementById('newPrice').value);
    const duration = document.getElementById('newDuration').value || '—';
    const distance = document.getElementById('newDistance').value || '—';
    const frequency = document.getElementById('newFrequency').value;
    const busType = document.getElementById('newBusType').value;
    const seats = parseInt(document.getElementById('newSeatsCount').value) || 19;

    if (!from || !to || !time || !price) {
        showToast(t.toastFillAllFields, 'error');
        return;
    }

    const [hours, mins] = time.split(':');
    const depHour = parseInt(hours);
    const depMin = parseInt(mins);
    const durMatch = duration.match(/(\d+)/);
    const durHours = durMatch ? parseInt(durMatch[1]) : 2;
    const arrHour = (depHour + durHours) % 24;
    const arrival = String(arrHour).padStart(2, '0') + ':' + String(depMin).padStart(2, '0');

    let maxId = 0;
    Object.values(routesData).forEach(arr => {
        arr.forEach(r => { if (r.id > maxId) maxId = r.id; });
    });

    const newRoute = {
        id: maxId + 1, to: to, price: price, duration: duration,
        distance: distance, departure: time, arrival: arrival,
        frequency: frequency, busType: busType, seats: seats
    };

    if (!routesData[from]) routesData[from] = [];
    routesData[from].push(newRoute);

    saveRoutes();
    renderAdminRoutes();
    renderAdminDashboard();

    showToast(t.toastRouteAdded, 'success');
    addLog('success', 'admin', 'route_added', from + '->' + to + ' (ID:' + newRoute.id + ')');

    e.target.reset();
    document.getElementById('newSeatsCount').value = '19';
    adminTab('routes');
}

// ============================================================
// EVENT LISTENERS
// ============================================================
document.getElementById('seatModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeModal(); });
document.getElementById('helpModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeHelpModal(); });
document.getElementById('adminModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeAdminModal(); });
document.getElementById('adminPanelModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeAdminPanel(); });
document.getElementById('editRouteModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeEditRouteModal(); });

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal(); closeHelpModal(); closeAdminModal(); closeAdminPanel(); closeEditRouteModal(); closeMobileMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && state.mobileMenuOpen) closeMobileMenu();
});

let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) e.preventDefault();
    lastTouchEnd = now;
}, false);