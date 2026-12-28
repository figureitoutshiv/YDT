export type Destination = { slug: string; name: string; state: string; region: string; days: string; style: string; image: string; description: string };
export type Itinerary = { slug: string; title: string; region: string; days: string; style: string; image: string; description: string; stops: string[] };

export const destinations: Destination[] = [
  { slug: "udaipur", name: "Udaipur", state: "Rajasthan", region: "Rajasthan", days: "4–6 days", style: "Heritage", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85", description: "Lakeside palaces, old city lanes and unhurried evenings by the water." },
  { slug: "manali", name: "Manali", state: "Himachal Pradesh", region: "Himachal Pradesh", days: "5–7 days", style: "Adventure", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85", description: "Pine forests, mountain roads and room to find your own pace in the valley." },
  { slug: "alleppey", name: "Alleppey", state: "Kerala", region: "Kerala", days: "4–6 days", style: "Leisure", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85", description: "A slower Kerala escape shaped around backwaters, village life and good food." },
  { slug: "jaipur", name: "Jaipur", state: "Rajasthan", region: "Rajasthan", days: "3–5 days", style: "Heritage", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85", description: "A warm welcome to the Pink City, from its historic forts to its lively bazaars." },
  { slug: "leh-ladakh", name: "Leh & Ladakh", state: "Ladakh", region: "Ladakh", days: "7–10 days", style: "Adventure", image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=85", description: "High-altitude lakes, quiet monasteries and wide-open Himalayan landscapes." },
  { slug: "munnar", name: "Munnar", state: "Kerala", region: "Kerala", days: "3–5 days", style: "Leisure", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85", description: "Tea country mornings, winding trails and mist settling over the hills." },
];

export const itineraries: Itinerary[] = [
  { slug: "golden-triangle", title: "The Golden Triangle", region: "Delhi · Agra · Jaipur", days: "7 days", style: "Heritage", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85", description: "A first look at North India’s grand architecture, layered history and everyday rhythms.", stops: ["Delhi · Settle into the capital", "Agra · The Taj at first light", "Jaipur · Forts and old city lanes"] },
  { slug: "across-ladakh", title: "Across Ladakh", region: "Leh · Nubra · Pangong", days: "8 days", style: "Adventure", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85", description: "A considered high-altitude route with time to slow down and acclimatize.", stops: ["Leh · Find your altitude", "Nubra Valley · Cross the high pass", "Pangong · A night by the lake"] },
  { slug: "slow-days-kerala", title: "Slow Days in Kerala", region: "Kochi · Munnar · Alleppey", days: "8 days", style: "Leisure", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85", description: "Tea hills, coast and backwaters, with generous space between each stop.", stops: ["Kochi · Art and old streets", "Munnar · Tea country", "Alleppey · Backwater villages"] },
  { slug: "rajasthan-palaces", title: "Palaces of Rajasthan", region: "Jaipur · Jodhpur · Udaipur", days: "9 days", style: "Heritage", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85", description: "A route through royal architecture, desert colour and welcoming local stays.", stops: ["Jaipur · The Pink City", "Jodhpur · Blue lanes and Mehrangarh", "Udaipur · Lakeside quiet"] },
  { slug: "kashmir-by-the-lake", title: "Kashmir by the Lake", region: "Srinagar · Pahalgam", days: "6 days", style: "Leisure", image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85", description: "Gardens, mountain views and time on the water in the Kashmir Valley.", stops: ["Srinagar · Houseboat welcome", "Dal Lake · A morning shikara ride", "Pahalgam · Riverside time"] },
  { slug: "kullu-valley", title: "Into the Kullu Valley", region: "Naggar · Manali · Tirthan", days: "7 days", style: "Adventure", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85", description: "Forest paths and mountain villages, planned with plenty of breathing room.", stops: ["Naggar · Village walks", "Manali · Choose your trail", "Tirthan · Riverside rest"] },
];

export const faqGroups: Array<{ category: string; questions: [string, string][] }> = [
  { category: "Planning Process", questions: [
    ["What makes my itinerary custom?", "We use your interests, pace and budget to shape a route around the way you like to travel."],
    ["How will the team reply?", "The team will follow up by email. You can also choose to continue the conversation on WhatsApp."],
    ["Can I adjust my plan?", "Yes. Tell your planner what you would like to change and we can refine the proposal together."],
  ] },
  { category: "Destinations", questions: [
    ["What if I’m unsure where to go?", "Describe the places or experiences you enjoy instead of choosing a city. We can help narrow it down."],
    ["Do I need exact dates?", "No. Choose flexible dates and tell us how many days you would like to travel."],
  ] },
  { category: "Your Inquiry", questions: [
    ["Does submitting a request confirm a trip?", "No. Your request gives our team a starting point. We will contact you to discuss and refine a proposal."],
    ["Can I share special requirements?", "Yes. There is space in the trip form to describe preferences or requirements you would like us to know."],
  ] },
];

export const destinationBySlug = (slug: string) => destinations.find((item) => item.slug === slug);
export const itineraryBySlug = (slug: string) => itineraries.find((item) => item.slug === slug);
