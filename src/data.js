// People are fictional. Text fields are { en, es }.

export const GENRES = ['Drama', 'Comedy', 'Thriller', 'Romance', 'Sci-Fi', 'Action', 'Animation', 'Documentary']
export const LANGUAGES = ['Spanish', 'English', 'French', 'Italian', 'German', 'Portuguese', 'Korean', 'Japanese']

// Favourite films: id is the English title, es is the Spanish release title.
export const FAVOURITES = [
  { id: 'The Godfather', es: 'El padrino' }, { id: 'Titanic', es: 'Titanic' }, { id: 'Inception', es: 'Origen' },
  { id: 'Amélie', es: 'Amélie' }, { id: 'Pulp Fiction', es: 'Pulp Fiction' }, { id: 'Parasite', es: 'Parásitos' },
  { id: 'La La Land', es: 'La La Land' }, { id: 'Spirited Away', es: 'El viaje de Chihiro' },
  { id: 'The Shawshank Redemption', es: 'Cadena perpetua' }, { id: "Pan's Labyrinth", es: 'El laberinto del fauno' },
  { id: 'Cinema Paradiso', es: 'Cinema Paradiso' }, { id: 'Interstellar', es: 'Interstellar' },
  { id: 'Forrest Gump', es: 'Forrest Gump' }, { id: 'All About My Mother', es: 'Todo sobre mi madre' },
  { id: 'Intouchables', es: 'Intocable' }, { id: 'Coco', es: 'Coco' },
]

export const MOODS = ['Inspired', 'Moved', 'Laughing', 'Mind blown', 'Want to talk']

export const CINEMAS = {
  renoir: { name: 'Renoir Plaza de España', area: 'Plaza de España', address: 'C/ Martín de los Heros 12' },
  embgta: { name: 'Cines Embajadores', area: 'Embajadores', address: 'Glorieta de Santa María de la Cabeza 5' },
  embrio: { name: 'Cines Embajadores Río', area: 'Embajadores', address: 'C/ Ercilla 53' },
}

