const image = (path, size = 'w500') => `https://image.tmdb.org/t/p/${size}/${path}`

export const movies = [
  {
    id: 'dune-part-two',
    title: 'Dune: Part Two',
    year: 2024,
    runtime: '2h 46m',
    genres: ['Sci-Fi', 'Adventure'],
    director: 'Denis Villeneuve',
    poster: image('1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'),
    backdrop: image('xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', 'original'),
    overview:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. A sweeping journey across Arrakis, where the future of an entire world hangs in the balance.',
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    year: 2023,
    runtime: '3h 00m',
    genres: ['Drama', 'History'],
    director: 'Christopher Nolan',
    poster: image('ptpr0kGAckfQkJeJIt8st5dglvd.jpg'),
    backdrop: image('fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', 'original'),
    overview:
      'The story of J. Robert Oppenheimer and the remarkable team of scientists whose work changed the course of history.',
  },
  {
    id: 'poor-things',
    title: 'Poor Things',
    year: 2023,
    runtime: '2h 21m',
    genres: ['Drama', 'Romance'],
    director: 'Yorgos Lanthimos',
    poster: image('kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg'),
    backdrop: image('z8onk7Vj9y5tq4MWwZqN4l4m3t1.jpg', 'original'),
    overview:
      'The incredible tale and fantastical evolution of Bella Baxter, a young woman brought back to life with an insatiable curiosity for the world.',
  },
  {
    id: 'past-lives',
    title: 'Past Lives',
    year: 2023,
    runtime: '1h 46m',
    genres: ['Drama', 'Romance'],
    director: 'Celine Song',
    poster: image('k3waqVXSnvCZWfJYNtdamTgTtTA.jpg'),
    backdrop: image('q3jHCb4dMfYF6ojikKuHd6LscxC.jpg', 'original'),
    overview:
      'Two deeply connected childhood friends are wrested apart after one family emigrates from South Korea. Decades later, they reunite for one fateful week.',
  },
  {
    id: 'spider-man-across-the-spider-verse',
    title: 'Across the Spider-Verse',
    year: 2023,
    runtime: '2h 20m',
    genres: ['Animation', 'Action'],
    director: 'Joaquim Dos Santos',
    poster: image('8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg'),
    backdrop: image('4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg', 'original'),
    overview:
      'Miles Morales is catapulted across the Multiverse, where he encounters a team of Spider-People charged with protecting its existence.',
  },
  {
    id: 'the-batman',
    title: 'The Batman',
    year: 2022,
    runtime: '2h 56m',
    genres: ['Crime', 'Thriller'],
    director: 'Matt Reeves',
    poster: image('74xTEgt7R36Fpooo50r9T25onhq.jpg'),
    backdrop: image('b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', 'original'),
    overview:
      'When a sadistic killer leaves a trail of clues, Batman follows the evidence into Gotham’s underworld and begins to uncover a much larger story.',
  },
  {
    id: 'everything-everywhere-all-at-once',
    title: 'Everything Everywhere',
    year: 2022,
    runtime: '2h 19m',
    genres: ['Sci-Fi', 'Adventure'],
    director: 'Daniel Kwan',
    poster: image('w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg'),
    backdrop: image('ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg', 'original'),
    overview:
      'An exhausted laundromat owner is swept into an extraordinary adventure where she alone can save what matters most across the multiverse.',
  },
  {
    id: 'the-holdovers',
    title: 'The Holdovers',
    year: 2023,
    runtime: '2h 13m',
    genres: ['Comedy', 'Drama'],
    director: 'Alexander Payne',
    poster: image('VHSzNBTwxV8vh7wylo7O9CLdac.jpg'),
    backdrop: image('8G50wG6m5O42lqgO6vJ2ZpR9XhL.jpg', 'original'),
    overview:
      'A curmudgeonly instructor remains on campus over the holidays and forms an unlikely bond with a student who has nowhere else to go.',
  },
  {
    id: 'barbie',
    title: 'Barbie',
    year: 2023,
    runtime: '1h 54m',
    genres: ['Comedy', 'Adventure'],
    director: 'Greta Gerwig',
    poster: image('iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg'),
    backdrop: image('ctMserH8g2SeOAnCw5gFjdQF8mo.jpg', 'original'),
    overview:
      'After being expelled from the perfect world of Barbie Land, Barbie sets out on an adventure in the real world to find her true purpose.',
  },
  {
    id: 'killers-of-the-flower-moon',
    title: 'Killers of the Flower Moon',
    year: 2023,
    runtime: '3h 26m',
    genres: ['Crime', 'Drama'],
    director: 'Martin Scorsese',
    poster: image('dB6Krk806zeqd0YNp2ngQ9zXteH.jpg'),
    backdrop: image('xU1mjT6d5k3rsNM4T0wMR3YJK6o.jpg', 'original'),
    overview:
      'In 1920s Oklahoma, members of the Osage Nation are murdered under mysterious circumstances as oil is discovered on their land.',
  },
]

export const genres = [
  {
    name: 'Sci-Fi',
    image: image('xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', 'w780'),
  },
  {
    name: 'Drama',
    image: image('fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', 'w780'),
  },
  {
    name: 'Adventure',
    image: image('4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg', 'w780'),
  },
  {
    name: 'Romance',
    image: image('q3jHCb4dMfYF6ojikKuHd6LscxC.jpg', 'w780'),
  },
  {
    name: 'Thriller',
    image: image('b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', 'w780'),
  },
  {
    name: 'Comedy',
    image: image('ctMserH8g2SeOAnCw5gFjdQF8mo.jpg', 'w780'),
  },
]

export const genreFilters = [
  'All',
  ...new Set(movies.flatMap((movie) => movie.genres)),
]
