import type { Club, Manager, Meta, Rumor, Stint } from './types';

export const managers: Manager[] = [
  { id: 'conte', name: 'Antonio Conte', slug: 'antonio-conte', dob: '1969-07-31', nationality: 'Italy', portrait: '/assets/managers/conte.jpg', current_status: 'unemployed' },
  { id: 'sarri', name: 'Maurizio Sarri', slug: 'maurizio-sarri', dob: '1959-01-10', nationality: 'Italy', portrait: '/assets/managers/sarri.webp', current_status: 'unemployed' },
  { id: 'spalletti', name: 'Luciano Spalletti', slug: 'luciano-spalletti', dob: '1959-03-07', nationality: 'Italy', portrait: '/assets/managers/spalletti.jpg', current_status: 'meme_club' },
  { id: 'gasperini', name: 'Gian Piero Gasperini', slug: 'gian-piero-gasperini', dob: '1958-01-26', nationality: 'Italy', portrait: '/assets/managers/gasperini.jpg.webp', current_status: 'meme_club' },
  { id: 'gattuso', name: 'Gennaro Gattuso', slug: 'gennaro-gattuso', dob: '1978-01-09', nationality: 'Italy', portrait: '/assets/managers/gattuso.jpg', current_status: 'unemployed' },
  { id: 'pioli', name: 'Stefano Pioli', slug: 'stefano-pioli', dob: '1965-10-20', nationality: 'Italy', portrait: '/assets/managers/pioli.jpg', current_status: 'unemployed' },
  { id: 'allegri', name: 'Massimiliano Allegri', slug: 'massimiliano-allegri', dob: '1967-08-11', nationality: 'Italy', portrait: '/assets/managers/allegri.webp', current_status: 'unemployed' },
];

export const clubs: Club[] = [
  { id: 'inter', name: 'Inter', slug: 'inter', crest: '/assets/crests/FC_Internazionale_Milano_2021.svg', primaryColor: '#0057b8' },
  { id: 'juve', name: 'Juve', slug: 'juve', crest: '/assets/crests/Juventus.svg', primaryColor: '#111111' },
  { id: 'milan', name: 'Milan', slug: 'milan', crest: '/assets/crests/Milan.svg', primaryColor: '#d00027' },
  { id: 'napoli', name: 'Napoli', slug: 'napoli', crest: '/assets/crests/napoli.svg', primaryColor: '#159bd7' },
  { id: 'roma', name: 'Roma', slug: 'roma', crest: '/assets/crests/AS_Roma.svg', primaryColor: '#8e1f2f' },
  { id: 'lazio', name: 'Lazio', slug: 'lazio', crest: '/assets/crests/SS_Lazio.svg', primaryColor: '#87c7ea' },
  { id: 'atalanta', name: 'Atalanta', slug: 'atalanta', crest: '/assets/crests/Atalanta_BC.svg', primaryColor: '#1f4e8c' },
];

