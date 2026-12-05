// City job pages (/careers/<city>): recruiting by city, beside the city service pages
// (docs/market-concepts.md, 2026-10-08). Roles come from the Careers roles list.
import type { Faq } from './roles';

// The state answer, the same on every city page (from the licensing article).
const STATE_Q: Faq = {
  q: 'Is there a Colorado state security license?',
  a: 'No. Colorado has no statewide license for security officers. Cities license them, so the license you need is the one for the city where your post is.',
};

export type CityJobs = {
  slug: 'colorado-springs' | 'denver' | 'pueblo';
  city: string;
  title: string;
  lead: string;
  licensing: string;
  /** Questions for officers (owner, 2026-12-05), in line with the licensing article; FAQPage on the page. */
  faq: Faq[];
};

export const CITY_JOBS: CityJobs[] = [
  {
    slug: 'colorado-springs',
    city: 'Colorado Springs',
    title: 'Security jobs in Colorado Springs.',
    lead: 'Armed and unarmed security officer jobs with the company headquartered here since 2021, with training for your city license and schedules you can plan a life around.',
    licensing: 'Colorado Springs licenses security officers. Ares is an approved armed and unarmed training provider in the city, so we train new officers for the licensing their post requires.',
    faq: [
      {
        q: 'Do I need a license to work security in Colorado Springs?',
        a: 'Yes. Colorado Springs requires a Private Security Officer license before you stand a post, renewed every year. It takes a background check, a certificate from a security officer training program, and a request for issuance from the agency you work for. Carrying a firearm takes a firearm endorsement. Ares is an approved armed and unarmed training provider in the city, so we train new officers for the license.',
      },
      STATE_Q,
    ],
  },
  {
    slug: 'denver',
    city: 'Denver',
    title: 'Security jobs in Denver.',
    lead: 'Armed and unarmed security officer jobs across the Denver metro area, with training for your city license and schedules you can plan a life around.',
    licensing: 'Denver licenses security officers. Ares is an eligible armed and unarmed training provider in Denver, so we train new officers for the licensing their post requires.',
    faq: [
      {
        q: 'Do I need a license to work security in Denver?',
        a: 'Yes. Denver requires an individual security guard license before your first shift. It takes a letter of hire from a licensed employer, a 16-hour course from an eligible training provider, an FBI background check, and a certificate of fitness. An armed post adds a firearm endorsement, renewed every year. Ares is an eligible armed and unarmed training provider in Denver, so we train new officers for the license.',
      },
      STATE_Q,
    ],
  },
  {
    slug: 'pueblo',
    city: 'Pueblo',
    title: 'Security jobs in Pueblo.',
    lead: 'Armed and unarmed security officer jobs in Pueblo, with training for your city license and schedules you can plan a life around.',
    licensing: 'Pueblo licenses security officers through the Pueblo Police Department. Ares is an approved armed and unarmed training provider there, so we train new officers for the certificates their post requires.',
    faq: [
      {
        q: 'Do I need a license to work security in Pueblo?',
        a: 'Yes. The Pueblo Police Department licenses security guards, with separate unarmed and armed licenses. An unarmed license takes a basic security guard training certificate from an approved training company, two reference letters from local residents, fingerprints, and a records check; an armed license adds a firearms training certificate. Licenses expire on December 31 each year. Ares is an approved armed and unarmed training provider in Pueblo.',
      },
      STATE_Q,
    ],
  },
];

export const cityJobsBySlug = (slug?: string) => CITY_JOBS.find((c) => c.slug === slug);
