export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  category: string;
  readTime: string;
  html: string;
};

export const articles = [
  {
    slug: "cooking-game-order-priority",
    title: "How to Prioritize Orders in Cooking Games",
    description: "A practical guide to reading customer queues, protecting patience bars, and serving the right dish first in restaurant cooking games.",
    datePublished: "2026-07-08",
    dateModified: "2026-07-08",
    keywords: ["cooking game strategy", "order priority", "restaurant game tips"],
    category: "Strategy",
    readTime: "5 min read",
    html: [
      "<p>Strong cooking-game play starts with the queue. The best order is not always the first one that appeared. It is the order that protects the whole kitchen from falling behind.</p>",
      "<h2>Read Every Active Order</h2>",
      "<p>Before tapping a station, scan the customer line. A small order with a low patience bar can be more urgent than a large order with plenty of time left.</p>",
      "<h2>Group Similar Recipes</h2>",
      "<p>If two customers need the same base item, prepare those dishes close together. Batching saves movement and keeps stations from idling.</p>",
      "<h2>Use Patience as a Timer</h2>",
      "<p>Patience bars tell you where failure will happen first. Serve the riskiest customer before chasing bonus points from a fresh order.</p>",
    ].join("\n"),
  },
  {
    slug: "best-kitchen-upgrades-first",
    title: "Best Kitchen Upgrades to Buy First",
    description: "Learn how to choose the first upgrades in Cookingdom-style restaurant games so each coin improves speed and capacity.",
    datePublished: "2026-07-08",
    dateModified: "2026-07-08",
    keywords: ["cooking game upgrades", "restaurant upgrades", "kitchen capacity"],
    category: "Upgrades",
    readTime: "4 min read",
    html: [
      "<p>Early upgrades shape the whole restaurant. A smart first purchase can turn a stressful round into a stable service rhythm.</p>",
      "<h2>Upgrade the Bottleneck</h2>",
      "<p>Watch which station makes customers wait. If the grill is always slow, grill speed matters more than opening a new decoration or menu item.</p>",
      "<h2>Capacity Beats Variety Early</h2>",
      "<p>Extra storage, faster cooking, and better serving flow usually help more than adding complexity before the kitchen is ready.</p>",
      "<h2>Buy for the Next Level</h2>",
      "<p>Choose upgrades that solve repeated problems. If every round uses the same ingredient, that station deserves attention first.</p>",
    ].join("\n"),
  },
  {
    slug: "why-browser-cooking-games-work",
    title: "Why Browser Cooking Games Work So Well",
    description: "A short look at why cooking games fit browser play: clear goals, quick feedback, easy controls, and short restaurant sessions.",
    datePublished: "2026-07-08",
    dateModified: "2026-07-08",
    keywords: ["browser cooking games", "free cooking games", "casual games"],
    category: "Browser Games",
    readTime: "4 min read",
    html: [
      "<p>Cooking games are a strong fit for browser play because the loop is obvious in seconds. You see food, customers, timers, coins, and upgrades without needing a long tutorial.</p>",
      "<h2>Clear Feedback</h2>",
      "<p>Every action has visible feedback. Food cooks, customers wait, coins appear, and stations improve. That makes short sessions satisfying.</p>",
      "<h2>Simple Controls</h2>",
      "<p>Most browser cooking games rely on tap, click, drag, or short movement controls. The format works across desktops, tablets, and phones.</p>",
      "<h2>Easy to Replay</h2>",
      "<p>A failed round usually teaches one clear lesson: upgrade a station, serve urgent customers earlier, or batch similar recipes next time.</p>",
    ].join("\n"),
  },
  {
    slug: "family-friendly-cooking-game-sessions",
    title: "Family-Friendly Cooking Game Sessions",
    description: "Tips for keeping online cooking game sessions short, calm, and easy to supervise for younger players.",
    datePublished: "2026-07-08",
    dateModified: "2026-07-08",
    keywords: ["family cooking games", "kids cooking games", "safe browser games"],
    category: "Family",
    readTime: "3 min read",
    html: [
      "<p>Cooking games can be easy family browser games because the task is familiar: make food, serve customers, and keep the kitchen tidy.</p>",
      "<h2>Keep Sessions Short</h2>",
      "<p>Use a small number of rounds as the session boundary. Short sessions make it easier to stop without frustration.</p>",
      "<h2>Play Together First</h2>",
      "<p>For younger players, watch the first round together. Confirm that ads, controls, and embedded game content match your expectations.</p>",
      "<h2>Talk Through Decisions</h2>",
      "<p>Ask which customer should be served next or which upgrade would help. That turns a simple game into a small planning exercise.</p>",
    ].join("\n"),
  },
] satisfies Article[];