export const stints: Stint[] = [
  stint('conte-atalanta', 'conte', 'atalanta', '2009-09-21', '2010-01-07', 14, 3, 3, 7, 0.93, [], 'Resigned from Atalanta after clashes with ultras during a poor run of form that left the club 19th in Serie A.'),
  stint('conte-juve', 'conte', 'juve', '2011-05-31', '2014-07-15', 151, 102, 34, 15, 2.25, [{ name: 'Serie A', count: 3 }], 'Resigned before pre-season.'),
  stint('conte-inter', 'conte', 'inter', '2019-05-31', '2021-05-26', 102, 64, 23, 15, 2.11, [{ name: 'Serie A', count: 1 }], 'Left by mutual consent.'),
  stint('conte-napoli', 'conte', 'napoli', '2024-06-05', '2026-05-25', 76, 41, 20, 15, 1.88, [], 'Departed after the 2025-26 season.'),
  stint('sarri-napoli', 'sarri', 'napoli', '2015-06-11', '2018-05-23', 148, 98, 25, 25, 2.16, [], 'Joined Chelsea after a title challenge.'),
  stint('sarri-juve', 'sarri', 'juve', '2019-06-16', '2020-08-08', 52, 34, 9, 9, 2.13, [{ name: 'Serie A', count: 1 }], 'Dismissed after Champions League exit.'),
  stint('sarri-lazio-1', 'sarri', 'lazio', '2021-06-09', '2024-03-13', 137, 65, 30, 42, 1.64, [], 'Resigned mid-season.'),
  stint('sarri-lazio-2', 'sarri', 'lazio', '2025-06-02', '2026-05-27', 43, 17, 13, 13, 1.49, [], 'Sarri leaves Lazio by mutual consent.'),
  stint('spalletti-roma-1', 'spalletti', 'roma', '2005-07-01', '2009-09-01', 224, 122, 53, 49, 1.87, [{ name: 'Coppa Italia', count: 2 }], 'Resigned after a slow start.'),
  stint('spalletti-roma-2', 'spalletti', 'roma', '2016-01-14', '2017-05-30', 75, 50, 11, 14, 2.15, [], 'Contract expired.'),
  stint('spalletti-inter', 'spalletti', 'inter', '2017-06-09', '2019-05-30', 90, 45, 26, 19, 1.79, [], 'Replaced after two top-four finishes.'),
  stint('spalletti-napoli', 'spalletti', 'napoli', '2021-07-01', '2023-06-30', 96, 62, 18, 16, 2.13, [{ name: 'Serie A', count: 1 }], 'Took a sabbatical after winning the title.'),
  stint('spalletti-juve', 'spalletti', 'juve', '2025-10-30', null, 38, 20, 11, 7, 1.87, [], 'Current Juventus manager, contract expected through June 2028.'),
  stint('gasperini-inter', 'gasperini', 'inter', '2011-06-24', '2011-09-21', 5, 0, 1, 4, 0.2, [], 'Dismissed after five competitive matches.'),
  stint('gasperini-atalanta', 'gasperini', 'atalanta', '2016-07-01', '2025-06-01', 439, 228, 101, 110, 1.79, [{ name: 'Europa League', count: 1 }], 'Left Atalanta after the 2024-25 season.'),
  stint('gasperini-roma', 'gasperini', 'roma', '2025-06-06', null, 49, 28, 6, 15, 1.84, [], 'Current Roma manager, contract expected through June 2028.'),
  stint('gattuso-milan', 'gattuso', 'milan', '2017-11-27', '2019-05-28', 83, 40, 23, 20, 1.72, [], 'Left after missing Champions League qualification.'),
  stint('gattuso-napoli', 'gattuso', 'napoli', '2019-12-11', '2021-05-23', 81, 46, 13, 22, 1.86, [{ name: 'Coppa Italia', count: 1 }], 'Departed after finishing fifth.'),
  stint('pioli-lazio', 'pioli', 'lazio', '2014-06-12', '2016-04-03', 91, 41, 20, 30, 1.57, [], 'Dismissed after a derby defeat.'),
  stint('pioli-inter', 'pioli', 'inter', '2016-11-08', '2017-05-09', 27, 14, 3, 10, 1.67, [], 'Dismissed before season end.'),
  stint('pioli-milan', 'pioli', 'milan', '2019-10-09', '2024-05-24', 240, 132, 56, 52, 1.88, [{ name: 'Serie A', count: 1 }], 'Left at the end of the season.'),
  stint('allegri-milan', 'allegri', 'milan', '2010-06-25', '2014-01-13', 178, 91, 49, 38, 1.81, [{ name: 'Serie A', count: 1 }, { name: 'Supercoppa Italiana', count: 1 }], 'Dismissed mid-season.'),
  stint('allegri-juve-1', 'allegri', 'juve', '2014-07-16', '2019-06-30', 271, 191, 43, 37, 2.27, [{ name: 'Serie A', count: 5 }, { name: 'Coppa Italia', count: 4}, { name: 'Supercoppa Italiana', count: 2 }], 'Left by mutual agreement.'),
  stint('allegri-juve-2', 'allegri', 'juve', '2021-05-28', '2024-05-17', 149, 80, 34, 35, 1.84, [{ name: 'Coppa Italia', count: 1 }], 'Dismissed after the Coppa Italia final.'),
  stint('allegri-milan-2', 'allegri', 'milan', '2025-07-01', '2026-05-25', 42, 22, 10, 10, 1.81, [], '"It is now time for change and a comprehensive reorganization of football operations" - was let go my Milan.'),
];

export const rumors: Rumor[] = [
  { id: 'allegri-napoli', managerId: 'allegri', toClubId: 'napoli', addedAt: '2026-05-29', source: 'Curated press watch', note: 'Linked with a possible Napoli return after leaving Milan.', status: 'active' },
  { id: 'gattuso-lazio', managerId: 'gattuso', toClubId: 'lazio', addedAt: '2026-05-29', source: 'Curated press watch', note: 'Mentioned among Lazio options.', status: 'active' },
  { id: 'sarri-atalanta', managerId: 'sarri', toClubId: 'atalanta', addedAt: '2026-05-29', source: 'Curated press watch', note: 'Mentioned as an option to replace Conte.', status: 'active' },

];

export const meta: Meta = {
  lastUpdatedAt: '2026-05-28T20:20:00+02:00',
};

function stint(
  id: string,
  managerId: string,
  clubId: string,
  startDate: string,
  endDate: string | null,
  matches: number,
  wins: number,
  draws: number,
  losses: number,
  ppg: number,
  trophies: Stint['trophies'],
  departureReason: string,
  externalClubName?: string,
): Stint {
  return { id, managerId, clubId, externalClubName, startDate, endDate, matches, wins, draws, losses, ppg, trophies, departureReason };
}
