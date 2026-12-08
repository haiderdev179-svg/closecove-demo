// Scripted replies for the demo's website chat. It follows the rules of the real assistant:
// one question at a time, no made-up prices, never says a visit is confirmed, danger comes first.
import type { Business, Lead } from "./data";

export type Step = "idle" | "name" | "phone" | "time" | "job" | "address" | "email" | "emergency";

type Draft = { name: string; phone: string; time: string; job: string; address: string };

export type ChatState = {
  step: Step;
  draft: Draft;
  offered: boolean; // the last reply asked "would you like to leave a request?"
};

export type Turn = {
  state: ChatState;
  reply: string;
  lead?: Omit<Lead, "id" | "createdAt">;
};

const emptyDraft: Draft = { name: "", phone: "", time: "", job: "", address: "" };

export const startState: ChatState = { step: "idle", draft: emptyDraft, offered: false };

// The same danger words the real assistant checks for
const DANGER = /\b(smell(s|ing|ed)?\s+(of\s+|like\s+)?gas|gas\s+(smell|leak\w*|odou?r)|carbon\s+monoxide|co\s+(alarm|detector)|on\s+fire|smoke\s+(coming|from|in)|sparks?|sparking|burning\s+smell|smells?\s+(like\s+)?(something\s+)?burning)\b/i;
const ALL_CLEAR = /\b(not an emergency|no emergency|false alarm)\b/i;
const STOP = /^\s*stop\W*$|\bunsubscribe\b|\bnot interested\b|\bstop (texting|messaging)\b/i;
const CANCEL = /\b(never ?mind|cancel|forget it|start over)\b/i;

const PRICE = /\b(price|prices|pricing|cost|costs|how much|quote|estimate|rates?|fee|charge)\b/i;
const HOURS = /\b(hours|are you open|you open|weekends?)\b/i;
const HUMAN = /\b(real person|human|a bot|robot|automated|who is this|who am i)\b|\b(talk|speak) (to|with) (someone|a person|the owner)\b/i;
const AREA = /\b(area|located|location|where are you|do you (serve|service|cover))\b/i;
const SERVICES = /\bwhat (do|can) you (do|fix|offer|help)|\bwhat services\b|\byour services\b/i;

