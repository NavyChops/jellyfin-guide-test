import { JellyfinItem, Channel, Program } from '../types';

// Mock data for demonstration
const MOCK_ITEMS: JellyfinItem[] = [
  // Movies
  { id: 'm1', name: 'Inception', type: 'Movie', genres: ['Sci-Fi', 'Action'], overview: 'A thief who steals corporate secrets through the use of dream-sharing technology...', productionYear: 2010 },
  { id: 'm2', name: 'Interstellar', type: 'Movie', genres: ['Sci-Fi', 'Drama'], overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', productionYear: 2014 },
  { id: 'm3', name: 'The Matrix', type: 'Movie', genres: ['Sci-Fi', 'Action'], overview: 'A computer hacker learns from mysterious rebels about the true nature of his reality...', productionYear: 1999 },
  { id: 'm4', name: 'Spirited Away', type: 'Movie', genres: ['Anime', 'Fantasy'], overview: 'During her family\'s move to the suburbs, a girl wanders into a world ruled by gods...', productionYear: 2001 },
  { id: 'm5', name: 'Princess Mononoke', type: 'Movie', genres: ['Anime', 'Fantasy'], overview: 'On a journey to find the cure for a Tatarigami\'s curse, Ashitaka finds himself in the middle of a war...', productionYear: 1997 },
  { id: 'm8', name: 'Toy Story', type: 'Movie', genres: ['Animated', 'Family'], overview: 'A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy in a boy\'s room.', productionYear: 1995 },
  { id: 'm9', name: 'Shrek', type: 'Movie', genres: ['Animated', 'Comedy'], overview: 'A mean-spirited ogre agrees to rescue a princess for a villainous lord in order to get his swamp back.', productionYear: 2001 },
  { id: 'm6', name: 'Dave Chappelle: Sticks & Stones', type: 'Movie', genres: ['Comedy', 'Special'], overview: 'Dave Chappelle takes on gun culture, the opioid crisis, and celebrity scandals...', productionYear: 2019 },
  { id: 'm7', name: 'Bill Burr: Paper Tiger', type: 'Movie', genres: ['Comedy', 'Special'], overview: 'Bill Burr unloads on outrage culture, free speech, and the downsides of being a man.', productionYear: 2019 },
  
  // TV Shows - The Office (Comedy)
  { id: 't1e1', name: 'Pilot', seriesName: 'The Office', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Comedy'], overview: 'The premiere episode of the mockumentary series.' },
  { id: 't1e2', name: 'Diversity Day', seriesName: 'The Office', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Comedy'], overview: 'Michael\'s inappropriate behavior leads to a diversity seminar.' },
  { id: 't1e3', name: 'Health Care', seriesName: 'The Office', seasonNumber: 1, episodeNumber: 3, type: 'Episode', genres: ['Comedy'], overview: 'Dwight is put in charge of choosing the new health care plan.' },
  
  // TV Shows - Parks and Rec (Comedy)
  { id: 't2e1', name: 'Make-A-Wish', seriesName: 'Parks and Recreation', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Comedy'], overview: 'Leslie Knope tries to help a nurse turn a construction pit into a park.' },
  { id: 't2e2', name: 'Canvassing', seriesName: 'Parks and Recreation', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Comedy'], overview: 'Leslie and the committee go door-to-door to drum up support.' },
  
  // TV Shows - Seinfeld (Comedy)
  { id: 't6e1', name: 'The Seinfeld Chronicles', seriesName: 'Seinfeld', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Comedy'], overview: 'Jerry is excited that a woman he met in Lansing is coming to visit him in New York.' },
  { id: 't6e2', name: 'The Stakeout', seriesName: 'Seinfeld', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Comedy'], overview: 'Jerry stakes out a building to see a woman he met at a party.' },

  // TV Shows - Curb Your Enthusiasm (Comedy)
  { id: 't7e1', name: 'The Pants Tent', seriesName: 'Curb Your Enthusiasm', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Comedy'], overview: 'Larry gets into a misunderstanding involving a pair of loose-fitting pants.' },

  // TV Shows - Cowboy Bebop (Anime)
  { id: 't3e1', name: 'Asteroid Blues', seriesName: 'Cowboy Bebop', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Anime', 'Sci-Fi'], overview: 'Spike and Jet chase a bounty on an asteroid.' },
  { id: 't3e2', name: 'Stray Dog Strut', seriesName: 'Cowboy Bebop', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Anime', 'Sci-Fi'], overview: 'The crew encounters a data dog named Ein.' },

  // TV Shows - Neon Genesis Evangelion (Anime)
  { id: 't8e1', name: 'Angel Attack', seriesName: 'Neon Genesis Evangelion', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Anime', 'Sci-Fi'], overview: 'Shinji Ikari arrives in Tokyo-3 and is recruited to pilot the Evangelion Unit-01.' },
  { id: 't8e2', name: 'The Beast', seriesName: 'Neon Genesis Evangelion', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Anime', 'Sci-Fi'], overview: 'Shinji faces his first battle against an Angel.' },

  // TV Shows - The Simpsons (Animated)
  { id: 't5e1', name: 'Simpsons Roasting on an Open Fire', seriesName: 'The Simpsons', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Animated', 'Comedy'], overview: 'Homer tries to earn extra money for Christmas.' },
  { id: 't5e2', name: 'Bart the Genius', seriesName: 'The Simpsons', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Animated', 'Comedy'], overview: 'Bart swaps his IQ test with the class brain.' },

  // TV Shows - Futurama (Animated)
  { id: 't9e1', name: 'Space Pilot 3000', seriesName: 'Futurama', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Animated', 'Sci-Fi'], overview: 'Fry is accidentally frozen and wakes up in the year 3000.' },
  { id: 't9e2', name: 'The Series Has Landed', seriesName: 'Futurama', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Animated', 'Sci-Fi'], overview: 'The crew goes on their first delivery to the Moon.' },

  // TV Shows - Planet Earth (Documentary)
  { id: 't4e1', name: 'From Pole to Pole', seriesName: 'Planet Earth', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Documentary'], overview: 'A look at the planet as a whole and the factors that shape its natural history.' },
  { id: 't4e2', name: 'Mountains', seriesName: 'Planet Earth', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Documentary'], overview: 'A tour of the world\'s highest peaks.' },

  // TV Shows - MasterChef (Cooking)
  { id: 't10e1', name: 'The Auditions', seriesName: 'MasterChef', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Reality', 'Cooking'], overview: 'Home cooks from across the country compete for a spot in the top 20.' },
  { id: 't10e2', name: 'The First Mystery Box', seriesName: 'MasterChef', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Reality', 'Cooking'], overview: 'The top 20 face their first mystery box challenge.' },

  // TV Shows - Stranger Things (Horror/Sci-Fi)
  { id: 't11e1', name: 'Chapter One: The Vanishing of Will Byers', seriesName: 'Stranger Things', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Horror', 'Sci-Fi', 'Thriller'], overview: 'A young boy disappears, and his mother, a police chief, and his friends must confront terrifying supernatural forces.' },
  { id: 't11e2', name: 'Chapter Two: The Weirdo on Maple Street', seriesName: 'Stranger Things', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Horror', 'Sci-Fi', 'Thriller'], overview: 'Lucas, Mike and Dustin try to talk to the girl they found in the woods.' },

  // TV Shows - Breaking Bad (Drama/Thriller)
  { id: 't12e1', name: 'Pilot', seriesName: 'Breaking Bad', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Drama', 'Thriller', 'Crime'], overview: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.' },
  { id: 't12e2', name: 'Cat\'s in the Bag...', seriesName: 'Breaking Bad', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Drama', 'Thriller', 'Crime'], overview: 'Walt and Jesse attempt to tie up loose ends.' },

  // TV Shows - Bluey (Kids)
  { id: 't13e1', name: 'The Magic Xylophone', seriesName: 'Bluey', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Kids', 'Animated', 'Family'], overview: 'Bluey and Bingo have a magic xylophone that can freeze Dad in time.' },
  { id: 't13e2', name: 'Hospital', seriesName: 'Bluey', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Kids', 'Animated', 'Family'], overview: 'Doctor Bluey is needed in the hospital to help a patient.' },

  // TV Shows - Formula 1: Drive to Survive (Sports)
  { id: 't14e1', name: 'All to Play For', seriesName: 'Drive to Survive', seasonNumber: 1, episodeNumber: 1, type: 'Episode', genres: ['Sports', 'Documentary'], overview: 'The 2018 Formula One season begins at the Australian Grand Prix.' },
  { id: 't14e2', name: 'The King of Spain', seriesName: 'Drive to Survive', seasonNumber: 1, episodeNumber: 2, type: 'Episode', genres: ['Sports', 'Documentary'], overview: 'Carlos Sainz Jr. and Fernando Alonso face off at the Spanish Grand Prix.' },
];

export async function fetchJellyfinItems(): Promise<JellyfinItem[]> {
  return MOCK_ITEMS;
}

function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function generateSchedule(items: JellyfinItem[]): Channel[] {
  const allGenres = Array.from(new Set(items.flatMap(item => item.genres)));
  const channels: Channel[] = [];
  const now = new Date();
  now.setMinutes(0, 0, 0);

  allGenres.forEach((genre, genreIdx) => {
    const isAnimeChannel = genre.toLowerCase() === 'anime';
    const isAnimatedChannel = genre.toLowerCase() === 'animated';
    const isSpecialChannel = isAnimeChannel || isAnimatedChannel;

    // 1. Movie Channel for this Genre
    const genreMovies = items.filter(item => {
      const isMovie = item.type === 'Movie';
      const hasGenre = item.genres.includes(genre);
      const isAnime = item.genres.includes('Anime');
      const isAnimated = item.genres.includes('Animated');

      if (isAnimeChannel) return isMovie && isAnime;
      if (isAnimatedChannel) return isMovie && isAnimated;
      
      // If not a special channel, exclude both anime and animated content
      return isMovie && hasGenre && !isAnime && !isAnimated;
    });

    if (genreMovies.length > 0) {
      const shuffledMovies = shuffle(genreMovies);
      const moviePrograms: Program[] = [];
      let startTime = new Date(now);

      for (let i = 0; i < 12; i++) {
        const movie = shuffledMovies[i % shuffledMovies.length];
        const endTime = new Date(startTime);
        endTime.setHours(startTime.getHours() + 2); // Movies are 2 hours

        moviePrograms.push({
          id: `movie-${genre}-${i}`,
          itemId: movie.id,
          title: movie.name,
          startTime: new Date(startTime),
          endTime: new Date(endTime),
          description: movie.overview,
          genre: genre,
          type: 'Movie'
        });
        startTime = new Date(endTime);
      }

      channels.push({
        id: `movie-ch-${genreIdx}`,
        name: `Movies: ${genre}`,
        genre: genre,
        programs: moviePrograms
      });
    }

    // 2. TV Channel for this Genre
    const genreEpisodes = items.filter(item => {
      const isEpisode = item.type === 'Episode';
      const hasGenre = item.genres.includes(genre);
      const isAnime = item.genres.includes('Anime');
      const isAnimated = item.genres.includes('Animated');

      if (isAnimeChannel) return isEpisode && isAnime;
      if (isAnimatedChannel) return isEpisode && isAnimated;
      
      // If not a special channel, exclude both anime and animated content
      return isEpisode && hasGenre && !isAnime && !isAnimated;
    });
    if (genreEpisodes.length > 0) {
      // Group by series
      const seriesMap: Record<string, JellyfinItem[]> = {};
      genreEpisodes.forEach(ep => {
        const sName = ep.seriesName || 'Unknown Series';
        if (!seriesMap[sName]) seriesMap[sName] = [];
        seriesMap[sName].push(ep);
      });

      // Sort episodes within series
      Object.keys(seriesMap).forEach(sName => {
        seriesMap[sName].sort((a, b) => {
          if (a.seasonNumber !== b.seasonNumber) return (a.seasonNumber || 0) - (b.seasonNumber || 0);
          return (a.episodeNumber || 0) - (b.episodeNumber || 0);
        });
      });

      const seriesNames = Object.keys(seriesMap);
      const seriesPointers: Record<string, number> = {};
      seriesNames.forEach(name => seriesPointers[name] = 0);

      const tvPrograms: Program[] = [];
      let startTime = new Date(now);

      // Generate 24 hours (4 blocks of 6 hours)
      for (let block = 0; block < 4; block++) {
        // For each 6-hour block, create a unique lineup
        let blockSeries = shuffle(seriesNames);
        
        // A 6-hour block has 12 slots (30 mins each)
        for (let slot = 0; slot < 12; slot++) {
          const pickedSeriesName = blockSeries[slot % blockSeries.length];
          const epIdx = seriesPointers[pickedSeriesName];
          const episode = seriesMap[pickedSeriesName][epIdx % seriesMap[pickedSeriesName].length];
          
          // Advance pointer for this series
          seriesPointers[pickedSeriesName]++;

          const endTime = new Date(startTime);
          endTime.setMinutes(startTime.getMinutes() + 30);

          tvPrograms.push({
            id: `tv-${genre}-b${block}-s${slot}`,
            itemId: episode.id,
            title: `${episode.seriesName}: ${episode.name}`,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            description: episode.overview,
            genre: genre,
            type: 'Episode'
          });
          startTime = new Date(endTime);
        }
      }

      channels.push({
        id: `tv-ch-${genreIdx}`,
        name: `TV: ${genre}`,
        genre: genre,
        programs: tvPrograms
      });
    }
  });

  return channels;
}
