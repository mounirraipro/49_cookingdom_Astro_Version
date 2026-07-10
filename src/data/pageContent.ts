import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const contact = siteConfig.contactEmail;
const updated = "July 8, 2026";

export const pageContent = {
  about: {
    title: "About Cookingdom",
    seoTitle: "About Cookingdom - Free Online Cooking Game",
    description: "Learn about Cookingdom, a free browser cooking game hub built around quick restaurant service and Playgama cooking games.",
    keywords: ["about Cookingdom", "online cooking game", "restaurant game"],
    schemaType: "AboutPage",
    intro: "Cookingdom is a focused place for fast browser cooking games, restaurant upgrades, and short kitchen-management sessions.",
    sections: [
      { heading: "What Cookingdom Offers", body: "Cookingdom gives players a quick way to open a restaurant cooking game in the browser. The main playable game is powered by Playgama, with related cooking and restaurant games linked through the same site structure." },
      { heading: "Why Cooking Games Work", body: "Cooking games are easy to understand because every action has a clear purpose: prepare food, serve customers, earn coins, and improve the kitchen. The challenge comes from timing and priority, not complicated controls." },
      { heading: "What We Keep Simple", items: ["No download is required.", "No account is required to start playing.", "The main game opens from a dedicated /game/index.html player.", "Related games are selected from real Playgama cooking and restaurant titles."] },
      { heading: "Contact", body: "Send feedback, loading issues, or partnership questions to " + contact + "." },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: "Accessibility Statement | Cookingdom",
    description: "Read the Cookingdom accessibility statement for the website and embedded browser cooking game experience.",
    keywords: ["Cookingdom accessibility", "accessible cooking game"],
    updated,
    intro: "We want Cookingdom to be clear, readable, and easy to navigate on common desktop and mobile browsers.",
    sections: [
      { heading: "Website Accessibility", body: "The website uses semantic page structure, descriptive links, visible focus states from the browser, responsive layouts, and clear navigation labels." },
      { heading: "Embedded Game Limits", body: "The playable game is provided by Playgama. Controls, captions, and in-game accessibility options depend on that embedded game source." },
      { heading: "Feedback", body: "If a page, link, iframe, or visual state creates an accessibility barrier, contact us at " + contact + " and include the page URL and device details." },
    ],
  },
  blog: {
    title: "Cookingdom Blog",
    seoTitle: "Cookingdom Blog - Cooking Game Tips",
    description: "Read Cookingdom articles about restaurant cooking games, time-management strategy, kitchen upgrades, and browser play.",
    keywords: ["cooking game blog", "restaurant game tips"],
    schemaType: "Blog",
    eyebrow: "Guides",
    intro: "Short guides for stronger cooking-game sessions.",
    sections: [
      { heading: "What We Cover", items: ["Order priority and customer patience.", "Kitchen upgrade choices.", "Browser cooking game recommendations.", "Family-friendly cooking game notes."] },
    ],
  },
  contact: {
    title: "Contact Us",
    seoTitle: "Contact Cookingdom Support",
    description: "Contact Cookingdom for game loading issues, feedback, accessibility notes, or privacy questions.",
    keywords: ["contact Cookingdom", "Cookingdom support"],
    schemaType: "ContactPage",
    intro: "Send support notes, suggestions, and policy questions to the Cookingdom team.",
    sections: [
      { heading: "Email", items: ["Email: " + contact, "Response time: usually within 48 hours.", "Include the page URL and device details when reporting loading problems."] },
      { heading: "What We Can Help With", body: "We can review broken pages, missing thumbnails, iframe loading issues, inaccurate copy, accessibility barriers, and privacy or legal questions." },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: "Cookingdom Cookie Policy",
    description: "Learn how Cookingdom uses cookies, local storage, Google Tag Manager, and embedded third-party game services.",
    keywords: ["Cookingdom cookies", "cookie policy"],
    updated,
    intro: "This policy explains the cookies and similar technologies that may be used on Cookingdom.",
    sections: [
      { heading: "Essential Storage", body: "The website may use browser storage required for page functionality, navigation, and embedded game loading." },
      { heading: "Analytics and Tags", body: "Cookingdom uses Google Tag Manager when configured. Google services may set cookies or similar identifiers according to their own policies." },
      { heading: "Embedded Game Services", body: "The playable game and related games are embedded from Playgama. Playgama may process technical data needed to load and operate the game." },
      { heading: "Managing Cookies", body: "You can block or delete cookies in your browser settings. Some embedded game features may not work correctly if all storage is disabled." },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: "Cookingdom Disclaimer",
    description: "Read the Cookingdom disclaimer for website content, embedded games, and external services.",
    keywords: ["Cookingdom disclaimer", "game disclaimer"],
    updated,
    intro: "Cookingdom is provided for general entertainment and informational purposes.",
    sections: [
      { heading: "Game Availability", body: "The main game and related games depend on third-party Playgama availability. We do not guarantee uninterrupted access, perfect compatibility, or permanent catalog availability." },
      { heading: "External Links", body: "Cookingdom may link to external game pages, documentation, or partner services. Those services control their own content and policies." },
      { heading: "Information Accuracy", body: "We aim to keep game descriptions and links accurate, but browser games can change over time." },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    seoTitle: "Cookingdom FAQ - Gameplay and Support",
    description: "Find answers about Cookingdom, the Playgama iframe, device support, safety, and related cooking games.",
    keywords: ["Cookingdom FAQ", "cooking game questions"],
    schemaType: "FAQPage",
    intro: "Quick answers before you start cooking.",
    sections: [
      { heading: "Is Cookingdom free?", body: "Yes. Cookingdom is free to open in a modern browser with no account or app install required." },
      { heading: "What is the main game source?", body: "The main playable game is a Playgama-hosted cooking game embedded through /game/index.html." },
      { heading: "Does it work on mobile?", body: "The site is responsive, and the embedded Playgama game supports browser play. Performance depends on the device and browser." },
      { heading: "Why are there related games?", body: "The /games/ library gives visitors real Playgama cooking and restaurant games that match the same theme." },
      { heading: "Is the site family-friendly?", body: "Cookingdom avoids chat, social posting, and account requirements. Embedded game content comes from Playgama and should be reviewed by guardians for younger players." },
    ],
  },
  "how-to-play": {
    title: "How To Play",
    seoTitle: "How to Play Cookingdom - Cooking Game Guide",
    description: "Learn how to play Cookingdom, serve orders faster, choose upgrades, and keep the restaurant queue under control.",
    keywords: ["how to play Cookingdom", "cooking game guide"],
    schemaType: "HowTo",
    intro: "Cookingdom is about quick decisions: see the order, prepare the food, serve it, and invest rewards into a better kitchen.",
    sections: [
      { heading: "Start the Game", body: "Open the play page and let the Playgama iframe load. Use fullscreen if you want a larger kitchen view." },
      { heading: "Read Customer Orders", body: "Customer order bubbles show what to prepare. Check the whole queue before starting a long dish so urgent customers are not ignored." },
      { heading: "Prepare and Serve", body: "Use the available stations to cook, assemble, and deliver each dish. The exact controls depend on the embedded game, but the core loop is always order, cook, serve, earn." },
      { heading: "Upgrade Smartly", body: "Spend early rewards on the slowest station or most common dish. Speed and capacity usually matter before cosmetic upgrades." },
      { heading: "Better Runs", items: ["Batch similar orders when possible.", "Do not leave stations idle during a rush.", "Serve impatient customers first.", "Reset the counter before opening the next level."] },
    ],
  },
  parents: {
    title: "Parents & Safety Guide",
    seoTitle: "Cookingdom Parents and Safety Guide",
    description: "A parent-focused guide to Cookingdom, browser play, embedded games, and safe casual cooking-game sessions.",
    keywords: ["Cookingdom for kids", "safe cooking game"],
    intro: "Cookingdom is designed as a simple browser game site with no account requirement and no social features.",
    sections: [
      { heading: "What Children See", body: "Players see website pages, a Playgama-hosted cooking game iframe, and related Playgama cooking game cards." },
      { heading: "Healthy Play Tips", items: ["Use short sessions.", "Play together when a child is younger.", "Set device and browser rules that match your family.", "Review third-party game content before extended play."] },
      { heading: "Privacy", body: "Cookingdom does not require account registration. Embedded game and tag services may process technical data needed for loading, measurement, or operation." },
      { heading: "Questions", body: "Parents and guardians can contact us at " + contact + "." },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: "Cookingdom Strategy Guide - Serve Faster",
    description: "Use practical Cookingdom strategy tips for order priority, kitchen upgrades, time management, and customer patience.",
    keywords: ["Cookingdom strategy", "cooking game tips"],
    schemaType: "Article",
    intro: "Better cooking-game runs come from planning the kitchen as a queue, not tapping every order as it appears.",
    sections: [
      { heading: "Watch the Queue", body: "Look at all active customers before starting the next recipe. A short order near the end of its patience bar may matter more than a larger order that just arrived." },
      { heading: "Find the Bottleneck", body: "If customers wait on the same station every round, upgrade that station first. Removing one bottleneck often improves the whole level." },
      { heading: "Batch Similar Work", body: "When several orders use the same base item, prepare them close together. This reduces idle time and prevents repeated setup steps." },
      { heading: "Avoid Waste", body: "Do not cook more items than you can serve. Burned or unused food costs time, counter space, and attention." },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: "Cookingdom Mechanics - Orders, Timers, and Upgrades",
    description: "Understand the main mechanics behind Cookingdom and related restaurant cooking games.",
    keywords: ["Cookingdom mechanics", "restaurant game mechanics"],
    schemaType: "Article",
    intro: "Most restaurant cooking games combine order reading, production timing, serving, rewards, and upgrades.",
    sections: [
      { heading: "Orders", body: "Orders tell you which dish or ingredient combination a customer wants. Clear reading prevents wrong serves." },
      { heading: "Timers", body: "Customer patience and food cooking timers create pressure. Strong play balances both so neither one fails." },
      { heading: "Stations", body: "Each station handles a specific part of the kitchen, such as grilling, plating, baking, or serving drinks." },
      { heading: "Upgrades", body: "Upgrades improve speed, capacity, rewards, or menu options. The best early upgrades fix repeated slow points." },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: "Cookingdom Privacy Policy",
    description: "Read the Cookingdom privacy policy for contact messages, technical data, Google Tag Manager, and embedded Playgama games.",
    keywords: ["Cookingdom privacy policy", "data policy"],
    updated,
    intro: "This Privacy Policy explains what information may be processed when you use Cookingdom.",
    sections: [
      { heading: "Information You Provide", body: "If you contact us, you may provide your email address, message content, and any troubleshooting details you choose to include." },
      { heading: "Technical Data", body: "Basic technical data such as browser type, pages visited, referrer, approximate region, and device information may be processed by hosting, analytics, tag, or embedded game services." },
      { heading: "Google Tag Manager", body: "Cookingdom uses Google Tag Manager when configured. Tags may help measure site behavior or support site operations." },
      { heading: "Playgama", body: "The embedded games are provided by Playgama. Loading the game may connect your browser to Playgama domains and their game delivery infrastructure." },
      { heading: "Your Choices", body: "You can use browser controls to block cookies, clear site data, or limit tracking. You can also contact us at " + contact + " for privacy questions." },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: "Cookingdom Terms of Service",
    description: "Read the Cookingdom terms of service for browser play, acceptable use, embedded games, and third-party services.",
    keywords: ["Cookingdom terms", "terms of service"],
    schemaType: "TermsOfService",
    updated,
    intro: "By using Cookingdom, you agree to these terms.",
    sections: [
      { heading: "Use of the Site", body: "Cookingdom provides a free browser website for playing and discovering cooking games. You may use it for personal, lawful entertainment." },
      { heading: "Embedded Games", body: "The main playable game and related games are delivered through Playgama or Playgama-hosted game URLs. Their availability and in-game behavior are controlled by the provider." },
      { heading: "Acceptable Use", items: ["Do not attack, scrape, or disrupt the site.", "Do not attempt unauthorized access.", "Do not misuse contact channels.", "Do not frame the site in a misleading way."] },
      { heading: "Changes", body: "We may update pages, links, games, and terms as the site evolves." },
      { heading: "Contact", body: "Questions about these terms can be sent to " + contact + "." },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