const BOOK = /\b(book|booking|appointment|schedule|visit|come out|send someone|technician)\b/i;
const TROUBLE = /(n't (work|turn|start|cool|heat|drain|flush|stop)|not (working|cooling|heating|draining)|stopped|broke|broken|leak|damage|trip(ping|ped|s)?\b|clog|nois[ey]|warm air|no (heat|cooling|power|hot water)|lost|missing|stain|flood|burst)/i;
const WORK = /(repair|fix|install|replace|inspection|tune[- ]?up|furnace|heater|heat pump|\bac\b|air condition|thermostat|drain|pipe|toilet|faucet|sink|sewer|roof|shingle|gutter|ceiling|breaker|panel|outlet|switch|lights?\b|lighting|charger|wiring)/i;

const YES = /^\s*(yes|yeah|yep|yup|sure|ok|okay|please|sounds good|go ahead)\b/i;
const NO = /^\s*(no|nope|not now|no thanks?|later|skip|none)\b/i;
const GREETING = /^\s*(hi|hey|hello|good (morning|afternoon|evening))\b[\s!.,]*$/i;
const THANKS = /\b(thanks|thank you|thx|cheers)\b/i;
const QUESTION = /\?\s*$|^\s*(how|what|when|where|who|why|do|does|are|is|can|could|will)\b/i;
const CLOCK = /\d\s*(am|pm)\b|\d:\d\d|\bnoon\b/i;

const ADDRESS_QUESTION = "What is the address for the work?";
const EMAIL_QUESTION = "Would you like to add an email? It is optional.";

function question(step: Step) {
  const questions: Partial<Record<Step, string>> = {
    name: "What is your name?",
    phone: "What is your phone number?",
    time: "What day and time would you prefer?",
    job: "What do you need?",
    address: ADDRESS_QUESTION,
    email: EMAIL_QUESTION,
  };
  return questions[step] ?? "";
}

// Answers to side questions, usable at any point in the conversation
function sideAnswer(business: Business, text: string) {
  if (HUMAN.test(text)) return `I'm ${business.name}'s automated assistant. The team will follow up with you personally.`;
  if (PRICE.test(text)) return "I don't have a price for that. The owner will follow up with pricing.";
  if (HOURS.test(text)) return `Our hours are ${business.hours}.`;
  if (AREA.test(text)) return `We're based in ${business.city}. Send your address with your request and the team will confirm they can come out.`;
  if (SERVICES.test(text)) return `We help with ${business.services.join(", ").toLowerCase()}.`;
  return "";
}

export function respond(business: Business, state: ChatState, raw: string): Turn {
  const text = raw.trim();
  const { step, draft, offered } = state;
  const idle = (reply: string, offer = false): Turn => ({ state: { step: "idle", draft: emptyDraft, offered: offer }, reply });
  const ask = (next: Step, patch: Partial<Draft>, reply: string): Turn => ({ state: { step: next, draft: { ...draft, ...patch }, offered: false }, reply });

  if (step === "emergency") {
    if (ALL_CLEAR.test(text)) return idle("Thanks for letting us know. If you notice any danger, leave and call 911. How can I help?");
    return { state, reply: `Please stay out of danger and call 911 if you haven't already. I'm passing your message to ${business.name}.` };
  }
  if (DANGER.test(text) && !ALL_CLEAR.test(text)) {
    return {
      state: { step: "emergency", draft: emptyDraft, offered: false },
      reply: `If you may be in danger, leave the area now and call 911 from outside. I'm sending ${business.name} an alert. Only once you are safe, send your phone number and address. If this is not an emergency, reply NOT AN EMERGENCY.`,
    };
  }
  if (STOP.test(text)) return idle("Sorry for the bother. We won't message you again.");

  if (step !== "idle") {
    if (CANCEL.test(text)) return idle("No problem, I've dropped that request. Anything else I can help with?");
    const side = QUESTION.test(text) ? sideAnswer(business, text) : "";
    if (side) return { state, reply: `${side} ${question(step)}` };
  }

  switch (step) {
    case "name": {
      const name = text.replace(/^(my name is|my name's|i am|i'm|this is|it's|its)\s+/i, "").replace(/[.!]+$/, "");
      if (!/[a-z]/i.test(name) || YES.test(name) || NO.test(name) || QUESTION.test(text)) {
        return { state, reply: "I'll need a name for the request. What is your name?" };
      }
      return ask("phone", { name }, `Thanks, ${name.split(" ")[0]}. What is your phone number? By giving it you agree to receive texts from ${business.name} about your request. Reply STOP to opt out.`);
    }
    case "phone":
      if (text.replace(/\D/g, "").length < 10) return { state, reply: "That number looks too short. Could you check it?" };
      return ask("time", { phone: text }, question("time"));
    case "time": {
      const lead = CLOCK.test(text) ? "" : `No problem, ${business.name} will contact you to set the exact time. `;
      const next: Step = draft.job ? "address" : "job";
      return ask(next, { time: text }, `${lead}${question(next)}`);
    }
    case "job":
      return ask("address", { job: text }, ADDRESS_QUESTION);
    case "address":
      if (text.length < 5) return { state, reply: "Could you send the full address?" };
      return ask("email", { address: text }, EMAIL_QUESTION);
    case "email": {
      if (YES.test(text) && !text.includes("@")) return { state, reply: "Sure, what is your email?" };
      if (text.includes("@") && !/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) {
        return { state, reply: "That email doesn't look complete. Could you check it, or say no thanks?" };
      }
      return {
        ...idle(`Your request is in. ${business.name} will confirm the time with you.\n\n(Demo: open the Dashboard to see what the owner receives.)`),
        lead: { ...draft, source: "Website chat" },
      };
    }
  }

  // Nothing is being booked yet
  const startBooking = (job: string, opening: string): Turn => ({
    state: { step: "name", draft: { ...emptyDraft, job }, offered: false },
    reply: `${opening} What is your name?`,
  });
  const trouble = TROUBLE.test(text);
  const side = sideAnswer(business, text);
  // "My AC is broken, how much is it?" gets the answer and starts the request
  if (side && trouble) return startBooking(text, side);
  if (side) {
    const job = WORK.test(text) ? text : "";
    return { state: { step: "idle", draft: { ...emptyDraft, job }, offered: true }, reply: `${side} Would you like to leave a request for a visit?` };
  }
  if (trouble) return startBooking(text, "Sorry to hear that.");
  if (offered && YES.test(text)) return startBooking(draft.job, "Great.");
  if (BOOK.test(text)) return startBooking(WORK.test(text) ? text : "", "I can take a request for that.");
  if (WORK.test(text)) return startBooking(text, "I can take a request for that.");
  if (offered && NO.test(text)) return idle("No problem. I'm here if you need anything.");
  if (GREETING.test(text)) return idle("Hi! What can we help you with?");
  if (THANKS.test(text)) return idle("You're welcome. Is there anything else?");
  if (YES.test(text)) return idle("Sure. What do you need help with?");
  return idle("I'm not sure about that, so the team would need to follow up. Would you like to leave a request?", true);
}

export function suggestions(business: Business, state: ChatState): string[] {
  const { call } = business;
  switch (state.step) {
    case "idle":
      return state.offered ? ["Yes, please", "No thanks"] : [call.problem, "Book a visit", "Do you give prices?", "What are your hours?"];
    case "name":
      return [call.name];
    case "phone":
      return [call.phone];
    case "time":
      return [call.time, "Sometime next week"];
    case "job":
      return [call.job];
    case "address":
      return [call.address];
    case "email":
      return ["No thanks"];
    case "emergency":
      return ["Not an emergency"];
  }
}
