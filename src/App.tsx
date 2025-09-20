// src/App.tsx
import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import ActivityCalendar from "./components/Calendar";
import { sampleWeek } from "./components/calendar.data";
import {
  Search,
  Trash2,
  CalendarDays,
  ArrowRight,
  UserRound,
  Minus,
  Plus,
  ChevronDown,
} from "lucide-react";

/* ------------------------------ tokens ------------------------------ */
const Token = {
  text: "#111",
  textSecondary: "#111111B3",
  textFaint: "#11111170",
  stroke: "#11111129",
  success: "#54b835",
};

/* ================== SELECT ROOM (helpers; COMPACT SCALE) ================== */

type SRoom = {
  id: string;
  title: string;
  desc: string;
  img: string;
  variant: "button" | "stepper";
};

const SRPrice: React.FC = () => (
  <div className="flex items-baseline gap-1">
    <span className="text-[#111] font-extrabold text-[18px] leading-[26px]">₹552</span>
    <span className="text-light-text-secondary text-[12px] leading-[16px]">
      <span className="line-through">₹649</span>/ night
    </span>
  </div>
);

const SRRoomCard: React.FC<{
  room: SRoom;
  qty: number;
  setQty: (n: number) => void;
}> = ({ room, qty, setQty }) => (
  <div className="flex flex-col md:flex-row md:items-stretch h-fit overflow-hidden border rounded-3xl border-light-stroke-primary">
    {/* LEFT: compact image (does not widen the page) */}
    <div className="w-full md:w-[280px] shrink-0">
      <img
        src={room.img}
        alt={room.title}
        className="w-full h-[180px] md:h-full object-cover"
      />
    </div>

    {/* MIDDLE: compact type & spacing */}
    <div className="flex flex-col flex-1 p-4 md:p-5">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h4 className="text-[#111] text-[18px] leading-[26px] font-semibold">
            {room.title}
          </h4>
          <p className="text-[14px] leading-[21px] text-light-text-secondary">
            {room.desc}
          </p>
        </div>

        {/* tiny guest chip */}
        <div className="inline-flex items-center gap-1 text-[#111] ml-3">
          <span className="text-[13px] leading-[18px]">1</span>
          <UserRound className="w-[16px] h-[16px]" />
        </div>
      </div>

      {/* amenities — tight, subtle, wraps naturally */}
      <div className="mt-2 flex flex-wrap gap-2 text-[#8c8c8c]">
        {[
          "balcony",
          "vpn_key",
          "sports_esports",
          "hot_tub",
          "local_laundry_service",
          "dock",
          "wifi",
          "airline_seat_individual_suite",
          "layers",
          "free_breakfast",
          "shower",
          "wb_incandescent",
          "luggage",
          "landscape",
        ].map((name) => (
          <span
            key={name}
            className="material-symbols-rounded"
            style={{ fontSize: 16 }}
          >
            {name}
          </span>
        ))}
      </div>

      {/* bottom row */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        {/* calendar control */}
        <button
          className="inline-flex items-center gap-1 text-[#111]"
          aria-label="Toggle Availability Calendar"
          type="button"
        >
          <span className="material-symbols-rounded" style={{ fontSize: 16 }}>
            calendar_month
          </span>
          <ChevronDown className="w-[12px] h-[12px]" />
        </button>

        {/* price + CTA (right) */}
        <div className="flex items-end justify-end gap-3 sm:justify-between sm:w-auto w-full">
          <div>
            <div className="uppercase text-[11px] leading-[15px] font-bold text-[#54b835] mb-0.5">
              Offer Applied
            </div>
            <SRPrice />
          </div>

          {room.variant === "button" ? (
            <button className="h-9 px-4 rounded-full bg-black text-white text-[13px] font-semibold">
              Select Bed
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                aria-label="decrease"
                className="grid place-items-center text-white bg-[#111] rounded-full"
                style={{ width: 36, height: 36 }}
                onClick={() => setQty(Math.max(0, qty - 1))}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-[#111] text-[15px] leading-[22px]">
                {qty}
              </span>
              <button
                aria-label="increase"
                className="grid place-items-center text-white bg-[#111] rounded-full"
                style={{ width: 36, height: 36 }}
                onClick={() => setQty(qty + 1)}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

const SelectRoomList: React.FC = () => {
  const [qty, setQty] = useState(1);

  const rooms: SRoom[] = [
    {
      id: "r1",
      title: "Deluxe 4 Bed Mixed Dorm",
      desc:
        "Enjoy the backpacker vibes in this mixed dorm that comes with a bed, balcony, private lockers, and an en-suite washroom.",
      img:
        "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200",
      variant: "button",
    },
    {
      id: "r2",
      title: "Deluxe 4 Bed Female Dorm",
      desc:
        "Unwind with your girl tribe in this female-only dorm that comes with a bed, balcony, private lockers, and an en-suite washroom.",
      img:
        "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
      variant: "stepper",
    },
  ];

  return (
    <div className="space-y-4">
      {rooms.map((room) => (
        <SRRoomCard key={room.id} room={room} qty={qty} setQty={setQty} />
      ))}
    </div>
  );
};
/* ================== /SELECT ROOM (helpers) ================== */

const App: React.FC = () => {
const [aboutExpanded, setAboutExpanded] = useState(false);

  return (
    <div>
      {/* NAV */}
      <nav className="border-b">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="text-zostel-600 font-black text-lg tracking-wide">
              Z O S T E L
            </div>
            <ul className="hidden md:flex items-center gap-5 text-sm text-gray-700">
              <li>Zostel</li>
              <li>Zostel Plus</li>
              <li>Zo Homes</li>
              <li>Zo Trips</li>
              <li>Zo House</li>
              <li>Destinations</li>
            </ul>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 border rounded-full px-3 py-1.5 text-sm text-gray-600">
              <input
                className="outline-none"
                placeholder="Search your next Zostel Plus"
              />
              <Search className="w-4 h-4" />
            </div>
            <button className="hidden md:inline-flex rounded-full border px-3 py-1.5 text-sm">
              Get the App
            </button>
            <button className="rounded-full bg-black text-white px-4 py-1.5 text-sm">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="mx-auto max-w-6xl px-4 py-8">
        <h1
  className="mb-2 font-bold text-[39px] leading-[40px] text-[#111]"
  style={{ fontFamily: 'Kalam, "Kalam Fallback", cursive' }}
>
  Zostel Dharamkot
</h1>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f5]">
  <span
    className="inline-block h-[15px] leading-[15px] px-1 text-[10px] text-white bg-light-background-zostel"
    style={{
      borderRadius: 4,
      clipPath:
        'path("M 17.5 0 c 3.2875 0 4.9312 0 6.0376 0.908 a 4 4 0 0 1 0.5545 0.5545 c 0.908 1.1064 0.908 2.7501 0.908 6.0376 L 25 7.5 c 0 3.2875 0 4.9312 -0.908 6.0376 a 4 4 0 0 1 -0.5545 0.5545 c -1.1064 0.908 -2.7501 0.908 -6.0376 0.908 L 7.5 15 c -3.2875 0 -4.9312 0 -6.0376 -0.908 a 4 4 0 0 1 -0.5545 -0.5545 c -0.908 -1.1064 -0.908 -2.7501 -0.908 -6.0376 L 0 7.5 c 0 -3.2875 0 -4.9312 0.908 -6.0376 a 4 4 0 0 1 0.5545 -0.5545 c 1.1064 -0.908 2.7501 -0.908 6.0376 -0.908 Z")',
    }}
  >
    18+
  </span>
  <span className="font-caption text-[#111]">
    Only for guests aged 18 &amp; above
  </span>
</div>

      </header>

      {/* GALLERY */}
      <section className="mx-auto max-w-6xl px-4">
  <div className="relative overflow-hidden rounded-[24px]">
    {/* edge fades (no container borders) */}
    <div className="pointer-events-none absolute inset-y-0 left-0 w-28 md:w-40 z-10 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
    <div className="pointer-events-none absolute inset-y-0 right-0 w-28 md:w-40 z-10 bg-gradient-to-l from-white via-white/90 to-transparent"></div>

    <Marquee pauseOnHover gradient={false} speed={40} className="py-6">
      {[
        "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=600",
        "https://images.pexels.com/photos/599993/pexels-photo-599993.jpeg?auto=compress&cs=tinysrgb&w=600",
      ].map((url, i) => {
        const deg = [-3, 2.25, -1.75, 2.75, -2.5][i % 5];
        return (
          <div key={i} className="mx-3">
            <div
              className="relative shrink-0 w-[clamp(14rem,24vw,20rem)] aspect-[4/3] rounded-[24px] transform-gpu transition-transform duration-200 ease-out hover:rotate-0 hover:scale-[1.03] hover:z-10 [box-shadow:0_18px_40px_rgba(0,0,0,0.16)]"
              style={{ rotate: `${deg}deg` }}
            >
              <img
                src={url}
                alt="photo"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="absolute inset-0 h-full w-full object-cover rounded-[24px] select-none"
              />
            </div>
          </div>
        );
      })}
    </Marquee>

    <button className="absolute right-6 top-6 md:top-auto md:bottom-6 z-20 inline-flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-3 py-2 text-sm shadow">
      📷 See all photos
    </button>
  </div>
</section>


      {/* MAIN */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_384px] gap-10">
          {/* LEFT COLUMN */}
          <div
            className="space-y-8"
            style={{
              fontFamily:
                'Rubik,"Rubik Fallback",ui-sans-serif,system-ui,sans-serif',
            }}
          >
            {/* About */}
            {/* About (borderless + 2-line clamp + View More) */}
<div className="pt-2">
<h2 className="font-mobiletitle mb-2">About</h2>

  <div className="relative">
    <p className={`text-[16px] leading-[28px] text-[#111] ${aboutExpanded ? "" : "clamp-2 pr-16"}`}>
      Located just 3 km from the bustling Mcleodganj Main Square, Zostel Dharamkot is your quintessential mountain retreat. The hostel is blessed with majestic views of the Dhauladhar Range from every corner. Especially from the cosy cafe, where you can savour delicious flavours and some baked goodness while gazing at the snow-capped peaks.
    </p>

    {/* soft fade when clamped */}
    {!aboutExpanded && (
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
    )}
  </div>

  <button
    type="button"
    onClick={() => setAboutExpanded((v) => !v)}
    className="mt-2 inline-block font-semibold text-[#111] underline underline-offset-[6px] decoration-2"
    aria-expanded={aboutExpanded}
  >
    {aboutExpanded ? "View Less" : "View More"}
  </button>
</div>

            {/* Know Before You Go (compact) */}
            <div>
              <h3 className="font-mobiletitle mb-2">Know Before You Go</h3>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                {[
                  { emoji: "⛔️", label: "Age Restriction", value: "Only 18+" },
                  { emoji: "🤩", label: "Check-in", value: "01:00 PM" },
                  { emoji: "🍺", label: "Alcohol", value: "Private Rooms Only" },
                  { emoji: "👟", label: "Hike", value: "200 m" },
                  { emoji: "🅿️", label: "Parking", value: "Paid facility nearby" },
                  { emoji: "👥", label: "Group Size", value: "Max 4 per group" },
                  { emoji: "👋", label: "Check out", value: "10:00 AM" },
                  { emoji: "🍜", label: "Food", value: "Limited options nearby" },
                  { emoji: "🧑‍🤝‍🧑", label: "Outsiders", value: "Allowed in Cafe" },
                  { emoji: "🍜", label: "Food", value: "In-house Cafe" },
                ].map((it, i) => (
                  <div key={`kbyg-${i}`} className="flex items-start gap-3">
                    <span className="text-[18px] leading-[18px] mt-[1px]">
                      {it.emoji}
                    </span>
                    <div>
                      <div className="text-[12px] leading-[16px] text-[#11111170] font-medium">
                        {it.label}
                      </div>
                      <div className="text-[16px] leading-[22px] text-[#111] font-medium">
                        {it.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Calendar */}
            <div className="pt-2">
              <ActivityCalendar
                week={sampleWeek.week}
                activities={sampleWeek.activities}
              />
            </div>

            {/* SELECT ROOM (sleek/compact) */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mobiletitle">Select Room</h3>

                {/* Date pill */}
                <div
                  className="hidden md:flex items-center gap-6 bg-white"
                  style={{
                    border: `1px solid ${Token.stroke}`,
                    borderRadius: 16,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                    padding: "10px 14px",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <CalendarDays className="w-5 h-5 text-[#111]" />
                    <div>
                      <div
                        style={{
                          fontSize: 12,
                          lineHeight: "15px",
                          color: Token.textSecondary,
                        }}
                      >
                        Check-in
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: "18px",
                          color: Token.text,
                          fontWeight: 500,
                        }}
                      >
                        20 Sep
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#11111170]" />
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        lineHeight: "16px",
                        color: Token.textSecondary,
                      }}
                    >
                      Check-out
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        lineHeight: "18px",
                        color: Token.text,
                        fontWeight: 500,
                      }}
                    >
                      21 Sep
                    </div>
                  </div>
                </div>
              </div>

              <SelectRoomList />
            </div>
          </div>

          {/* RIGHT COLUMN — Booking Summary (unchanged) */}
          <aside
            className="self-start sticky top-4 w-[384px]"
            style={{
              fontFamily:
                'Rubik,"Rubik Fallback",ui-sans-serif,system-ui,sans-serif',
            }}
          >
            <div
              className="rounded-[32px] bg-white"
              style={{
                border: `1px solid ${Token.stroke}`,
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              {/* Header */}
              <div className="px-6 pt-6">
                <div className="text-[26px] leading-[32px] font-extrabold text-[#111]">
                  Booking Summary
                </div>
                <div className="mt-1 text-[13px] leading-[18px]">
                  <span className="text-[#111]">1 night </span>
                  <span className="text-[#11111170]">starting from</span>
                  <span className="text-[#111]"> Sat 20 Sep, 2025</span>
                </div>
              </div>

              {/* Line item & pricing */}
              <div className="px-6 mt-5">
                <div className="flex items-start justify-between">
                  <div className="text-[16px] leading-[24px] text-[#111]">
                    Deluxe 4 Bed Female Dorm x 1
                  </div>
                  <button
                    aria-label="Remove line item"
                    className="text-[#1A1D21B3] hover:text-[#111] transition"
                    style={{ lineHeight: 0 }}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[18px] leading-[26px] text-[#11111170]">
                      ₹649 x 1 night
                    </span>
                    <span className="text-[18px] leading-[26px] text-[#111]">
                      ₹649
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[18px] leading-[26px] font-semibold text-[#54b835]">
                      Offer Applied
                    </span>
                    <span className="text-[18px] leading-[26px] font-semibold text-[#54b835]">
                      - ₹97
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[18px] leading-[26px] text-transparent select-none">
                      •
                    </span>
                    <span className="text-[18px] leading-[26px] font-semibold text-[#111]">
                      ₹552
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="px-6 mt-5">
                <svg className="w-full" height="1" viewBox="0 0 100 1" preserveAspectRatio="none">
                  <line
                    x1="0"
                    y1="0.5"
                    x2="100"
                    y2="0.5"
                    stroke={Token.stroke}
                    strokeWidth="1"
                    strokeDasharray="8 5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Totals */}
              <div className="px-6 mt-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[18px] leading-[26px] text-[#111]">
                    Tax
                  </span>
                  <span className="text-[18px] leading-[26px] text-[#111]">
                    ₹66
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[18px] leading-[26px] text-[#111]">
                    Grand Total
                  </span>
                  <span className="text-[18px] leading-[26px] font-semibold text-[#111]">
                    ₹618
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[18px] leading-[26px] font-extrabold text-[#111]">
                    Payable Now
                  </span>
                  <span className="text-[18px] leading-[26px] font-extrabold text-[#111]">
                    ₹185
                  </span>
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 py-5">
                <button
                  className="w-full text-white text-[18px] font-extrabold"
                  style={{
                    background: "#f1563f",
                    borderRadius: 24,
                    padding: "14px 16px",
                    boxShadow: "0 8px 20px rgba(241,86,63,0.25)",
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default App;
