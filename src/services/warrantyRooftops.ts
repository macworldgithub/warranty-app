import type { Site, User } from '../types';

export function assignedWarrantySiteIds(user: User | null): string[] {
  return Array.isArray(user?.authorizedSiteIds)
    ? user.authorizedSiteIds
    : user?.defaultSiteId ? [user.defaultSiteId] : [];
}

export function availableWarrantySites(sites: Site[], user: User | null): Site[] {
  const assigned = assignedWarrantySiteIds(user);
  return sites.filter(site => site.isActive !== false && (user?.role === 'ADMIN' || assigned.includes(site.id)));
}
