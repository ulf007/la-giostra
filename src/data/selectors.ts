import { clubs, managers, meta, rumors, stints } from './seed';

export function getAppData() {
  return { managers, clubs, stints, rumors, meta };
}

export function getManagerBySlug(slug: string) {
  return managers.find((manager) => manager.slug === slug);
}

export function getClub(id: string) {
  return clubs.find((club) => club.id === id);
}

export function getManagerStints(managerId: string) {
  return stints.filter((stint) => stint.managerId === managerId);
}

export function getCurrentStint(managerId: string) {
  return stints.find((stint) => stint.managerId === managerId && stint.endDate === null);
}
