export interface SeriesEpisodeInfo {
  series: string;
  season: string;
  episode: number;
  title: string;
}

export const EPISODES: SeriesEpisodeInfo[] = [
  // The Mandalorian
  { series: "The Mandalorian", season: "Season 1", episode: 1, title: "Chapter 1: The Mandalorian" },
  { series: "The Mandalorian", season: "Season 1", episode: 2, title: "Chapter 2: The Child" },
  { series: "The Mandalorian", season: "Season 1", episode: 3, title: "Chapter 3: The Sin" },
  { series: "The Mandalorian", season: "Season 1", episode: 4, title: "Chapter 4: Sanctuary" },
  { series: "The Mandalorian", season: "Season 1", episode: 5, title: "Chapter 5: The Gunslinger" },
  { series: "The Mandalorian", season: "Season 1", episode: 6, title: "Chapter 6: The Prisoner" },
  { series: "The Mandalorian", season: "Season 1", episode: 7, title: "Chapter 7: The Reckoning" },
  { series: "The Mandalorian", season: "Season 1", episode: 8, title: "Chapter 8: Redemption" },
  { series: "The Mandalorian", season: "Season 2", episode: 1, title: "Chapter 9: The Marshal" },
  { series: "The Mandalorian", season: "Season 2", episode: 2, title: "Chapter 10: The Passenger" },
  { series: "The Mandalorian", season: "Season 2", episode: 3, title: "Chapter 11: The Heiress" },
  { series: "The Mandalorian", season: "Season 2", episode: 4, title: "Chapter 12: The Siege" },
  { series: "The Mandalorian", season: "Season 2", episode: 5, title: "Chapter 13: The Jedi" },
  { series: "The Mandalorian", season: "Season 2", episode: 6, title: "Chapter 14: The Tragedy" },
  { series: "The Mandalorian", season: "Season 2", episode: 7, title: "Chapter 15: The Believer" },
  { series: "The Mandalorian", season: "Season 2", episode: 8, title: "Chapter 16: The Rescue" },
  { series: "The Mandalorian", season: "Season 3", episode: 1, title: "Chapter 17: The Apostate" },
  { series: "The Mandalorian", season: "Season 3", episode: 2, title: "Chapter 18: The Mines of Mandalore" },
  { series: "The Mandalorian", season: "Season 3", episode: 3, title: "Chapter 19: The Convert" },
  { series: "The Mandalorian", season: "Season 3", episode: 4, title: "Chapter 20: The Foundling" },
  { series: "The Mandalorian", season: "Season 3", episode: 5, title: "Chapter 21: The Pirate" },
  { series: "The Mandalorian", season: "Season 3", episode: 6, title: "Chapter 22: Guns for Hire" },
  { series: "The Mandalorian", season: "Season 3", episode: 7, title: "Chapter 23: The Spies" },
  { series: "The Mandalorian", season: "Season 3", episode: 8, title: "Chapter 24: The Return" },

  // Gravity Falls
  { series: "Gravity Falls", season: "Season 1", episode: 1, title: "Tourist Trapped" },
  { series: "Gravity Falls", season: "Season 1", episode: 2, title: "The Legend of the Gobblewonker" },
  { series: "Gravity Falls", season: "Season 1", episode: 3, title: "Headhunters" },
  { series: "Gravity Falls", season: "Season 1", episode: 4, title: "The Hand That Rocks the Mabel" },
  { series: "Gravity Falls", season: "Season 1", episode: 5, title: "The Inconveniencing" },
  { series: "Gravity Falls", season: "Season 1", episode: 6, title: "Dipper vs. Manliness" },
  { series: "Gravity Falls", season: "Season 1", episode: 7, title: "Double Dipper" },
  { series: "Gravity Falls", season: "Season 1", episode: 8, title: "Irrational Treasure" },
  { series: "Gravity Falls", season: "Season 1", episode: 9, title: "The Time Traveler's Pig" },
  { series: "Gravity Falls", season: "Season 1", episode: 10, title: "Fight Fighters" },
  { series: "Gravity Falls", season: "Season 2", episode: 1, title: "Scary-oke" },
  { series: "Gravity Falls", season: "Season 2", episode: 2, title: "Into the Bunker" },
  { series: "Gravity Falls", season: "Season 2", episode: 3, title: "The Golf War" },
  { series: "Gravity Falls", season: "Season 2", episode: 4, title: "Sock Opera" },
  { series: "Gravity Falls", season: "Season 2", episode: 5, title: "Soos and the Real Girl" },
  { series: "Gravity Falls", season: "Season 2", episode: 6, title: "Little Gift Shop of Horrors" },
  { series: "Gravity Falls", season: "Season 2", episode: 7, title: "Society of the Blind Eye" },
  { series: "Gravity Falls", season: "Season 2", episode: 8, title: "Blendin's Game" },
  { series: "Gravity Falls", season: "Season 2", episode: 9, title: "The Love God" },
  { series: "Gravity Falls", season: "Season 2", episode: 10, title: "Northwest Mansion Mystery" },

  // Loki
  { series: "Loki", season: "Season 1", episode: 1, title: "Glorious Purpose" },
  { series: "Loki", season: "Season 1", episode: 2, title: "The Variant" },
  { series: "Loki", season: "Season 1", episode: 3, title: "Lamentis" },
  { series: "Loki", season: "Season 1", episode: 4, title: "The Nexus Event" },
  { series: "Loki", season: "Season 1", episode: 5, title: "Journey into Mystery" },
  { series: "Loki", season: "Season 1", episode: 6, title: "For All Time. Always." },
  { series: "Loki", season: "Season 2", episode: 1, title: "Ouroboros" },
  { series: "Loki", season: "Season 2", episode: 2, title: "Breaking Brad" },
  { series: "Loki", season: "Season 2", episode: 3, title: "1893" },
  { series: "Loki", season: "Season 2", episode: 4, title: "Heart of the TVA" },
  { series: "Loki", season: "Season 2", episode: 5, title: "Science/Fiction" },
  { series: "Loki", season: "Season 2", episode: 6, title: "Glorious Purpose" },

  // The Owl House
  { series: "The Owl House", season: "Season 1", episode: 1, title: "A Lying Witch and a Warden" },
  { series: "The Owl House", season: "Season 1", episode: 2, title: "Witches Before Wizards" },
  { series: "The Owl House", season: "Season 1", episode: 3, title: "I Was a Teenage Abomination" },
  { series: "The Owl House", season: "Season 1", episode: 4, title: "The Intruder" },
  { series: "The Owl House", season: "Season 1", episode: 5, title: "Covention" },
  { series: "The Owl House", season: "Season 2", episode: 1, title: "Separate Tides" },
  { series: "The Owl House", season: "Season 2", episode: 2, title: "Escaping Expulsion" },
  { series: "The Owl House", season: "Season 2", episode: 3, title: "Echoes of the Past" },
  { series: "The Owl House", season: "Season 2", episode: 4, title: "Keeping Up A-fear-ances" },
  { series: "The Owl House", season: "Season 2", episode: 5, title: "Through the Looking Glass Ruins" },

  // Amphibia
  { series: "Amphibia", season: "Season 1", episode: 1, title: "Anne or Beast? / Best Fronds" },
  { series: "Amphibia", season: "Season 1", episode: 2, title: "Cane Crazy / Flood, Sweat and Tears" },
  { series: "Amphibia", season: "Season 1", episode: 3, title: "Hop Luck / Stakeout" },
  { series: "Amphibia", season: "Season 1", episode: 4, title: "The Domino Effect / Taking Charge" },
  { series: "Amphibia", season: "Season 1", episode: 5, title: "Anne Theft Auto / Breakout Star" },
  { series: "Amphibia", season: "Season 2", episode: 1, title: "Handy Anne / Fort in the Road" },
  { series: "Amphibia", season: "Season 2", episode: 2, title: "The Ballad of Hopediah Plantar / Anne Hunter" },
  { series: "Amphibia", season: "Season 2", episode: 3, title: "Truck Stop Polly / A Caravan Named Desire" },
  { series: "Amphibia", season: "Season 2", episode: 4, title: "Quarreler's Pass / Toadcatcher" },
  { series: "Amphibia", season: "Season 2", episode: 5, title: "Swamp and Sensibility / Wax Museum" },

  // Andor
  { series: "Andor", season: "Season 1", episode: 1, title: "Kassa" },
  { series: "Andor", season: "Season 1", episode: 2, title: "That Would Be Me" },
  { series: "Andor", season: "Season 1", episode: 3, title: "Reckoning" },
  { series: "Andor", season: "Season 1", episode: 4, title: "Aldhani" },
  { series: "Andor", season: "Season 1", episode: 5, title: "The Axe Forgets" },
  { series: "Andor", season: "Season 1", episode: 6, title: "The Eye" },
  { series: "Andor", season: "Season 1", episode: 7, title: "Announcement" },
  { series: "Andor", season: "Season 1", episode: 8, title: "Narkina 5" },
  { series: "Andor", season: "Season 1", episode: 9, title: "Nobody's Listening!" },
  { series: "Andor", season: "Season 1", episode: 10, title: "One Way Out" },
  { series: "Andor", season: "Season 1", episode: 11, title: "Daughter of Ferrix" },
  { series: "Andor", season: "Season 1", episode: 12, title: "Rix Road" },

  // X-Men '97
  { series: "X-Men '97", season: "Season 1", episode: 1, title: "To Me, My X-Men" },
  { series: "X-Men '97", season: "Season 1", episode: 2, title: "Mutant Liberation Begins" },
  { series: "X-Men '97", season: "Season 1", episode: 3, title: "Fire Made Flesh" },
  { series: "X-Men '97", season: "Season 1", episode: 4, title: "Motendo / Lifedeath - Part 1" },
  { series: "X-Men '97", season: "Season 1", episode: 5, title: "Remember It" },
  { series: "X-Men '97", season: "Season 1", episode: 6, title: "Lifedeath - Part 2" },
  { series: "X-Men '97", season: "Season 1", episode: 7, title: "Bright Eyes" },
  { series: "X-Men '97", season: "Season 1", episode: 8, title: "Tolerance Is Extinction - Part 1" },
  { series: "X-Men '97", season: "Season 1", episode: 9, title: "Tolerance Is Extinction - Part 2" },
  { series: "X-Men '97", season: "Season 1", episode: 10, title: "Tolerance Is Extinction - Part 3" },

  // What If...?
  { series: "What If...?", season: "Season 1", episode: 1, title: "What If... Captain Carter Were the First Avenger?" },
  { series: "What If...?", season: "Season 1", episode: 2, title: "What If... T'Challa Became a Star-Lord?" },
  { series: "What If...?", season: "Season 1", episode: 3, title: "What If... the World Lost Its Mightiest Heroes?" },
  { series: "What If...?", season: "Season 1", episode: 4, title: "What If... Doctor Strange Lost His Heart Instead of His Hands?" },
  { series: "What If...?", season: "Season 1", episode: 5, title: "What If... Zombies?!" },
  { series: "What If...?", season: "Season 1", episode: 6, title: "What If... Killmonger Rescued Tony Stark?" },
  { series: "What If...?", season: "Season 1", episode: 7, title: "What If... Thor Were an Only Child?" },
  { series: "What If...?", season: "Season 1", episode: 8, title: "What If... Ultron Won?" },
  { series: "What If...?", season: "Season 1", episode: 9, title: "What If... the Watcher Broke His Oath?" },
  { series: "What If...?", season: "Season 2", episode: 1, title: "What If... Nebula Joined the Nova Corps?" },
  { series: "What If...?", season: "Season 2", episode: 2, title: "What If... Peter Quill Attacked Earth's Mightiest Heroes?" },
  { series: "What If...?", season: "Season 2", episode: 3, title: "What If... Happy Hogan Saved Christmas?" },
  { series: "What If...?", season: "Season 2", episode: 4, title: "What If... Iron Man Crashed Into the Grandmaster?" },
  { series: "What If...?", season: "Season 2", episode: 5, title: "What If... Captain Carter Fought the Hydra Stomper?" },
  { series: "What If...?", season: "Season 2", episode: 6, title: "What If... Kahhori Reshaped the World?" },
  { series: "What If...?", season: "Season 2", episode: 7, title: "What If... Hela Found the Ten Rings?" },
  { series: "What If...?", season: "Season 2", episode: 8, title: "What If... the Avengers Assembled in 1602?" },
  { series: "What If...?", season: "Season 2", episode: 9, title: "What If... Strange Supreme Intervened?" },

  // Percy Jackson
  { series: "Percy Jackson", season: "Season 1", episode: 1, title: "I Accidentally Vaporize My Pre-Algebra Teacher" },
  { series: "Percy Jackson", season: "Season 1", episode: 2, title: "I Become Supreme Lord of the Bathroom" },
  { series: "Percy Jackson", season: "Season 1", episode: 3, title: "We Visit the Garden Gnome Emporium" },
  { series: "Percy Jackson", season: "Season 1", episode: 4, title: "I Plunge to My Death" },
  { series: "Percy Jackson", season: "Season 1", episode: 5, title: "A God Buys Us Cheeseburgers" },
  { series: "Percy Jackson", season: "Season 1", episode: 6, title: "We Take a Zebra to Vegas" },
  { series: "Percy Jackson", season: "Season 1", episode: 7, title: "We Find Out the Truth, Sort Of" },
  { series: "Percy Jackson", season: "Season 1", episode: 8, title: "The Prophecy Comes True" },

  // Monsters at Work
  { series: "Monsters at Work", season: "Season 1", episode: 1, title: "Welcome to Monsters, Incorporated" },
  { series: "Monsters at Work", season: "Season 1", episode: 2, title: "Meet Mift" },
  { series: "Monsters at Work", season: "Season 1", episode: 3, title: "The Damaged Room" },
  { series: "Monsters at Work", season: "Season 1", episode: 4, title: "The Big Wazowskis" },
  { series: "Monsters at Work", season: "Season 1", episode: 5, title: "The Cover Up" },
  { series: "Monsters at Work", season: "Season 1", episode: 6, title: "The Vending Machine" },
  { series: "Monsters at Work", season: "Season 1", episode: 7, title: "Adorable Returns" },
  { series: "Monsters at Work", season: "Season 1", episode: 8, title: "Little Monsters" },
  { series: "Monsters at Work", season: "Season 1", episode: 9, title: "Bad Hair Day" },
  { series: "Monsters at Work", season: "Season 1", episode: 10, title: "It's Laughter They're After" },
  { series: "Monsters at Work", season: "Season 2", episode: 1, title: "A Monstrous Menagerie" },
  { series: "Monsters at Work", season: "Season 2", episode: 2, title: "The C.R.E.E.P. Show" },
  { series: "Monsters at Work", season: "Season 2", episode: 3, title: "Setting the Table" },
  { series: "Monsters at Work", season: "Season 2", episode: 4, title: "Opening Doors" },
  { series: "Monsters at Work", season: "Season 2", episode: 5, title: "It's Coming From Inside the House" },
  { series: "Monsters at Work", season: "Season 2", episode: 6, title: "Field of Screams" },
  { series: "Monsters at Work", season: "Season 2", episode: 7, title: "Monsters in the Dark" },
  { series: "Monsters at Work", season: "Season 2", episode: 8, title: "Lights! Camera! Chaos!" },
  { series: "Monsters at Work", season: "Season 2", episode: 9, title: "Descent into Fear" },
  { series: "Monsters at Work", season: "Season 2", episode: 10, title: "Powerless" },

  // The Santa Clauses
  { series: "The Santa Clauses", season: "Season 1", episode: 1, title: "Chapter One: Good to Ho" },
  { series: "The Santa Clauses", season: "Season 1", episode: 2, title: "Chapter Two: The Secessus Clause" },
  { series: "The Santa Clauses", season: "Season 1", episode: 3, title: "Chapter Three: Into the Wobbly Woods" },
  { series: "The Santa Clauses", season: "Season 1", episode: 4, title: "Chapter Four: The Shoes Off the Bed Clause" },
  { series: "The Santa Clauses", season: "Season 1", episode: 5, title: "Chapter Five: Across the Yule-Verse" },
  { series: "The Santa Clauses", season: "Season 1", episode: 6, title: "Chapter Six: A Christmas to Remember" },
  { series: "The Santa Clauses", season: "Season 2", episode: 1, title: "Chapter Seven: The Kribble Krabble Clause" },
  { series: "The Santa Clauses", season: "Season 2", episode: 2, title: "Chapter Eight: Floopy" },
  { series: "The Santa Clauses", season: "Season 2", episode: 3, title: "Chapter Nine: No Magic at the Dinner Table" },
  { series: "The Santa Clauses", season: "Season 2", episode: 4, title: "Chapter Ten: Miracle on Dead Creek Road" },
  { series: "The Santa Clauses", season: "Season 2", episode: 5, title: "Chapter Eleven: B-E-T-T-Y" },
  { series: "The Santa Clauses", season: "Season 2", episode: 6, title: "Chapter Twelve: Wanga Banga Langa" },

  // Benedict Society
  { series: "Benedict Society", season: "Season 1", episode: 1, title: "A Bunch of Smart Orphans" },
  { series: "Benedict Society", season: "Season 1", episode: 2, title: "Carrying a Bird" },
  { series: "Benedict Society", season: "Season 1", episode: 3, title: "Depends on the Wagon" },
  { series: "Benedict Society", season: "Season 1", episode: 4, title: "A Whisper, Not a Shout" },
  { series: "Benedict Society", season: "Season 1", episode: 5, title: "The Art of Conveyance and Isolation" },
  { series: "Benedict Society", season: "Season 1", episode: 6, title: "Run Silent, Run Deep" },
  { series: "Benedict Society", season: "Season 1", episode: 7, title: "The Dance of the Celestial Orbs" },
  { series: "Benedict Society", season: "Season 1", episode: 8, title: "Big Day Today" },
  { series: "Benedict Society", season: "Season 2", episode: 1, title: "A Perilous Journey" },
  { series: "Benedict Society", season: "Season 2", episode: 2, title: "A Bit of Light Chop" },
  { series: "Benedict Society", season: "Season 2", episode: 3, title: "A Gold Bar in Fort Knox" },
  { series: "Benedict Society", season: "Season 2", episode: 4, title: "Free of Pointless Command" },
  { series: "Benedict Society", season: "Season 2", episode: 5, title: "Blank Canvas" },
  { series: "Benedict Society", season: "Season 2", episode: 6, title: "Commitment to All Things Cozy" },
  { series: "Benedict Society", season: "Season 2", episode: 7, title: "A Joyful Defiance" },
  { series: "Benedict Society", season: "Season 2", episode: 8, title: "A Two-Way Street" },

  // High School Musical TMTS
  { series: "High School Musical TMTS", season: "Season 1", episode: 1, title: "The Auditions" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 2, title: "The Read-Through" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 3, title: "The Wonderstudies" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 4, title: "Blocking" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 5, title: "Homecoming" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 6, title: "What Team?" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 7, title: "Thanksgiving" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 8, title: "The Tech Rehearsal" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 9, title: "Opening Night" },
  { series: "High School Musical TMTS", season: "Season 1", episode: 10, title: "Act Two" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 1, title: "New Year's Eve" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 2, title: "Typecasting" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 3, title: "Valentine's Day" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 4, title: "The Storm" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 5, title: "The Quinceañero" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 6, title: "Yes, And..." },
  { series: "High School Musical TMTS", season: "Season 2", episode: 7, title: "The Field Trip" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 8, title: "The Dropout" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 9, title: "Spring Break" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 10, title: "The Transformation" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 11, title: "Showtime" },
  { series: "High School Musical TMTS", season: "Season 2", episode: 12, title: "Second Chances" },

  // The Proud Family
  { series: "The Proud Family", season: "Season 1", episode: 1, title: "New Kids on the Block" },
  { series: "The Proud Family", season: "Season 1", episode: 2, title: "Bad Influence(r)" },
  { series: "The Proud Family", season: "Season 1", episode: 3, title: "It All Started with an Orange Basketball" },
  { series: "The Proud Family", season: "Season 1", episode: 4, title: "Father Strike One" },
  { series: "The Proud Family", season: "Season 1", episode: 5, title: "Snackland" },
  { series: "The Proud Family", season: "Season 1", episode: 6, title: "The Gospel According to Suga Mama" },
  { series: "The Proud Family", season: "Season 1", episode: 7, title: "When You Wish Upon a Roker" },
  { series: "The Proud Family", season: "Season 1", episode: 8, title: "Home School" },
  { series: "The Proud Family", season: "Season 1", episode: 9, title: "Raging Bully" },
  { series: "The Proud Family", season: "Season 1", episode: 10, title: "Old Towne Road" },

  // DuckTales (2017)
  { series: "DuckTales (2017)", season: "Season 1", episode: 1, title: "Woo-oo!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 2, title: "Escape To/From Atlantis!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 3, title: "Daytrip of Doom!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 4, title: "The Great Dime Chase!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 5, title: "The Beagle Birthday Massacre!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 6, title: "Terror of the Terra-firmians!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 7, title: "The House of the Lucky Gander!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 8, title: "The Infernal Internship of Mark Beaks!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 9, title: "The Living Mummies of Toth-Ra!" },
  { series: "DuckTales (2017)", season: "Season 1", episode: 10, title: "The Impossible Summit of Mt. Neverrest!" },

  // Daredevil
  { series: "Daredevil", season: "Season 1", episode: 4, title: "In the Blood" },
  { series: "Daredevil", season: "Season 3", episode: 1, title: "Resurrection" }
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const EPISODE_MAP = new Map<string, SeriesEpisodeInfo>();
for (const ep of EPISODES) {
  const seasonNum = parseInt(ep.season.replace(/\D/g, ""), 10) || 0;
  const key = `s${seasonNum}e${ep.episode}_${normalizeText(ep.title)}`;
  EPISODE_MAP.set(key, ep);
}

export interface ResolvedSeriesEpisode {
  seriesName: string;
  seasonNum: number;
  episodeNum: number;
  episodeTitle: string;
  found: boolean;
}

export function resolveSeriesEpisode(title: string | null | undefined): ResolvedSeriesEpisode | null {
  if (!title) return null;
  const trimmed = title.trim();

  // Match e.g. S1 E4 In the Blood
  const match = trimmed.match(/^S(\d+)\s*E(\d+)\s*(.+)$/i);
  if (!match) return null;

  const seasonNum = parseInt(match[1], 10);
  const episodeNum = parseInt(match[2], 10);
  const episodeTitle = match[3].trim();

  const lookupKey = `s${seasonNum}e${episodeNum}_${normalizeText(episodeTitle)}`;
  const mapped = EPISODE_MAP.get(lookupKey);

  if (mapped) {
    return {
      seriesName: mapped.series,
      seasonNum,
      episodeNum,
      episodeTitle: mapped.title,
      found: true
    };
  }

  // Fallback for matches not found in the predefined mapping list
  return {
    seriesName: "",
    seasonNum,
    episodeNum,
    episodeTitle,
    found: false
  };
}
