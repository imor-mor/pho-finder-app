// Mock data for Pho Mate app

export const phoPreferences = {
  brothTypes: [
    { value: 'rich_beef', label: 'Rich & Beefy', emoji: '🥩' },
    { value: 'light_chicken', label: 'Light & Chicken', emoji: '🐔' },
    { value: 'veggie_power', label: 'Veggie Power', emoji: '🥬' },
    { value: 'seafood_special', label: 'Seafood Special', emoji: '🦐' }
  ],
  noodleTextures: [
    { value: 'al_dente', label: 'Al Dente & Firm', emoji: '💪' },
    { value: 'soft_tender', label: 'Soft & Tender', emoji: '☁️' },
    { value: 'perfectly_chewy', label: 'Perfectly Chewy', emoji: '✨' },
    { value: 'anything_goes', label: 'I Adapt', emoji: '🌊' }
  ],
  eatingStyles: [
    { value: 'loud_proud', label: 'Loud & Proud Slurper', emoji: '🔊' },
    { value: 'quiet_elegant', label: 'Quiet & Elegant', emoji: '🤫' },
    { value: 'chopstick_master', label: 'Chopstick Virtuoso', emoji: '🥢' },
    { value: 'spoon_and_fork', label: 'Spoon & Fork', emoji: '🥄' }
  ],
  spiceLevels: [
    { value: 'mild_mannered', label: 'Mild & Sweet', emoji: '😊' },
    { value: 'medium_heat', label: 'Medium Heat', emoji: '🌶️' },
    { value: 'fire_dragon', label: 'Fire Dragon', emoji: '🔥' },
    { value: 'volcano_level', label: 'Volcano Level', emoji: '🌋' }
  ],
  idealDates: [
    { value: 'hole_in_wall', label: 'Hole-in-the-Wall Adventure', emoji: '🏠' },
    { value: 'fancy_modern', label: 'Modern Pho Bistro', emoji: '🍽️' },
    { value: 'street_food', label: 'Street Food Market', emoji: '🏙️' },
    { value: 'cooking_together', label: 'Cooking Pho Together', emoji: '👫' }
  ],
  timePreferences: [
    { value: 'early_bird', label: 'Breakfast Pho', emoji: '🌅' },
    { value: 'lunch_rush', label: 'Lunch Break', emoji: '☀️' },
    { value: 'dinner_date', label: 'Dinner Time', emoji: '🌆' },
    { value: 'midnight_snack', label: 'Late Night Cravings', emoji: '🌙' }
  ],
  garnishStyles: [
    { value: 'herb_heaven', label: 'Herb Heaven', emoji: '🌿' },
    { value: 'lime_lover', label: 'Lime Lover', emoji: '🍋' },
    { value: 'sprout_enthusiast', label: 'Sprout Enthusiast', emoji: '🌱' },
    { value: 'pepper_perfectionist', label: 'Pepper Pro', emoji: '🌶️' },
    { value: 'sauce_scientist', label: 'Sauce Scientist', emoji: '🧪' },
    { value: 'minimalist', label: 'Purist', emoji: '✨' }
  ],
  relationshipStyles: [
    { value: 'slow_simmer', label: 'Slow Simmer', emoji: '🕰️' },
    { value: 'instant_connection', label: 'Instant Connection', emoji: '⚡' },
    { value: 'recipe_experimenter', label: 'Always Experimenting', emoji: '🧑‍🍳' },
    { value: 'traditional_classic', label: 'Traditional & Classic', emoji: '👑' }
  ],
  // Legacy simple arrays for backward compatibility
  proteins: ['Rare Beef', 'Brisket', 'Meatballs', 'Chicken', 'Tofu', 'Shrimp'],
  garnishes: ['Cilantro', 'Basil', 'Bean Sprouts', 'Lime', 'Jalapeños']
};

