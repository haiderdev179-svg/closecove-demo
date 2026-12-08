// Sample data for the contractor demo. Every business, person and number here is made up.

export type Trade = "hvac" | "plumbing" | "roofing" | "electrical";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  time: string;
  job: string;
  address: string;
  source: string;
  createdAt: string;
};

export type PastCustomer = {
  id: string;
  name: string;
  lastJob: string;
  monthsAgo: number;
  status: "replied" | "sent" | "not-due";
};

export type Business = {
  id: Trade;
  label: string;
  name: string;
  city: string;
  phone: string;
  hours: string;
  services: string[];
  call: {
    problem: string;
    name: string;
    phone: string;
    time: string;
    address: string;
    job: string;
  };
  seedLeads: Lead[];
  reminders: {
    dueAfterMonths: number;
    trigger: string;
    message: string;
    reply: string;
    customers: PastCustomer[];
  };
};

export type Bubble = { id: string; from: "business" | "caller"; text: string };

export const trades: Record<Trade, Business> = {
  hvac: {
    id: "hvac",
    label: "HVAC",
    name: "Ferris HVAC & Air",
    city: "Charlotte, NC",
    phone: "(704) 555-0186",
    hours: "Monday to Friday, 8 AM to 6 PM",
    services: ["AC repair", "Furnace repair", "Heat pumps", "Mini-splits", "Seasonal tune-ups"],
    call: {
      problem: "Our AC is blowing warm air and the house is getting hot.",
      name: "Marisol Wong",
      phone: "(704) 555-0132",
      time: "Thursday at 2:00 PM",
      address: "418 Maple Ct, Charlotte",
      job: "AC blowing warm air",
    },
    seedLeads: [
      { id: "h1", name: "Terry Baines", phone: "(704) 555-0145", time: "Friday at 9:00 AM", job: "Furnace will not start", address: "92 Oak Ridge Dr", source: "Missed call", createdAt: "Mon 7:42 PM" },
      { id: "h2", name: "Denise Ibarra", phone: "(704) 555-0193", time: "Tuesday at 11:30 AM", job: "Tune-up before summer", address: "17 Birch Ln", source: "Website chat", createdAt: "Sun 6:15 PM" },
    ],
    reminders: {
      dueAfterMonths: 11,
      trigger: "11 months since the last tune-up",
      message: "Hi Paul, it has been about a year since your last AC tune-up with Ferris HVAC & Air. Would you like to ask for a visit? Reply STOP to opt out.",
      reply: "Yes, next week works. Mornings are best.",
      customers: [
        { id: "c1", name: "Paul Keller", lastJob: "AC tune-up", monthsAgo: 12, status: "replied" },
        { id: "c2", name: "Rita Gomez", lastJob: "Furnace tune-up", monthsAgo: 11, status: "sent" },
        { id: "c3", name: "Owen Pike", lastJob: "Heat pump service", monthsAgo: 13, status: "sent" },
        { id: "c4", name: "Jasmine Lee", lastJob: "AC repair", monthsAgo: 3, status: "not-due" },
      ],
    },
  },
  plumbing: {
    id: "plumbing",
    label: "Plumbing",
    name: "Harbor Pipe Plumbing",
    city: "Tampa, FL",
    phone: "(813) 555-0164",
    hours: "Monday to Saturday, 7 AM to 5 PM",
    services: ["Leak repair", "Drain cleaning", "Water heaters", "Toilets and faucets", "Sewer line checks"],
    call: {
      problem: "There is water leaking under our kitchen sink.",
      name: "Andre Wallace",
      phone: "(813) 555-0127",
      time: "tomorrow at 9:00 AM",
      address: "26 Palm View Rd, Tampa",
      job: "Leak under kitchen sink",
    },
    seedLeads: [
      { id: "p1", name: "Elena Park", phone: "(813) 555-0198", time: "Wednesday at 1:00 PM", job: "Water heater not heating", address: "310 Bay St", source: "Missed call", createdAt: "Mon 8:10 PM" },
      { id: "p2", name: "Devon Blake", phone: "(813) 555-0112", time: "Friday at 10:00 AM", job: "Slow shower drain", address: "7 Heron Way", source: "Website chat", createdAt: "Sat 11:03 AM" },
    ],
    reminders: {
      dueAfterMonths: 12,
      trigger: "12 months since the last water heater service",
      message: "Hi Nina, it has been about a year since Harbor Pipe Plumbing serviced your water heater. Would you like to ask for a visit? Reply STOP to opt out.",
      reply: "Sure, can someone come next Friday?",
      customers: [
        { id: "c1", name: "Nina Holt", lastJob: "Water heater service", monthsAgo: 13, status: "replied" },
        { id: "c2", name: "Cole Foster", lastJob: "Water heater service", monthsAgo: 12, status: "sent" },
        { id: "c3", name: "Vera Young", lastJob: "Sewer line check", monthsAgo: 14, status: "sent" },
        { id: "c4", name: "Alan Voss", lastJob: "Faucet replacement", monthsAgo: 2, status: "not-due" },
      ],
    },
  },
  roofing: {
    id: "roofing",
    label: "Roofing",
    name: "Cedar Ridge Roofing",
    city: "Atlanta, GA",
    phone: "(404) 555-0171",
    hours: "Monday to Friday, 7 AM to 6 PM",
    services: ["Roof repair", "Roof replacement", "Storm damage checks", "Gutters", "Roof inspections"],
    call: {
      problem: "We lost some shingles in the storm last night.",
      name: "Priya Nair",
      phone: "(404) 555-0149",
      time: "Saturday at 10:00 AM",
      address: "55 Willow Bend, Atlanta",
      job: "Missing shingles after storm",
    },
    seedLeads: [
      { id: "r1", name: "Marcus Reid", phone: "(404) 555-0156", time: "Thursday at 4:00 PM", job: "Ceiling stain, possible roof leak", address: "81 Summit Ave", source: "Missed call", createdAt: "Mon 5:58 PM" },
      { id: "r2", name: "Amy Walsh", phone: "(404) 555-0183", time: "sometime next week", job: "Quote for roof replacement", address: "140 Fern St", source: "Website chat", createdAt: "Sun 2:20 PM" },
    ],
    reminders: {
      dueAfterMonths: 12,
      trigger: "12 months since the last roof inspection",
      message: "Hi Luis, it has been about a year since Cedar Ridge Roofing looked at your roof. Would you like to ask for an inspection? Reply STOP to opt out.",
      reply: "Yes please, after the 15th.",
      customers: [
        { id: "c1", name: "Luis Ortega", lastJob: "Roof inspection", monthsAgo: 12, status: "replied" },
        { id: "c2", name: "Sam Rivera", lastJob: "Storm repair", monthsAgo: 14, status: "sent" },
        { id: "c3", name: "Casey Nguyen", lastJob: "Roof inspection", monthsAgo: 13, status: "sent" },
        { id: "c4", name: "Taylor Brooks", lastJob: "Roof replacement", monthsAgo: 4, status: "not-due" },
      ],
    },
  },
  electrical: {
    id: "electrical",
    label: "Electrical",
    name: "Brightline Electric",
    city: "Columbus, OH",
    phone: "(614) 555-0138",
    hours: "Monday to Friday, 8 AM to 5 PM",
    services: ["Breaker and panel work", "Outlets and switches", "Lighting", "EV charger installs", "Safety inspections"],
    call: {
      problem: "The breaker for our kitchen keeps tripping.",
      name: "Jake Morales",
      phone: "(614) 555-0144",
      time: "Wednesday at 3:30 PM",
      address: "203 Linden Park, Columbus",
      job: "Kitchen breaker keeps tripping",
    },
    seedLeads: [
      { id: "e1", name: "Maya Cross", phone: "(614) 555-0161", time: "Friday at 8:30 AM", job: "EV charger install", address: "12 Garnet Dr", source: "Website chat", createdAt: "Mon 9:12 PM" },
      { id: "e2", name: "Bennett Hall", phone: "(614) 555-0177", time: "Tuesday at 1:00 PM", job: "Two outlets stopped working", address: "64 Alder Ct", source: "Missed call", createdAt: "Sat 4:41 PM" },
    ],
    reminders: {
      dueAfterMonths: 24,
      trigger: "24 months since the last safety inspection",
      message: "Hi Chris, it has been about two years since Brightline Electric checked your panel. Would you like to ask for a safety inspection? Reply STOP to opt out.",
      reply: "Good idea. Monday afternoon?",
      customers: [
        { id: "c1", name: "Chris Yoon", lastJob: "Safety inspection", monthsAgo: 25, status: "replied" },
        { id: "c2", name: "Omar Hassan", lastJob: "Panel upgrade", monthsAgo: 26, status: "sent" },
        { id: "c3", name: "Sarah Chen", lastJob: "Safety inspection", monthsAgo: 24, status: "sent" },
        { id: "c4", name: "Jordan Lee", lastJob: "Lighting install", monthsAgo: 5, status: "not-due" },
      ],
    },
  },
};

