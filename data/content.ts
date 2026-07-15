export const brand = {
  name: "Press & Bean",
  tagline: "Loud coffee, flat white, no chill.",
  eyebrow: "Coffee · Print Shop Café · City Centre",
  heroSub:
    "Part café, part risograph studio. Bold brews, bolder posters and six things printed straight onto the day's menu.",
  ink: "#141414",
  paper: "#f4eedd",
  yellow: "#ffd400",
  blue: "#2b40e0",
  red: "#ff4438",
  email: "hi@pressandbean.coffee",
  instagram: "https://instagram.com",
};

export const marqueeWords = ["Printed Fresh", "Brewed Bold", "Open Late"];

export const welcome = {
  eyebrow: "A word from us",
  heading: "We run a café between print runs.",
  paragraphs: [
    "The riso machine's in the back, the espresso machine's up front, and somewhere in the middle is a menu of six things we can make with ink on our hands. Grab a coffee, watch a poster come off the drum.",
    "Loud, cheap, cheerful. Just how we like it.",
  ],
  signature: "Bex & Otto",
  badge: "Ink still wet",
  image: "/images/pressandbean-welcome.jpg",
};

export const menu = [
  { no: "01", name: "The Press Espresso", desc: "Double shot, bold house blend, pulled fast.", price: "2.80", img: "/images/pressandbean-dish-1.jpg" },
  { no: "02", name: "Riso Red Flat White", desc: "Fruity single-origin, velvet milk, our best seller.", price: "3.60", img: "/images/pressandbean-dish-2.jpg" },
  { no: "03", name: "Ink Black Cold Brew", desc: "20-hour steep, served black, seriously strong.", price: "3.90", img: "/images/pressandbean-dish-3.jpg" },
  { no: "04", name: "Yellow Cheese Toastie", desc: "Triple cheese, mustard butter, griddled crisp.", price: "7.50", img: "/images/pressandbean-dish-4.jpg" },
  { no: "05", name: "Poster Day Pastry", desc: "Whatever the bakery ran off this morning.", price: "3.80", img: "/images/pressandbean-dish-5.jpg" },
  { no: "06", name: "Blue Monday Bun", desc: "Blueberry & lemon, iced. A cure for the block.", price: "4.20", img: "/images/pressandbean-dish-6.jpg" },
];

export const gallery = {
  eyebrow: "The neighbourhood",
  heading: ["Our block,", "in colour."],
  caption:
    "Down the lane behind the bookshop, next to the zine stall. Come print, come drink.",
  // NOTE: the source design hotlinks these from images.unsplash.com. Local
  // "pressandbean-area-1..4.jpg" files (referenced in the porting brief) do
  // not actually exist in the uploads folder for this cafe, so self-hosting
  // wasn't possible without fabricating new photography. Kept the source's
  // Unsplash URLs so the section still renders faithfully; flagged for the
  // user to supply local photography if self-hosting is required.
  images: [
    { src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80", className: "col-span-2 row-span-2" },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80", className: "" },
    { src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=80", className: "" },
    { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80", className: "col-span-2" },
  ],
};

export const hours = [
  { day: "Tuesday – Friday", time: "7:30 – 18:00" },
  { day: "Saturday", time: "9:00 – 18:00" },
  { day: "Sunday", time: "10:00 – 16:00" },
  { day: "Monday", time: "Closed" },
];

export const location = {
  heading: "Find the studio",
  lines: ["9 Zine Lane", "City Centre", "Open Tue – Sun"],
};

export const contact = {
  eyebrow: "Say hello",
  heading: "Book. Ask. Say hi.",
  thanks: "Thanks — we'll be in touch shortly.",
};

export const navLinks = [
  { id: "welcome", label: "Welcome" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Area" },
  { id: "hours", label: "Hours" },
];