export const phoSpots = [
  {
    id: 1,
    name: "Pho Saigon",
    location: "Little Saigon, San Jose",
    rating: 4.8,
    specialties: ["Traditional Beef Pho", "Bone Marrow Pho"],
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
    cuisine: "Vietnamese",
    priceRange: "$$ • Moderate",
    address: "1234 Story Rd, San Jose, CA 95122",
    phone: "(408) 555-0123"
  },
  {
    id: 2,
    name: "Pho 79",
    location: "Westminster, CA",
    rating: 4.9,
    specialties: ["Rare Beef Pho", "Chicken Pho"],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    cuisine: "Vietnamese",
    priceRange: "$ • Budget-friendly",
    address: "9941 Hazard Ave, Westminster, CA 92683",
    phone: "(714) 555-0179"
  },
  {
    id: 3,
    name: "Pho Hoa",
    location: "San Francisco, CA",
    rating: 4.6,
    specialties: ["Vegetarian Pho", "Seafood Pho"],
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
    cuisine: "Vietnamese",
    priceRange: "$$ • Moderate",
    address: "431 Jones St, San Francisco, CA 94102",
    phone: "(415) 555-0456"
  },
  {
    id: 4,
    name: "Golden Star Vietnamese",
    location: "Oakland, CA",
    rating: 4.7,
    specialties: ["Brisket Pho", "Meatball Pho"],
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
    cuisine: "Vietnamese",
    priceRange: "$$ • Moderate",
    address: "11161 E 14th St, Oakland, CA 94603",
    phone: "(510) 555-0789"
  }
];

// Mock date data for demo purposes
export const generateMockDateData = (match) => {
  const restaurants = phoSpots;
  const randomRestaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  return {
    match: match,
    restaurant: randomRestaurant,
    dateTime: yesterday.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }),
    detectedAt: new Date().toISOString(),
    duration: "2h 15min",
    geolocation: {
      lat: 37.7749,
      lng: -122.4194,
      accuracy: 10
    }
  };
};

