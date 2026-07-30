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
  { series: "Daredevil", season: "Season 3", episode: 1, title: "Resurrection" },

  // Star Wars: The Bad Batch
  { series: "Star Wars: The Bad Batch", season: "Season 1", episode: 1, title: "Aftermath" },
  { series: "Star Wars: The Bad Batch", season: "Season 1", episode: 2, title: "Cut and Run" },
  { series: "Star Wars: The Bad Batch", season: "Season 1", episode: 3, title: "Replacements" },
  { series: "Star Wars: The Bad Batch", season: "Season 1", episode: 4, title: "Cornered" },
  { series: "Star Wars: The Bad Batch", season: "Season 1", episode: 5, title: "Rampage" },

  // Star Wars: Visions
  { series: "Star Wars: Visions", season: "Season 1", episode: 1, title: "The Duel" },
  { series: "Star Wars: Visions", season: "Season 1", episode: 2, title: "Tatooine Rhapsody" },
  { series: "Star Wars: Visions", season: "Season 1", episode: 3, title: "The Twins" },
  { series: "Star Wars: Visions", season: "Season 1", episode: 4, title: "The Village Bride" },
  { series: "Star Wars: Visions", season: "Season 1", episode: 5, title: "The Ninth Jedi" },

  // Star vs. the Forces of Evil
  { series: "Star vs. the Forces of Evil", season: "Season 1", episode: 1, title: "Star Comes to Earth" },
  { series: "Star vs. the Forces of Evil", season: "Season 1", episode: 2, title: "Party With a Pony" },
  { series: "Star vs. the Forces of Evil", season: "Season 1", episode: 3, title: "Match Maker" },
  { series: "Star vs. the Forces of Evil", season: "Season 1", episode: 4, title: "School Spirit" },
  { series: "Star vs. the Forces of Evil", season: "Season 1", episode: 5, title: "Monster Arm" },

  // Big City Greens
  { series: "Big City Greens", season: "Season 1", episode: 1, title: "Space Chicken" },
  { series: "Big City Greens", season: "Season 1", episode: 2, title: "Steak Night" },
  { series: "Big City Greens", season: "Season 1", episode: 3, title: "Cricket Versus" },
  { series: "Big City Greens", season: "Season 1", episode: 4, title: "Blue Tater" },
  { series: "Big City Greens", season: "Season 1", episode: 5, title: "Swimming Fool" },

  // Tangled: The Series
  { series: "Tangled: The Series", season: "Season 1", episode: 1, title: "What the Hair!?" },
  { series: "Tangled: The Series", season: "Season 1", episode: 2, title: "Rapunzel's Enemy" },
  { series: "Tangled: The Series", season: "Season 1", episode: 3, title: "Fitzherbert P.I." },
  { series: "Tangled: The Series", season: "Season 1", episode: 4, title: "Challenge of the Brave" },
  { series: "Tangled: The Series", season: "Season 1", episode: 5, title: "Cassandra v. Eugene" },

  // The Ghost and Molly McGee
  { series: "The Ghost and Molly McGee", season: "Season 1", episode: 1, title: "The Curse" },
  { series: "The Ghost and Molly McGee", season: "Season 1", episode: 2, title: "First Day Frights" },
  { series: "The Ghost and Molly McGee", season: "Season 1", episode: 3, title: "Howlin' Harriet" },
  { series: "The Ghost and Molly McGee", season: "Season 1", episode: 4, title: "The (Un)natural" },
  { series: "The Ghost and Molly McGee", season: "Season 1", episode: 5, title: "Getting the Band(shell) Back Together" },

  // Milo Murphy's Law
  { series: "Milo Murphy's Law", season: "Season 1", episode: 1, title: "Going the Extra Milo" },
  { series: "Milo Murphy's Law", season: "Season 1", episode: 2, title: "The Undergrounders" },
  { series: "Milo Murphy's Law", season: "Season 1", episode: 3, title: "Rooting for the Enemy" },
  { series: "Milo Murphy's Law", season: "Season 1", episode: 4, title: "Sunny Side Up" },
  { series: "Milo Murphy's Law", season: "Season 1", episode: 5, title: "The Doctor Zone Files" },

  // Wander Over Yonder
  { series: "Wander Over Yonder", season: "Season 1", episode: 1, title: "The Greatest" },
  { series: "Wander Over Yonder", season: "Season 1", episode: 2, title: "The Egg" },
  { series: "Wander Over Yonder", season: "Season 1", episode: 3, title: "The Picnic" },
  { series: "Wander Over Yonder", season: "Season 1", episode: 4, title: "The Fugitives" },
  { series: "Wander Over Yonder", season: "Season 1", episode: 5, title: "The Good Deed" },

  // Big Hero 6: The Series
  { series: "Big Hero 6: The Series", season: "Season 1", episode: 1, title: "Baymax Returns" },
  { series: "Big Hero 6: The Series", season: "Season 1", episode: 2, title: "Issue 188" },
  { series: "Big Hero 6: The Series", season: "Season 1", episode: 3, title: "Big Roommates" },
  { series: "Big Hero 6: The Series", season: "Season 1", episode: 4, title: "Fred's Bro-Tillion" },
  { series: "Big Hero 6: The Series", season: "Season 1", episode: 5, title: "Food Fight" },

  // Elena of Avalor
  { series: "Elena of Avalor", season: "Season 1", episode: 1, title: "First Day of Rule" },
  { series: "Elena of Avalor", season: "Season 1", episode: 2, title: "Model Sister" },
  { series: "Elena of Avalor", season: "Season 1", episode: 3, title: "All Heated Up" },
  { series: "Elena of Avalor", season: "Season 1", episode: 4, title: "Island of Youth" },
  { series: "Elena of Avalor", season: "Season 1", episode: 5, title: "Spellbound" },

  // Lilo & Stitch: The Series
  { series: "Lilo & Stitch: The Series", season: "Season 1", episode: 1, title: "Poxy: Experiment 222" },
  { series: "Lilo & Stitch: The Series", season: "Season 1", episode: 2, title: "Spooky: Experiment 300" },
  { series: "Lilo & Stitch: The Series", season: "Season 1", episode: 3, title: "Kixx: Experiment 601" },
  { series: "Lilo & Stitch: The Series", season: "Season 1", episode: 4, title: "Cannonball: Experiment 520" },
  { series: "Lilo & Stitch: The Series", season: "Season 1", episode: 5, title: "Yin-Yang: Experiments 501 & 502" },

  // American Dragon: Jake Long
  { series: "American Dragon: Jake Long", season: "Season 1", episode: 1, title: "Old School Training" },
  { series: "American Dragon: Jake Long", season: "Season 1", episode: 2, title: "Dragon Breath" },
  { series: "American Dragon: Jake Long", season: "Season 1", episode: 3, title: "The Talented Mr. Long" },
  { series: "American Dragon: Jake Long", season: "Season 1", episode: 4, title: "The Legend of the Dragon Tooth" },
  { series: "American Dragon: Jake Long", season: "Season 1", episode: 5, title: "Act 4, Scene 15" },

  // Dave the Barbarian
  { series: "Dave the Barbarian", season: "Season 1", episode: 1, title: "The Way of the Weasels" },
  { series: "Dave the Barbarian", season: "Season 1", episode: 2, title: "Lumber Jacked" },
  { series: "Dave the Barbarian", season: "Season 1", episode: 3, title: "Here There Be Dragons" },
  { series: "Dave the Barbarian", season: "Season 1", episode: 4, title: "Termites of Endearment" },
  { series: "Dave the Barbarian", season: "Season 1", episode: 5, title: "The Maddening Sprite of the Stump" },

  // The Replacements
  { series: "The Replacements", season: "Season 1", episode: 1, title: "Todd Strikes Out" },
  { series: "The Replacements", season: "Season 1", episode: 2, title: "The Jerky Girls" },
  { series: "The Replacements", season: "Season 1", episode: 3, title: "Cinde-Riley" },
  { series: "The Replacements", season: "Season 1", episode: 4, title: "Skate-Gate" },
  { series: "The Replacements", season: "Season 1", episode: 5, title: "The Insecurity Guard" },

  // The Suite Life of Zack & Cody
  { series: "The Suite Life of Zack & Cody", season: "Season 1", episode: 1, title: "Hotel Hangout" },
  { series: "The Suite Life of Zack & Cody", season: "Season 1", episode: 2, title: "The Fairest of Them All" },
  { series: "The Suite Life of Zack & Cody", season: "Season 1", episode: 3, title: "Maddie Checks In" },
  { series: "The Suite Life of Zack & Cody", season: "Season 1", episode: 4, title: "Hotel Inspector" },
  { series: "The Suite Life of Zack & Cody", season: "Season 1", episode: 5, title: "Grounded on the 23rd Floor" },

  // Good Luck Charlie
  { series: "Good Luck Charlie", season: "Season 1", episode: 1, title: "Study Date" },
  { series: "Good Luck Charlie", season: "Season 1", episode: 2, title: "Baby Come Back" },
  { series: "Good Luck Charlie", season: "Season 1", episode: 3, title: "The Curious Case of Mr. Dabney" },
  { series: "Good Luck Charlie", season: "Season 1", episode: 4, title: "Double Whammy" },
  { series: "Good Luck Charlie", season: "Season 1", episode: 5, title: "Dance Off" },

  // Lizzie McGuire
  { series: "Lizzie McGuire", season: "Season 1", episode: 1, title: "Rumors" },
  { series: "Lizzie McGuire", season: "Season 1", episode: 2, title: "Picture Day" },
  { series: "Lizzie McGuire", season: "Season 1", episode: 3, title: "When Moms Attack" },
  { series: "Lizzie McGuire", season: "Season 1", episode: 4, title: "Pool Party" },
  { series: "Lizzie McGuire", season: "Season 1", episode: 5, title: "I've Got Rhythmic" },

  // Even Stevens
  { series: "Even Stevens", season: "Season 1", episode: 1, title: "Swap.com" },
  { series: "Even Stevens", season: "Season 1", episode: 2, title: "Stevens Genes" },
  { series: "Even Stevens", season: "Season 1", episode: 3, title: "Take My Sister... Please" },
  { series: "Even Stevens", season: "Season 1", episode: 4, title: "What'll Idol Do?" },
  { series: "Even Stevens", season: "Season 1", episode: 5, title: "All About Yvette" },

  // The Suite Life on Deck
  { series: "The Suite Life on Deck", season: "Season 1", episode: 1, title: "The Suite Life Sets Sail" },
  { series: "The Suite Life on Deck", season: "Season 1", episode: 2, title: "Parrot Island" },
  { series: "The Suite Life on Deck", season: "Season 1", episode: 3, title: "Broke 'N' Yo-Yo" },
  { series: "The Suite Life on Deck", season: "Season 1", episode: 4, title: "The Kidney of the Sea" },
  { series: "The Suite Life on Deck", season: "Season 1", episode: 5, title: "Showgirls" },

  // Austin & Ally
  { series: "Austin & Ally", season: "Season 1", episode: 1, title: "Rockers & Writers" },
  { series: "Austin & Ally", season: "Season 1", episode: 2, title: "Kangaroos & Chaos" },
  { series: "Austin & Ally", season: "Season 1", episode: 3, title: "Secrets & Songbooks" },
  { series: "Austin & Ally", season: "Season 1", episode: 4, title: "Zaliens & Cloud Watchers" },
  { series: "Austin & Ally", season: "Season 1", episode: 5, title: "Bloggers & Butterflies" },

  // WandaVision
  { series: "WandaVision", season: "Season 1", episode: 1, title: "Filmed Before a Live Studio Audience" },
  { series: "WandaVision", season: "Season 1", episode: 2, title: "Don't Touch That Dial" },
  { series: "WandaVision", season: "Season 1", episode: 3, title: "Now in Color" },
  { series: "WandaVision", season: "Season 1", episode: 4, title: "We Interrupt This Program" },
  { series: "WandaVision", season: "Season 1", episode: 5, title: "On a Very Special Episode..." },
  { series: "WandaVision", season: "Season 1", episode: 6, title: "All-New Halloween Spooktacular!" },
  { series: "WandaVision", season: "Season 1", episode: 7, title: "Breaking the Fourth Wall" },
  { series: "WandaVision", season: "Season 1", episode: 8, title: "Previously On" },
  { series: "WandaVision", season: "Season 1", episode: 9, title: "The Series Finale" },

  // Hawkeye
  { series: "Hawkeye", season: "Season 1", episode: 1, title: "Never Meet Your Heroes" },
  { series: "Hawkeye", season: "Season 1", episode: 2, title: "Hide and Seek" },
  { series: "Hawkeye", season: "Season 1", episode: 3, title: "Echoes" },
  { series: "Hawkeye", season: "Season 1", episode: 4, title: "Partners, Am I Right?" },
  { series: "Hawkeye", season: "Season 1", episode: 5, title: "Ronin" },
  { series: "Hawkeye", season: "Season 1", episode: 6, title: "So This Is Christmas?" },

  // Moon Knight
  { series: "Moon Knight", season: "Season 1", episode: 1, title: "The Goldfish Problem" },
  { series: "Moon Knight", season: "Season 1", episode: 2, title: "Summon the Suit" },
  { series: "Moon Knight", season: "Season 1", episode: 3, title: "The Friendly Type" },
  { series: "Moon Knight", season: "Season 1", episode: 4, title: "The Tomb" },
  { series: "Moon Knight", season: "Season 1", episode: 5, title: "Asylum" },
  { series: "Moon Knight", season: "Season 1", episode: 6, title: "Gods and Monsters" },

  // She-Hulk: Attorney at Law
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 1, title: "A Normal Amount of Rage" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 2, title: "Superhuman Law" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 3, title: "The People vs. Emil Blonsky" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 4, title: "Is This Not Real Magic?" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 5, title: "Mean, Green, and Straight Poured Into These Jeans" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 6, title: "Just Jen" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 7, title: "The Retreat" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 8, title: "Ribbit and Rip It" },
  { series: "She-Hulk: Attorney at Law", season: "Season 1", episode: 9, title: "Whose Show Is This?" },

  // Ms. Marvel
  { series: "Ms. Marvel", season: "Season 1", episode: 1, title: "Generation Why" },
  { series: "Ms. Marvel", season: "Season 1", episode: 2, title: "Crushed" },
  { series: "Ms. Marvel", season: "Season 1", episode: 3, title: "Destined" },
  { series: "Ms. Marvel", season: "Season 1", episode: 4, title: "Seeing Red" },
  { series: "Ms. Marvel", season: "Season 1", episode: 5, title: "Time and Again" },
  { series: "Ms. Marvel", season: "Season 1", episode: 6, title: "No Normal" },

  // Obi-Wan Kenobi
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 1, title: "Part I" },
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 2, title: "Part II" },
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 3, title: "Part III" },
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 4, title: "Part IV" },
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 5, title: "Part V" },
  { series: "Obi-Wan Kenobi", season: "Season 1", episode: 6, title: "Part VI" },

  // Ahsoka
  { series: "Ahsoka", season: "Season 1", episode: 1, title: "Part One: Master and Apprentice" },
  { series: "Ahsoka", season: "Season 1", episode: 2, title: "Part Two: Toil and Trouble" },
  { series: "Ahsoka", season: "Season 1", episode: 3, title: "Part Three: Time to Fly" },
  { series: "Ahsoka", season: "Season 1", episode: 4, title: "Part Four: Fallen Jedi" },
  { series: "Ahsoka", season: "Season 1", episode: 5, title: "Part Five: Shadow Warrior" },
  { series: "Ahsoka", season: "Season 1", episode: 6, title: "Part Six: Far, Far Away" },
  { series: "Ahsoka", season: "Season 1", episode: 7, title: "Part Seven: Dreams and Madness" },
  { series: "Ahsoka", season: "Season 1", episode: 8, title: "Part Eight: The Jedi, the Witch, and the Warlord" },

  // The Falcon and the Winter Soldier
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 1, title: "New World Order" },
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 2, title: "The Star-Spangled Man" },
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 3, title: "Power Broker" },
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 4, title: "The Whole World Is Watching" },
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 5, title: "Truth" },
  { series: "The Falcon and the Winter Soldier", season: "Season 1", episode: 6, title: "One World, One People" },

  // Secret Invasion
  { series: "Secret Invasion", season: "Season 1", episode: 1, title: "Resurrection" },
  { series: "Secret Invasion", season: "Season 1", episode: 2, title: "Promises" },
  { series: "Secret Invasion", season: "Season 1", episode: 3, title: "Betrayed" },
  { series: "Secret Invasion", season: "Season 1", episode: 4, title: "Beloved" },
  { series: "Secret Invasion", season: "Season 1", episode: 5, title: "Harvest" },
  { series: "Secret Invasion", season: "Season 1", episode: 6, title: "Home" }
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