export const defaultTrade: Trade = "hvac";

export const tradeList = Object.values(trades);

// The same first text a client's callers get
export function openingText(business: Business) {
  return `Hi, thanks for calling ${business.name}. Sorry we missed you. How can we help? Reply STOP to opt out.`;
}

export function missedCallThread(business: Business): Bubble[] {
  const { call, name } = business;
  const first = call.name.split(" ")[0];
  return [
    { id: "1", from: "business", text: openingText(business) },
    { id: "2", from: "caller", text: call.problem },
    { id: "3", from: "business", text: "Sorry to hear that. What is your name?" },
    { id: "4", from: "caller", text: call.name },
    { id: "5", from: "business", text: `Thanks, ${first}. What day and time would you prefer?` },
    { id: "6", from: "caller", text: call.time },
    { id: "7", from: "business", text: "What is the address for the work?" },
    { id: "8", from: "caller", text: call.address },
    { id: "9", from: "business", text: "Would you like to add an email? It is optional." },
    { id: "10", from: "caller", text: "No thanks" },
    { id: "11", from: "business", text: `Your request is in. ${name} will confirm the time with you.` },
  ];
}

// A time only goes on the calendar when it includes a clock time
export function calendarNote(time: string) {
  return /\d\s*(am|pm)\b|\d:\d\d/i.test(time)
    ? `Added to calendar: ${time}.`
    : `ACTION NEEDED: time not clear, not added to calendar. Customer said "${time}".`;
}

export function ownerText(business: Business, lead: Pick<Lead, "name" | "phone" | "time" | "job" | "address">) {
  const address = lead.address ? ` | Address: ${lead.address}` : "";
  return `New ${business.name} booking request: ${lead.name} (${lead.phone}), ${lead.time}, ${lead.job}${address}. ${calendarNote(lead.time)}`;
}
