// Facts only from veon/client.json. No prices, terms or reviews.
export const phone = { tel: "+380687766770", text: "+38 (068) 776-67-70" };
export const telegram = "https://t.me/autoprofi_lviv";
export const instagram = "https://www.instagram.com/autoprofi.lviv/";
export const email = "irynalvivlviv@gmail.com";
export const hours = ["Пн–Пт 10:00–19:00", "Сб 10:00–16:00"];
export const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + ", Львів")}`;

export const startPoints = [
  { name: "вул. Городоцька, 226", q: "вул. Городоцька, 226" },
  { name: "ТЦ «Скриня»", q: "ТЦ Скриня" },
  { name: "«Мотозавод»", q: "Мотозавод" },
  { name: "METRO Львів", q: "METRO" },
  { name: "вул. Стрийська, 202", q: "вул. Стрийська, 202" },
];
export const classroom = { name: "вул. Київська, 25", q: "вул. Київська, 25" };
export const otherAddresses = [
  { name: "вул. Чукаріна, 3", note: "приміщення ліцею «Оріяна»", q: "вул. Чукаріна, 3" },
  { name: "Зимна Вода, вул. Тичини, 2-А", note: "", q: "Зимна Вода, вул. Тичини, 2-А" },
];
export const fleet = [
  { name: "Skoda Fabia", box: "механіка" },
  { name: "Ford C-Max", box: "автомат" },
  { name: "Citroen C4", box: "механіка" },
  { name: "Chevrolet Aveo", box: "автомат" },
  { name: "Seat Ibiza", box: "механіка" },
  { name: "Toyota Corolla", box: "механіка" },
];
export const documents = ["копія паспорта", "копія ІПН", "медична довідка", "фото 3,5×4,5"];
