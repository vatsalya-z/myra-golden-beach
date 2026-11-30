export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "booking" | "facilities" | "location" | "general";
}

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Where is MYRA Golden Beach Resort located?",
    answer:
      "MYRA Golden Beach Resort is located at RC3F+QW, Kotha Peta Rural, near Chirala in Andhra Pradesh (PIN: 523157), situated directly along the Bay of Bengal coastline with quick access to Vodarevu Beach.",
    category: "location",
  },
  {
    id: "faq-2",
    question: "How can guests reach MYRA Golden Beach Resort from Chirala Railway Station?",
    answer:
      "The resort is located in the Kotha Peta Rural coastal stretch near Chirala town and Chirala Railway Station (CLX). Direct road access via local auto, cab, or private vehicle takes you to the beachfront entrance. Call +91 70751 41079 for live route guidance.",
    category: "location",
  },
  {
    id: "faq-3",
    question: "What types of rooms, cottages, and suites are available?",
    answer:
      "We offer 10 accommodation categories: Beachfront Bamboo Cottages, Garden Courtyard Private Villas, Ocean View Honeymoon Suites, Royal Chandelier King Suites, Poolside Luxury Rooms, Premier King Rooms, Deluxe Double Rooms, Deluxe Triple Rooms, Family Suites, and 6-bed Group & Corporate AC Suites. All rooms feature air conditioning, free Wi-Fi, LED TV, hot water, and daily housekeeping.",
    category: "facilities",
  },
  {
    id: "faq-4",
    question: "Does the resort have a swimming pool and kids pool?",
    answer:
      "Yes. MYRA Golden Beach Resort features an outdoor turquoise mosaic swimming pool with an illuminated stone waterfall wall, fairy-lit gazebo, sun loungers, and a shallow splash zone for children, open daily from 7:00 AM to 9:30 PM.",
    category: "facilities",
  },
  {
    id: "faq-5",
    question: "Is there an on-site restaurant at the resort?",
    answer:
      "Yes. Our in-house multi-cuisine restaurant serves authentic coastal Andhra dishes, fresh seafood, South Indian breakfast, and North Indian favourites from 7:30 AM to 10:30 PM, with room service dining also available.",
    category: "facilities",
  },
  {
    id: "faq-6",
    question: "How can I check room availability or book a stay?",
    answer:
      "You can submit your dates through our website enquiry form, call our 24/7 front desk directly on +91 70751 41079, or send a pre-filled WhatsApp enquiry on +91 70751 41079 for direct confirmation and current seasonal rates.",
    category: "booking",
  },
  {
    id: "faq-7",
    question: "What are the check-in and check-out timings?",
    answer:
      "Standard check-in is at 12:00 PM and check-out is at 11:00 AM. Our 24-hour reception assists with flexible arrival requests subject to room availability.",
    category: "booking",
  },
  {
    id: "faq-8",
    question: "Is free on-site parking available?",
    answer:
      "Yes, complimentary gated parking is available 24/7 inside the resort premises for family cars, SUVs, and group coaches.",
    category: "facilities",
  },
  {
    id: "faq-9",
    question: "Does the resort have direct beach access and is it suitable for families?",
    answer:
      "Yes. Guests have direct pedestrian access from our cottages and palm promenade onto Chirala's golden sandy beach, along with family suites, landscaped lawns, and a shallow kids splash zone.",
    category: "general",
  },
  {
    id: "faq-10",
    question: "Does the resort host day outings, celebrations, and corporate events?",
    answer:
      "Yes. We offer curated holiday packages, 10 AM – 6 PM Group & Day Outing Pool Passes, and a handcrafted Bamboo Lounge & garden lawn for family celebrations and corporate offsites.",
    category: "general",
  },
];

export const roomsFaqs: FAQ[] = [
  {
    id: "rooms-faq-1",
    question: "Which room is best for couples or honeymoon stays near Chirala?",
    answer:
      "Couples typically prefer the Ocean View Honeymoon Suite (520 sq. ft. with panoramic sea balcony and canopy king bed) or the Beachfront Bamboo Cottage (420 sq. ft. with direct sea breeze veranda). We also offer a 3 Days / 2 Nights Romantic Honeymoon Retreat package.",
    category: "general",
  },
  {
    id: "rooms-faq-2",
    question: "What is the largest room or group accommodation available?",
    answer:
      "Families with up to 6 guests (4 Adults + 2 Children) can book our 580 sq. ft. Family Suite with 2 queen beds and a living lounge, while friend groups and corporate teams can book the 680 sq. ft. Group & Corporate AC Suite featuring 6 individual beds and dual split AC.",
    category: "facilities",
  },
  {
    id: "rooms-faq-3",
    question: "What amenities are included in every AC room at MYRA Golden Beach Resort?",
    answer:
      "Every stay category includes individual air conditioning supported by continuous power backup, complimentary high-speed Wi-Fi, flat-screen LED TV, 24-hour hot water, tea/coffee facilities, daily housekeeping, free on-site parking, and access to the swimming pool and beach.",
    category: "facilities",
  },
  {
    id: "rooms-faq-4",
    question: "How do stay packages and day-outing passes work?",
    answer:
      "Alongside overnight rooms, MYRA offers 6 curated packages including the Weekend Coastal Escape (2D/1N), Coastal Dining & Beach Stay, Family Beach Holiday Package (3D/2N), Beachside Workation Retreat (4D/3N), and the 10 AM – 6 PM Group & Day Outing Pool Pass. Send your preferred dates on WhatsApp (+91 70751 41079) for exact direct quotes.",
    category: "booking",
  },
];

export const facilitiesFaqs: FAQ[] = [
  {
    id: "fac-faq-1",
    question: "What are the swimming pool and restaurant operating hours?",
    answer:
      "The outdoor swimming pool and waterfall deck are open daily from 7:00 AM to 9:30 PM. Our coastal multi-cuisine restaurant and room service operate daily from 7:30 AM to 10:30 PM.",
    category: "facilities",
  },
  {
    id: "fac-faq-2",
    question: "Is direct beach access available without crossing public roads?",
    answer:
      "Yes. MYRA Golden Beach Resort connects directly via a coconut palm promenade and coastal walkway onto the golden sands of the Bay of Bengal in Chirala, accessible 24 hours for staying guests.",
    category: "location",
  },
  {
    id: "fac-faq-3",
    question: "Is the resort suitable for remote work or beachside workations?",
    answer:
      "Yes. Complimentary high-speed Wi-Fi spans all cottages, villas, rooms, and lounge zones, backed by 100% on-site generator power backup and sunlit lounge seating.",
    category: "facilities",
  },
  {
    id: "fac-faq-4",
    question: "Can non-staying groups book pool access and meals for a day outing?",
    answer:
      "Yes. Our Group & Day Outing Pool Pass (10:00 AM – 6:00 PM) includes swimming pool access, garden lawn access, welcome beverages, and multi-cuisine lunch. Prior reservation via +91 70751 41079 is required.",
    category: "booking",
  },
];
