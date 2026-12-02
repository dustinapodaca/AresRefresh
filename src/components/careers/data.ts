import type { Mark } from '../home/DocRail';

// Careers content. Source: docs/careers-content.md; wording changes are logged in
// docs/copy-changes.md.

export const CAREER_MARKS: readonly Mark[] = [
  { id: 'roles', n: '01', label: 'Roles' },
  { id: 'why', n: '02', label: 'Why people stay' },
  { id: 'apply', n: '03', label: 'Apply' },
];

export const CAREERS_EMAIL = 'careers@aressecurity.co';
export const INDEED_REVIEWS = 'https://www.indeed.com/cmp/Ares-Security-1/reviews';

export const applyHref = (role?: string) =>
  `mailto:${CAREERS_EMAIL}${role ? `?subject=${encodeURIComponent(`Application: ${role}`)}` : ''}`;

export type Role = { title: string; line: string; where: string };

export const ROLES: Role[] = [
  {
    title: 'Armed Security Officer',
    line: 'Licensed armed posts at commercial and public-sector sites. Range training provided for licensing.',
    where: 'Across Colorado',
  },
  {
    title: 'Unarmed Security Officer',
    line: 'Posted coverage at building entries, gates, and retail, industrial, and institutional sites. A customer-facing role.',
    where: 'Across Colorado',
  },
  {
    // Renamed from "TS Cleared Security Escort" (copy audit, owner 2026-10-10). The requirement line
    // read "Requires an active TS clearance." until 2026-12-01 (owner): no clearance level on the
    // public site. Not "or be able to obtain": Ares has no facility clearance and can't sponsor one.
    title: 'Restricted-Area Escort',
    line: 'Escort and access control inside restricted areas on military installations. Requires an active security clearance.',
    where: 'Denver',
  },
];

export const REASONS: { name: string; line: string }[] = [
  { name: 'A real voice on site', line: 'Officers brief leadership directly, and a concern about a post is heard the same day.' },
  { name: 'Schedules you can plan around', line: 'Shifts are posted far enough ahead to plan a life around, with no endless doubles.' },
  { name: 'Veterans welcome', line: 'Our supervisors include veterans, and our NRA firearms instructor is a veteran. Veterans are encouraged to apply.' },
  // Was "Paid training and renewals" (owner, 2026-10-19: neither is promised).
  { name: 'Trained in-house', line: 'We’re an approved armed and unarmed training provider in Colorado Springs, Denver, and Pueblo, so new officers train with us for the license their post requires.' },
];
