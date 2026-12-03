/* AISA Jewels — дүкен деректері.
   Тауар қосу/өзгерту үшін осы файлды өңдеңіз.
   Фото қосу: суретті images/ папкасына салып, photos тізіміне жолын жазыңыз,
   мысалы photos:["images/a01-1.jpg","images/a01-2.jpg"]. Бірінші фото каталогта көрінеді.
   cat: set | necklace | earrings | ring | bracelet
   motif (фото жоқ кездегі сурет): heart | star | circle | butterfly | bow | v | stone | ring
   badge: "new" | "hit" | ""   ·   tone: кулонның түсі (міндетті емес) */
window.AISA = {
  settings: {
    whatsapp: "77072945640",
    instagram: "aisa_jewels",
    deliveryKz: "Алматы қаласы бойынша жеткіземіз. Мерзімі мен бағасын тапсырыс кезінде WhatsApp-та нақтылаймыз.",
    deliveryRu: "Доставляем по Алматы. Срок и стоимость уточняем при заказе в WhatsApp.",
    payKz: "Төлем тәсілін тапсырыс кезінде келісеміз.",
    payRu: "Способ оплаты согласуем при заказе."
  },
  products: [
    { id: "a01", code: "A-01", cat: "set", badge: "hit", motif: "heart", tone: "#B3263A", nameKz: "Қызыл жүрек", nameRu: "Красное сердце", itemsKz: "Алқа, сырға, жүзік", itemsRu: "Колье, серьги, кольцо", material: "", descKz: "", descRu: "", price: 7990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a02", code: "A-02", cat: "set", badge: "new", motif: "heart", tone: "#D9799A", nameKz: "Қызғылт жүрек", nameRu: "Розовое сердце", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a03", code: "A-03", cat: "set", badge: "", motif: "star", nameKz: "Жұлдыз", nameRu: "Звезда", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a04", code: "A-04", cat: "set", badge: "", motif: "circle", nameKz: "Шеңбер", nameRu: "Круг", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a05", code: "A-05", cat: "set", badge: "", motif: "butterfly", nameKz: "Көбелек", nameRu: "Бабочка", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a06", code: "A-06", cat: "set", badge: "", motif: "bow", nameKz: "Бантик", nameRu: "Бант", itemsKz: "Алқа, білезік, сырға", itemsRu: "Колье, браслет, серьги", material: "", descKz: "", descRu: "", price: 7990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a07", code: "A-07", cat: "set", badge: "", motif: "v", nameKz: "V сызық", nameRu: "Линия V", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a08", code: "A-08", cat: "set", badge: "", motif: "stone", nameKz: "Жарқыл", nameRu: "Сияние", itemsKz: "Алқа, сырға, жүзік", itemsRu: "Колье, серьги, кольцо", material: "", descKz: "", descRu: "", price: 7990, oldPrice: 0, inStock: true, visible: true, photos: [] },
    { id: "a09", code: "A-09", cat: "set", badge: "", motif: "stone", nameKz: "Нүкте", nameRu: "Точка", itemsKz: "Алқа, сырға", itemsRu: "Колье, серьги", material: "", descKz: "", descRu: "", price: 6990, oldPrice: 0, inStock: true, visible: true, photos: [] }
  ]
};
