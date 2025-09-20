
export type SlotName = 'morning' | 'day' | 'evening' | 'night';
export type ActivityItem = {
  time: string;
  name: string;
  type?: 'multi-day' | string;
  images?: string[];
  meetPoint?: string;
  priceType?: 'FREE' | 'PAID_ON_SITE';
  price?: number;
  totalSpots?: number;
  spotsLeft?: number;
};
export type DayEntry = { date: string; day: string; slots: Record<SlotName, ActivityItem[]> };

export const sampleWeek = {
  week: "15–21 September 2025",
  activities: [
    { date: "2025-09-15", day: "Monday", slots: { morning: [], day: [], evening: [], night: [] } },
    { date: "2025-09-16", day: "Tuesday", slots: {
      morning: [{ type: "multi-day", time: "07:00-10:00", name: "Surfing", meetPoint:"Reception", priceType:"FREE", spotsLeft: 10, totalSpots: 20 }],
      day: [{ time: "11:00-15:00", name: "Trip to Jatayu Centre", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:500, spotsLeft: 6, totalSpots: 20 }],
      evening: [{ time: "17:00-19:00", name: "Sunset Walk", meetPoint:"Reception", priceType:"FREE", spotsLeft: 0, totalSpots: 15 }],
      night: [] } },
    { date: "2025-09-17", day: "Wednesday", slots: {
      morning: [
        { type: "multi-day", time: "07:00-10:00", name: "Surfing", meetPoint:"Café", priceType:"FREE", spotsLeft: 3, totalSpots: 10 },
        { time: "08:00-09:05", name: "Yoga", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 8, totalSpots: 12 }
      ],
      day: [{ time: "11:00-15:00", name: "Trip to Jatayu Centre", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:1200, spotsLeft: 6, totalSpots: 15 }],
      evening: [{ time: "17:00-19:00", name: "Cafe Hopping and Sunset Walk", meetPoint:"Reception", priceType:"FREE", spotsLeft: 2, totalSpots: 10 }],
      night: [{ time: "21:00-23:00", name: "UNO and Mafia", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 5, totalSpots: 12 }] } },
    { date: "2025-09-18", day: "Thursday", slots: {
      morning: [{ type: "multi-day", time: "07:00-10:00", name: "Surfing", meetPoint:"Reception", priceType:"FREE", spotsLeft: 1, totalSpots: 10 }],
      day: [{ time: "14:00-20:00", name: "Trip to Munroe Island", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:1500, spotsLeft: 12, totalSpots: 20 }],
      evening: [{ time: "17:00-20:00", name: "Cycling", meetPoint:"Reception", priceType:"FREE", spotsLeft: 6, totalSpots: 12 }],
      night: [{ time: "21:00-23:00", name: "Games Night", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 7, totalSpots: 15 }] } },
    { date: "2025-09-19", day: "Friday", slots: {
      morning: [{ time: "07:00-10:00", name: "Surfing", meetPoint:"Café", priceType:"FREE", spotsLeft: 0, totalSpots: 10 }],
      day: [{ time: "11:00-15:00", name: "Trip to Jatayu Centre", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:900, spotsLeft: 9, totalSpots: 20 }],
      evening: [{ time: "17:00-20:00", name: "Picnic", meetPoint:"Reception", priceType:"FREE", spotsLeft: 4, totalSpots: 12 }],
      night: [{ time: "21:00-23:00", name: "Live Music", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 10, totalSpots: 30 }] } },
    { date: "2025-09-20", day: "Saturday", slots: {
      morning: [{ time: "07:00-10:00", name: "Surfing", meetPoint:"Reception", priceType:"FREE", spotsLeft: 3, totalSpots: 10 }],
      day: [
        { time: "14:00-20:00", name: "Trip to Munroe Island", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:1400, spotsLeft: 0, totalSpots: 20 },
        { time: "15:00-17:00", name: "Lighthouse Tour", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:800, spotsLeft: 8, totalSpots: 12 }
      ],
      evening: [{ time: "17:00-20:00", name: "Exploring South Cliff", meetPoint:"Reception", priceType:"FREE", spotsLeft: 5, totalSpots: 15 }],
      night: [{ time: "21:00-23:00", name: "Pool Table Tournament", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 4, totalSpots: 8 }] } },
    { date: "2025-09-21", day: "Sunday", slots: {
      morning: [{ time: "07:00-10:00", name: "Surfing", meetPoint:"Café", priceType:"FREE", spotsLeft: 6, totalSpots: 10 }],
      day: [{ time: "14:00-20:00", name: "Trip to Munroe Island", meetPoint:"Reception", priceType:"PAID_ON_SITE", price:1500, spotsLeft: 10, totalSpots: 20 }],
      evening: [{ time: "17:00-20:00", name: "Beach Games", meetPoint:"Reception", priceType:"FREE", spotsLeft: 10, totalSpots: 20 }],
      night: [{ time: "21:00-23:00", name: "DJ Night", meetPoint:"Common Area", priceType:"FREE", spotsLeft: 0, totalSpots: 20 }] } }
  ]
};
