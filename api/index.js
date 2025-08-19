const express = require('express');

const app = express();

// Add CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

const port = process.env.PORT || 8080;
app.listen(port);

const generateBallotData = () => {
  return {
    items: [
      {
        id: "best-picture",
        items: [
          {
            title: 'Nomadland',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/nomadland_ver2.jpg',
            id: 'nomadland',
            filmDetails: {
              synopsis: "A woman in her sixties who, after losing everything in the Great Recession, embarks on a journey through the American West, living as a modern-day nomad.",
              director: "Chloé Zhao",
              cast: ["Frances McDormand", "David Strathairn", "Linda May"],
              releaseYear: 2020,
              runtime: "108 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'The Trial of the Chicago 7',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/trial_of_the_chicago_seven.jpg',
            id: 'the-trial-of-the-chicago-7',
            filmDetails: {
              synopsis: "The story of 7 people on trial stemming from various charges surrounding the uprising at the 1968 Democratic National Convention in Chicago, Illinois.",
              director: "Aaron Sorkin",
              cast: ["Eddie Redmayne", "Alex Sharp", "Sacha Baron Cohen", "Jeremy Strong"],
              releaseYear: 2020,
              runtime: "129 min",
              genre: ["Drama", "History", "Thriller"],
              rating: "R"
            }
          },
          {
            title: 'Minari',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/Minari.jpg',
            id: 'minari',
            filmDetails: {
              synopsis: "A Korean American family moves to an Arkansas farm in search of their own American Dream.",
              director: "Lee Isaac Chung",
              cast: ["Steven Yeun", "Yeri Han", "Alan S. Kim"],
              releaseYear: 2020,
              runtime: "115 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
          {
            title: 'Mank',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/mank.jpg',
            id: 'mank',
            filmDetails: {
              synopsis: "1930s Hollywood is reevaluated through the eyes of scathing social critic and alcoholic screenwriter Herman J. Mankiewicz as he races to finish the screenplay of Citizen Kane.",
              director: "David Fincher",
              cast: ["Gary Oldman", "Amanda Seyfried", "Charles Dance"],
              releaseYear: 2020,
              runtime: "131 min",
              genre: ["Biography", "Drama"],
              rating: "R"
            }
          },
          {
            title: 'One Night in Miami',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/one_night_in_miami.jpg',
            id: 'one-night-in-miami',
            filmDetails: {
              synopsis: "A fictional account of one incredible night where icons Muhammad Ali, Malcolm X, Sam Cooke, and Jim Brown gathered discussing their roles in the civil rights movement and cultural upheaval of the 60s.",
              director: "Regina King",
              cast: ["Kingsley Ben-Adir", "Eli Goree", "Aldis Hodge", "Leslie Odom Jr."],
              releaseYear: 2020,
              runtime: "114 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
        ],
        title: "Best Picture"
      },
      {
        id: "best-director",
        items: [
          {
            title: 'Chloé Zhao for Nomadland',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/nomadland_ver2.jpg',
            id: 'chloe-zhao',
            filmDetails: {
              synopsis: "A woman in her sixties who, after losing everything in the Great Recession, embarks on a journey through the American West, living as a modern-day nomad.",
              director: "Chloé Zhao",
              cast: ["Frances McDormand", "David Strathairn", "Linda May"],
              releaseYear: 2020,
              runtime: "108 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'Aaron Sorkin for The Trial of the Chicago 7',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/trial_of_the_chicago_seven.jpg',
            id: 'aaron-sorkin',
            filmDetails: {
              synopsis: "The story of 7 people on trial stemming from various charges surrounding the uprising at the 1968 Democratic National Convention in Chicago, Illinois.",
              director: "Aaron Sorkin",
              cast: ["Eddie Redmayne", "Alex Sharp", "Sacha Baron Cohen", "Jeremy Strong"],
              releaseYear: 2020,
              runtime: "129 min",
              genre: ["Drama", "History", "Thriller"],
              rating: "R"
            }
          },
          {
            title: 'Lee Isaac Chung for Minari',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/Minari.jpg',
            id: 'lee-isaac-chung',
            filmDetails: {
              synopsis: "A Korean American family moves to an Arkansas farm in search of their own American Dream.",
              director: "Lee Isaac Chung",
              cast: ["Steven Yeun", "Yeri Han", "Alan S. Kim"],
              releaseYear: 2020,
              runtime: "115 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
          {
            title: 'David Fincher for Mank',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/mank.jpg',
            id: 'david-fincher',
            filmDetails: {
              synopsis: "1930s Hollywood is reevaluated through the eyes of scathing social critic and alcoholic screenwriter Herman J. Mankiewicz as he races to finish the screenplay of Citizen Kane.",
              director: "David Fincher",
              cast: ["Gary Oldman", "Amanda Seyfried", "Charles Dance"],
              releaseYear: 2020,
              runtime: "131 min",
              genre: ["Biography", "Drama"],
              rating: "R"
            }
          },
          {
            title: 'Regina King for One Night in Miami',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/one_night_in_miami.jpg',
            id: 'regina-king',
            filmDetails: {
              synopsis: "A fictional account of one incredible night where icons Muhammad Ali, Malcolm X, Sam Cooke, and Jim Brown gathered discussing their roles in the civil rights movement and cultural upheaval of the 60s.",
              director: "Regina King",
              cast: ["Kingsley Ben-Adir", "Eli Goree", "Aldis Hodge", "Leslie Odom Jr."],
              releaseYear: 2020,
              runtime: "114 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
        ],
        title: "Best Director"
      },
      {
        id: "best-actor",
        items: [
          {
            title: "Chadwick Boseman for Ma Rainey's Black Bottom",
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/ma_raineys_black_bottom_ver2.jpg',
            id: 'chadwick-boseman',
            filmDetails: {
              synopsis: "Tensions rise when the trailblazing Mother of the Blues and her band gather at a Chicago recording studio in 1927.",
              director: "George C. Wolfe",
              cast: ["Chadwick Boseman", "Viola Davis", "Glynn Turman"],
              releaseYear: 2020,
              runtime: "94 min",
              genre: ["Drama", "Music"],
              rating: "R"
            }
          },
          {
            title: 'Anthony Hopkins for The Father',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/father_ver3.jpg',
            id: 'anthony-hopkins',
            filmDetails: {
              synopsis: "A man refuses all assistance from his daughter as he ages. As he tries to make sense of his changing circumstances, he begins to doubt his loved ones, his own mind and even the fabric of his reality.",
              director: "Florian Zeller",
              cast: ["Anthony Hopkins", "Olivia Colman", "Mark Gatiss"],
              releaseYear: 2020,
              runtime: "97 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
          {
            title: 'Riz Ahmed for Sound of Metal',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/sound_of_metal.jpg',
            id: 'riz-ahmed',
            filmDetails: {
              synopsis: "A heavy-metal drummer's life is thrown into freefall when he begins to lose his hearing.",
              director: "Darius Marder",
              cast: ["Riz Ahmed", "Olivia Cooke", "Paul Raci"],
              releaseYear: 2019,
              runtime: "120 min",
              genre: ["Drama", "Music"],
              rating: "R"
            }
          },
          {
            title: 'Steven Yeun for Minari',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/Minari.jpg',
            id: 'steven-yeun',
            filmDetails: {
              synopsis: "A Korean American family moves to an Arkansas farm in search of their own American Dream.",
              director: "Lee Isaac Chung",
              cast: ["Steven Yeun", "Yeri Han", "Alan S. Kim"],
              releaseYear: 2020,
              runtime: "115 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
          {
            title: 'Gary Oldman for Mank',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/mank.jpg',
            id: 'gary-oldman',
            filmDetails: {
              synopsis: "1930s Hollywood is reevaluated through the eyes of scathing social critic and alcoholic screenwriter Herman J. Mankiewicz as he races to finish the screenplay of Citizen Kane.",
              director: "David Fincher",
              cast: ["Gary Oldman", "Amanda Seyfried", "Charles Dance"],
              releaseYear: 2020,
              runtime: "131 min",
              genre: ["Biography", "Drama"],
              rating: "R"
            }
          },
        ],
        title: "Best Actor"
      },
      {
        id: "best-actress",
        items: [
          {
            title: 'Vanessa Kirby for Pieces of a Woman',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/pieces_of_a_woman.jpg',
            id: 'vanessa-kirby',
            filmDetails: {
              synopsis: "A grieving woman embarks on an emotional journey after the loss of her child.",
              director: "Kornél Mundruczó",
              cast: ["Vanessa Kirby", "Shia LaBeouf", "Ellen Burstyn"],
              releaseYear: 2020,
              runtime: "126 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'Frances McDormand for Nomadland',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/nomadland_ver2.jpg',
            id: 'frances-mcdormand',
            filmDetails: {
              synopsis: "A woman in her sixties who, after losing everything in the Great Recession, embarks on a journey through the American West, living as a modern-day nomad.",
              director: "Chloé Zhao",
              cast: ["Frances McDormand", "David Strathairn", "Linda May"],
              releaseYear: 2020,
              runtime: "108 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'Carey Mulligan for Promising Young Woman',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/promising_young_woman_ver2.jpg',
            id: 'carey-mulligan',
            filmDetails: {
              synopsis: "A young woman, traumatized by a tragic event in her past, seeks out vengeance against those who crossed her path.",
              director: "Emerald Fennell",
              cast: ["Carey Mulligan", "Bo Burnham", "Alison Brie"],
              releaseYear: 2020,
              runtime: "113 min",
              genre: ["Crime", "Drama", "Thriller"],
              rating: "R"
            }
          },
          {
            title: "Viola Davis for Ma Rainey's Black Bottom",
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/ma_raineys_black_bottom.jpg',
            id: 'viola-davis',
            filmDetails: {
              synopsis: "Tensions rise when the trailblazing Mother of the Blues and her band gather at a Chicago recording studio in 1927.",
              director: "George C. Wolfe",
              cast: ["Viola Davis", "Chadwick Boseman", "Glynn Turman"],
              releaseYear: 2020,
              runtime: "94 min",
              genre: ["Drama", "Music"],
              rating: "R"
            }
          },
          {
            title: 'Meryl Streep for The Prom',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/prom_ver2.jpg',
            id: 'meryl-streep',
            filmDetails: {
              synopsis: "A troupe of hilariously self-obsessed theater stars swarm into a small conservative Indiana town in support of a high school girl who wants to take her girlfriend to the prom.",
              director: "Ryan Murphy",
              cast: ["Meryl Streep", "James Corden", "Nicole Kidman"],
              releaseYear: 2020,
              runtime: "130 min",
              genre: ["Comedy", "Drama", "Musical"],
              rating: "PG-13"
            }
          },
        ],
        title: "Best Actress"
      },
      {
        id: "best-supporting-actor",
        items: [
          {
            title: 'Daniel Kaluuya for Judas and the Black Messiah',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/judas_and_the_black_messiah.jpg',
            id: 'daniel-kaluuya',
            filmDetails: {
              synopsis: "Offered a plea deal by the FBI, William O'Neal infiltrates the Illinois chapter of the Black Panther Party to gather intelligence on Chairman Fred Hampton.",
              director: "Shaka King",
              cast: ["Daniel Kaluuya", "LaKeith Stanfield", "Jesse Plemons"],
              releaseYear: 2021,
              runtime: "126 min",
              genre: ["Biography", "Drama", "History"],
              rating: "R"
            }
          },
          {
            title: 'Leslie Odom, Jr. for One Night in Miami',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/one_night_in_miami.jpg',
            id: 'leslie-odom',
            filmDetails: {
              synopsis: "A fictional account of one incredible night where icons Muhammad Ali, Malcolm X, Sam Cooke, and Jim Brown gathered discussing their roles in the civil rights movement and cultural upheaval of the 60s.",
              director: "Regina King",
              cast: ["Kingsley Ben-Adir", "Eli Goree", "Aldis Hodge", "Leslie Odom Jr."],
              releaseYear: 2020,
              runtime: "114 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'Sacha Baron Cohen for The Trial of the Chicago 7',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/trial_of_the_chicago_seven.jpg',
            id: 'sacha-baron-cohen',
            filmDetails: {
              synopsis: "The story of 7 people on trial stemming from various charges surrounding the uprising at the 1968 Democratic National Convention in Chicago, Illinois.",
              director: "Aaron Sorkin",
              cast: ["Eddie Redmayne", "Alex Sharp", "Sacha Baron Cohen", "Jeremy Strong"],
              releaseYear: 2020,
              runtime: "129 min",
              genre: ["Drama", "History", "Thriller"],
              rating: "R"
            }
          },
          {
            title: 'Stanley Tucci for Supernova',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/supernova.jpg',
            id: 'stanley-tucci',
            filmDetails: {
              synopsis: "Sam and Tusker are traveling across England in their old RV to visit friends, family and places from their past. Since Tusker was diagnosed with young-onset dementia two years ago, their time together is the most important thing they have.",
              director: "Harry Macqueen",
              cast: ["Colin Firth", "Stanley Tucci", "Pippa Haywood"],
              releaseYear: 2020,
              runtime: "93 min",
              genre: ["Drama", "Romance"],
              rating: "R"
            }
          },
          {
            title: 'Chadwick Boseman for Da 5 Bloods',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/da_five_bloods_ver2.jpg',
            id: 'chadwick-boseman',
            filmDetails: {
              synopsis: "Four African American vets battle the forces of man and nature when they return to Vietnam seeking the remains of their fallen squad leader and the gold fortune he helped them hide.",
              director: "Spike Lee",
              cast: ["Delroy Lindo", "Jonathan Majors", "Clarke Peters", "Chadwick Boseman"],
              releaseYear: 2020,
              runtime: "154 min",
              genre: ["Action", "Adventure", "Drama"],
              rating: "R"
            }
          },
        ],
        title: "Best Supporting Actor"
      },
      {
        id: "best-supporting-actress",
        items: [
          {
            title: 'Olivia Colman for The Father',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/father_ver3.jpg',
            id: 'olivia-coleman',
            filmDetails: {
              synopsis: "A man refuses all assistance from his daughter as he ages. As he tries to make sense of his changing circumstances, he begins to doubt his loved ones, his own mind and even the fabric of his reality.",
              director: "Florian Zeller",
              cast: ["Anthony Hopkins", "Olivia Colman", "Mark Gatiss"],
              releaseYear: 2020,
              runtime: "97 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
          {
            title: 'Amanda Seyfried for Mank',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/mank.jpg',
            id: 'amanda-seyfried',
            filmDetails: {
              synopsis: "1930s Hollywood is reevaluated through the eyes of scathing social critic and alcoholic screenwriter Herman J. Mankiewicz as he races to finish the screenplay of Citizen Kane.",
              director: "David Fincher",
              cast: ["Gary Oldman", "Amanda Seyfried", "Charles Dance"],
              releaseYear: 2020,
              runtime: "131 min",
              genre: ["Biography", "Drama"],
              rating: "R"
            }
          },
          {
            title: 'Ellen Burstyn for Pieces of a Woman',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/pieces_of_a_woman.jpg',
            id: 'ellen-burstyn',
            filmDetails: {
              synopsis: "A grieving woman embarks on an emotional journey after the loss of her child.",
              director: "Kornél Mundruczó",
              cast: ["Vanessa Kirby", "Shia LaBeouf", "Ellen Burstyn"],
              releaseYear: 2020,
              runtime: "126 min",
              genre: ["Drama"],
              rating: "R"
            }
          },
          {
            title: 'Maria Bakalova for Borat Subsequent Moviefilm',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/borat_two_ver2.jpg',
            id: 'maria-bakalova',
            filmDetails: {
              synopsis: "Borat returns to America from Kazakhstan to reveal more about the American culture, the COVID-19 pandemic, and the political elections.",
              director: "Jason Woliner",
              cast: ["Sacha Baron Cohen", "Maria Bakalova", "Tom Hanks"],
              releaseYear: 2020,
              runtime: "95 min",
              genre: ["Comedy"],
              rating: "R"
            }
          },
          {
            title: 'Yuh-jung Youn for Minari',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/minari-1.jpg',
            id: 'yuh-jung-youn',
            filmDetails: {
              synopsis: "A Korean American family moves to an Arkansas farm in search of their own American Dream.",
              director: "Lee Isaac Chung",
              cast: ["Steven Yeun", "Yeri Han", "Alan S. Kim", "Yuh-jung Youn"],
              releaseYear: 2020,
              runtime: "115 min",
              genre: ["Drama"],
              rating: "PG-13"
            }
          },
        ],
        title: "Best Supporting Actress"
      },
      {
        id: "best-visual-effects",
        items: [
          {
            title: 'The Midnight Sky',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/midnight_sky_ver2.jpg',
            id: 'midnight-sky',
            filmDetails: {
              synopsis: "A lone scientist in the Arctic races to contact a crew of astronauts returning home to a mysterious global catastrophe.",
              director: "George Clooney",
              cast: ["George Clooney", "Felicity Jones", "David Oyelowo"],
              releaseYear: 2020,
              runtime: "118 min",
              genre: ["Drama", "Fantasy", "Sci-Fi"],
              rating: "PG-13"
            }
          },
          {
            title: 'Tenet',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/tenet_ver7.jpg',
            id: 'tenet',
            filmDetails: {
              synopsis: "Armed with only one word, Tenet, and fighting for the survival of the entire world, a Protagonist journeys through a twilight world of international espionage on a mission that will unfold in something beyond real time.",
              director: "Christopher Nolan",
              cast: ["John David Washington", "Robert Pattinson", "Elizabeth Debicki"],
              releaseYear: 2020,
              runtime: "150 min",
              genre: ["Action", "Drama", "Sci-Fi"],
              rating: "PG-13"
            }
          },
          {
            title: 'Wonder Woman 1984',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/wonder_woman_nineteen_eighty_four_ver18.jpg',
            id: 'wonder-woman',
            filmDetails: {
              synopsis: "Diana must contend with a work colleague and businessman, whose desire for extreme wealth sends the world down a path of destruction, after an ancient artifact that grants wishes goes missing.",
              director: "Patty Jenkins",
              cast: ["Gal Gadot", "Chris Pine", "Kristen Wiig"],
              releaseYear: 2020,
              runtime: "151 min",
              genre: ["Action", "Adventure", "Fantasy"],
              rating: "PG-13"
            }
          },
          {
            title: 'The Invisible Man',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/invisible_man.jpg',
            id: 'the-invisible-man',
            filmDetails: {
              synopsis: "When Cecilia's abusive ex takes his own life and leaves her his fortune, she suspects his death was a hoax. As a series of coincidences turn lethal, Cecilia works to prove that she is being hunted by someone nobody can see.",
              director: "Leigh Whannell",
              cast: ["Elisabeth Moss", "Oliver Jackson-Cohen", "Harriet Dyer"],
              releaseYear: 2020,
              runtime: "124 min",
              genre: ["Drama", "Horror", "Sci-Fi"],
              rating: "R"
            }
          },
          {
            title: 'Mulan',
            photoUrL: 'https://variety.com/wp-content/uploads/2020/12/minari-1.jpg',
            id: 'mulan',
            filmDetails: {
              synopsis: "A young Chinese maiden disguises herself as a male warrior in order to save her father.",
              director: "Niki Caro",
              cast: ["Yifei Liu", "Donnie Yen", "Li Gong"],
              releaseYear: 2020,
              runtime: "115 min",
              genre: ["Action", "Adventure", "Drama"],
              rating: "PG-13"
            }
          },
        ],
        title: "Best Visual Effects"
      }
    ],
  }
}

const ballotData = generateBallotData();

app.get('/api/getBallotData', (req, res) => {
  res.json(ballotData);
  console.log('Sent navigation categories and list of nominees');
});

console.log('App is listening on port ' + port);