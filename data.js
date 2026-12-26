// All numbers computed by build/aarav_model.py (deterministic engine). Hypothetical; not advice.
window.LK = {
  user: { name: "Aarav", age: 23, city: "Indore", salary: 35000, saved: 40000, sip: 3000 },
  goal: { item: "Bike", today: 120000, months: 24, infl: 5, target: 132300, due: "Jan 2029" },
  plans: [
    { id: "glide", tag: "RECOMMENDED", name: "Funded Glide Plan", sip: 3350, delta: "+₹350/mo (1.0% of salary)", mix: "Equity 35% → 0% by Month 18", end: "₹1,32,294 at Month 24", note: "Same cost as the no‑equity plan; equity is capped and falls to 0% for the last 6 months." },
    { id: "step", tag: "BUDGET", name: "₹3,000 now + Year‑2 step‑up", sip: 3000, delta: "₹3,727/mo from Month 13", mix: "Same glide path", end: "₹1,32,300 at Month 24", note: "Keeps today's budget; uses the expected appraisal (avg. hike ~9%)." },
    { id: "shield", tag: "ZERO EQUITY", name: "Shield Plan (100% debt)", sip: 3357, delta: "+₹357/mo", mix: "Debt MF 100%", end: "₹1,32,313 at Month 24", note: "No market risk at all. Engine shows it side by side, always." }
  ],
  noEquity: [
    { name: "Savings a/c only (3%)", end: 116698, gap: -15602 },
    { name: "Debt MF only (7%)", end: 123112, gap: -9188 },
    { name: "₹3,000 on glide path", end: 123286, gap: -9014 }
  ],
  glide: [
    { band: "18–24 m left", s: 10, d: 55, e: 35 },
    { band: "12–18 m", s: 10, d: 65, e: 25 },
    { band: "6–12 m", s: 15, d: 70, e: 15 },
    { band: "0–6 m", s: 25, d: 75, e: 0 }
  ],
  milestones: { 6: 62208, 12: 85147, 18: 108642, 24: 132294 },
  scenarios: {
    dip: {
      chip: "MARKET DIP · MONTH 18", tone: "warn",
      head: { en: "Markets fell 15%. Your bike fund dipped only ₹2,495 (−2.3%).", hi: "Market 15% gira, par aapke bike fund mein sirf ₹2,495 (−2.3%) ka asar." },
      why: { en: "Your glide path had already cut equity to 15%. A 100%-equity plan would have lost ₹17,018 here.", hi: "Glide path ne equity pehle hi 15% kar di thi. 100% equity mein ₹17,018 ka nuksaan hota." },
      before: [15, 70, 15], after: [25, 75, 0],
      rupees: [["Fund before dip", "₹1,08,642"], ["Fund now", "₹1,06,147"], ["Month‑24 projection", "₹1,29,726"], ["Gap to ₹1,32,300", "₹2,574"]],
      action: { en: "Scheduled step: lock 0% equity for the last 6 months, and close the ₹2,574 gap.", hi: "Aakhri 6 mahine ke liye 0% equity lock karein aur ₹2,574 ka gap bharein." },
      trade: { en: "Locking now means you skip any rebound in equity. It also means no further fall can touch your purchase date. Estimated tax/exit load: ₹0.", hi: "Lock karne se rebound ka fayda nahi milega, par aage ki girawat aapki date ko nahi chhuegi. Tax/exit load: ₹0." },
      ctas: ["Approve 0% equity + ₹422/mo top‑up", "Lock only, buy 1 month later"], keep: "Keep as is"
    },
    rally: {
      chip: "MARKET RALLY · MONTH 12", tone: "good",
      head: { en: "Good news: the rally put your bike goal ahead of plan.", hi: "Good news! Rally se aapka bike goal plan se aage hai." },
      why: { en: "Equity rose 25% in year 1. Your fund is ₹87,380 vs ₹85,147 planned. It now reaches ₹1,34,552 even with 0% equity.", hi: "Equity 25% badhi. Fund ₹87,380 hai (plan ₹85,147). Ab 0% equity ke saath bhi ₹1,34,552 milenge." },
      before: [15, 70, 15], after: [15, 85, 0],
      rupees: [["Fund now", "₹87,380"], ["vs plan", "+₹2,233"], ["Safe projection (0% equity)", "₹1,34,552"], ["Surplus at Month 24", "+₹2,252"]],
      action: { en: "Early Victory Lock‑In: secure the bike now instead of chasing more upside.", hi: "Early Victory Lock‑In: aur upside ke peeche bhaagne ke bajay bike abhi pakki karein." },
      trade: { en: "Staying in equity adds only ~₹120 of expected value but keeps a 15% sleeve exposed to a late fall. Tax/exit load: ₹0.", hi: "Equity mein rehne se sirf ~₹120 ka expected fayda, par late girawat ka risk. Tax/exit load: ₹0." },
      ctas: ["Lock gains (0% equity)", "Lock & lower SIP to ₹3,169"], keep: "Keep plan"
    },
    inflation: {
      chip: "INFLATION SHOCK · YEAR 1", tone: "warn",
      head: { en: "Bike prices rose 10% this year, not 5%. New target: ₹1,38,600.", hi: "Bike ke daam 10% badhe. Naya target: ₹1,38,600." },
      why: { en: "Your bike now costs ₹1,32,000. If year 2 is back to 5%, you need ₹6,300 more by Month 24.", hi: "Bike ab ₹1,32,000 ki hai. Agle saal 5% maan kar ₹6,300 aur chahiye." },
      before: [15, 70, 15], after: [15, 70, 15],
      rupees: [["Old target", "₹1,32,300"], ["New target", "₹1,38,600"], ["Extra needed", "₹6,300"], ["If 10% persists", "+₹1,040/mo"]],
      action: { en: "Your risk level stays the same. We will not add equity to chase prices.", hi: "Risk level wahi rahega. Daam ke peeche equity nahi badhayenge." },
      trade: { en: "More equity could look like a shortcut, but it raises the chance of missing the date. Safer levers below.", hi: "Zyada equity shortcut lagta hai, par date miss hone ka risk badhta hai." },
      ctas: ["Step up SIP +₹508/mo", "Shift goal to Month 26"], keep: "Remind me next month"
    },
    ratecut: {
      chip: "RBI RATE CUT · MONTH 6", tone: "calm",
      head: { en: "RBI cut rates by 0.5%. Impact on your bike goal: just ₹510.", hi: "RBI ne rate 0.5% kam kiya. Bike goal par asar: sirf ₹510." },
      why: { en: "Debt fund returns may ease from 7.0% to 6.5%. That trims Month‑24 value from ₹1,32,294 to ₹1,31,784 (0.4%).", hi: "Debt return 7.0% se 6.5% ho sakta hai. Month‑24 value ₹1,32,294 se ₹1,31,784 (0.4%)." },
      before: [10, 65, 25], after: [10, 65, 25],
      rupees: [["Before", "₹1,32,294"], ["After", "₹1,31,784"], ["Impact", "−₹510 (0.4%)"], ["Full offset", "+₹27/mo"]],
      action: { en: "No action needed: hold steady. Switching now would cost more than it saves.", hi: "Kuch karne ki zaroorat nahi: plan par tike raho." },
      trade: { en: "Doing nothing is the right call when the rupee impact is under 1%.", hi: "Jab asar 1% se kam ho, kuch na karna hi sahi hai." },
      ctas: ["Got it, hold steady", "Optional +₹27/mo"], keep: null
    },
    raise: {
      chip: "INCOME · 20% RAISE AT MONTH 12", tone: "good",
      head: { en: "Congrats on the raise: ₹35,000 → ₹42,000.", hi: "Salary hike ki badhai! ₹35,000 → ₹42,000." },
      why: { en: "Adding just ₹10/mo (₹3,360) lets you drop equity to 0% six months early and still hit ₹1,32,300.", hi: "Sirf ₹10/mo aur (₹3,360) se equity 6 mahine pehle 0% ho sakti hai." },
      before: [15, 70, 15], after: [15, 85, 0],
      rupees: [["New monthly SIP", "₹3,360"], ["From raise", "₹10 of ₹7,000"], ["Equity risk", "0% from today"], ["Month‑24 value", "₹1,32,300"]],
      action: { en: "Use a sliver of the raise to remove all market risk from the bike goal.", hi: "Raise ka chhota hissa lagakar bike goal se market risk hata do." },
      trade: { en: "You give up a small equity upside; the bike becomes certain. The rest of the raise stays yours.", hi: "Thoda upside chhodna padega; bike pakki ho jayegi." },
      ctas: ["Lock 0% equity at ₹3,360", "Start a 2nd goal with the raise"], keep: "Keep glide path"
    },
    jobloss: {
      chip: "INCOME · 2‑MONTH JOB GAP", tone: "calm",
      head: { en: "Between jobs? Your ₹85,147 bike fund is safe.", hi: "Job change mein tension mat lo. Aapka ₹85,147 bike fund safe hai." },
      why: { en: "Your emergency fund covers expenses. We pause SIPs for Months 13–14 with no penalty and keep the plan steady.", hi: "Emergency fund kharch sambhalega. SIP 2 mahine pause, koi penalty nahi." },
      before: [15, 70, 15], after: [15, 70, 15],
      rupees: [["Fund (untouched)", "₹85,147"], ["Month‑24 projection", "₹1,25,175"], ["Gap", "₹7,125"], ["Catch‑up from M15", "+₹693/mo"]],
      action: { en: "Pause now, choose how to catch up when the new job starts.", hi: "Abhi pause karo, nayi job ke baad catch‑up chuno." },
      trade: { en: "Never redeem the goal fund to pay bills while an emergency fund exists. Shifting the date by 3 months needs no top‑up.", hi: "Emergency fund hote hue goal fund mat todo. 3 mahine date aage karne par top‑up nahi lagega." },
      ctas: ["Pause 2 months, then +₹693/mo", "Pause & shift goal to Month 27"], keep: null
    }
  }
};
