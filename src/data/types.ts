export type Manager = {
  id: string;
  name: string;
  slug: string;
  dob: string;
  nationality: string;
  portrait: string;
  current_status: 'unemployed' | 'meme_club' | 'external_club';
  current_external_club?: string;
};

export type Club = {
  id: string;
  name: string;
  slug: string;
  crest: string;
  primaryColor: string;
};

export type Trophy = {
  name: string;
  count: number;
};

export type Stint = {
  id: string;
  managerId: string;
  clubId: string;
  externalClubName?: string;
  startDate: string;
  endDate: string | null;
  matches: number;
  wins: number;
  draws: number;
  losses: number;
  ppg: number;
  trophies: Trophy[];
  departureReason: string;
  notes?: string;
};

export type Rumor = {
  id: string;
  managerId: string;
  toClubId: string;
  addedAt: string;
  source: string;
  note: string;
  status: 'active' | 'confirmed' | 'dismissed';
};

export type Meta = {
  lastUpdatedAt: string;
};