// Films and showtimes from the Renoir Plaza de España and Cines Embajadores listings for
// 26 November to 2 December 2026. Posters in public/posters come from those two websites.
export const LISTING_DATES = ['2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02']
// version: 'Spanish' (Spanish original or dubbed) | 'VOSE' (original version, Spanish subtitles)
export const FILMS = [
  {"id":"f1","title":{"en":"Pray for Us","es":"Ruega por nosotras"},"genre":"Drama","runtime":136,"grad":["#6E1A31","#F8CD4B"],"poster":"/posters/f1.jpg","blurb":{"en":"Spain, 1974. A rebellious young woman is shut away in a reformatory run by nuns.","es":"España, 1974. Una joven rebelde acaba encerrada en un reformatorio de monjas."},"showings":[{"date":"2026-11-26","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["16:30","22:20"]},{"date":"2026-11-26","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","17:25","20:00","22:00"]},{"date":"2026-11-27","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["17:30","20:10"]},{"date":"2026-11-27","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]},{"date":"2026-11-28","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:45","22:15"]},{"date":"2026-11-28","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["20:25"]},{"date":"2026-11-28","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]},{"date":"2026-11-29","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["18:05","20:35"]},{"date":"2026-11-29","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]},{"date":"2026-11-30","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["19:55"]},{"date":"2026-11-30","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["17:00"]},{"date":"2026-11-30","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]},{"date":"2026-12-01","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["18:00","20:00"]},{"date":"2026-12-01","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]},{"date":"2026-12-02","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:00","22:20"]},{"date":"2026-12-02","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["20:00"]},{"date":"2026-12-02","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:15","20:00","22:15"]}]},
  {"id":"f2","title":{"en":"El mal padre","es":"El mal padre"},"genre":"Drama","runtime":120,"grad":["#2B0A12","#6E1A31"],"poster":"/posters/f2.jpg","blurb":{"en":"A writer gathers his three estranged children at the family beach house before Christmas.","es":"Un escritor reúne a sus tres hijos distanciados en la casa de la playa antes de Navidad."},"showings":[{"date":"2026-11-26","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["17:45","21:20"]},{"date":"2026-11-26","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-11-27","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["18:00","22:15"]},{"date":"2026-11-27","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-11-28","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["18:00"]},{"date":"2026-11-28","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["22:35"]},{"date":"2026-11-28","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-11-29","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:50"]},{"date":"2026-11-29","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-11-30","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:50"]},{"date":"2026-11-30","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-12-01","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["16:00"]},{"date":"2026-12-01","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["17:55"]},{"date":"2026-12-01","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]},{"date":"2026-12-02","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:45","22:10"]},{"date":"2026-12-02","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["15:50","18:05","20:20","22:35"]}]},
  {"id":"f3","title":{"en":"Hermanas","es":"Hermanas"},"genre":"Drama","runtime":100,"grad":["#1A00B0","#6E1A31"],"poster":"/posters/f3.jpg","blurb":{"en":"One summer, an accusation inside the family sets two sisters against each other.","es":"Un verano, una acusación dentro de la familia enfrenta a dos hermanas."},"showings":[{"date":"2026-11-27","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["20:15"]},{"date":"2026-11-27","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]},{"date":"2026-11-28","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["12:00","16:00","20:15"]},{"date":"2026-11-28","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]},{"date":"2026-11-29","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["15:50"]},{"date":"2026-11-29","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]},{"date":"2026-11-30","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["16:00","20:10"]},{"date":"2026-11-30","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]},{"date":"2026-12-01","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["16:00","18:15"]},{"date":"2026-12-01","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]},{"date":"2026-12-02","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["20:20"]},{"date":"2026-12-02","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["16:00"]},{"date":"2026-12-02","cinema":"renoir","version":"Spanish","audio":"Spanish","times":["16:00","18:25","20:20","22:35"]}]},
  {"id":"f4","title":{"en":"The Invite","es":"La invitación"},"genre":"Comedy","runtime":106,"grad":["#6E1A31","#1A00B0"],"poster":"/posters/f4.jpg","blurb":{"en":"A dinner with the neighbours turns into a night full of surprises.","es":"Una cena con los vecinos se convierte en una noche llena de sorpresas."},"showings":[{"date":"2026-11-26","cinema":"embgta","version":"VOSE","audio":"English","times":["22:40"]},{"date":"2026-11-26","cinema":"embrio","version":"VOSE","audio":"English","times":["22:30"]},{"date":"2026-11-26","cinema":"renoir","version":"VOSE","audio":"English","times":["18:15","20:20","22:25"]},{"date":"2026-11-27","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]},{"date":"2026-11-28","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]},{"date":"2026-11-29","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]},{"date":"2026-11-30","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]},{"date":"2026-12-01","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]},{"date":"2026-12-02","cinema":"renoir","version":"VOSE","audio":"English","times":["16:05","18:10","20:15","22:20"]}]},
  {"id":"f5","title":{"en":"Wild Horse Nine","es":"Wild Horse Nine"},"genre":"Thriller","runtime":118,"grad":["#2B0A12","#1A00B0"],"poster":"/posters/f5.jpg","blurb":{"en":"Martin McDonagh sends two CIA veterans from Santiago to Easter Island in 1973.","es":"Martin McDonagh envía a dos veteranos de la CIA de Santiago a la Isla de Pascua en 1973."},"showings":[{"date":"2026-11-26","cinema":"embgta","version":"VOSE","audio":"English","times":["17:00","22:20"]},{"date":"2026-11-27","cinema":"embgta","version":"VOSE","audio":"English","times":["17:30","19:40","22:00"]},{"date":"2026-11-28","cinema":"embrio","version":"VOSE","audio":"English","times":["18:15","20:15","22:30"]},{"date":"2026-11-29","cinema":"embrio","version":"VOSE","audio":"English","times":["16:00","18:00","20:40"]},{"date":"2026-11-30","cinema":"embgta","version":"VOSE","audio":"English","times":["17:40","20:05","22:25"]},{"date":"2026-12-01","cinema":"embgta","version":"VOSE","audio":"English","times":["22:30"]},{"date":"2026-12-01","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["15:45","18:00"]},{"date":"2026-12-02","cinema":"embrio","version":"VOSE","audio":"English","times":["18:00","20:20","22:20"]}]},
  {"id":"f6","title":{"en":"Hexed","es":"Hechizo: Bienvenidos a Hexe"},"genre":"Animation","runtime":90,"grad":["#1A00B0","#6E1A31"],"poster":"/posters/f6.jpg","blurb":{"en":"Disney’s new animated adventure.","es":"La nueva aventura de animación de Disney."},"showings":[{"date":"2026-11-27","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["18:00","20:00"]},{"date":"2026-11-27","cinema":"embrio","version":"VOSE","audio":"English","times":["22:15"]},{"date":"2026-11-28","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["11:45","16:00","18:10","20:20"]},{"date":"2026-11-28","cinema":"embgta","version":"VOSE","audio":"English","times":["22:30"]},{"date":"2026-11-29","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["11:45","16:00","18:15","20:10"]},{"date":"2026-11-30","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["16:00","18:00"]},{"date":"2026-12-01","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["15:00"]},{"date":"2026-12-02","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["16:00","17:50","20:10"]}]},
  {"id":"f7","title":{"en":"La bola negra","es":"La bola negra"},"genre":"Drama","runtime":159,"grad":["#2B0A12","#6E1A31"],"poster":"/posters/f7.jpg","blurb":{"en":"By Los Javis: three men in three eras, linked by desire and an unfinished work by Lorca.","es":"De Los Javis: tres hombres en tres épocas, unidos por el deseo y una obra inacabada de Lorca."},"showings":[{"date":"2026-11-26","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["16:00"]},{"date":"2026-11-27","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["19:30"]},{"date":"2026-11-28","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["11:45","20:30"]},{"date":"2026-11-28","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["17:40"]},{"date":"2026-11-29","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["11:45","17:40","20:15"]},{"date":"2026-11-30","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:15"]},{"date":"2026-11-30","cinema":"embrio","version":"Spanish","audio":"Spanish","times":["20:05"]},{"date":"2026-12-01","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:00"]},{"date":"2026-12-02","cinema":"embgta","version":"Spanish","audio":"Spanish","times":["17:20","19:30"]}]},
  {"id":"f8","title":{"en":"NAZA","es":"NAZA"},"genre":"Documentary","runtime":77,"grad":["#2B0A12","#6E1A31"],"poster":"/posters/f8.jpg","blurb":{"en":"A documentary in which people who built Israeli targeting systems used in Gaza speak.","es":"Documental en el que hablan quienes diseñaron sistemas israelíes de ataque usados en Gaza."},"showings":[{"date":"2026-11-26","cinema":"renoir","version":"VOSE","audio":"Original","times":["15:50","18:35","20:10","22:35"]},{"date":"2026-11-27","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]},{"date":"2026-11-28","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]},{"date":"2026-11-29","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]},{"date":"2026-11-30","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]},{"date":"2026-12-01","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]},{"date":"2026-12-02","cinema":"renoir","version":"VOSE","audio":"Original","times":["18:15","20:45","22:20"]}]},
  {"id":"f9","title":{"en":"Just an Illusion","es":"Tiempos de ilusión"},"genre":"Comedy","runtime":119,"grad":["#6E1A31","#F8CD4B"],"poster":"/posters/f9.jpg","blurb":{"en":"Nakache and Toledano look back at growing up in 1980s France.","es":"Nakache y Toledano recuerdan la juventud en la Francia de los años ochenta."},"showings":[{"date":"2026-11-26","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00","17:55","20:10","22:25"]},{"date":"2026-11-27","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]},{"date":"2026-11-28","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]},{"date":"2026-11-29","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]},{"date":"2026-11-30","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]},{"date":"2026-12-01","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]},{"date":"2026-12-02","cinema":"renoir","version":"VOSE","audio":"French","times":["16:00"]}]},
  {"id":"f10","title":{"en":"Teenage Sex and Death at Camp Miasma","es":"Adolescencia, sexo y muerte en Campamento Miasma"},"genre":"Thriller","genreLabel":{"en":"Horror","es":"Terror"},"runtime":112,"grad":["#6E1A31","#2B0A12"],"poster":"/posters/f10.jpg","blurb":{"en":"A young director is hired to revive a slasher series and meets its reclusive star.","es":"Una joven directora debe resucitar una saga de terror y conoce a su esquiva protagonista."},"showings":[{"date":"2026-11-26","cinema":"embgta","version":"VOSE","audio":"English","times":["22:30"]},{"date":"2026-11-27","cinema":"embgta","version":"VOSE","audio":"English","times":["22:30"]},{"date":"2026-11-28","cinema":"embrio","version":"VOSE","audio":"English","times":["22:50"]},{"date":"2026-11-29","cinema":"embgta","version":"VOSE","audio":"English","times":["20:30"]},{"date":"2026-11-30","cinema":"embgta","version":"VOSE","audio":"English","times":["22:20"]},{"date":"2026-12-01","cinema":"embgta","version":"VOSE","audio":"English","times":["22:25"]},{"date":"2026-12-02","cinema":"embgta","version":"VOSE","audio":"English","times":["20:00"]}]},
]

export const POPCORN = ['sweet', 'salty']
export const TALK = ['silent', 'whisper', 'talker']
export const DRINKS = ['vermut', 'wine', 'beer', 'cocktail', 'soft']

// Five taste answers: film, genre, popcorn, talk, drink (+ film languages they watch in).
export const PEOPLE = [
  { id: 'p1', name: 'Lucía', age: 26, gender: 'F', color: '#c2410c', film: 'Amélie', genre: 'Drama', popcorn: 'salty', talk: 'silent', drink: 'wine', langs: ['Spanish', 'English'], mood: 'Moved' },
  { id: 'p2', name: 'Marco', age: 31, gender: 'M', color: '#1d4ed8', film: 'Inception', genre: 'Sci-Fi', popcorn: 'salty', talk: 'whisper', drink: 'beer', langs: ['English', 'Spanish', 'Italian'], mood: 'Mind blown' },
  { id: 'p3', name: 'Hana', age: 24, gender: 'F', color: '#7e22ce', film: 'Spirited Away', genre: 'Animation', popcorn: 'sweet', talk: 'whisper', drink: 'vermut', langs: ['English', 'French', 'Japanese'], mood: 'Laughing' },
  { id: 'p4', name: 'Daniel', age: 29, gender: 'M', color: '#047857', film: 'Cinema Paradiso', genre: 'Drama', popcorn: 'salty', talk: 'talker', drink: 'vermut', langs: ['Spanish', 'English'], mood: 'Inspired' },
  { id: 'p5', name: 'Sofía', age: 35, gender: 'F', color: '#b45309', film: "Pan's Labyrinth", genre: 'Thriller', popcorn: 'sweet', talk: 'silent', drink: 'wine', langs: ['Spanish', 'French'], mood: 'Want to talk' },
  { id: 'p6', name: 'Iván', age: 26, gender: 'M', color: '#b91c1c', film: 'Intouchables', genre: 'Comedy', popcorn: 'sweet', talk: 'silent', drink: 'beer', langs: ['Spanish', 'English', 'Portuguese'], mood: 'Laughing' },
  { id: 'p7', name: 'Clara', age: 41, gender: 'F', color: '#0e7490', film: 'Amélie', genre: 'Comedy', popcorn: 'salty', talk: 'silent', drink: 'vermut', langs: ['French', 'Spanish', 'German'], mood: 'Inspired' },
  { id: 'p8', name: 'Aiko', age: 23, gender: 'F', color: '#4d7c0f', film: 'Spirited Away', genre: 'Sci-Fi', popcorn: 'salty', talk: 'silent', drink: 'vermut', langs: ['English', 'Japanese', 'Korean'], mood: 'Mind blown' },
  { id: 'p9', name: 'Pablo', age: 38, gender: 'M', color: '#c2410c', film: 'The Godfather', genre: 'Action', popcorn: 'salty', talk: 'talker', drink: 'cocktail', langs: ['Spanish'], mood: 'Moved' },
  { id: 'p10', name: 'Elena', age: 30, gender: 'F', color: '#6d28d9', film: 'Amélie', genre: 'Romance', popcorn: 'sweet', talk: 'whisper', drink: 'wine', langs: ['English', 'Spanish', 'French'], mood: 'Want to talk' },
  { id: 'p11', name: 'Jonas', age: 22, gender: 'M', color: '#0f766e', film: 'Interstellar', genre: 'Sci-Fi', popcorn: 'salty', talk: 'whisper', drink: 'cocktail', langs: ['English', 'German'], mood: 'Mind blown' },
  { id: 'p12', name: 'Carmen', age: 45, gender: 'F', color: '#be123c', film: 'All About My Mother', genre: 'Drama', popcorn: 'sweet', talk: 'talker', drink: 'wine', langs: ['Spanish', 'French'], mood: 'Moved' },
  { id: 'p13', name: 'Álvaro', age: 28, gender: 'M', color: '#0369a1', film: 'Cinema Paradiso', genre: 'Comedy', popcorn: 'salty', talk: 'silent', drink: 'vermut', langs: ['Spanish', 'English'], mood: 'Laughing' },
  { id: 'p14', name: 'Nora', age: 32, gender: 'F', color: '#a21caf', film: 'Parasite', genre: 'Thriller', popcorn: 'salty', talk: 'whisper', drink: 'cocktail', langs: ['English', 'Spanish', 'German'], mood: 'Mind blown' },
  { id: 'p15', name: 'Inés', age: 25, gender: 'F', color: '#db2777', film: 'All About My Mother', genre: 'Drama', popcorn: 'sweet', talk: 'silent', drink: 'vermut', langs: ['Spanish', 'English'], mood: 'Inspired' },
  { id: 'p16', name: 'Theo', age: 27, gender: 'M', color: '#4338ca', film: 'Parasite', genre: 'Thriller', popcorn: 'salty', talk: 'talker', drink: 'beer', langs: ['English', 'French'], mood: 'Want to talk' },
]

// Real Madrid bars near each cinema area. Names and addresses were looked up in November 2026.
// moods and genres are the app's own guess, used only to order the list.
export const BARS = [
  { id: 'drymartini', name: 'Dry Martini', near: 'Plaza de España', address: 'C/ Ferraz 2', kind: { en: 'Cocktail bar', es: 'Coctelería' }, moods: ['Inspired', 'Mind blown'], genres: ['Thriller', 'Drama'] },
  { id: 'jardin', name: 'El Jardín Secreto', near: 'Plaza de España', address: 'C/ del Conde Duque 2', kind: { en: 'Café with cocktails', es: 'Café con cócteles' }, moods: ['Moved', 'Want to talk'], genres: ['Romance', 'Drama', 'Animation'] },
  { id: 'sublime', name: 'Sublime', near: 'Plaza de España', address: 'C/ del Conde Duque 7', kind: { en: 'Cocktail bar', es: 'Coctelería' }, moods: ['Laughing', 'Mind blown'], genres: ['Comedy', 'Action', 'Sci-Fi'] },
  { id: 'rosell', name: 'Bodegas Rosell', near: 'Embajadores', address: 'C/ General Lacy 14', kind: { en: 'Old tavern known for vermouth', es: 'Taberna antigua con vermú' }, moods: ['Want to talk', 'Moved', 'Inspired'], genres: ['Drama', 'Documentary'] },
  { id: 'cruda', name: 'Cruda Bar', near: 'Embajadores', address: 'C/ del Divino Vallés 28', kind: { en: 'Natural wine bar', es: 'Bar de vinos naturales' }, moods: ['Inspired', 'Mind blown'], genres: ['Thriller', 'Romance', 'Sci-Fi'] },
  { id: 'grana', name: 'La Pequeña Graná', near: 'Embajadores', address: 'C/ de Embajadores 124', kind: { en: 'Tapas bar', es: 'Bar de tapas' }, moods: ['Laughing', 'Want to talk'], genres: ['Comedy', 'Animation', 'Action'] },
]

export const TICKET_PRICE = 8.5
export const BOOKING_FEE = 1.99
export const AFTERGLOW_FEE = 1.5
export const COMMISSION = 0.1

export const ANSWER_KEYS = ['film', 'genre', 'popcorn', 'talk', 'drink']

export function sharedAnswers(profile, person) {
  const norm = (v) => String(v || '').trim().toLowerCase()
  return ANSWER_KEYS.filter((k) => norm(profile.answers[k]) === norm(person[k]))
}

export function compatibility(profile, person) {
  const shared = sharedAnswers(profile, person)
  const centre = (profile.ageMin + profile.ageMax) / 2
  const bonus = Math.max(0, 6 - Math.round(Math.abs(person.age - centre)))
  const score = Math.min(98, 56 + shared.length * 8 + bonus)
  return { score, shared }
}

export function itemFor(profile, person) {
  return { person, ...compatibility(profile, person) }
}

// Matches always fall inside the chosen age range (and respect women-only matching).
export function rankMatches(profile) {
  const wants = (p) => {
    if (profile.gender === 'woman') return !profile.womenOnly || p.gender === 'F'
    if (profile.interestedIn === 'women') return p.gender === 'F'
    if (profile.interestedIn === 'men') return p.gender === 'M'
    return true
  }
  return PEOPLE.filter((p) => p.age >= profile.ageMin && p.age <= profile.ageMax && wants(p))
    .map((p) => itemFor(profile, p))
    .sort((a, b) => b.score - a.score)
}

export function rankBars(film, cinemaArea, myMood, theirMood) {
  return BARS.filter((bar) => bar.near === cinemaArea)
    .map((bar) => {
      let score = 0
      if (bar.moods.includes(myMood)) score += 3
      if (bar.moods.includes(theirMood)) score += 3
      if (bar.genres.includes(film.genre)) score += 2
      return { bar, score }
    })
    .sort((x, y) => y.score - x.score)
}

export function addMinutes(time, mins) {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + mins
  const hh = Math.floor(total / 60) % 24
  const mm = total % 60
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0')
}

export function initials(name) {
  return name.trim().slice(0, 1).toUpperCase()
}

// Listed days that have not passed yet (all of them if the list is out of date).
const now = new Date()
const todayIso = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
const ahead = LISTING_DATES.filter((d) => d >= todayIso)
export const DAYS = ahead.length ? ahead : LISTING_DATES