export const mockUsers = [
  {
    id: 1,
    name: "Maya",
    age: 28,
    location: "San Francisco, CA",
    distance: "2 miles away",
    bio: "Pho enthusiast who believes the perfect bowl is an art form. Always on the hunt for the most authentic pho spots!",
    mainPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    phoJourney: [
      {
        id: 1,
        restaurant: "Pho Saigon",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 5,
        description: "The broth here is absolutely incredible - rich, complex, and perfectly balanced. Their rare beef melts in your mouth!"
      },
      {
        id: 2,
        restaurant: "Pho 79",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        rating: 4,
        description: "Classic spot with authentic flavors. The noodles are perfectly cooked and the portion size is generous."
      }
    ],
    quizAnswers: {
      broth_preference: 'rich_beef',
      noodle_texture: 'perfectly_chewy',
      eating_style: 'quiet_elegant',
      spice_level: 'medium_heat',
      ideal_date: 'fancy_modern',
      time_preference: 'dinner_date',
      garnish_personality: ['herb_heaven', 'lime_lover', 'sauce_scientist'],
      relationship_style: 'slow_simmer'
    },
    phoPersonality: {
      type: 'pho_purist',
      title: 'The Pho Purist',
      emoji: '👑',
      traits: ['Authentic', 'Loyal', 'Refined', 'Consistent'],
      description: "You're a traditionalist who appreciates authenticity in both pho and relationships. You believe in the classics and aren't easily swayed by trends."
    },
    preferences: {
      brothType: "Beef",
      noodleType: "Medium",
      proteins: ["Rare Beef", "Brisket"],
      garnishes: ["Cilantro", "Basil", "Bean Sprouts", "Lime"]
    },
    phoCompatibility: 95
  },
  {
    id: 2,
    name: "David",
    age: 32,
    location: "San Jose, CA",
    distance: "5 miles away",
    bio: "Chef by day, pho connoisseur by night. I judge a pho place by their broth depth and noodle texture.",
    mainPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    phoJourney: [
      {
        id: 3,
        restaurant: "Pho Hoa",
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
        rating: 5,
        description: "Their vegetarian pho is surprisingly rich and flavorful. The mushroom broth is a game-changer!"
      },
      {
        id: 4,
        restaurant: "Golden Star Vietnamese",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 4,
        description: "Solid brisket pho with great texture. The meat is tender and the broth has good depth."
      }
    ],
    preferences: {
      brothType: "Beef",
      noodleType: "Thick",
      proteins: ["Brisket", "Meatballs"],
      garnishes: ["Cilantro", "Basil", "Lime", "Jalapeños"]
    },
    phoCompatibility: 88
  },
  {
    id: 3,
    name: "Sarah",
    age: 26,
    location: "Oakland, CA",
    distance: "3 miles away",
    bio: "Food blogger who's tried pho in 15 different cities. Looking for someone to share my pho adventures with!",
    mainPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    phoJourney: [
      {
        id: 5,
        restaurant: "Pho Saigon",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 5,
        description: "This place changed my life! The bone marrow pho is next level - so rich and unctuous."
      },
      {
        id: 6,
        restaurant: "Pho 79",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        rating: 4,
        description: "Reliable spot with consistent quality. Great for when you need your pho fix!"
      }
    ],
    preferences: {
      brothType: "Beef",
      noodleType: "Thin",
      proteins: ["Rare Beef", "Chicken"],
      garnishes: ["Cilantro", "Bean Sprouts", "Lime"]
    },
    phoCompatibility: 92
  },
  {
    id: 4,
    name: "Alex",
    age: 30,
    location: "Berkeley, CA",
    distance: "7 miles away",
    bio: "Vegetarian foodie who's passionate about plant-based pho. Love exploring different broth variations!",
    mainPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    phoJourney: [
      {
        id: 7,
        restaurant: "Pho Hoa",
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
        rating: 5,
        description: "Best vegetarian pho I've ever had! The mushroom and vegetable broth is incredibly complex and satisfying."
      },
      {
        id: 8,
        restaurant: "Golden Star Vietnamese",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 3,
        description: "Decent vegetarian options, but the broth could use more depth. Good for a quick pho fix."
      }
    ],
    preferences: {
      brothType: "Vegetarian",
      noodleType: "Medium",
      proteins: ["Tofu"],
      garnishes: ["Cilantro", "Basil", "Bean Sprouts", "Lime"]
    },
    phoCompatibility: 75
  },
  {
    id: 5,
    name: "Emily",
    age: 24,
    location: "San Francisco, CA",
    distance: "1 mile away",
    bio: "Adventurous food photographer who's documented pho from Hanoi to San Francisco. Let's create some delicious memories together!",
    mainPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'seafood_special',
      noodle_texture: 'al_dente',
      eating_style: 'chopstick_master',
      spice_level: 'fire_dragon',
      ideal_date: 'street_food',
      time_preference: 'lunch_rush',
      garnish_personality: ['herb_heaven', 'pepper_perfectionist', 'sauce_scientist'],
      relationship_style: 'recipe_experimenter'
    },
    phoPersonality: {
      type: 'adventurous_explorer',
      title: 'The Pho Explorer',
      emoji: '🗺️',
      traits: ['Adventurous', 'Open-minded', 'Curious', 'Spontaneous'],
      description: "You love trying new flavors and aren't afraid to venture outside your comfort zone. In love and pho, variety is your spice of life!"
    },
    phoJourney: [
      {
        id: 9,
        restaurant: "Pho Thu Do",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 5,
        description: "Authentic Northern Vietnamese style with incredible depth. The rare beef was absolutely perfect!"
      }
    ],
    preferences: {
      brothType: "Seafood",
      noodleType: "Thin",
      proteins: ["Shrimp", "Rare Beef"],
      garnishes: ["Cilantro", "Basil", "Jalapeños"]
    },
    phoCompatibility: 88
  },
  {
    id: 6,
    name: "Marcus",
    age: 29,
    location: "Oakland, CA",
    distance: "4 miles away",
    bio: "Spice lover and hot sauce collector! I can handle any level of heat and I'm looking for someone who can keep up with my fiery personality.",
    mainPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'rich_beef',
      noodle_texture: 'perfectly_chewy',
      eating_style: 'loud_proud',
      spice_level: 'volcano_level',
      ideal_date: 'hole_in_wall',
      time_preference: 'midnight_snack',
      garnish_personality: ['pepper_perfectionist', 'sauce_scientist'],
      relationship_style: 'instant_connection'
    },
    phoPersonality: {
      type: 'spice_seeker',
      title: 'The Spice Enthusiast',
      emoji: '🔥',
      traits: ['Passionate', 'Bold', 'Energetic', 'Confident'],
      description: "You like your pho hot and your relationships passionate! You're not afraid of intensity and you know how to bring the heat to any situation."
    },
    phoJourney: [
      {
        id: 10,
        restaurant: "Pho Volcano",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        rating: 5,
        description: "Finally found a place that makes it hot enough! Their ghost pepper broth is no joke - pure perfection!"
      }
    ],
    preferences: {
      brothType: "Beef",
      noodleType: "Thick",
      proteins: ["Brisket", "Meatballs"],
      garnishes: ["Jalapeños", "Lime"]
    },
    phoCompatibility: 92
  },
  {
    id: 7,
    name: "Luna",
    age: 27,
    location: "Berkeley, CA",
    distance: "6 miles away",
    bio: "Yoga instructor and mindful eater. I believe in slow, intentional living and savoring every moment - especially over a warm bowl of pho.",
    mainPhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'veggie_power',
      noodle_texture: 'soft_tender',
      eating_style: 'quiet_elegant',
      spice_level: 'mild_mannered',
      ideal_date: 'cooking_together',
      time_preference: 'dinner_date',
      garnish_personality: ['herb_heaven', 'minimalist'],
      relationship_style: 'slow_simmer'
    },
    phoPersonality: {
      type: 'comfort_seeker',
      title: 'The Comfort Pho-natic',
      emoji: '🏠',
      traits: ['Nurturing', 'Reliable', 'Warm', 'Genuine'],
      description: "You find joy in simple pleasures and cozy moments. Your ideal relationship is like a warm bowl of pho - comforting, reliable, and always satisfying."
    },
    phoJourney: [
      {
        id: 11,
        restaurant: "Green Pho",
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
        rating: 5,
        description: "The most nourishing vegetarian pho I've ever had. Made with love and so many healing ingredients!"
      }
    ],
    preferences: {
      brothType: "Vegetarian",
      noodleType: "Medium",
      proteins: ["Tofu"],
      garnishes: ["Cilantro", "Basil", "Bean Sprouts"]
    },
    phoCompatibility: 90
  },
  {
    id: 8,
    name: "Jordan",
    age: 31,
    location: "San Jose, CA",
    distance: "8 miles away",
    bio: "Tech worker who codes by day and explores pho spots by night. Always up for trying new places and sharing good conversation over great food.",
    mainPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'light_chicken',
      noodle_texture: 'anything_goes',
      eating_style: 'spoon_and_fork',
      spice_level: 'medium_heat',
      ideal_date: 'fancy_modern',
      time_preference: 'lunch_rush',
      garnish_personality: ['lime_lover', 'sprout_enthusiast'],
      relationship_style: 'traditional_classic'
    },
    phoPersonality: {
      type: 'social_slurper',
      title: 'The Social Slurper',
      emoji: '👥',
      traits: ['Social', 'Friendly', 'Inclusive', 'Fun-loving'],
      description: "Pho is better with friends, and so is life! You're the type who turns every meal into a social event and values connection above all."
    },
    phoJourney: [
      {
        id: 12,
        restaurant: "Pho Modern",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
        rating: 4,
        description: "Great atmosphere for dates! The chicken pho was light but flavorful, perfect for sharing stories over dinner."
      }
    ],
    preferences: {
      brothType: "Chicken",
      noodleType: "Medium",
      proteins: ["Chicken"],
      garnishes: ["Bean Sprouts", "Lime"]
    },
    phoCompatibility: 85
  },
  {
    id: 9,
    name: "Zoe",
    age: 25,
    location: "Palo Alto, CA",
    distance: "12 miles away",
    bio: "Art student with a passion for authentic experiences. I paint food scenes and dream of traveling Vietnam to taste pho at its source!",
    mainPhoto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'rich_beef',
      noodle_texture: 'al_dente',
      eating_style: 'chopstick_master',
      spice_level: 'medium_heat',
      ideal_date: 'hole_in_wall',
      time_preference: 'early_bird',
      garnish_personality: ['herb_heaven', 'lime_lover', 'minimalist'],
      relationship_style: 'recipe_experimenter'
    },
    phoPersonality: {
      type: 'pho_purist',
      title: 'The Pho Purist',
      emoji: '👑',
      traits: ['Authentic', 'Loyal', 'Refined', 'Consistent'],
      description: "You're a traditionalist who appreciates authenticity in both pho and relationships. You believe in the classics and aren't easily swayed by trends."
    },
    phoJourney: [
      {
        id: 13,
        restaurant: "Pho Authentic",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        rating: 5,
        description: "As close to Saigon as you can get in California! The broth took me straight back to my travels in Vietnam."
      }
    ],
    preferences: {
      brothType: "Beef",
      noodleType: "Thin",
      proteins: ["Rare Beef"],
      garnishes: ["Cilantro", "Basil", "Lime"]
    },
    phoCompatibility: 94
  },
  {
    id: 10,
    name: "Ryan",
    age: 33,
    location: "Mountain View, CA",
    distance: "10 miles away",
    bio: "Weekend warrior who refuels with pho after long hikes. Looking for an adventure buddy who shares my love for outdoor activities and comfort food!",
    mainPhoto: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face",
    quizAnswers: {
      broth_preference: 'light_chicken',
      noodle_texture: 'perfectly_chewy',
      eating_style: 'loud_proud',
      spice_level: 'fire_dragon',
      ideal_date: 'street_food',
      time_preference: 'dinner_date',
      garnish_personality: ['sprout_enthusiast', 'pepper_perfectionist'],
      relationship_style: 'instant_connection'
    },
    phoPersonality: {
      type: 'adventurous_explorer',
      title: 'The Pho Explorer',
      emoji: '🗺️',
      traits: ['Adventurous', 'Open-minded', 'Curious', 'Spontaneous'],
      description: "You love trying new flavors and aren't afraid to venture outside your comfort zone. In love and pho, variety is your spice of life!"
    },
    phoJourney: [
      {
        id: 14,
        restaurant: "Trail's End Pho",
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
        rating: 4,
        description: "Perfect post-hike meal! Large portions and the spicy chicken pho really hit the spot after 10 miles on the trail."
      }
    ],
    preferences: {
      brothType: "Chicken",
      noodleType: "Thick",
      proteins: ["Chicken", "Tofu"],
      garnishes: ["Bean Sprouts", "Jalapeños"]
    },
    phoCompatibility: 87
  }
];

export const phoPedia = [
  {
    title: "What is Pho?",
    content: "Pho (pronounced 'fuh') is a Vietnamese soup consisting of broth, rice noodles, herbs, and meat. It's considered Vietnam's national dish and has gained worldwide popularity for its complex, aromatic broth and fresh ingredients."
  },
  {
    title: "Broth Types",
    content: "Pho broth is typically made by simmering beef or chicken bones with spices like star anise, cinnamon, cloves, and ginger for hours. The result is a clear, flavorful broth that forms the foundation of the dish."
  },
  {
    title: "Traditional Garnishes",
    content: "Fresh herbs like cilantro, Thai basil, and mint, along with bean sprouts, lime wedges, and sliced jalapeños are served on the side. These add freshness, acidity, and heat to balance the rich broth."
  },
  {
    title: "Noodle Varieties",
    content: "Pho uses flat rice noodles (bánh phở) that come in different widths. Thin noodles cook quickly and absorb broth well, while thicker noodles have more chew and substance."
  }
];
