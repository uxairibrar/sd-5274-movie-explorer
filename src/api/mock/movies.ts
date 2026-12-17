// Relative import (not `@/`) so the poster script (run with jiti) resolves it without Vite.
import type { MovieDetails } from '../../types/movie'

/** Genres used in the dataset; every movie's genres come from this list. */
export const MOVIE_GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Drama',
  'Family',
  'Fantasy',
  'History',
  'Horror',
  'Mystery',
  'Romance',
  'Science Fiction',
  'Thriller',
  'War',
] as const

/**
 * Mock movie dataset served by the mock API (Phase 3). Plots are written in our own words.
 *
 * Posters and photos of directors and cast are hotlinked from Wikipedia / Wikimedia Commons
 * (collected 2026-12-17, D-009). Posters are mostly non-free (fair use on Wikipedia) and are only
 * linked, never copied into the repo; person photos are under free licences (mostly CC BY /
 * CC BY-SA), whose authors are named on each file's page on commons.wikimedia.org. Links can break
 * if Wikimedia renames a file: the UI then shows a poster placeholder or the person's initials.
 */
export const movies: MovieDetails[] = [
  {
    id: 'casablanca-1942',
    title: 'Casablanca',
    releaseDate: '1942-11-26',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/CasablancaPoster-Gold.jpg/500px-CasablancaPoster-Gold.jpg',
    plot: 'A cynical American runs a nightclub in wartime Morocco, where refugees wait for a way out of Europe. When his former love walks in with her resistance-leader husband, he has to choose between his own feelings and helping them escape.',
    director: 'Michael Curtiz',
    cast: ['Humphrey Bogart', 'Ingrid Bergman', 'Paul Henreid', 'Claude Rains'],
    genres: ['Drama', 'Romance', 'War'],
    rating: 8.5,
    directors: [
      {
        name: 'Michael Curtiz',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Curtiz_1928_portrait.jpg/330px-Curtiz_1928_portrait.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Humphrey Bogart',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg/330px-Humphrey_Bogart_by_Elmer_Fryer_%28cropped%29.jpg',
      },
      {
        name: 'Ingrid Bergman',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Ingrid_Bergman_by_Whitey_Schafer_1940.jpg/330px-Ingrid_Bergman_by_Whitey_Schafer_1940.jpg',
      },
      {
        name: 'Paul Henreid',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Portrait_of_Paul_Henreid.jpg/330px-Portrait_of_Paul_Henreid.jpg',
      },
      {
        name: 'Claude Rains',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Claude_Rains_by_Elmer_Fryer.jpg/330px-Claude_Rains_by_Elmer_Fryer.jpg',
      },
    ],
  },
  {
    id: 'its-a-wonderful-life-1946',
    title: "It's a Wonderful Life",
    releaseDate: '1946-12-20',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/It%27s_a_Wonderful_Life_%281946_poster%29.jpeg/500px-It%27s_a_Wonderful_Life_%281946_poster%29.jpeg',
    plot: 'On Christmas Eve, a small-town banker who has given up his dreams for others is ready to give up altogether. An angel shows him what his town would look like if he had never been born.',
    director: 'Frank Capra',
    cast: ['James Stewart', 'Donna Reed', 'Lionel Barrymore', 'Thomas Mitchell'],
    genres: ['Drama', 'Family', 'Fantasy'],
    rating: 8.6,
    directors: [
      {
        name: 'Frank Capra',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Frank_Capra.jpg/330px-Frank_Capra.jpg',
      },
    ],
    castMembers: [
      {
        name: 'James Stewart',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg/330px-Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg',
      },
      {
        name: 'Donna Reed',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Donna_Reed.jpg/330px-Donna_Reed.jpg',
      },
      {
        name: 'Lionel Barrymore',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Lionel_Barrymore_2.jpg/330px-Lionel_Barrymore_2.jpg',
      },
      {
        name: 'Thomas Mitchell',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Thomas_Mitchell_1953.JPG/330px-Thomas_Mitchell_1953.JPG',
      },
    ],
  },
  {
    id: 'rear-window-1954',
    title: 'Rear Window',
    releaseDate: '1954-09-01',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Rear_Window_film_poster.jpg/500px-Rear_Window_film_poster.jpg',
    plot: 'A photographer stuck in his apartment with a broken leg passes the time watching his neighbours through the window. He becomes convinced that one of them has committed a murder, and sets out to prove it without leaving his chair.',
    director: 'Alfred Hitchcock',
    cast: ['James Stewart', 'Grace Kelly', 'Wendell Corey', 'Thelma Ritter'],
    genres: ['Mystery', 'Thriller'],
    rating: 8.5,
    directors: [
      {
        name: 'Alfred Hitchcock',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Hitchcock%2C_Alfred_02.jpg/330px-Hitchcock%2C_Alfred_02.jpg',
      },
    ],
    castMembers: [
      {
        name: 'James Stewart',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg/330px-Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg',
      },
      {
        name: 'Grace Kelly',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Grace_Kelly_1956_%28cropped%29.jpg/330px-Grace_Kelly_1956_%28cropped%29.jpg',
      },
      {
        name: 'Wendell Corey',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/b/bd/Wendell_Corey_in_The_Search_trailer_%28cropped%29.jpg',
      },
      {
        name: 'Thelma Ritter',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Thelma_Ritter_-_All_About_Eve.jpg/330px-Thelma_Ritter_-_All_About_Eve.jpg',
      },
    ],
  },
  {
    id: 'seven-samurai-1954',
    title: 'Seven Samurai',
    releaseDate: '1954-04-26',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png',
    plot: 'A poor farming village, raided every harvest by bandits, hires a group of masterless samurai to defend it. The warriors train the villagers and prepare for a final battle that will cost both sides dearly.',
    director: 'Akira Kurosawa',
    cast: ['Toshiro Mifune', 'Takashi Shimura', 'Keiko Tsushima', 'Yoshio Inaba'],
    genres: ['Action', 'Drama'],
    rating: 8.6,
    directors: [
      {
        name: 'Akira Kurosawa',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Akirakurosawa-onthesetof7samurai-1953-page88.jpg/330px-Akirakurosawa-onthesetof7samurai-1953-page88.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Toshiro Mifune',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Toshiro_Mifune_1954_Scan10003_160913.jpg/330px-Toshiro_Mifune_1954_Scan10003_160913.jpg',
      },
      {
        name: 'Takashi Shimura',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Shimura_Takashi.JPG/330px-Shimura_Takashi.JPG',
      },
      {
        name: 'Keiko Tsushima',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Keiko_Tsushima_1.jpg',
      },
      {
        name: 'Yoshio Inaba',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Jukichi_Uno_5.jpg/330px-Jukichi_Uno_5.jpg',
      },
    ],
  },
  {
    id: 'vertigo-1958',
    title: 'Vertigo',
    releaseDate: '1958-05-09',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Vertigomovie_restoration.jpg/500px-Vertigomovie_restoration.jpg',
    plot: "A retired detective with a fear of heights is hired to follow an old friend's wife, who seems to be haunted by the past. His growing obsession with her pulls him into a deception he cannot see through.",
    director: 'Alfred Hitchcock',
    cast: ['James Stewart', 'Kim Novak', 'Barbara Bel Geddes', 'Tom Helmore'],
    genres: ['Mystery', 'Romance', 'Thriller'],
    rating: 8.3,
    directors: [
      {
        name: 'Alfred Hitchcock',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Hitchcock%2C_Alfred_02.jpg/330px-Hitchcock%2C_Alfred_02.jpg',
      },
    ],
    castMembers: [
      {
        name: 'James Stewart',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg/330px-Annex_-_Stewart%2C_James_%28Call_Northside_777%29_01.jpg',
      },
      {
        name: 'Kim Novak',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Kim_Novak_%E2%80%94_2014.jpg/330px-Kim_Novak_%E2%80%94_2014.jpg',
      },
      {
        name: 'Barbara Bel Geddes',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/1952_Barbara_Bel_Geddes.JPG/330px-1952_Barbara_Bel_Geddes.JPG',
      },
      {
        name: 'Tom Helmore',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Tom_Helmore.jpg/330px-Tom_Helmore.jpg',
      },
    ],
  },
  {
    id: 'some-like-it-hot-1959',
    title: 'Some Like It Hot',
    releaseDate: '1959-03-29',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Some_Like_It_Hot_%281959_poster%29.png/500px-Some_Like_It_Hot_%281959_poster%29.png',
    plot: 'Two jazz musicians who witness a gangland killing in Chicago escape by disguising themselves as women in an all-female band. On the road to Florida, the disguise gets harder to keep up as romance complicates everything.',
    director: 'Billy Wilder',
    cast: ['Marilyn Monroe', 'Tony Curtis', 'Jack Lemmon', 'George Raft'],
    genres: ['Comedy', 'Romance'],
    rating: 8.2,
    directors: [
      {
        name: 'Billy Wilder',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Billy_Wilder_photo.jpg/330px-Billy_Wilder_photo.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Marilyn Monroe',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Monroecirca1953.jpg/330px-Monroecirca1953.jpg',
      },
      {
        name: 'Tony Curtis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Tony_Curtis_1958.jpg/330px-Tony_Curtis_1958.jpg',
      },
      {
        name: 'Jack Lemmon',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Jack_Lemmon_-_1968.jpg/330px-Jack_Lemmon_-_1968.jpg',
      },
      {
        name: 'George Raft',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/George_Raft_by_A._L._Whitey_Schafer.jpg/330px-George_Raft_by_A._L._Whitey_Schafer.jpg',
      },
    ],
  },
  {
    id: 'psycho-1960',
    title: 'Psycho',
    releaseDate: '1960-06-16',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg/500px-Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg',
    plot: 'A secretary on the run with stolen money checks into a remote motel run by a shy young man and his unseen mother. What happens there leaves her family and a private investigator searching for answers.',
    director: 'Alfred Hitchcock',
    cast: ['Anthony Perkins', 'Janet Leigh', 'Vera Miles', 'John Gavin'],
    genres: ['Horror', 'Mystery', 'Thriller'],
    rating: 8.5,
    directors: [
      {
        name: 'Alfred Hitchcock',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Hitchcock%2C_Alfred_02.jpg/330px-Hitchcock%2C_Alfred_02.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Anthony Perkins',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/APerkinsPublicityStill.jpg/330px-APerkinsPublicityStill.jpg',
      },
      {
        name: 'Janet Leigh',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Janet_Leigh_Publicity.jpg/330px-Janet_Leigh_Publicity.jpg',
      },
      {
        name: 'Vera Miles',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/en/thumb/0/02/Vera_Miles_-_1959.jpg/330px-Vera_Miles_-_1959.jpg',
      },
      {
        name: 'John Gavin',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/John_Gavin_Destry_1964.JPG/330px-John_Gavin_Destry_1964.JPG',
      },
    ],
  },
  {
    id: 'lawrence-of-arabia-1962',
    title: 'Lawrence of Arabia',
    releaseDate: '1962-12-10',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Lawrence_of_arabia_ver3_xxlg.jpg/500px-Lawrence_of_arabia_ver3_xxlg.jpg',
    plot: 'A British officer is sent into the Arabian desert during the First World War and ends up leading a revolt of Arab tribes. His success makes him a legend, but the war slowly changes who he is.',
    director: 'David Lean',
    cast: ["Peter O'Toole", 'Alec Guinness', 'Anthony Quinn', 'Omar Sharif'],
    genres: ['Adventure', 'Drama', 'History'],
    rating: 8.3,
    directors: [
      {
        name: 'David Lean',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Aankomst_filmster_Ann_Todd_en_haar_echtgenoot_filmregisseur_David_Lean_op_Schiph%2C_Bestanddeelnr_905-4605_%282%29.jpg/330px-Aankomst_filmster_Ann_Todd_en_haar_echtgenoot_filmregisseur_David_Lean_op_Schiph%2C_Bestanddeelnr_905-4605_%282%29.jpg',
      },
    ],
    castMembers: [
      {
        name: "Peter O'Toole",
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/1/19/David_di_Donatello_1970_Loren_O%27Toole_%28cropped%29.jpg',
      },
      {
        name: 'Alec Guinness',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Sir_Alec_Guinness_Allan_Warren.jpg/330px-Sir_Alec_Guinness_Allan_Warren.jpg',
      },
      {
        name: 'Anthony Quinn',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Anthony_Quinn_around_the_1960s.jpg/330px-Anthony_Quinn_around_the_1960s.jpg',
      },
      {
        name: 'Omar Sharif',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Legendary_Hollywood_actor_Omar_Sharif.jpg/330px-Legendary_Hollywood_actor_Omar_Sharif.jpg',
      },
    ],
  },
  {
    id: '2001-a-space-odyssey-1968',
    title: '2001: A Space Odyssey',
    releaseDate: '1968-04-02',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/11/2001_A_Space_Odyssey_%281968%29.png',
    plot: "A mysterious black monolith appears at key moments in humanity's history. A crew sent towards Jupiter to find its source must deal with their ship's computer, which has its own ideas about the mission.",
    director: 'Stanley Kubrick',
    cast: ['Keir Dullea', 'Gary Lockwood', 'William Sylvester', 'Douglas Rain'],
    genres: ['Adventure', 'Science Fiction'],
    rating: 8.3,
    directors: [
      {
        name: 'Stanley Kubrick',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Stanley_Kubrick_in_Dr._Strangelove_Trailer_%284%29_Cropped.jpg/330px-Stanley_Kubrick_in_Dr._Strangelove_Trailer_%284%29_Cropped.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Keir Dullea',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/e/e1/Keir_Dullea_Denver_Pyle_1962_%28cropped%29.JPG',
      },
      {
        name: 'Gary Lockwood',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Gary_Lockwood_in_1962.jpg/330px-Gary_Lockwood_in_1962.jpg',
      },
      {
        name: 'William Sylvester',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9a/2001_Floyd_publicity_still.jpg',
      },
      {
        name: 'Douglas Rain',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/en/5/55/DouglasRainStratford.jpg',
      },
    ],
  },
  {
    id: 'the-godfather-1972',
    title: 'The Godfather',
    releaseDate: '1972-03-24',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
    plot: 'The head of a powerful New York crime family refuses to join the drug trade, and an attempt on his life follows. His youngest son, who wanted no part of the family business, is drawn in to protect it.',
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan', 'Diane Keaton'],
    genres: ['Crime', 'Drama'],
    rating: 9.2,
    directors: [
      {
        name: 'Francis Ford Coppola',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/0/0b/Francis_Ford_Coppola_on_December_8%2C_2024_in_the_White_House_Oval_Office_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Marlon Brando',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Marlon_Brando_publicity_for_One-Eyed_Jacks.png/330px-Marlon_Brando_publicity_for_One-Eyed_Jacks.png',
      },
      {
        name: 'Al Pacino',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Al_Pacino_-_Killing_Castro_-_Q%26A_-_Tribeca_2026_-_by_%40JJxFile-23_%28cropped%29.jpg/330px-Al_Pacino_-_Killing_Castro_-_Q%26A_-_Tribeca_2026_-_by_%40JJxFile-23_%28cropped%29.jpg',
      },
      {
        name: 'James Caan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/en/thumb/8/85/James_Caan_-_1972.jpg/330px-James_Caan_-_1972.jpg',
      },
      {
        name: 'Diane Keaton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Diane_Keaton_press_photo_%281977%29.jpg/330px-Diane_Keaton_press_photo_%281977%29.jpg',
      },
    ],
  },
  {
    id: 'jaws-1975',
    title: 'Jaws',
    releaseDate: '1975-06-20',
    posterUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Jaws_movie_poster.jpg/500px-Jaws_movie_poster.jpg',
    plot: 'A huge shark starts attacking swimmers off a summer resort island just before the busiest weekend of the year. The police chief, a marine biologist and a grizzled fisherman head out to sea to hunt it down.',
    director: 'Steven Spielberg',
    cast: ['Roy Scheider', 'Robert Shaw', 'Richard Dreyfuss', 'Lorraine Gary'],
    genres: ['Adventure', 'Thriller'],
    rating: 8.1,
    directors: [
      {
        name: 'Steven Spielberg',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/330px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Roy Scheider',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Roy_Scheider_2007.jpg',
      },
      {
        name: 'Robert Shaw',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Robert_Shaw.jpg/330px-Robert_Shaw.jpg',
      },
      {
        name: 'Richard Dreyfuss',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Richard_Dreyfuss_%2853303254573%29.jpg/330px-Richard_Dreyfuss_%2853303254573%29.jpg',
      },
      {
        name: 'Lorraine Gary',
        imageUrl: null,
      },
    ],
  },
  {
    id: 'star-wars-1977',
    title: 'Star Wars',
    releaseDate: '1977-05-25',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/87/StarWarsMoviePoster1977.jpg',
    plot: 'A farm boy on a desert planet finds a message from a captured princess hidden in a droid. With an old hermit and a smuggler, he joins a rebellion against an empire that has built a weapon able to destroy whole planets.',
    director: 'George Lucas',
    cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher', 'Alec Guinness'],
    genres: ['Action', 'Adventure', 'Science Fiction'],
    rating: 8.6,
    directors: [
      {
        name: 'George Lucas',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/George_Lucas_by_Gage_Skidmore.jpg/330px-George_Lucas_by_Gage_Skidmore.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Mark Hamill',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Mark_Hamill_at_Fan_Expo_Anaheim_2026-1_%283x4_cropped%29.jpg/330px-Mark_Hamill_at_Fan_Expo_Anaheim_2026-1_%283x4_cropped%29.jpg',
      },
      {
        name: 'Harrison Ford',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Harrison_Ford_-_Televerse_2025-03.jpg/330px-Harrison_Ford_-_Televerse_2025-03.jpg',
      },
      {
        name: 'Carrie Fisher',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Carrie_Fisher_2013-a_straightened.jpg/330px-Carrie_Fisher_2013-a_straightened.jpg',
      },
      {
        name: 'Alec Guinness',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Sir_Alec_Guinness_Allan_Warren.jpg/330px-Sir_Alec_Guinness_Allan_Warren.jpg',
      },
    ],
  },
  {
    id: 'alien-1979',
    title: 'Alien',
    releaseDate: '1979-05-25',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg',
    plot: 'The crew of a cargo spaceship answers a signal from a distant moon and brings something back on board. One by one, they are hunted through the dark corridors of their own ship.',
    director: 'Ridley Scott',
    cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt', 'Ian Holm'],
    genres: ['Horror', 'Science Fiction'],
    rating: 8.5,
    directors: [
      {
        name: 'Ridley Scott',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg/330px-Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Sigourney Weaver',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Sigourney_Weaver_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/330px-Sigourney_Weaver_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg',
      },
      {
        name: 'Tom Skerritt',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Tom_Skerritt_at_the_2024_Chicago_Comic_and_Entertainment_Exposition.jpg/330px-Tom_Skerritt_at_the_2024_Chicago_Comic_and_Entertainment_Exposition.jpg',
      },
      {
        name: 'John Hurt',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/John_Hurt_at_the_2009_Tribeca_Film_Festival.jpg/330px-John_Hurt_at_the_2009_Tribeca_Film_Festival.jpg',
      },
      {
        name: 'Ian Holm',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ian_Holm.jpg/330px-Ian_Holm.jpg',
      },
    ],
  },
  {
    id: 'apocalypse-now-1979',
    title: 'Apocalypse Now',
    releaseDate: '1979-08-15',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/c/c2/Apocalypse_Now_poster.jpg',
    plot: 'During the Vietnam War, an army captain is sent up a river into Cambodia to find a colonel who has gone rogue. The further upstream he travels, the stranger and more brutal the war becomes.',
    director: 'Francis Ford Coppola',
    cast: ['Martin Sheen', 'Marlon Brando', 'Robert Duvall', 'Laurence Fishburne'],
    genres: ['Drama', 'War'],
    rating: 8.4,
    directors: [
      {
        name: 'Francis Ford Coppola',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/0/0b/Francis_Ford_Coppola_on_December_8%2C_2024_in_the_White_House_Oval_Office_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Martin Sheen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Martin_Sheen_%2854429290460%29.jpg/330px-Martin_Sheen_%2854429290460%29.jpg',
      },
      {
        name: 'Marlon Brando',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Marlon_Brando_publicity_for_One-Eyed_Jacks.png/330px-Marlon_Brando_publicity_for_One-Eyed_Jacks.png',
      },
      {
        name: 'Robert Duvall',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Robert_Duvall_%28actor%2C_at_home%2C_New_York_City_apartment%2C_1984%29_%28cropped%29.jpg/330px-Robert_Duvall_%28actor%2C_at_home%2C_New_York_City_apartment%2C_1984%29_%28cropped%29.jpg',
      },
      {
        name: 'Laurence Fishburne',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg/330px-Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg',
      },
    ],
  },
  {
    id: 'raiders-of-the-lost-ark-1981',
    title: 'Raiders of the Lost Ark',
    releaseDate: '1981-06-12',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Raiders_of_the_Lost_Ark.jpg',
    plot: 'In 1936, an archaeologist is asked to find the Ark of the Covenant before the Nazis can use its power. His search takes him from Nepal to Egypt, through traps, chases and an old flame with a score to settle.',
    director: 'Steven Spielberg',
    cast: ['Harrison Ford', 'Karen Allen', 'Paul Freeman', 'John Rhys-Davies'],
    genres: ['Action', 'Adventure'],
    rating: 8.4,
    directors: [
      {
        name: 'Steven Spielberg',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/330px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Harrison Ford',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Harrison_Ford_-_Televerse_2025-03.jpg/330px-Harrison_Ford_-_Televerse_2025-03.jpg',
      },
      {
        name: 'Karen Allen',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Karenallen17_cropped.jpg',
      },
      {
        name: 'Paul Freeman',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/2/2a/Paul_Freeman.jpg_%28cropped_and_brightened%29.png',
      },
      {
        name: 'John Rhys-Davies',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/John_Rhys-Davies_NASA_2025.jpg/330px-John_Rhys-Davies_NASA_2025.jpg',
      },
    ],
  },
  {
    id: 'blade-runner-1982',
    title: 'Blade Runner',
    releaseDate: '1982-06-25',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png',
    plot: 'In a rain-soaked Los Angeles of the future, a retired detective is called back to hunt four artificial humans who have returned to Earth illegally. The closer he gets to them, the less sure he is of what separates them from people.',
    director: 'Ridley Scott',
    cast: ['Harrison Ford', 'Rutger Hauer', 'Sean Young', 'Daryl Hannah'],
    genres: ['Science Fiction', 'Thriller'],
    rating: 8.1,
    directors: [
      {
        name: 'Ridley Scott',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg/330px-Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Harrison Ford',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Harrison_Ford_-_Televerse_2025-03.jpg/330px-Harrison_Ford_-_Televerse_2025-03.jpg',
      },
      {
        name: 'Rutger Hauer',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Rutger_Hauer_%282018%29.jpg/330px-Rutger_Hauer_%282018%29.jpg',
      },
      {
        name: 'Sean Young',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sean_Young_LF_%282%29.jpg/330px-Sean_Young_LF_%282%29.jpg',
      },
      {
        name: 'Daryl Hannah',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/2/20/Daryl_Hannah_by_Dana_Fineman.jpg',
      },
    ],
  },
  {
    id: 'back-to-the-future-1985',
    title: 'Back to the Future',
    releaseDate: '1985-07-03',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg',
    plot: "A teenager is accidentally sent thirty years into the past in a time machine built by his eccentric scientist friend. After he gets in the way of his parents' first meeting, he has to bring them together before he fades from existence.",
    director: 'Robert Zemeckis',
    cast: ['Michael J. Fox', 'Christopher Lloyd', 'Lea Thompson', 'Crispin Glover'],
    genres: ['Adventure', 'Comedy', 'Science Fiction'],
    rating: 8.5,
    directors: [
      {
        name: 'Robert Zemeckis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Robert_Zemeckis_%22The_Walk%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_%2821835891403%29_%28cropped%29.jpg/330px-Robert_Zemeckis_%22The_Walk%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_%2821835891403%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Michael J. Fox',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Michael_J_Fox_2020.jpg/330px-Michael_J_Fox_2020.jpg',
      },
      {
        name: 'Christopher Lloyd',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/ChristopherLloyd2022.jpg/330px-ChristopherLloyd2022.jpg',
      },
      {
        name: 'Lea Thompson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lea_Thompson_%2853319047148%29.jpg/330px-Lea_Thompson_%2853319047148%29.jpg',
      },
      {
        name: 'Crispin Glover',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Crispin_Glover_cropped_2010.jpg/330px-Crispin_Glover_cropped_2010.jpg',
      },
    ],
  },
  {
    id: 'aliens-1986',
    title: 'Aliens',
    releaseDate: '1986-07-18',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Aliens_poster.jpg',
    plot: 'The only survivor of a deadly encounter in space returns to the moon where it began, this time with a unit of marines. Contact has been lost with the colony that settled there, and they soon find out why.',
    director: 'James Cameron',
    cast: ['Sigourney Weaver', 'Michael Biehn', 'Carrie Henn', 'Bill Paxton'],
    genres: ['Action', 'Science Fiction'],
    rating: 8.4,
    directors: [
      {
        name: 'James Cameron',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg/330px-James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Sigourney Weaver',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Sigourney_Weaver_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/330px-Sigourney_Weaver_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg',
      },
      {
        name: 'Michael Biehn',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Michael_Biehn_by_Gage_Skidmore.jpg/330px-Michael_Biehn_by_Gage_Skidmore.jpg',
      },
      {
        name: 'Carrie Henn',
        imageUrl: null,
      },
      {
        name: 'Bill Paxton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bill_Paxton_by_Gage_Skidmore.jpg/330px-Bill_Paxton_by_Gage_Skidmore.jpg',
      },
    ],
  },
  {
    id: 'die-hard-1988',
    title: 'Die Hard',
    releaseDate: '1988-07-15',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/c/ca/Die_Hard_%281988_film%29_poster.jpg',
    plot: "A New York cop visits his estranged wife's office Christmas party in a Los Angeles skyscraper just as armed thieves take it over. Barefoot and alone, he fights his way through the building to free the hostages.",
    director: 'John McTiernan',
    cast: ['Bruce Willis', 'Alan Rickman', 'Bonnie Bedelia', 'Reginald VelJohnson'],
    genres: ['Action', 'Thriller'],
    rating: 8.2,
    directors: [
      {
        name: 'John McTiernan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/John_McTiernan_Deauville_2014_3.jpg/330px-John_McTiernan_Deauville_2014_3.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Bruce Willis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Bruce_Willis_by_Gage_Skidmore_3.jpg/330px-Bruce_Willis_by_Gage_Skidmore_3.jpg',
      },
      {
        name: 'Alan Rickman',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Alan_Rickman_after_Seminar_%283%29.jpg/330px-Alan_Rickman_after_Seminar_%283%29.jpg',
      },
      {
        name: 'Bonnie Bedelia',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Bonnie_Bedelia_1974.JPG/330px-Bonnie_Bedelia_1974.JPG',
      },
      {
        name: 'Reginald VelJohnson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Reginald_VelJohnson%2C_2021_%28579134550%29.jpg/330px-Reginald_VelJohnson%2C_2021_%28579134550%29.jpg',
      },
    ],
  },
  {
    id: 'my-neighbor-totoro-1988',
    title: 'My Neighbor Totoro',
    releaseDate: '1988-04-16',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg',
    plot: 'Two young sisters move to the countryside with their father while their mother recovers in hospital. In the forest near their new home they meet gentle spirits who help them through a difficult summer.',
    director: 'Hayao Miyazaki',
    cast: ['Noriko Hidaka', 'Chika Sakamoto', 'Shigesato Itoi', 'Hitoshi Takagi'],
    genres: ['Animation', 'Family', 'Fantasy'],
    rating: 8.1,
    directors: [
      {
        name: 'Hayao Miyazaki',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/HayaoMiyazakiCCJuly09.jpg/330px-HayaoMiyazakiCCJuly09.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Noriko Hidaka',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/3/36/%E6%97%A5%E3%81%AE%E3%82%8A%E5%AD%90.jpg',
      },
      {
        name: 'Chika Sakamoto',
        imageUrl: null,
      },
      {
        name: 'Shigesato Itoi',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Shigesato_Itoi_2016_%28cropped_rotated%29.png/330px-Shigesato_Itoi_2016_%28cropped_rotated%29.png',
      },
      {
        name: 'Hitoshi Takagi',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/en/5/5e/Hitoshi_Takagi.jpg',
      },
    ],
  },
  {
    id: 'goodfellas-1990',
    title: 'Goodfellas',
    releaseDate: '1990-09-19',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg',
    plot: 'A boy from Brooklyn grows up idolising the local gangsters and works his way into their world. Over three decades, the money and loyalty give way to paranoia, drugs and betrayal.',
    director: 'Martin Scorsese',
    cast: ['Robert De Niro', 'Ray Liotta', 'Joe Pesci', 'Lorraine Bracco'],
    genres: ['Crime', 'Drama'],
    rating: 8.7,
    directors: [
      {
        name: 'Martin Scorsese',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Martin_Scorsese-68749.jpg/330px-Martin_Scorsese-68749.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Robert De Niro',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Robert_de_Niro_Cannes_Film_Festival_%283x4_cropped%29.jpg/330px-Robert_de_Niro_Cannes_Film_Festival_%283x4_cropped%29.jpg',
      },
      {
        name: 'Ray Liotta',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Ray_Liotta_Deauville_2014_3.jpg/330px-Ray_Liotta_Deauville_2014_3.jpg',
      },
      {
        name: 'Joe Pesci',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/JoePesci-2009.jpg/330px-JoePesci-2009.jpg',
      },
      {
        name: 'Lorraine Bracco',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Lorraine_Bracco.jpg/330px-Lorraine_Bracco.jpg',
      },
    ],
  },
  {
    id: 'the-silence-of-the-lambs-1991',
    title: 'The Silence of the Lambs',
    releaseDate: '1991-02-14',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg',
    plot: 'An FBI trainee is sent to interview an imprisoned psychiatrist and killer to help catch another murderer. He agrees to help, but only in exchange for pieces of her own past.',
    director: 'Jonathan Demme',
    cast: ['Jodie Foster', 'Anthony Hopkins', 'Scott Glenn', 'Ted Levine'],
    genres: ['Crime', 'Thriller'],
    rating: 8.6,
    directors: [
      {
        name: 'Jonathan Demme',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Jonathan_Demme_%28May_2015_small%29.JPG/330px-Jonathan_Demme_%28May_2015_small%29.JPG',
      },
    ],
    castMembers: [
      {
        name: 'Jodie Foster',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Jodie_Foster_Taxi_Driver_Tribeca_Festival_2026-20_%28cropped%29.jpg/330px-Jodie_Foster_Taxi_Driver_Tribeca_Festival_2026-20_%28cropped%29.jpg',
      },
      {
        name: 'Anthony Hopkins',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg/330px-Anthony_Hopkins_Red_Sea_Festival_2025_Portrait_%28cropped%29.jpg',
      },
      {
        name: 'Scott Glenn',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Scott_Glenn_2011_Shankbone.JPG/330px-Scott_Glenn_2011_Shankbone.JPG',
      },
      {
        name: 'Ted Levine',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Ted_Levine_%281%29.jpg/330px-Ted_Levine_%281%29.jpg',
      },
    ],
  },
  {
    id: 'terminator-2-judgment-day-1991',
    title: 'Terminator 2: Judgment Day',
    releaseDate: '1991-07-03',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/5/5e/Terminator_2-Judgment_Day.png',
    plot: 'A machine from the future is sent back to protect a boy who will one day lead humanity against the machines. A newer, shape-shifting model is hunting the same boy, and his mother is determined to stop the war before it starts.',
    director: 'James Cameron',
    cast: ['Arnold Schwarzenegger', 'Linda Hamilton', 'Edward Furlong', 'Robert Patrick'],
    genres: ['Action', 'Science Fiction'],
    rating: 8.6,
    directors: [
      {
        name: 'James Cameron',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg/330px-James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Arnold Schwarzenegger',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Arnold_Schwarzenegger_-_Austrian_World_Summit_2026_BHO-2906.jpg/330px-Arnold_Schwarzenegger_-_Austrian_World_Summit_2026_BHO-2906.jpg',
      },
      {
        name: 'Linda Hamilton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Linda_Hamilton_Photo_Op_GalaxyCon_Raleigh_2024.jpg/330px-Linda_Hamilton_Photo_Op_GalaxyCon_Raleigh_2024.jpg',
      },
      {
        name: 'Edward Furlong',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Edward_Furlong_%2853725363105%29.jpg/330px-Edward_Furlong_%2853725363105%29.jpg',
      },
      {
        name: 'Robert Patrick',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Robert_Patrick_%2855223219569%29_%28cropped%29.jpg/330px-Robert_Patrick_%2855223219569%29_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'jurassic-park-1993',
    title: 'Jurassic Park',
    releaseDate: '1993-06-11',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg',
    plot: 'A billionaire invites scientists to preview his island theme park, where dinosaurs have been brought back from ancient DNA. When a storm hits and the security systems fail, the visitors have to survive the night.',
    director: 'Steven Spielberg',
    cast: ['Sam Neill', 'Laura Dern', 'Jeff Goldblum', 'Richard Attenborough'],
    genres: ['Adventure', 'Science Fiction'],
    rating: 8.2,
    directors: [
      {
        name: 'Steven Spielberg',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/330px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Sam Neill',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Sam_Neill_2010.jpg/330px-Sam_Neill_2010.jpg',
      },
      {
        name: 'Laura Dern',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Laura_Dern_Is_This_Thing_On-21_%28cropped%29.jpg/330px-Laura_Dern_Is_This_Thing_On-21_%28cropped%29.jpg',
      },
      {
        name: 'Jeff Goldblum',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Jeff_Goldblum_by_Gage_Skidmore_3.jpg/330px-Jeff_Goldblum_by_Gage_Skidmore_3.jpg',
      },
      {
        name: 'Richard Attenborough',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Richard_Attenborough_%283x4_cropped%29.jpg/330px-Richard_Attenborough_%283x4_cropped%29.jpg',
      },
    ],
  },
  {
    id: 'schindlers-list-1993',
    title: "Schindler's List",
    releaseDate: '1993-12-15',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/3/38/Schindler%27s_List_movie.jpg',
    plot: 'A German businessman in occupied Poland employs Jewish workers in his factory to make a profit. As the persecution grows, he begins spending everything he has to save as many of them as he can.',
    director: 'Steven Spielberg',
    cast: ['Liam Neeson', 'Ben Kingsley', 'Ralph Fiennes', 'Caroline Goodall'],
    genres: ['Drama', 'History', 'War'],
    rating: 9,
    directors: [
      {
        name: 'Steven Spielberg',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg/330px-MKr25402_Steven_Spielberg_%28Berlinale_2023%29_%283x4_cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Liam Neeson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Liam_Neeson_Deauville_2012_2.jpg/330px-Liam_Neeson_Deauville_2012_2.jpg',
      },
      {
        name: 'Ben Kingsley',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Ben_Kingsley_by_Gage_Skidmore.jpg/330px-Ben_Kingsley_by_Gage_Skidmore.jpg',
      },
      {
        name: 'Ralph Fiennes',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg/330px-ConclaveBFILFF101024_%2816_of_44%29_%2854062064271%29_%28cropped%29.jpg',
      },
      {
        name: 'Caroline Goodall',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Actress_Caroline_Goodall_copyright_Linda_Wake_Garza.jpg/330px-Actress_Caroline_Goodall_copyright_Linda_Wake_Garza.jpg',
      },
    ],
  },
  {
    id: 'pulp-fiction-1994',
    title: 'Pulp Fiction',
    releaseDate: '1994-10-14',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
    plot: "Two hitmen, a boxer who won't throw a fight and a gangster's wife cross paths in Los Angeles. Their stories are told out of order and come together in unexpected ways.",
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Samuel L. Jackson', 'Uma Thurman', 'Bruce Willis'],
    genres: ['Crime', 'Drama'],
    rating: 8.9,
    directors: [
      {
        name: 'Quentin Tarantino',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Quentin_Tarantino_by_Gage_Skidmore.jpg/330px-Quentin_Tarantino_by_Gage_Skidmore.jpg',
      },
    ],
    castMembers: [
      {
        name: 'John Travolta',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/John_Travolta_in_2024_%28cropped%29.jpg/330px-John_Travolta_in_2024_%28cropped%29.jpg',
      },
      {
        name: 'Samuel L. Jackson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/SamuelLJackson.jpg/330px-SamuelLJackson.jpg',
      },
      {
        name: 'Uma Thurman',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/UmaThurman-byPhilipRomano.jpg/330px-UmaThurman-byPhilipRomano.jpg',
      },
      {
        name: 'Bruce Willis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Bruce_Willis_by_Gage_Skidmore_3.jpg/330px-Bruce_Willis_by_Gage_Skidmore_3.jpg',
      },
    ],
  },
  {
    id: 'the-shawshank-redemption-1994',
    title: 'The Shawshank Redemption',
    releaseDate: '1994-09-23',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
    plot: 'A banker sentenced to life for a crime he says he did not commit arrives at a harsh state prison. Over two decades he forms a lasting friendship and quietly keeps hope alive.',
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton', 'William Sadler'],
    genres: ['Drama'],
    rating: 9.3,
    directors: [
      {
        name: 'Frank Darabont',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Frank_Darabont_at_the_PaleyFest_2011_-_The_Walking_Dead_panel.jpg/330px-Frank_Darabont_at_the_PaleyFest_2011_-_The_Walking_Dead_panel.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Tim Robbins',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Tim_Robbins_%28Berlin_Film_Festival_2013%29.jpg/330px-Tim_Robbins_%28Berlin_Film_Festival_2013%29.jpg',
      },
      {
        name: 'Morgan Freeman',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Morgan_Freeman_at_The_Pentagon_on_2_August_2023_-_230802-D-PM193-3363_%28cropped%29.jpg/330px-Morgan_Freeman_at_The_Pentagon_on_2_August_2023_-_230802-D-PM193-3363_%28cropped%29.jpg',
      },
      {
        name: 'Bob Gunton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Bob_Gunton%2C_1963_senior_photo.jpg/330px-Bob_Gunton%2C_1963_senior_photo.jpg',
      },
      {
        name: 'William Sadler',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/William_Sadler_in_2026.jpg/330px-William_Sadler_in_2026.jpg',
      },
    ],
  },
  {
    id: 'forrest-gump-1994',
    title: 'Forrest Gump',
    releaseDate: '1994-07-06',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
    plot: 'A kind man from Alabama tells his life story to strangers at a bus stop. Without meaning to, he has been part of many of the big moments of American history, while never forgetting his childhood sweetheart.',
    director: 'Robert Zemeckis',
    cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise', 'Sally Field'],
    genres: ['Drama', 'Romance'],
    rating: 8.8,
    directors: [
      {
        name: 'Robert Zemeckis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Robert_Zemeckis_%22The_Walk%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_%2821835891403%29_%28cropped%29.jpg/330px-Robert_Zemeckis_%22The_Walk%22_at_Opening_Ceremony_of_the_28th_Tokyo_International_Film_Festival_%2821835891403%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Tom Hanks',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg/330px-TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg',
      },
      {
        name: 'Robin Wright',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Robin_Wright_Cannes_2017.jpg/330px-Robin_Wright_Cannes_2017.jpg',
      },
      {
        name: 'Gary Sinise',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Gary_Sinise_2026_%28cropped%29.jpg/330px-Gary_Sinise_2026_%28cropped%29.jpg',
      },
      {
        name: 'Sally Field',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Sally_Field_-_Grauman%27s_Egyptian_Theatre_-_Norma_Rae.jpg/330px-Sally_Field_-_Grauman%27s_Egyptian_Theatre_-_Norma_Rae.jpg',
      },
    ],
  },
  {
    id: 'the-lion-king-1994',
    title: 'The Lion King',
    releaseDate: '1994-06-15',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
    plot: 'A young lion prince flees his kingdom after his father dies and his uncle convinces him it was his fault. Years later, he must return to face his past and claim his place as king.',
    director: 'Roger Allers, Rob Minkoff',
    cast: ['Matthew Broderick', 'James Earl Jones', 'Jeremy Irons', 'Nathan Lane'],
    genres: ['Animation', 'Drama', 'Family'],
    rating: 8.5,
    directors: [
      {
        name: 'Roger Allers',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/a/ae/Roger_Allers%2C_34th_Annie_Awards%2C_2007.jpg',
      },
      {
        name: 'Rob Minkoff',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Rob_Minkoff.jpg/330px-Rob_Minkoff.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Matthew Broderick',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/MatthewBroderick-byPhilipRomano.jpg/330px-MatthewBroderick-byPhilipRomano.jpg',
      },
      {
        name: 'James Earl Jones',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/James_Earl_Jones_Baltimore.jpg/330px-James_Earl_Jones_Baltimore.jpg',
      },
      {
        name: 'Jeremy Irons',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Jeremy_Irons.jpg/330px-Jeremy_Irons.jpg',
      },
      {
        name: 'Nathan Lane',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/NathanLane2018_%28cropped%29.jpg/330px-NathanLane2018_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'toy-story-1995',
    title: 'Toy Story',
    releaseDate: '1995-11-22',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg',
    plot: 'A pull-string cowboy doll feels pushed aside when his owner gets a flashy new space-ranger toy for his birthday. When the rivals end up lost outside the house, they have to work together to get home.',
    director: 'John Lasseter',
    cast: ['Tom Hanks', 'Tim Allen', 'Don Rickles', 'Annie Potts'],
    genres: ['Animation', 'Comedy', 'Family'],
    rating: 8.3,
    directors: [
      {
        name: 'John Lasseter',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/JohnLasseterOct2011.jpg/330px-JohnLasseterOct2011.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Tom Hanks',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg/330px-TomHanksPrincEdw031223_%2811_of_41%29_%28cropped%29.jpg',
      },
      {
        name: 'Tim Allen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tim_Allen_2012.jpg/330px-Tim_Allen_2012.jpg',
      },
      {
        name: 'Don Rickles',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Don_Rickles_1973.JPG/330px-Don_Rickles_1973.JPG',
      },
      {
        name: 'Annie Potts',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Annie_Potts_%2853705697262%29_%28cropped%29.jpg/330px-Annie_Potts_%2853705697262%29_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'titanic-1997',
    title: 'Titanic',
    releaseDate: '1997-12-19',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png',
    plot: "A penniless artist and an engaged young woman from a wealthy family fall in love aboard the ship's maiden voyage. Their romance is cut short when the ship strikes an iceberg in the North Atlantic.",
    director: 'James Cameron',
    cast: ['Leonardo DiCaprio', 'Kate Winslet', 'Billy Zane', 'Kathy Bates'],
    genres: ['Drama', 'Romance'],
    rating: 7.9,
    directors: [
      {
        name: 'James Cameron',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg/330px-James_Cameron_at_53rd_Saturn_Awards_2026-01_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Leonardo DiCaprio',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/LeoPTABFI191125-28_%28cropped%29.jpg/330px-LeoPTABFI191125-28_%28cropped%29.jpg',
      },
      {
        name: 'Kate Winslet',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/KateWinslet_%28cropped%29.jpg/330px-KateWinslet_%28cropped%29.jpg',
      },
      {
        name: 'Billy Zane',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Billy_Zane_Photo_Op_GalaxyCon_Raleigh_2025_%28cropped%29.jpg/330px-Billy_Zane_Photo_Op_GalaxyCon_Raleigh_2025_%28cropped%29.jpg',
      },
      {
        name: 'Kathy Bates',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Kathy_Bates_by_Gage_Skidmore.jpg/330px-Kathy_Bates_by_Gage_Skidmore.jpg',
      },
    ],
  },
  {
    id: 'the-matrix-1999',
    title: 'The Matrix',
    releaseDate: '1999-03-31',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png',
    plot: 'A programmer who hacks at night learns that the world he lives in is a simulation built by machines. A group of rebels believes he is the one who can free humanity from it.',
    director: 'Lana Wachowski, Lilly Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving'],
    genres: ['Action', 'Science Fiction'],
    rating: 8.7,
    directors: [
      {
        name: 'Lana Wachowski',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Lana_Wachowski-2787_%283x4_cropped%29.jpg/330px-Lana_Wachowski-2787_%283x4_cropped%29.jpg',
      },
      {
        name: 'Lilly Wachowski',
        imageUrl: null,
      },
    ],
    castMembers: [
      {
        name: 'Keanu Reeves',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg/330px-Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg',
      },
      {
        name: 'Laurence Fishburne',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg/330px-Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg',
      },
      {
        name: 'Carrie-Anne Moss',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Carrie-Anne_Moss_at_2026_Toronto_International_Film_Festival_-_%22YAGA%22_Premiere_14-2.jpg/330px-Carrie-Anne_Moss_at_2026_Toronto_International_Film_Festival_-_%22YAGA%22_Premiere_14-2.jpg',
      },
      {
        name: 'Hugo Weaving',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Hugo_Weaving_2014.jpg/330px-Hugo_Weaving_2014.jpg',
      },
    ],
  },
  {
    id: 'gladiator-2000',
    title: 'Gladiator',
    releaseDate: '2000-05-05',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png',
    plot: "A Roman general is betrayed by the emperor's jealous son, and his family is murdered. Sold into slavery, he rises as a gladiator and fights his way back to Rome to seek justice.",
    director: 'Ridley Scott',
    cast: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen', 'Oliver Reed'],
    genres: ['Action', 'Adventure', 'Drama'],
    rating: 8.5,
    directors: [
      {
        name: 'Ridley Scott',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg/330px-Ridley_Scott_At_BFI_-_BFI_Southbank_-_Saturday_4th_October_2025_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Russell Crowe',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Russell_Crowe_Venice_2026.jpg/330px-Russell_Crowe_Venice_2026.jpg',
      },
      {
        name: 'Joaquin Phoenix',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Joaquin_Phoenix-64908_%28cropped%29.jpg/330px-Joaquin_Phoenix-64908_%28cropped%29.jpg',
      },
      {
        name: 'Connie Nielsen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Connie_Nielsen_by_Gage_Skidmore.jpg/330px-Connie_Nielsen_by_Gage_Skidmore.jpg',
      },
      {
        name: 'Oliver Reed',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Oliver_Reed_1968_recropped.jpg/330px-Oliver_Reed_1968_recropped.jpg',
      },
    ],
  },
  {
    id: 'spirited-away-2001',
    title: 'Spirited Away',
    releaseDate: '2001-07-20',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png',
    plot: 'On the way to their new home, a girl and her parents wander into a hidden world of spirits, where her parents are turned into pigs. To save them, she takes a job at a bathhouse run by a powerful witch.',
    director: 'Hayao Miyazaki',
    cast: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki', 'Bunta Sugawara'],
    genres: ['Animation', 'Family', 'Fantasy'],
    rating: 8.6,
    directors: [
      {
        name: 'Hayao Miyazaki',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/HayaoMiyazakiCCJuly09.jpg/330px-HayaoMiyazakiCCJuly09.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Rumi Hiiragi',
        imageUrl: null,
      },
      {
        name: 'Miyu Irino',
        imageUrl: null,
      },
      {
        name: 'Mari Natsuki',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/MJK_08427_Mari_Natsuki_%28Berlinale_2018%29.jpg/330px-MJK_08427_Mari_Natsuki_%28Berlinale_2018%29.jpg',
      },
      {
        name: 'Bunta Sugawara',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/en/a/ad/Bunta_Sugawara.jpg',
      },
    ],
  },
  {
    id: 'the-lord-of-the-rings-the-fellowship-of-the-ring-2001',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    releaseDate: '2001-12-19',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg',
    plot: 'A young hobbit inherits a ring that holds the power of a dark lord who wants it back. With a small band of companions, he sets out on a long journey to destroy it.',
    director: 'Peter Jackson',
    cast: ['Elijah Wood', 'Ian McKellen', 'Viggo Mortensen', 'Sean Astin'],
    genres: ['Adventure', 'Fantasy'],
    rating: 8.9,
    directors: [
      {
        name: 'Peter Jackson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Peter_Jackson_SDCC_2014.jpg/330px-Peter_Jackson_SDCC_2014.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Elijah Wood',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Elijah_Wood_%2855223197178%29_%28cropped%29.jpg/330px-Elijah_Wood_%2855223197178%29_%28cropped%29.jpg',
      },
      {
        name: 'Ian McKellen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/SDCC13_-_Ian_McKellen.jpg/330px-SDCC13_-_Ian_McKellen.jpg',
      },
      {
        name: 'Viggo Mortensen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Viggo_Mortensen%2C_director_y_actor%2C_en_AWFF_2024_%28cropped%29.jpg/330px-Viggo_Mortensen%2C_director_y_actor%2C_en_AWFF_2024_%28cropped%29.jpg',
      },
      {
        name: 'Sean Astin',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sean_Astin_Dragon_Con_September_4_2026_2386.jpg/330px-Sean_Astin_Dragon_Con_September_4_2026_2386.jpg',
      },
    ],
  },
  {
    id: 'finding-nemo-2003',
    title: 'Finding Nemo',
    releaseDate: '2003-05-30',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg',
    plot: 'A nervous clownfish sets off across the ocean after his only son is taken by a diver. Along the way he teams up with a forgetful but cheerful fish who keeps him going.',
    director: 'Andrew Stanton',
    cast: ['Albert Brooks', 'Ellen DeGeneres', 'Alexander Gould', 'Willem Dafoe'],
    genres: ['Animation', 'Adventure', 'Family'],
    rating: 8.2,
    directors: [
      {
        name: 'Andrew Stanton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Andrew_Stanton_at_the_2026_Sundance_Film_Festival_for_In_the_Blink_of_an_Eye_%2801%29_%28cropped%29.jpg/330px-Andrew_Stanton_at_the_2026_Sundance_Film_Festival_for_In_the_Blink_of_an_Eye_%2801%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Albert Brooks',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Albert_Brooks_at_%27Drive%27_premiere_TIFF_9.10.11.jpg/330px-Albert_Brooks_at_%27Drive%27_premiere_TIFF_9.10.11.jpg',
      },
      {
        name: 'Ellen DeGeneres',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Ellen_DeGeneres_2011.jpg/330px-Ellen_DeGeneres_2011.jpg',
      },
      {
        name: 'Alexander Gould',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Alexander_Gould%28cropped%29.jpg/330px-Alexander_Gould%28cropped%29.jpg',
      },
      {
        name: 'Willem Dafoe',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Willem_Dafoe_at_78th_Locarno_Film_Festival_%28cropped%29.jpg/330px-Willem_Dafoe_at_78th_Locarno_Film_Festival_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'pans-labyrinth-2006',
    title: "Pan's Labyrinth",
    releaseDate: '2006-10-11',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/6/67/Pan%27s_Labyrinth.jpg',
    plot: 'In Spain in 1944, a girl moves to a remote outpost commanded by her cruel new stepfather. In an old labyrinth nearby, a faun gives her three tasks that could prove she is a lost princess.',
    director: 'Guillermo del Toro',
    cast: ['Ivana Baquero', 'Sergi López', 'Maribel Verdú', 'Doug Jones'],
    genres: ['Drama', 'Fantasy', 'War'],
    rating: 8.2,
    directors: [
      {
        name: 'Guillermo del Toro',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Guillermo_del_Toro_at_the_2026_Sundance_Film_Festival_01_%28cropped%29.jpg/330px-Guillermo_del_Toro_at_the_2026_Sundance_Film_Festival_01_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Ivana Baquero',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Premios_Goya_2026_-_Ivana_Baquero_%28cropped%29.jpg/330px-Premios_Goya_2026_-_Ivana_Baquero_%28cropped%29.jpg',
      },
      {
        name: 'Sergi López',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Sergi_L%C3%B3pez-63806.jpg/330px-Sergi_L%C3%B3pez-63806.jpg',
      },
      {
        name: 'Maribel Verdú',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Goyas_2025_-_Maribel_Verd%C3%BA.jpg/330px-Goyas_2025_-_Maribel_Verd%C3%BA.jpg',
      },
      {
        name: 'Doug Jones',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Doug_Jones_at_San_Diego_Comic_Con_2026-1.jpg/330px-Doug_Jones_at_San_Diego_Comic_Con_2026-1.jpg',
      },
    ],
  },
  {
    id: 'no-country-for-old-men-2007',
    title: 'No Country for Old Men',
    releaseDate: '2007-11-09',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg',
    plot: 'A hunter in west Texas stumbles on a drug deal gone wrong and takes a case full of money. A relentless killer follows him, while an ageing sheriff tries to make sense of the violence.',
    director: 'Joel Coen, Ethan Coen',
    cast: ['Tommy Lee Jones', 'Javier Bardem', 'Josh Brolin', 'Kelly Macdonald'],
    genres: ['Crime', 'Thriller'],
    rating: 8.2,
    directors: [
      {
        name: 'Joel Coen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Joel_Coen_-_Berlin_Berlinale_66_%2824950127406%29_%28cropped%29.jpg/330px-Joel_Coen_-_Berlin_Berlinale_66_%2824950127406%29_%28cropped%29.jpg',
      },
      {
        name: 'Ethan Coen',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ethan_Coen_%28Berlin_Film_Festival_2011%29.jpg/330px-Ethan_Coen_%28Berlin_Film_Festival_2011%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Tommy Lee Jones',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/%22Ad_Astra%22_Screening_at_National_Geographic_NHQ201909160025_%28cropped%29.jpg/330px-%22Ad_Astra%22_Screening_at_National_Geographic_NHQ201909160025_%28cropped%29.jpg',
      },
      {
        name: 'Javier Bardem',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Javier_Bardem_-_Bunker_-_TIFF_2026-12.jpg/330px-Javier_Bardem_-_Bunker_-_TIFF_2026-12.jpg',
      },
      {
        name: 'Josh Brolin',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Josh_Brolin_TIFF_2025_%28cropped%29.jpg/330px-Josh_Brolin_TIFF_2025_%28cropped%29.jpg',
      },
      {
        name: 'Kelly Macdonald',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/4/41/Kelly_Macdonald_at_Brave_premiere_%287399126166%29_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'the-dark-knight-2008',
    title: 'The Dark Knight',
    releaseDate: '2008-07-18',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
    plot: "Batman, a police lieutenant and the new district attorney have the city's organised crime on the ropes. Then a chaotic criminal called the Joker appears, determined to show that anyone can be corrupted.",
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
    genres: ['Action', 'Crime', 'Drama'],
    rating: 9,
    directors: [
      {
        name: 'Christopher Nolan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ChristopherNolan-byPhilipRomano_%28cropped%29.jpg/330px-ChristopherNolan-byPhilipRomano_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Christian Bale',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Christian_Bale-7837.jpg/330px-Christian_Bale-7837.jpg',
      },
      {
        name: 'Heath Ledger',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Heath_Ledger_%282%29.jpg/330px-Heath_Ledger_%282%29.jpg',
      },
      {
        name: 'Aaron Eckhart',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Aaron_Eckhart_%2829830286295%29_%28cropped%29.jpg/330px-Aaron_Eckhart_%2829830286295%29_%28cropped%29.jpg',
      },
      {
        name: 'Michael Caine',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Michael_Caine_1967_further_crop.tif/lossless-page1-330px-Michael_Caine_1967_further_crop.tif.png',
      },
    ],
  },
  {
    id: 'wall-e-2008',
    title: 'WALL-E',
    releaseDate: '2008-06-27',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4c/WALL-E_poster.jpg',
    plot: 'Centuries after humans left a polluted Earth, a small cleaning robot is still at work alone. When a sleek probe arrives looking for signs of life, he follows her into space.',
    director: 'Andrew Stanton',
    cast: ['Ben Burtt', 'Elissa Knight', 'Jeff Garlin', 'Fred Willard'],
    genres: ['Animation', 'Family', 'Science Fiction'],
    rating: 8.4,
    directors: [
      {
        name: 'Andrew Stanton',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Andrew_Stanton_at_the_2026_Sundance_Film_Festival_for_In_the_Blink_of_an_Eye_%2801%29_%28cropped%29.jpg/330px-Andrew_Stanton_at_the_2026_Sundance_Film_Festival_for_In_the_Blink_of_an_Eye_%2801%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Ben Burtt',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Ben_Burtt_Celebration_Europe_II.jpg/330px-Ben_Burtt_Celebration_Europe_II.jpg',
      },
      {
        name: 'Elissa Knight',
        imageUrl: null,
      },
      {
        name: 'Jeff Garlin',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Jeff_Garlin_2024_Curb_Your_Enthusiasm_premiere_%28cropped%29.png/330px-Jeff_Garlin_2024_Curb_Your_Enthusiasm_premiere_%28cropped%29.png',
      },
      {
        name: 'Fred Willard',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/FredWillardApr08.jpg/330px-FredWillardApr08.jpg',
      },
    ],
  },
  {
    id: 'up-2009',
    title: 'Up',
    releaseDate: '2009-05-29',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/0/05/Up_%282009_film%29.jpg',
    plot: 'A grumpy widower ties thousands of balloons to his house and flies off to the South American adventure he once promised his wife. He soon finds a young scout stowed away on the porch.',
    director: 'Pete Docter',
    cast: ['Ed Asner', 'Jordan Nagai', 'Christopher Plummer', 'Bob Peterson'],
    genres: ['Animation', 'Adventure', 'Comedy'],
    rating: 8.3,
    directors: [
      {
        name: 'Pete Docter',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pete_Docter_Cannes_2015.jpg/330px-Pete_Docter_Cannes_2015.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Ed Asner',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Ed_Asner_1977.JPG/330px-Ed_Asner_1977.JPG',
      },
      {
        name: 'Jordan Nagai',
        imageUrl: null,
      },
      {
        name: 'Christopher Plummer',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Christopher_Plummer_1964.jpg/330px-Christopher_Plummer_1964.jpg',
      },
      {
        name: 'Bob Peterson',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Bob_Peterson.jpg',
      },
    ],
  },
  {
    id: 'inception-2010',
    title: 'Inception',
    releaseDate: '2010-07-16',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
    plot: 'A thief who steals secrets from people while they dream is offered a way home if he can do the opposite: plant an idea. He and his team go deeper into layered dreams, where his own past threatens the job.',
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    genres: ['Action', 'Science Fiction', 'Thriller'],
    rating: 8.8,
    directors: [
      {
        name: 'Christopher Nolan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ChristopherNolan-byPhilipRomano_%28cropped%29.jpg/330px-ChristopherNolan-byPhilipRomano_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Leonardo DiCaprio',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/LeoPTABFI191125-28_%28cropped%29.jpg/330px-LeoPTABFI191125-28_%28cropped%29.jpg',
      },
      {
        name: 'Joseph Gordon-Levitt',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Joseph_Gordon_Levitt_Sundance_Film_Festival_2026_%28cropped%29.jpg/330px-Joseph_Gordon_Levitt_Sundance_Film_Festival_2026_%28cropped%29.jpg',
      },
      {
        name: 'Elliot Page',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/ElliotPage-byPhilipRomano2.jpg/330px-ElliotPage-byPhilipRomano2.jpg',
      },
      {
        name: 'Tom Hardy',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Tom_Hardy_by_Gage_Skidmore_in_2018.jpg/330px-Tom_Hardy_by_Gage_Skidmore_in_2018.jpg',
      },
    ],
  },
  {
    id: 'the-social-network-2010',
    title: 'The Social Network',
    releaseDate: '2010-10-01',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png',
    plot: 'A Harvard student builds a social networking site in his dorm room that quickly grows into a global company. Its success leads to lawsuits from his best friend and from classmates who say the idea was theirs.',
    director: 'David Fincher',
    cast: ['Jesse Eisenberg', 'Andrew Garfield', 'Justin Timberlake', 'Rooney Mara'],
    genres: ['Drama'],
    rating: 7.8,
    directors: [
      {
        name: 'David Fincher',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/TheKillerBFILFF051023_%288_of_22%29_%2853255176376%29_%28cropped2%29.jpg/330px-TheKillerBFILFF051023_%288_of_22%29_%2853255176376%29_%28cropped2%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Jesse Eisenberg',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/JesseEisenberg-byPhilipRomano2.jpg/330px-JesseEisenberg-byPhilipRomano2.jpg',
      },
      {
        name: 'Andrew Garfield',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Andrew_Garfield_at_the_2026_New_York_Film_Festival-18.jpg/330px-Andrew_Garfield_at_the_2026_New_York_Film_Festival-18.jpg',
      },
      {
        name: 'Justin Timberlake',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Justin_Timberlake_by_Gage_Skidmore.jpg/330px-Justin_Timberlake_by_Gage_Skidmore.jpg',
      },
      {
        name: 'Rooney Mara',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Kate_and_Rooney_Mara-9186_%28cropped%29.jpg/330px-Kate_and_Rooney_Mara-9186_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'interstellar-2014',
    title: 'Interstellar',
    releaseDate: '2014-11-07',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    plot: 'With crops failing and Earth becoming unliveable, a former pilot leaves his children to travel through a wormhole in search of a new home. Time passes differently out there, and every delay costs years on Earth.',
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    genres: ['Adventure', 'Drama', 'Science Fiction'],
    rating: 8.7,
    directors: [
      {
        name: 'Christopher Nolan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ChristopherNolan-byPhilipRomano_%28cropped%29.jpg/330px-ChristopherNolan-byPhilipRomano_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Matthew McConaughey',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Matthew_McConaughey_at_the_2025_Toronto_Film_Festival_%28Cropped%29.jpg/330px-Matthew_McConaughey_at_the_2025_Toronto_Film_Festival_%28Cropped%29.jpg',
      },
      {
        name: 'Anne Hathaway',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/AnneHathaway-byPhilipRomano-Crop.jpg/330px-AnneHathaway-byPhilipRomano-Crop.jpg',
      },
      {
        name: 'Jessica Chastain',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Jessica_Chastain-64631_%28cropped%29.jpg/330px-Jessica_Chastain-64631_%28cropped%29.jpg',
      },
      {
        name: 'Michael Caine',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Michael_Caine_1967_further_crop.tif/lossless-page1-330px-Michael_Caine_1967_further_crop.tif.png',
      },
    ],
  },
  {
    id: 'mad-max-fury-road-2015',
    title: 'Mad Max: Fury Road',
    releaseDate: '2015-05-15',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg',
    plot: "In a desert wasteland, a warrior helps a group of women escape a tyrant who controls the region's water. Their flight turns into a long chase across the sand with an armed convoy close behind.",
    director: 'George Miller',
    cast: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult', 'Hugh Keays-Byrne'],
    genres: ['Action', 'Adventure', 'Science Fiction'],
    rating: 8.1,
    directors: [
      {
        name: 'George Miller',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/George_Miller_%2835706244922%29.jpg/330px-George_Miller_%2835706244922%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Tom Hardy',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Tom_Hardy_by_Gage_Skidmore_in_2018.jpg/330px-Tom_Hardy_by_Gage_Skidmore_in_2018.jpg',
      },
      {
        name: 'Charlize Theron',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/CharlizeTheron-byPhilipRomano2.jpg/330px-CharlizeTheron-byPhilipRomano2.jpg',
      },
      {
        name: 'Nicholas Hoult',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Nicholas_Hoult-67849_%28cropped%29.jpg/330px-Nicholas_Hoult-67849_%28cropped%29.jpg',
      },
      {
        name: 'Hugh Keays-Byrne',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hugh_Keays-Byrne_2019_%2832175116127%29_cropped.jpg/330px-Hugh_Keays-Byrne_2019_%2832175116127%29_cropped.jpg',
      },
    ],
  },
  {
    id: 'get-out-2017',
    title: 'Get Out',
    releaseDate: '2017-02-24',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png',
    plot: "A young Black photographer goes to meet his white girlfriend's parents for a weekend at their country house. Their friendliness feels increasingly wrong, and he begins to suspect what the family is hiding.",
    director: 'Jordan Peele',
    cast: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford', 'Catherine Keener'],
    genres: ['Horror', 'Mystery', 'Thriller'],
    rating: 7.8,
    directors: [
      {
        name: 'Jordan Peele',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/SXSW_2019_2_-_Jordan_Peele_%2847282560202%29_%28cropped%29.jpg/330px-SXSW_2019_2_-_Jordan_Peele_%2847282560202%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Daniel Kaluuya',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Daniel_Kaluuya_in_2026_%28cropped%29.jpg/330px-Daniel_Kaluuya_in_2026_%28cropped%29.jpg',
      },
      {
        name: 'Allison Williams',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Allison_Williams_DSM-11_%28cropped%29.jpg/330px-Allison_Williams_DSM-11_%28cropped%29.jpg',
      },
      {
        name: 'Bradley Whitford',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/BradleyWhitford-byPhilipRomano.jpg/330px-BradleyWhitford-byPhilipRomano.jpg',
      },
      {
        name: 'Catherine Keener',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Catherine_Keener_-_The_40-Year-Old-Virgin.jpg/330px-Catherine_Keener_-_The_40-Year-Old-Virgin.jpg',
      },
    ],
  },
  {
    id: 'parasite-2019',
    title: 'Parasite',
    releaseDate: '2019-05-30',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
    plot: 'A poor family in Seoul gets hired, one member at a time, by a wealthy household, each pretending not to know the others. Their scheme works well until an unexpected discovery in the house changes everything.',
    director: 'Bong Joon Ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
    genres: ['Comedy', 'Drama', 'Thriller'],
    rating: 8.5,
    directors: [
      {
        name: 'Bong Joon Ho',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bong_Joon_Ho_at_Busan_Film_Festival%2C_smaller_%28cropped%29.jpg/330px-Bong_Joon_Ho_at_Busan_Film_Festival%2C_smaller_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Song Kang-ho',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Song_Gangho_2016.jpg/330px-Song_Gangho_2016.jpg',
      },
      {
        name: 'Lee Sun-kyun',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Lee_Seon-gun_in_Oct_2018.png/330px-Lee_Seon-gun_in_Oct_2018.png',
      },
      {
        name: 'Cho Yeo-jeong',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Cho_Yeo-jeong_at_the_2026_New_York_Film_Festival_01_%28cropped%29.jpg/330px-Cho_Yeo-jeong_at_the_2026_New_York_Film_Festival_01_%28cropped%29.jpg',
      },
      {
        name: 'Choi Woo-shik',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/211227_%EC%B5%9C%EC%9A%B0%EC%8B%9D.png/330px-211227_%EC%B5%9C%EC%9A%B0%EC%8B%9D.png',
      },
    ],
  },
  {
    id: 'dune-2021',
    title: 'Dune',
    releaseDate: '2021-10-22',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg',
    plot: "The son of a noble family moves to a desert planet that holds the universe's most valuable resource. When his family is betrayed, he flees into the desert and finds his future among its people.",
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Rebecca Ferguson', 'Oscar Isaac', 'Zendaya'],
    genres: ['Adventure', 'Science Fiction'],
    rating: 8,
    directors: [
      {
        name: 'Denis Villeneuve',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/DVilleneuveRFH121024_%2812_of_23%29_%2854061976489%29_%28cropped%29.jpg/330px-DVilleneuveRFH121024_%2812_of_23%29_%2854061976489%29_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Timothée Chalamet',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Timoth%C3%A9e_Chalamet-63482_%28cropped%29.jpg/330px-Timoth%C3%A9e_Chalamet-63482_%28cropped%29.jpg',
      },
      {
        name: 'Rebecca Ferguson',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Rebecca_Ferguson_A_House_of_Dynamite-67_%28cropped2%29.jpg/330px-Rebecca_Ferguson_A_House_of_Dynamite-67_%28cropped2%29.jpg',
      },
      {
        name: 'Oscar Isaac',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Oscar_Isaac_at_82nd_Venice_International_Film_Festival-1_%28cropped%29.jpg/330px-Oscar_Isaac_at_82nd_Venice_International_Film_Festival-1_%28cropped%29.jpg',
      },
      {
        name: 'Zendaya',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Zendaya-byPhilipRomano.jpg/330px-Zendaya-byPhilipRomano.jpg',
      },
    ],
  },
  {
    id: 'everything-everywhere-all-at-once-2022',
    title: 'Everything Everywhere All at Once',
    releaseDate: '2022-03-25',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg',
    plot: 'A laundromat owner in the middle of a tax audit learns she can borrow skills from versions of herself in other universes. Only she can stop a threat to all of them, which turns out to be closer to home than she thought.',
    director: 'Daniel Kwan, Daniel Scheinert',
    cast: ['Michelle Yeoh', 'Ke Huy Quan', 'Stephanie Hsu', 'Jamie Lee Curtis'],
    genres: ['Action', 'Comedy', 'Science Fiction'],
    rating: 7.8,
    directors: [
      {
        name: 'Daniel Kwan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Swiss_Army_Man_Interview_with_Daniel_Scheinert_and_Daniel_Kwan_%28cropped%29.jpg/330px-Swiss_Army_Man_Interview_with_Daniel_Scheinert_and_Daniel_Kwan_%28cropped%29.jpg',
      },
      {
        name: 'Daniel Scheinert',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Swiss_Army_Man_Interview_with_Daniel_Scheinert_and_Daniel_Kwan_%28cropped%29.jpg/330px-Swiss_Army_Man_Interview_with_Daniel_Scheinert_and_Daniel_Kwan_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Michelle Yeoh',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Michelle_Yeoh-2268.jpg/330px-Michelle_Yeoh-2268.jpg',
      },
      {
        name: 'Ke Huy Quan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Ke_Huy_Quan_GalaxyCon_Raleigh_July%2C_24%2C_2026_724.jpg/330px-Ke_Huy_Quan_GalaxyCon_Raleigh_July%2C_24%2C_2026_724.jpg',
      },
      {
        name: 'Stephanie Hsu',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/StephanieHsu-byPhilipRomano.jpg/330px-StephanieHsu-byPhilipRomano.jpg',
      },
      {
        name: 'Jamie Lee Curtis',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2025_Jamie_Lee_Curtis_%28cropped%29.jpg/330px-2025_Jamie_Lee_Curtis_%28cropped%29.jpg',
      },
    ],
  },
  {
    id: 'oppenheimer-2023',
    title: 'Oppenheimer',
    releaseDate: '2023-07-21',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
    plot: 'A theoretical physicist leads the secret wartime project to build the first atomic bomb. After the war, he faces the consequences of what he created and a political hearing that puts his loyalty on trial.',
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
    genres: ['Drama', 'History'],
    rating: 8.3,
    directors: [
      {
        name: 'Christopher Nolan',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ChristopherNolan-byPhilipRomano_%28cropped%29.jpg/330px-ChristopherNolan-byPhilipRomano_%28cropped%29.jpg',
      },
    ],
    castMembers: [
      {
        name: 'Cillian Murphy',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_%28cropped%29.jpg/330px-Cillian_Murphy_at_the_London_premier_of_Steve_in_September_2025_%28cropped%29.jpg',
      },
      {
        name: 'Emily Blunt',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Emily_Blunt_at_WWD_Style_Awards_2026-02.jpg/330px-Emily_Blunt_at_WWD_Style_Awards_2026-02.jpg',
      },
      {
        name: 'Matt Damon',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/MattDamon-byPhilipRomano2.jpg/330px-MattDamon-byPhilipRomano2.jpg',
      },
      {
        name: 'Robert Downey Jr.',
        imageUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg/330px-RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg',
      },
    ],
  },
]
