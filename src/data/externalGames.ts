export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  accent: string;
  accentClass: string;
};

const playgamaCatalogId = "p_eb5ee739-3023-44bb-875d-81fe60b91666";
const playgamaIframeUrl = (slug: string) => "https://playgama.com/export/game/" + slug + "?clid=" + playgamaCatalogId;
const playgamaThumbnail = (slug: string, extension = "webp") => "/game-thumbs/playgama/" + slug + "." + extension;

export const mainGame = {
  slug: "cookingdom",
  title: "Cookingdom",
  shortTitle: "Cookingdom",
  category: "Cooking",
  thumbnail: "/cookingdom-icon.png",
  iframeUrl: "https://cooking-empire-31ac-1.games.playgama.net/cmhapb8hb0073ij0hqc0r6eaz/index.html?platform_id=playgama&game_id=113108",
  accentClass: "accent-orange",
};

export const externalGames = [
  {
    slug: "cooking-city",
    title: "Cooking City",
    shortTitle: "Cooking City",
    description: "Cook dishes quickly, serve waiting guests, and keep every counter moving in a fast browser cooking challenge.",
    seoOverview: "Cooking City is a compact restaurant game for players who like order queues, fast serving, and upgrade-driven kitchen pressure. It fits Cookingdom because every round asks you to read customer needs, prepare food in the right order, and avoid wasting precious seconds while stations fill up.",
    howToPlay: "Watch each customer order, tap or click the matching ingredient or station, then serve the finished dish before patience runs out. Use earned coins to improve cooking speed, capacity, and rewards.",
    strategyGuide: "Serve simple orders first when the counter is crowded, then batch similar dishes so the kitchen does not idle. Upgrade the stations that create the longest bottleneck before buying cosmetic extras.",
    playerTips: [
      "Keep one dish cooking while another customer is being served.",
      "Upgrade slow stations before adding new menu complexity.",
      "Clear short orders when the customer line gets dense.",
      "Watch patience bars before committing to a long recipe.",
    ],
    category: "Cooking",
    thumbnail: playgamaThumbnail("cooking-city"),
    iframeUrl: "https://cooking-city-65b4-1.games.playgama.net/cmnogm4go00smmg0h79i2z3ri/index.html?platform_id=playgama&game_id=121225",
    accent: "#f97316",
    accentClass: "accent-orange",
  },
  {
    slug: "burger-restaurant-simulator-3d",
    title: "Burger Restaurant Simulator 3D",
    shortTitle: "Burger 3D",
    description: "Run a burger counter in 3D, serve customers, handle upgrades, and grow a compact fast-food shop.",
    seoOverview: "Burger Restaurant Simulator 3D adds a management angle to the cooking theme. Instead of only tapping recipes, players move through restaurant tasks, serve food, improve equipment, and expand service flow. It is a strong match for Cookingdom visitors who enjoy restaurant growth and hands-on service.",
    howToPlay: "Move around the restaurant, prepare burger orders, collect payments, and reinvest earnings into stations, staff, and capacity. Keep the line moving so customers do not leave.",
    strategyGuide: "Spend early money on speed and capacity upgrades. A faster grill or counter usually improves income more than opening a new area before the current one is stable.",
    playerTips: [
      "Collect payments frequently so upgrades arrive sooner.",
      "Open capacity only when core stations can keep pace.",
      "Watch where customers wait and improve that step first.",
      "Use downtime to restock or reposition before the next rush.",
    ],
    category: "Restaurant",
    thumbnail: playgamaThumbnail("burger-restaurant-simulator-3d"),
    iframeUrl: "https://burger-restaurant-simulator-3d.games.playgama.net/cmncxiauo01egiw0hdk3r4uka/index.html?platform_id=playgama&game_id=115615",
    accent: "#ef4444",
    accentClass: "accent-coral",
  },
  {
    slug: "food-truck-cooking-games",
    title: "Food Truck: Cooking Games",
    shortTitle: "Food Truck",
    description: "Serve street-food orders from a mobile kitchen and build a smooth rhythm under time pressure.",
    seoOverview: "Food Truck: Cooking Games keeps the same fast-service loop as Cookingdom but moves the action to a compact street-food setup. Players balance preparation, serving, and timing while customers wait for fresh dishes.",
    howToPlay: "Read each order, prepare the correct food item, add sides or toppings when needed, and deliver the tray before the customer loses patience.",
    strategyGuide: "Treat the food truck like a small production line. Keep common items ready, avoid overcooking, and serve grouped orders when recipes overlap.",
    playerTips: [
      "Pre-cook the most common base item when the queue begins.",
      "Do not start too many dishes if timers can expire.",
      "Serve overlapping recipes together.",
      "Use quiet moments to reset the counter.",
    ],
    category: "Food",
    thumbnail: playgamaThumbnail("food-truck-cooking-games"),
    iframeUrl: playgamaIframeUrl("food-truck-cooking-games"),
    accent: "#22c55e",
    accentClass: "accent-green",
  },
  {
    slug: "royal-cooking--cooking-game",
    title: "Royal Cooking - Cooking Game",
    shortTitle: "Royal Cooking",
    description: "Prepare restaurant dishes in a bright time-management cooking game with quick customer service.",
    seoOverview: "Royal Cooking - Cooking Game is a polished restaurant challenge built around speed, order accuracy, and cooking upgrades. It belongs beside Cookingdom because it rewards players who can prioritize customer queues and keep multiple food stations active.",
    howToPlay: "Tap the correct station, assemble dishes from the order bubbles, and serve customers as soon as the food is ready. Use rewards to improve stations for harder levels.",
    strategyGuide: "Memorize common order patterns and avoid serving in strict left-to-right order if another customer is closer to leaving. The best run is the one that protects the whole queue.",
    playerTips: [
      "Read all orders before starting the first dish.",
      "Keep high-demand ingredients moving.",
      "Serve urgent customers before easy ones.",
      "Upgrade recipes that appear in nearly every round.",
    ],
    category: "Cooking",
    thumbnail: playgamaThumbnail("royal-cooking--cooking-game"),
    iframeUrl: playgamaIframeUrl("royal-cooking--cooking-game"),
    accent: "#a855f7",
    accentClass: "accent-violet",
  },
  {
    slug: "my-bakery",
    title: "My Bakery",
    shortTitle: "My Bakery",
    description: "Bake sweet treats, serve bakery customers, and keep ovens and counters organized.",
    seoOverview: "My Bakery shifts the kitchen theme toward pastries and shop flow. It gives Cookingdom players a gentler cooking variant where timing still matters, but the mood is bakery-focused and cozy.",
    howToPlay: "Prepare bakery items from customer orders, keep ovens working, and hand off each finished treat before the queue backs up.",
    strategyGuide: "Bakery games reward setup. Start common baked goods early, then finish toppings or handoffs as orders arrive so ovens never sit empty.",
    playerTips: [
      "Keep ovens busy with common items.",
      "Finish toppings only when the target customer is clear.",
      "Upgrade bake speed before visual extras.",
      "Do not let finished items block active counter space.",
    ],
    category: "Bakery",
    thumbnail: playgamaThumbnail("my-bakery"),
    iframeUrl: playgamaIframeUrl("my-bakery"),
    accent: "#ec4899",
    accentClass: "accent-violet",
  },
  {
    slug: "cook-soups-3-in-a-bowl",
    title: "Cook Soups: 3 in a Bowl",
    shortTitle: "Cook Soups",
    description: "Sort ingredients, combine bowls, and clear food puzzles with a cooking-themed matching rhythm.",
    seoOverview: "Cook Soups: 3 in a Bowl is more puzzle-like than a restaurant rush game, but it keeps the food theme and quick decision loop. It is useful for Cookingdom visitors who want a cooking break without heavy time-management pressure.",
    howToPlay: "Move ingredients or bowls to group matching sets of three. Clear sets, open space, and finish each level by completing the required soup combinations.",
    strategyGuide: "Leave space for awkward ingredients, and avoid filling every bowl with mixed items too early. Clearing one reliable set can unlock the next few moves.",
    playerTips: [
      "Group obvious triples before experimenting.",
      "Keep at least one bowl flexible for new items.",
      "Clear blocked colors as soon as they become available.",
      "Think one move ahead when space is tight.",
    ],
    category: "Food Puzzle",
    thumbnail: playgamaThumbnail("cook-soups-3-in-a-bowl"),
    iframeUrl: playgamaIframeUrl("cook-soups-3-in-a-bowl"),
    accent: "#06b6d4",
    accentClass: "accent-sky",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
