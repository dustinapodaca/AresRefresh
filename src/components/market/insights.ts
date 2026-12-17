// Insights (/insights): plain buyer-education articles (docs/market-concepts.md,
// 2026-10-08). Written from facts already on the site and general, checkable practice.
// No invented statistics, clients, or response times. Drafts for the owner to review.

import type { Faq } from './roles';

export type Block =
  | { p: string }
  | { list: string[] }
  | { h: string }
  | { doc: DocLink }
  /** An interactive tool inside the article (2026-11-29): the escort staffing planner. */
  | { tool: 'escort-planner' }
  /** A table of facts (2026-12-07): a caption, column heads, and rows of plain text. The first
   *  column reads as the row's name. Search and AI answers lift tables whole, so use one only where
   *  the comparison is the point (the data center article's evidence map and retention floors). */
  | { table: { caption: string; head: string[]; rows: string[][] } };

/** A downloadable document shown in the article as a preview image (2026-11-19): a sample the
 *  reader can open, such as the escort post order in public/files. */
export type DocLink = {
  href: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  /** The link's words, e.g. "Download the sample post order". */
  label: string;
  /** Mono caption under the preview: what it is, pages, format, size. */
  meta: string;
};

/** The sample escort post order (2026-11-19), built in the Ares Proposals design. */
const SAMPLE_POST_ORDER: DocLink = {
  href: '/files/Ares-Security-Sample-Escort-Post-Order.pdf',
  image: '/images/insights/sample-post-order-preview.webp',
  width: 1472,
  height: 963,
  alt: 'The cover and the On Shift page of the Ares sample post order for a contractor escort post',
  label: 'Download the sample post order (PDF)',
  meta: 'Contractor escort post order · 4 pages · PDF',
};

/** The four topics, in the order the index offers them (2026-11-19: "Federal & teaming" split
 *  out for the prime, escort, and GSA articles, so federal buyers and primes find theirs). */
export const CATEGORIES = ['Buying security', 'Operations', 'Federal & teaming', 'Licensing'] as const;
export type InsightCategory = (typeof CATEGORIES)[number];

export type Insight = {
  slug: string;
  title: string;
  category: InsightCategory;
  /** ISO date and its display form. */
  date: string;
  dateLabel: string;
  /** The last real content change, when there has been one after publishing (2026-10-26):
   *  shown beside the date and sent as the Article's dateModified, so refreshes read as fresh. */
  updated?: string;
  updatedLabel?: string;
  summary: string;
  /** The short answer (owner, 2026-12-05; 40 to 60 words): the article's question answered in one
   *  paragraph, set under the headline as the lead, before the plate and "On this page". Search and AI
   *  answers lift it whole. Empty until the owner supplies the text; an empty one renders nothing. */
  shortAnswer?: string;
  body: Block[];
  /** Questions under the article, with FAQPage structured data (2026-10-26). Answers repeat
   *  facts from the body or its sources only. */
  faq?: Faq[];
  /** Primary sources the article relies on, listed under it (2026-10-26). */
  sources?: { label: string; url: string }[];
  related: { label: string; to: string }[];
  /** The service the article's quote button picks on the form (2026-11-29). */
  service?: string;
};

// The refresh that added questions, sources, and related articles to every insight.
const U = { updated: '2026-10-26', updatedLabel: 'October 26, 2026' };
// The refresh of the five shortest or least-clicked articles (owner, 2026-11-19).
const U2 = { updated: '2026-11-19', updatedLabel: 'November 19, 2026' };
// The refresh from the buyer-demand research (owner, 2026-11-29): Search Console and Bing queries,
// Copilot citations, and the questions buyers ask. Set to the deploy date, with the switching
// article's date, when it goes live.
const U3 = { updated: '2026-11-29', updatedLabel: 'November 29, 2026' };
// The restricted-areas pass (owner, 2026-11-30): the military escorts article reframed around restricted
// areas, and the construction, access control, and primes articles brought in line with what Ares does.
// Set to the deploy date when it goes live.
const U4 = { updated: '2026-11-30', updatedLabel: 'November 30, 2026' };
// The search-terms pass (owner, 2026-12-01): escorted access and the guard card, from Search Console.
const U5 = { updated: '2026-12-01', updatedLabel: 'December 1, 2026' };
const U6 = { updated: '2026-12-04', updatedLabel: 'December 4, 2026' };
// Aurora and Lakewood (owner, 2026-12-17): the licensing article's other cities, from each City's own pages.
const U7 = { updated: '2026-12-17', updatedLabel: 'December 17, 2026' };

// Primary sources, shared across articles.
const SRC = {
  sam: { label: 'SAM.gov entity registrations', url: 'https://sam.gov' },
  elibrary: { label: 'GSA eLibrary', url: 'https://www.gsaelibrary.gsa.gov/' },
  sin561612: { label: 'SIN 561612, Protective Service Occupations (GSA eLibrary)', url: 'https://www.gsaelibrary.gsa.gov/ElibMain/sinDetails.do?executeQuery=YES&scheduleNumber=MAS&flag=&filter=&specialItemNumber=561612' },
  gsaAdvantage: { label: 'GSA Advantage', url: 'https://www.gsaadvantage.gov/' },
  far84: { label: 'FAR subpart 8.4, Federal Supply Schedules (Acquisition.gov)', url: 'https://www.acquisition.gov/far/subpart-8.4' },
  // GSA has already found schedule prices fair and reasonable; agencies may still ask for discounts.
  far8404: { label: 'FAR 8.404, Use of Federal Supply Schedules (Acquisition.gov)', url: 'https://www.acquisition.gov/far/8.404' },
  wageDeterminations: { label: 'Service Contract Act wage determinations (SAM.gov)', url: 'https://sam.gov/content/wage-determinations' },
  coWage: { label: '2026 COMPS Order poster: Colorado minimum wage (CDLE)', url: 'https://cdle.colorado.gov/sites/cdle/files/2026_comps_order_poster_english_%5Baccessible%5D.pdf' },
  blsState: { label: 'May 2025 state occupational employment and wage estimates (BLS)', url: 'https://www.bls.gov/oes/2025/may/oessrcst.htm' },
  // 2027 rates announced in August 2026 (CDLE for the state, the City and County of Denver for Denver);
  // Denver Labor's own page did not list 2027 yet on 2026-11-19. Swap for the official pages when posted.
  coWage2027: { label: 'Colorado minimum wage to rise to $15.71 in 2027 (ColoradoBiz)', url: 'https://coloradobiz.com/colorado-minimum-wage-rise-15-71-2027/' },
  denverWage2027: { label: 'Denver minimum wage rising to $19.84 in 2027 (Denver Gazette)', url: 'https://www.denvergazette.com/?p=572677' },
  gsaScls: { label: 'Service Contract Labor Standards and GSA Schedule Orders (GSA)', url: 'https://www.gsa.gov/system/files/Service_Contract_Labor_Standards_and_GSA_Schedule_Orders.pdf' },
  denverWage: { label: 'Denver citywide minimum wage (Denver Labor)', url: 'https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Auditors-Office/Denver-Labor/Citywide-Minimum-Wage' },
  denverGuards: { label: 'Denver security guard licensing FAQ (City and County of Denver)', url: 'https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Business-Licensing/Business-licenses/Security-services/Frequently-asked-questions-security-guards' },
  denverSecurity: { label: 'Denver security services licenses (City and County of Denver)', url: 'https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Business-Licensing/Business-licenses/Security-services' },
  cosAgency: { label: 'Contract Security Agency License (City of Colorado Springs)', url: 'https://coloradosprings.gov/node/47636' },
  // The current code (2026-12-17 fact-check): the guard license renamed, discharge notice within 24 hours.
  cosOrd2653: { label: 'Ordinance 26-53, City Code Article 3 (City of Colorado Springs, effective October 5, 2026)', url: 'https://coloradosprings.gov/system/files/2026-10/Signed%20Ordinance%2026-53%20%28Article%203%20-%20Sales%20of%20Goods%20and%20Services%29.pdf' },
  puebloGuard: { label: 'Security guard license application (Pueblo Police Department)', url: 'https://www.pueblo.us/DocumentCenter/View/29092/Security-Guard--Hack-License-Application' },
  // Checked 2026-11-29: the employer's insurance minimums ($1,000,000 general liability per occurrence,
  // $100,000 employer's liability, $100,000 workers' compensation) and fees ($100 for 1 to 24 guards in
  // Denver, $200 for 25 or more; the same again as the license fee), annual.
  denverEmployer: { label: 'New private security employer application (City and County of Denver)', url: 'https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Business-Licensing/Business-licenses/Security-services/Private-security-employer/New' },
};

const D = { date: '2026-10-08', dateLabel: 'October 8, 2026' };

/** The data center evidence checklist and visitor and escort log (2026-12-07), built in the Ares
 *  Proposals design: page 1 maps each officer task to its record and the control it supports, page 2
 *  is a blank log a site can print or copy. Ungated: the article's tables carry the same facts. */
const DATA_CENTER_KIT: DocLink = {
  href: '/files/Ares-Security-Data-Center-Evidence-Checklist-and-Escort-Log.pdf',
  image: '/images/insights/data-center-kit-preview.webp',
  width: 1472,
  height: 607,
  alt: 'The two pages of the Ares data center kit: the physical access evidence checklist and a blank visitor and escort log',
  label: 'Download the evidence checklist and visitor and escort log (PDF)',
  meta: 'Evidence checklist and visitor and escort log · 2 pages · PDF',
};

export const INSIGHTS: Insight[] = [
  {
    // Fourteenth article (owner, 2026-12-17): the armed buyer's guide. Search Console's largest group of
    // buyer searches we rank weakly for is armed security (about 700 impressions a month at 39 to 60:
    // "armed security guards denver", "armed security guards colorado", "construction site armed
    // security"; the data center article draws "data center armed security"). The armed-or-unarmed
    // article helps a reader decide; this one is for the reader who has decided. Facts and their checks
    // (2026-12-17): Denver's firearm endorsement from the City's guard licensing FAQ; Denver Revised
    // Municipal Code Sec. 38-118 (open and concealed carry, exceptions (c)(3) acting with valid
    // authorization from the city, (d) permit holders "including ... a firearms endorsement on a
    // person's security guard license") and Sec. 38-131(c)(3) (city buildings: a city-licensed security
    // guard with a firearms endorsement, on duty), read on Municode; Colorado Springs and Pueblo as in the
    // armed-or-unarmed and licensing articles; Alamosa's permit rule as on its city page; Aurora and
    // Lakewood have no security license (their City pages and codes, as on the Service Areas page). SB24-131
    // (signed act; in force July 1, 2024): C.R.S. 18-12-105.3 government buildings, 18-12-105.5 schools,
    // child care centers, and colleges, 1-13-724 polling places, with the security personnel exemptions
    // quoted in the body. SB21-256 (signed June 19, 2021) lets local governments regulate firearms more
    // strictly. C.R.S. 18-1-704 and 18-1-705 (2025 code, on Justia) for force. Insurance: brokers' notes
    // that general liability often excludes assault and battery and may need a firearms endorsement; the
    // article states no Ares coverage. Not legal advice, said once.
    slug: 'hiring-armed-security-colorado',
    service: 'armed-security-officers',
    title: 'Armed security guards in Colorado: what to require before they carry.',
    category: 'Buying security',
    date: '2026-12-17',
    dateLabel: 'December 17, 2026',
    summary: 'What each Colorado city requires of an armed security officer, where armed officers may and may not carry, what the law lets them do, and the insurance, post orders, and questions to settle before an armed post starts.',
    shortAnswer: 'Before an armed officer stands a post in Colorado, check four things: the firearm license or endorsement the city requires, each officer’s current qualification, insurance that covers firearms and assault and battery claims, and written post orders on weapons and force. Denver, Colorado Springs, Pueblo, and Alamosa license armed officers; Aurora and Lakewood do not.',
    body: [
      { p: 'This guide is for a site that has already decided it needs armed officers. If you are still deciding, start with what the officer may have to stop; our guide to armed or unarmed security covers that. What follows is what to require once the answer is armed.' },
      { h: 'What each Colorado city requires of armed officers' },
      { p: 'Colorado has no statewide security license, so the rules for an armed officer come from the city where the post is. Four cities we staff license armed officers themselves. In the rest, no city rule sets a firearms standard, so the contract, the site, and the insurer have to.' },
      { table: {
        caption: 'What an armed security officer needs, city by city, in the cities Ares staffs.',
        head: ['City', 'What an armed officer needs', 'Renewal'],
        rows: [
          ['Denver', 'A firearm endorsement on the officer’s Denver security guard license: at least five hours of classroom instruction and three hours of live fire from a POST- or NRA-certified instructor, a range score of at least 80% within the last six months, and a letter from the employer showing a legitimate need to carry', 'Every year'],
          ['Colorado Springs', 'A firearm endorsement on the officer’s Private Security Guard license (the City renamed it from Private Security Officer on October 5, 2026): a 16-hour firearm safety and familiarization course from an NRA- or POST-certified instructor, with a qualifying score within the six months before each new or renewed endorsement. Concealed carry takes a concealed firearm endorsement and a Colorado concealed handgun permit, and any discharge must be reported within 24 hours', 'With the license, every year'],
          ['Pueblo', 'An armed license from the Pueblo Police Department, which adds a firearms training certificate to the basic security guard training', 'Expires December 31'],
          ['Alamosa', 'A city license for each officer; for each armed officer, a Colorado concealed handgun permit, or documented firearms training and a background check that meet the state permit standards, shown to the Chief of Police', 'With the city license, each calendar year'],
          ['Aurora, Lakewood, Fort Collins', 'No city security license, so no city firearms standard; the contract, the site, and the insurer set it', 'Set by the contract'],
          ['Grand Junction, Glenwood Springs, Montrose, Durango, Trinidad', 'No city security license, so no city firearms standard; the contract, the site, and the insurer set it', 'Set by the contract'],
        ],
      } },
      { p: 'Where a city has no standard, write one into the contract: the qualification course, how often officers requalify, the passing score, and who keeps the records. Ask to see the records before the first armed shift.' },
      { h: 'Where armed officers can and cannot carry' },
      { p: 'Colorado law bars carrying a firearm in certain sensitive places, in some of them even with a concealed handgun permit. SB24-131, in force since July 1, 2024, added government buildings and widened the rules for schools and colleges; the polling place rule dates from 2022. Each rule has an exception for security, but only for security working for the place itself:' },
      { list: [
        'Government buildings: the state legislature’s buildings, the chambers and elected officials’ offices of a local government, and courthouses. Security personnel employed or retained by the entity that controls or operates the place are exempt (C.R.S. 18-12-105.3).',
        'Schools, licensed child care centers, and colleges and universities. Security personnel employed or retained by a licensed child care center, college, or university are exempt while on duty (C.R.S. 18-12-105.5). At a public K-12 school, only a school security officer employed or retained by contract by the school district or charter school may carry, and only concealed, with a concealed handgun permit, while on duty (C.R.S. 18-12-214).',
        'Polling places, and within 100 feet of polling places, drop boxes, and central count facilities during an election, where open carry is barred. A uniformed guard of a contract security agency, working under a contract with the owner or controller of the facility, is exempt (C.R.S. 1-13-724, enacted in 2022 and amended by SB24-131).',
      ] },
      { p: 'So an armed officer hired by the court, the college, or the building’s operator may carry there on duty, and at a public school only a permit holder retained by the district or charter school, carrying concealed. An armed officer posted at a business next door may not walk in armed. If your site is one of these, the security contract should run between the security company and the entity that controls the place.' },
      { p: 'Cities and counties may also set stricter rules than the state since 2021 (SB21-256), and Denver does. Denver’s code bans carrying a weapon openly or concealed, with exceptions that include acting with the city’s authorization and, for concealed carry, a permit holder carrying lawfully, including under a firearms endorsement on a security guard license (Sec. 38-118). Its ban on firearms in city-owned and leased buildings names a city-licensed security guard with a firearms endorsement, on duty, as an exception (Sec. 38-131). In Denver, an armed officer needs the endorsement to carry on duty, and to carry concealed also needs a Colorado concealed handgun permit. Check the local code wherever your site is, and remember that a property owner can bar firearms on their own property.' },
      { h: 'What an armed officer may do' },
      { p: 'Colorado’s use-of-force law gives a private security officer no special powers. The same rules apply to everyone: physical force to defend a person from unlawful force, and deadly force only when a lesser degree of force is not enough and the officer reasonably believes it is needed, for example against an imminent threat of death or great bodily injury (C.R.S. 18-1-704). Force against a trespasser has to be reasonable, and deadly force is allowed only in defense of a person or to stop an attempted first-degree arson (C.R.S. 18-1-705). Protecting property alone, such as stopping a theft or a trespass, never justifies deadly force; the one exception tied to property is stopping a trespasser’s attempted first-degree arson.' },
      { p: 'An armed officer is there to protect people, not to recover merchandise. The post orders should say when the officer steps in, when the officer watches, reports, and calls police, and what the officer does after any use of force. This is a plain summary of the statutes, not legal advice; have your counsel review the use-of-force policy for your site.' },
      { h: 'Insurance for an armed post' },
      { p: 'Ask for a certificate of insurance before the first shift, and do not stop at the general liability limit. Many general liability policies for security companies exclude assault and battery claims, and some cover armed officers only with a firearms endorsement. Either gap can leave a claim from an armed post uncovered.' },
      { list: [
        'Ask the company to confirm in writing that its policy covers armed officers and does not exclude assault and battery, or that a separate policy covers it.',
        'Ask to be named as an additional insured where your contract requires it, and for the limits per occurrence and in total.',
        'Compare the limits with what your lease, lender, or contract requires, and with the city’s own minimum where there is one. Denver, Colorado Springs, and Alamosa set minimums for licensed security companies, and Alamosa’s must include assault and battery coverage; our licensing guide lists Denver’s and Colorado Springs’.',
        'Ask what makes coverage lapse. Insurers can exclude claims involving an officer whose license, endorsement, or qualification had expired.',
      ] },
      { h: 'What to put in the contract and the post orders' },
      { p: 'An armed post needs more written down than an unarmed one. Settle these before the first shift:' },
      { list: [
        'What the officer carries: the firearm, the ammunition, the holster and its retention level, and any less-lethal tools.',
        'How it is carried: openly in uniform or concealed, and whether the firearm ever leaves the officer, with where it is stored if it does.',
        'Qualification: the course, how often officers requalify, the passing score, and who keeps the records you can ask to see.',
        'Use of force: the company’s written policy, de-escalation first, and when the officer calls police.',
        'Reporting: how soon you hear about any draw, discharge, or use of force, and what the written report covers.',
        'Lapses: an officer whose license, endorsement, or qualification expires comes off the armed post until it is renewed.',
        'Relief: every officer who covers the post, including relief for call-outs and vacations, meets the same armed standard.',
      ] },
      { h: 'Questions to ask an armed security company' },
      { list: [
        'Which license do you hold in the city where my site is, and may I see it in the city’s record?',
        'Does every armed officer you would post hold the city’s firearm endorsement or armed license, and when does each expire?',
        'Who qualifies your officers, how often, and to what score? May I see the records?',
        'Does your insurance cover armed officers and assault and battery claims? Please confirm in writing.',
        'What is your use-of-force policy, and who trained the officers on it?',
        'Who covers the post when an armed officer calls out, and is that officer qualified to the same standard?',
        'Will you walk the site before anything is signed?',
      ] },
      { h: 'How Ares staffs armed posts' },
      { p: 'Ares is licensed and bonded for armed and unarmed security in Denver, Colorado Springs, and Pueblo, and is an approved training provider for armed and unarmed officers in all three cities. Our NRA-certified firearms instructor, a veteran, qualifies every armed officer before the first shift. A member of our leadership walks each site before anything is signed, writes the post orders with you, and trains each officer on the post, and on-call scheduling stands behind every armed post. Ask for our licenses and certificate of insurance with your quote.' },
    ],
    faq: [
      { q: 'Do armed security guards need a license in Colorado?', a: 'Not from the state: Colorado has no statewide security license. Cities set the rules. Denver and Colorado Springs require a firearm endorsement on the officer’s city security license, Pueblo issues a separate armed license, and Alamosa requires a city license for each officer and, for an armed officer, a Colorado concealed handgun permit or equivalent documented training and background check. Aurora, Lakewood, Fort Collins, and many other cities have no security license, so the contract sets the standard.' },
      { q: 'Can an armed security guard carry a gun in Denver?', a: 'Yes, with the city’s firearm endorsement on the officer’s Denver security guard license, and, to carry concealed, a Colorado concealed handgun permit as well. Denver’s code bans carrying a weapon openly or concealed outside listed exceptions, which include acting with the city’s authorization and, for concealed carry, a permit holder carrying under a firearms endorsement on a security guard license. Denver’s ban on firearms in city-owned and leased buildings also exempts a city-licensed security guard with a firearms endorsement, on duty.' },
      { q: 'Can armed security guards carry in schools or government buildings in Colorado?', a: 'Only if the place itself employs or retains them. Since July 1, 2024, Colorado has barred carrying firearms in government buildings such as courthouses, and in schools, child care centers, and colleges, with exceptions for security personnel working for the place itself. At a public K-12 school the officer must be retained by the school district or charter school, hold a concealed handgun permit, and carry concealed. Open carry at polling places has been barred since 2022, except for a uniformed contract guard working for the facility’s owner.' },
      { q: 'Can a security guard use deadly force to protect property in Colorado?', a: 'Not to protect property alone. Colorado law allows deadly force only in defense of a person, for example against an imminent threat of death or great bodily injury, or to stop an attempted first-degree arson, and only when a lesser degree of force is not enough. Security officers have no special powers under that law.' },
      { q: 'What insurance should an armed security company have?', a: 'General liability that covers armed officers and does not exclude assault and battery claims, or a separate policy that covers them, plus workers’ compensation and auto. Ask for a certificate of insurance and written confirmation of the armed and assault and battery coverage, and compare the limits with your contract and the city’s minimum.' },
      { q: 'Do armed security guards need a concealed carry permit in Colorado?', a: 'Only to carry concealed, as a rule. Colorado requires a permit to carry a concealed handgun; open carry needs no state permit, though Denver bans it outside its exceptions. Where a city issues an armed endorsement or license, an officer can carry openly under it. Alamosa requires every armed officer to hold a concealed handgun permit or show the Chief of Police equivalent training and a background check, and Colorado Springs requires a concealed firearm endorsement and a Colorado concealed handgun permit to carry concealed on duty.' },
    ],
    sources: [
      SRC.denverGuards,
      { label: 'Revised Municipal Code, Chapter 38, Secs. 38-118 and 38-131 (City and County of Denver, Municode)', url: 'https://library.municode.com/co/denver/codes/code_of_ordinances?nodeId=TITIIREMUCO_CH38OFMIPR_ARTIVOFAGPUORSA_DIV2WEOF_S38-117UNPODAWE' },
      SRC.cosAgency,
      SRC.cosOrd2653,
      SRC.puebloGuard,
      { label: 'SB24-131, Prohibiting Carrying Firearms in Sensitive Spaces, signed act (Colorado General Assembly)', url: 'https://content.leg.colorado.gov/sites/default/files/2024a_131_signed.pdf' },
      { label: 'SB21-256, Local Regulation of Firearms (Colorado General Assembly)', url: 'https://leg.colorado.gov/bills/sb21-256' },
      { label: 'HB22-1086, Vote Without Fear Act (Colorado General Assembly)', url: 'https://leg.colorado.gov/bills/hb22-1086' },
      { label: 'C.R.S. 18-12-214, Authority granted by permit (Colorado Public Law)', url: 'https://colorado.public.law/statutes/crs_18-12-214' },
      { label: 'City Code Chapter 10, Article VII, Security Services (City of Alamosa, Municode)', url: 'https://library.municode.com/co/alamosa/codes/code_of_ordinances?nodeId=PTIICOOR_CH10LIBURE_ARTVIISESE' },
      { label: 'C.R.S. 18-1-704, Use of physical force in defense of a person (Justia)', url: 'https://law.justia.com/codes/colorado/title-18/article-1/part-7/section-18-1-704/' },
      { label: 'C.R.S. 18-1-705, Use of physical force in defense of premises (Justia)', url: 'https://law.justia.com/codes/colorado/title-18/article-1/part-7/section-18-1-705/' },
      { label: 'Why assault and battery coverage is critical for security guard companies (Leavitt Group)', url: 'https://www.leavitt.com/northwest/blog/why-assault-and-battery-coverage-is-critical-for-security-guard-companies' },
    ],
    related: [
      { label: 'Armed Security Officers', to: '/services/armed-security-officers' },
      { label: 'Armed or unarmed security: how to decide', to: '/insights/armed-or-unarmed-security' },
      { label: 'Security guard licensing in Colorado: what each city requires', to: '/insights/colorado-security-licensing' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
      { label: 'Service areas across Colorado', to: '/locations' },
    ],
  },
  {
    // Thirteenth article (owner, 2026-12-06; dated for its deploy, 2026-12-07): data center security
    // officers, from the deep research in reports/Data center security officers.md. The angle no other
    // page takes: no audit framework requires officers, but every one samples the records they keep,
    // so each officer task is mapped to its record and the control it supports. Facts and their checks:
    // PCI DSS v4.0.1 Requirement 9 (9.2.1.1, 9.3.1.1, 9.3.2 to 9.3.4, 9.4.3, 9.4.4, 9.4.6, 9.4.7; "at
    // least three months"; data centers named as sensitive areas; the "guard desk" example) read in the
    // standard; NIST SP 800-53 Rev. 5 PE-2, PE-3 ("guards" one option), PE-3(3) in no baseline, PE-6,
    // PE-8, PE-16, MP-6 from NIST's OSCAL catalog and baselines; FedRAMP's 2026 rules set no values for
    // the PE controls; CJIS v6.1 from the FBI's companion document (escort in all physically secure
    // locations, quarterly log review, visitor records one year); NERC CIP-006-6, in force in 2026 (FERC
    // Order No. 919 approved CIP-006-7.1 to take effect from 2028), R2 escort and logging, 90 days; HIPAA
    // 164.310 on eCFR; SOC 2 CC6.4 and CC6.5 through audit-firm reproductions (AICPA's PDF sits behind
    // a download wall; CC7.2's wording unchecked, so not cited); ISO/IEC 27001:2022 Annex A 7 paraphrased
    // (paywalled), its 2013 certificates expired after 31 October 2025. Operator practice is quoted from
    // Microsoft, AWS, and Google's own pages; the six layers are our synthesis, not any operator's list;
    // no escort ratio is given (none is published). Colorado: CPR, the Colorado Sun, Axios, and Colorado
    // Politics, dated; framed neutrally (no side taken on moratoriums). Ares facts as elsewhere on the
    // site; Ares has no data center clients and nothing here implies any (owner); the base stays unnamed.
    slug: 'data-center-security-officers',
    service: 'access-control',
    title: 'Data center security officers: what they do, and the records auditors check.',
    category: 'Operations',
    date: '2026-12-07',
    dateLabel: 'December 7, 2026',
    summary: 'What security officers do at a data center, from the gate to the cage, and the records SOC 2, ISO 27001, PCI DSS, and NIST auditors check. With retention floors, staffing math, construction-phase security, and Colorado licensing.',
    shortAnswer: 'Data center security officers control who and what enters the facility. They check ID against approved tickets, escort visitors and vendors, issue and recover badges, answer door alarms, patrol, and log deliveries and media. No major audit framework requires officers, but SOC 2, ISO 27001, PCI DSS, and NIST all test the records officers keep.',
    body: [
      { p: 'A data center is built in layers, from the fence line to the cage, and every layer has a point where a person, a vehicle, or a box is accepted or turned away. Most of a security officer’s work happens at those points, and most of what an auditor later asks to see is the record the officer left there. This guide covers what officers do at each layer, what the audit frameworks require, the records auditors sample, staffing a post around the clock, security during construction, and what applies in Colorado.' },
      { h: 'What does a data center security officer do?' },
      { list: [
        'Controls the gate: matches each vehicle and driver to an approved ticket before it enters, one vehicle at a time.',
        'Checks government ID at the lobby or security window against the approved visit, and confirms an unfamiliar vendor’s visit with the requester through a channel the site already knows before letting them in.',
        'Issues visitor badges that look different from employee badges and expire, and collects them at exit.',
        'Escorts visitors and vendors for the whole visit, into the data hall and to the cage.',
        'Watches for tailgating at the portals, and answers door-forced and door-held alarms with the camera view.',
        'Monitors cameras, alarms, and the access control system from the security operations center (SOC).',
        'Patrols the perimeter and the building on a set route, checking fences, lighting, doors, and environmental alarms.',
        'Issues and recovers keys, and counts badges and keys at each shift change.',
        'Checks deliveries and shipments against tickets, records seal numbers, and holds anything unscheduled.',
        'Logs media and equipment leaving the floor, and witnesses destruction where the operator’s procedure gives that job to security.',
      ] },
      { h: 'How officers work at each layer, from fence line to cage' },
      { p: 'Operators describe their layers differently, but the large operators’ own public descriptions share the same shape. Microsoft describes perimeter fencing, “camera-monitored entrance gates and security guard patrols,” and a building entrance “staffed with professional security officers.” AWS says “physical access is controlled at building ingress points by professional security staff,” with alarms going to 24/7 security operations centers. Google says “guard presence is required when a shipment is received or sent.” From those, six layers and a control room:' },
      { list: [
        'Perimeter: patrols and fence, lighting, and camera checks. The record is the patrol tour and the daily activity report.',
        'Gate: each vehicle and driver matched to an approved ticket. The record is the gate log, including who was turned away.',
        'Lobby or security window: ID checked against the visit, the requester called back for unfamiliar vendors, a badge issued, and an escort assigned. The records are the visitor log and the badge log.',
        'Portal: the turnstile or two-door vestibule that admits one person at a time. Officers answer its tailgating and held-door alarms, and each one gets a written disposition.',
        'Data hall: escorts enforced and, where the site requires it, people and devices screened in and out.',
        'Cage or rack: keys issued and returned, the escort kept with the visitor, and the work observed.',
        'Security operations center: door alarms checked against live video, officers dispatched, and badges and keys counted at each shift change. It runs across every layer, and so does the shipping dock, where deliveries are checked against tickets and held if unscheduled.',
      ] },
      { p: 'The gate, the security window, and the loading dock matter most, because those are the places where something new is accepted into the building. Cameras and badge readers record what happens there. An officer decides it.' },
      { h: 'Does SOC 2 require security guards?' },
      { p: 'No. SOC 2’s physical access criterion, CC6.4, requires that the organization restrict physical access to facilities and protected information assets, such as data center facilities, backup media storage, and other sensitive locations, to authorized personnel. The organization chooses how. Officers are one way, alongside locks, badges, biometrics, and cameras. What the auditor tests is whether the control worked, and on a staffed site that evidence is largely the officers’ records: badge and visitor logs, camera reviews, and incident reports. A colocation customer cannot rely on the provider’s SOC report alone; auditors also look for the customer’s own review of it.' },
      { p: 'The other frameworks follow the same pattern, with more or less detail:' },
      { list: [
        'PCI DSS v4.0.1, Requirement 9: names data centers and server rooms as sensitive areas. Visitors must be escorted at all times, their badges must look different from employees’ and expire, and the visitor log must be kept at least three months. Its one mention of officers is an example: “a guard desk that identifies, badges, and logs visitors.”',
        'NIST SP 800-53 Rev. 5: the only control set that names guards directly. Control PE-3 lets an organization control entry with physical access control systems or devices, or guards. Its Continuous Guards enhancement, PE-3(3), is in none of NIST’s Low, Moderate, or High baselines. FedRAMP’s 2026 rules include the physical controls and require PE-3 to be assessed every year, but leave retention periods and review schedules to the organization.',
        'ISO/IEC 27001:2022: fourteen physical controls in Annex A section 7, including physical entry (7.2), physical security monitoring (7.4), working in secure areas (7.6), storage media (7.10), and secure disposal (7.14). Certificates to the 2013 edition expired after October 31, 2025.',
        'HIPAA, 45 CFR 164.310: facility access controls, including access control and validation procedures with visitor control, and device and media controls for receipt, removal, and disposal. A proposed overhaul of the Security Rule from January 2025 is not final.',
        'CJIS Security Policy v6.1, for sites holding criminal justice information: visitors escorted in all physically secure locations, physical access logs reviewed every quarter, visitor records kept one year, and role-based training for everyone with unescorted access, officers included.',
        'NERC CIP-006-6, for utilities with grid control systems: continuous escort of visitors in the physical security perimeter, a log of each visitor’s entry and exit with a point of contact, logs kept at least 90 calendar days, and “security personnel” listed as an acceptable way to control access.',
      ] },
      { h: 'The officer evidence map: task, record, and control' },
      { p: 'This is the bridge most guides skip: what the officer does, the record it leaves, and the control that record helps prove. The clause numbers are where to look, not a promise that one record satisfies a control by itself. Your auditor decides that.' },
      { table: {
        caption: 'Officer tasks, the records they produce, and the controls those records support.',
        head: ['Officer task', 'Record it leaves', 'SOC 2', 'ISO 27001:2022', 'PCI DSS v4.0.1', 'NIST 800-53'],
        rows: [
          ['Sign in visitors against an approved ticket', 'Visitor log: name, company, date, time in and out, who authorized the visit', 'CC6.4', '7.2', '9.3.4', 'PE-8'],
          ['Escort visitors for the whole visit', 'Escort assignment and sign-off', 'CC6.4', '7.6', '9.3.2', 'PE-3'],
          ['Issue expiring visitor badges, collect them at exit, count them each shift', 'Badge issue and return log, shift count', 'CC6.4', '7.2', '9.3.2, 9.3.3', 'PE-3'],
          ['Enforce the authorized access list and report exceptions', 'Exception and incident reports', 'CC6.4', '7.2', '9.3.1.1', 'PE-2, PE-6'],
          ['Answer door-forced and door-held alarms with video', 'Alarm log with what was found', 'Not named', '7.4', '9.2.1.1', 'PE-6'],
          ['Patrol the perimeter and the building', 'Patrol tour data and daily activity report', 'Not named', '7.4', 'Not named', 'PE-6'],
          ['Issue, recover, and count keys', 'Key register and key audits', 'CC6.4', '7.2', 'Not named', 'PE-3'],
          ['Check deliveries, record seals, hold unscheduled shipments', 'Receiving and shipping log, property pass', 'Not named', '7.10', '9.4.3, 9.4.4 (media)', 'PE-16'],
          ['Log media removal, and witness destruction where assigned', 'Chain-of-custody form, destruction certificate', 'CC6.5', '7.10, 7.14', '9.4.6, 9.4.7', 'MP-6'],
        ],
      } },
      { h: 'How long do the logs have to be kept?' },
      { p: 'Loose numbers are the most common mistake here: not every framework says 90 days. Officers produce the records, and the operator’s policy sets how long they are kept, above these floors:' },
      { table: {
        caption: 'Minimum retention and review for visitor and access records, by framework.',
        head: ['Framework', 'How long records are kept', 'How often they are reviewed'],
        rows: [
          ['PCI DSS v4.0.1', 'At least three months, for the visitor log and for access monitoring data', 'Not set'],
          ['NERC CIP-006-6', 'At least 90 calendar days', 'Not set'],
          ['CJIS Security Policy v6.1', 'Visitor records one year', 'Physical access logs every quarter'],
          ['NIST SP 800-53 and FedRAMP 2026', 'Set by the organization', 'Set by the organization'],
          ['SOC 2, ISO 27001, HIPAA', 'Not set', 'Not set'],
        ],
      } },
      { doc: DATA_CENTER_KIT },
      { h: 'Visitor and vendor escorts: where most failures start' },
      { p: 'The most useful lesson in data center security comes from a penetration test. Testers from NetSPI posed as a pest-control vendor, sent a spoofed email announcing the visit, and spent under $150 on logo shirts and vehicle decals. The officer at the gate let them in because the visit had been announced. NetSPI’s finding was that the site’s procedures for scheduling and confirming vendor visits were poorly defined.' },
      { p: 'So the post orders, not the officer’s instincts, have to carry the check. Before a badge is issued:' },
      { list: [
        'The visit exists as a ticket or approved request in the operator’s own system, not only in an email.',
        'The visitor’s government ID matches the name on the ticket.',
        'For a vendor the site does not know, someone confirms the visit through a phone number or channel the site already holds, not one in the request.',
        'An escort is assigned, and the visitor badge shows it, as with Microsoft’s “Escort Only” badges, which carry no access of their own.',
      ] },
      { p: 'How many visitors one escort may take is set by the operator’s policy. No operator publishes a standard number, so ask for it and write it into the post orders.' },
      { h: 'Shipping, receiving, and media' },
      { p: 'The loading dock is the second place a site accepts something new. Officers check each delivery against its ticket, record seal numbers, hold anything that was not scheduled until someone approves it, and keep the shipping and receiving log. Equipment and media leave the floor only with a property pass or a ticket, and the officer logs what left and who took it.' },
      { p: 'Media destruction is often witnessed by the operator’s own staff. Microsoft, for example, has two of its datacenter operations staff supervise media moved out of the secured space, and authorized staff accompany it until it is destroyed, using methods consistent with NIST SP 800-88. Where the operator’s procedure gives that role to security, the officer witnesses it and signs the destruction record. Where it does not, the officer still logs the media leaving the floor.' },
      { h: 'Armed or unarmed officers at data centers' },
      { p: 'Public operator pages and job postings describe unarmed officers as the usual commercial practice. Microsoft, AWS, and Google describe professional security officers without mentioning weapons, and Equinix bars firearms from its sites. Armed posts appear where a government contract, a classified workload, or the site’s threat assessment calls for them. No survey counts the split, so treat this as practice, not a statistic. In Colorado, an armed officer also needs the city’s firearm endorsement where the city licenses officers, as Denver and Colorado Springs do.' },
      { h: 'How many officers does a 24/7 post need?' },
      { p: 'One post staffed around the clock is 24 hours times 365 days, or 8,760 hours a year. At 2,080 hours for a full-time officer, that is about 4.2 officers for one post before anyone covers vacations, sick days, and training. Planning usually lands near 4.5 to 5 officers per post. A single building with a combined lobby and control room post and a roving patrol needs roughly 9 to 10 officers, plus supervision.' },
      { p: 'When you measure a security vendor, measure outcomes, not activity: whether alarms were answered within the standard you set, whether the logs are complete and accurate when sampled, how inspections went, and how often officers turn over. Patrol counts and hours alone do not show whether the post worked.' },
      { h: 'Securing a data center while it is built' },
      { p: 'A campus under construction is open in ways a finished building is not, and many campuses now build in phases, with live data halls beside active construction. Copper, cable, switchgear, and generators sit on site, and thefts of data center equipment and copper made national news in 2026. Construction-phase security usually means:' },
      { list: [
        'Every person and vehicle through staffed gates, with contractors and delivery drivers checked against the day’s list.',
        'Badges that are visible and zoned, so a trade working one area stands out in another.',
        'Copper, cable, and generators in caged or watched laydown areas, with patrols after hours.',
        'Temporary cameras that someone actually monitors.',
        'A clear line, physical and procedural, between live halls and active construction.',
        'At handover, the installed equipment checked against purchase orders, and the space swept for wireless or network devices no one approved.',
      ] },
      { h: 'Data center security in Colorado' },
      { p: 'As of December 2026, Colorado’s largest data center campuses are in metro Denver, and Colorado Springs has a smaller group of its own. The largest is QTS’s campus in Aurora, planned for at least 160 megawatts; in June 2026, one of its three buildings was finished and a second was nearly done. CoreSite finished the first phase of its DE3 campus in north Denver, about 18 megawatts, in June 2026, and Flexential was building in Parker as of August 2026.' },
      { p: 'New projects slowed in 2026. Denver paused new data center approvals until May 2027, Aurora adopted a partial pause through September 2027, and several counties and towns adopted their own. Colorado Springs City Council moved its decision on Project Taurus, a proposed 50 megawatt data center, to April 2027. Two statewide data center bills failed in 2026, so Colorado has no statewide data center law. For security, that puts the work at sites already operating or under construction. At a contested site, the gate is also where the public meets the project, so the post orders should say how officers handle demonstrators and the press.' },
      { p: 'Metal theft is a Colorado problem too. Lumen reported 99 copper theft incidents in Colorado in the first months of 2026, more than in all of 2025, and the Governor signed HB26-1101, restricting the sale of metal taken from critical infrastructure.' },
      { p: 'Colorado has no statewide security license, so licensing depends on the city where the site is. Denver requires an individual license for every officer, with 16 hours of training for a new license and an 8-hour refresher at renewal, a separate employer license for the company, and a firearm endorsement for armed officers. Colorado Springs licenses both the agency and each officer, with insurance minimums for the agency and endorsements for firearms. Some cities license no security at all. Check the city where your site is, and ask any security company for its license there.' },
      { h: 'How to evaluate a security company for a data center' },
      { list: [
        'Its license for the city where the site is, and each officer’s license and firearm endorsement where the city requires them.',
        'A certificate of insurance that meets your contract and the city’s minimums.',
        'How officers are screened, and how they are trained on your entry points and your own systems before their first shift.',
        'Post orders written with you, around your access rules and your auditor’s evidence list.',
        'Logs you can hand to an auditor: complete, dated, and kept as long as your policy requires.',
        'Who covers the post when an officer calls out, and who answers at night.',
      ] },
      { h: 'How Ares approaches a post like this' },
      { p: 'Ares is a Colorado security company, licensed and bonded for armed and unarmed security in Denver, Colorado Springs, and Pueblo. Since 2025, our officers have provided restricted-area escort and access control on a Space Force base in Colorado, where every person is verified at entry, kept in the escort’s sight, and logged in and out. Those are the disciplines this guide describes.' },
      { p: 'We write post orders with you around your access rules and your auditor’s evidence list, and a member of our leadership trains each officer on the post before the first shift. Every contract has on-call coverage behind it, and since 2021 we have missed fewer than 1% of shifts. We walk your site and write the post orders with you before anything is signed, so the records your auditor samples are part of the plan from the first shift. Federal buyers can order through our GSA Multiple Award Schedule contract, 47QSMS25D009Q, and as an SBA-certified woman-owned small business and a WBENC Women’s Business Enterprise, our work counts toward a prime contractor’s small-business goals.' },
    ],
    faq: [
      { q: 'Does SOC 2 require security guards?', a: 'No. SOC 2’s criterion CC6.4 requires restricting physical access to authorized personnel, and the organization chooses how. Officers are one way. Auditors test whether the control worked, often through badge logs, visitor logs, camera reviews, and incident reports.' },
      { q: 'Do data center visitors have to be escorted?', a: 'Under PCI DSS v4.0.1, yes: visitors to sensitive areas, which include data centers and server rooms, must be escorted at all times, with badges that look different from employees’ and expire. CJIS and NERC CIP-006 also require escorts in their secure areas. SOC 2 and ISO 27001 leave it to the organization’s own controls.' },
      { q: 'What should a data center visitor log include?', a: 'At least the visitor’s name, the organization they represent, the date and time in and out, and the person who authorized the visit, as PCI DSS 9.3.4 requires. Many sites add the escort’s name, the badge number, the areas visited, and items brought in or taken out.' },
      { q: 'How long must data center visitor logs be kept?', a: 'It depends on the framework: at least three months under PCI DSS, at least 90 calendar days under NERC CIP-006-6, and one year for visitor records under the CJIS Security Policy. NIST SP 800-53, FedRAMP, SOC 2, ISO 27001, and HIPAA leave it to the organization.' },
      { q: 'Are data center security officers armed?', a: 'Usually not. Public operator pages and job postings describe unarmed officers as the common commercial practice, with armed posts where a government contract, a classified workload, or the threat assessment calls for them. In Denver and Colorado Springs, an armed officer needs the city’s firearm endorsement.' },
      { q: 'How many security officers does a 24/7 data center post need?', a: 'One post staffed around the clock is 8,760 hours a year, about 4.2 full-time officers before covering vacations, sick days, and training. Planning usually lands near 4.5 to 5 officers per post.' },
      { q: 'How do data centers prevent tailgating?', a: 'With portals or two-door vestibules that admit one person at a time after a badge and often a biometric check, alarms when a door is held open, and officers who answer those alarms with the camera view and record what they found.' },
      { q: 'Do security officers need a license to work at a data center in Colorado?', a: 'Colorado has no statewide license, so it depends on the city. Denver and Colorado Springs license each officer, and armed officers need the city’s firearm endorsement. Some cities license no security at all, so check the city where the site is.' },
    ],
    sources: [
      { label: 'PCI DSS v4.0.1, Requirement 9 (PCI Security Standards Council document library)', url: 'https://www.pcisecuritystandards.org/document_library/' },
      { label: 'NIST SP 800-53 Rev. 5, Security and Privacy Controls, PE family (NIST)', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
      { label: 'Physical and Environmental Protection controls, FedRAMP 2026 rules (FedRAMP)', url: 'https://fedramp.gov/2026/reference/controls/physical-and-environmental-protection/' },
      { label: '45 CFR 164.310, Physical safeguards (eCFR)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.310' },
      { label: 'CJIS Security Policy Resource Center (FBI)', url: 'https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center' },
      { label: 'CIP-006-6, Physical Security of BES Cyber Systems (NERC)', url: 'https://www.nerc.com/pa/Stand/Reliability%20Standards/CIP-006-6.pdf' },
      { label: 'SOC 2 physical security controls (KirkpatrickPrice)', url: 'https://kirkpatrickprice.com/video/soc-2-academy-physical-security-controls/' },
      { label: 'SOC 2 physical security and remote considerations (Linford & Co.)', url: 'https://linfordco.com/blog/soc-2-physical-security-remote-considerations/' },
      { label: 'Datacenter physical access security (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/compliance/assurance/assurance-datacenter-physical-access-security' },
      { label: 'Datacenter asset management (Microsoft Learn)', url: 'https://learn.microsoft.com/en-us/compliance/assurance/assurance-datacenter-asset-management' },
      { label: 'Data center controls (AWS)', url: 'https://aws.amazon.com/compliance/data-center/controls/' },
      { label: 'How data center security works (Google)', url: 'https://blog.google/inside-google/infrastructure/how-data-center-security-works/' },
      { label: 'Entering and exiting an IBX (Equinix)', url: 'https://docs.equinix.com/visiting-an-ibx/ecp-entering-exiting-ibxs' },
      { label: 'Not your average bug bounty: a data center social engineering test (NetSPI)', url: 'https://www.netspi.com/blog/technical-blog/social-engineering/not-your-average-bug-bounty-datacenter/' },
      { label: 'How to secure data centers during the construction phase (Data Center Knowledge)', url: 'https://datacenterknowledge.com/physical-security/how-to-secure-data-centers-during-the-construction-phase' },
      { label: 'QTS Aurora data center diesel generators (CPR News, July 8, 2026)', url: 'https://www.cpr.org/2026/07/08/qts-aurora-data-center-diesel-generators/' },
      { label: 'Colorado data center update (Colorado Sun, June 18, 2026)', url: 'https://coloradosun.com/2026/06/18/colorado-data-center-update-pollution-protests-moratoriums/' },
      { label: 'Colorado communities set data center rules (Axios Denver, August 19, 2026)', url: 'https://www.axios.com/local/denver/2026/08/19/colorado-communities-data-centers-rules' },
      { label: 'Aurora approves a partial data center moratorium (Newsweek)', url: 'https://newsweek.com/colorado-aurora-data-center-moratorium-trident-12762912' },
      { label: 'Colorado Springs City Council delays Project Taurus decision to April 2027 (Colorado Politics, September 18, 2026)', url: 'https://www.coloradopolitics.com/2026/09/18/colorado-springs-city-council-punts-decision-on-project-taurus-data-center-to-april-2027-after-raucous-meeting-2/' },
      { label: 'Colorado copper wire theft disrupts 9-1-1 service, prompts new law (Officer.com)', url: 'https://www.officer.com/command-hq/technology/communications/dispatch-technology/news/55380434/colorado-copper-wire-theft-disrupts-9-1-1-service-prompts-new-law' },
      SRC.denverGuards,
      SRC.cosAgency,
    ],
    related: [
      { label: 'On-site access control officers', to: '/services/access-control' },
      { label: 'Restricted-area escort services', to: '/services/restricted-area-escort' },
      { label: 'Critical & High-Liability Sites', to: '/industries/critical-infrastructure' },
      { label: 'What an access control officer does, and when a site needs one', to: '/insights/what-does-an-access-control-officer-do' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
      { label: 'Construction site security: a checklist for every phase of a build', to: '/insights/construction-site-security' },
    ],
  },
  {
    // Twelfth article (owner, 2026-11-29): switching security companies, picked from the buyer-demand
    // research as the next lead piece: the reader already has a security company and is planning a
    // change. Written as a neutral guide to changing providers (owner, 2026-11-29: the first draft
    // opened on what clients who came to us said, which read as courting another company's clients;
    // not the tone). It replaces a drafted escorted-access article,
    // cut the same day as too close to the military escorts article (its planner and access-list
    // section moved there). General, checkable practice plus Ares facts already on the site: the site
    // walk, post orders written with the client, training on the post by leadership, leadership on the
    // first shift, on-call scheduling, a new post in about a week, fewer than 1% of shifts missed since
    // 2021. Colorado Springs' transfer application for officers moving between agencies is from the
    // City's Contract Security Agency License page (checked 2026-11-29). Set the date at deploy.
    slug: 'switching-security-companies',
    title: 'Switching security companies: what the first 30 days should look like.',
    category: 'Buying security',
    date: '2026-11-29',
    dateLabel: 'November 29, 2026',
    summary: 'How to change security providers without a gap in coverage: what to review in the current contract, how to plan the transition, retaining current officers, and what the first 30 days should include.',
    shortAnswer: 'Check your contract’s notice period and renewal date first, since a missed date can renew it. Line up the new provider while time remains, and have it walk the site and show its city license and insurance before you sign. Hand over at a single shift change, with no gap, and review the post together after 30 days.',
    body: [
      { p: 'Changing security providers is mostly a matter of timing. Planned well, the post is never uncovered, and the officers on it know the site from their first shift. This guide covers what to review in your current contract, how to plan the transition, and what the first 30 days with a new provider should include.' },
      { h: 'When a change makes sense' },
      { list: [
        'Shifts go uncovered, and you find out after the fact.',
        'The officers change often, and few of them know the site.',
        'The post orders have not been reviewed since the contract started.',
        'After-hours calls go unanswered, or no one takes ownership of a problem.',
        'Incidents reach you late, or from someone else.',
        'The provider cannot show a current license for your city or a certificate of insurance.',
      ] },
      { p: 'Most of these are worth raising with your current provider first. If they persist, it is reasonable to look at others.' },
      { h: 'Review your current contract' },
      { list: [
        'When the term ends.',
        'The notice period, and how notice has to be given.',
        'Any automatic renewal, and the date notice is due to stop it.',
        'Whether the contract can end early, and on what terms.',
        'Any clause that limits hiring the provider’s officers.',
        'Who owns what is on site: keys, access cards, radios, logs, and the post orders.',
      ] },
      { p: 'Note the notice date. Missing it can renew the contract for another full term.' },
      { h: 'Plan the transition before you give notice' },
      { p: 'Begin conversations with other providers while the current contract still has time to run, so the new post is not rushed. A new provider should walk the site before anything is signed, send a proposal scoped to it, and show its license for your city and its certificate of insurance. Set the transition for a single shift change: the outgoing provider’s last shift ends as the incoming provider’s first begins, with no gap between them.' },
      { h: 'Retaining current officers' },
      { p: 'If the officers on your post are working well, raise it with the incoming provider early, and check the current contract for a clause that limits hiring them. An officer who changes employers still needs the city’s license under the new one: in Colorado Springs, an officer moving from one licensed agency to another files a transfer application with the City.' },
      { h: 'Before the first shift' },
      { list: [
        'The site walk, and the post orders written with you.',
        'Access lists, badges, keys, and alarm codes handed over, and the outgoing provider’s access removed.',
        'Every officer licensed for your city and trained on the post before their first shift.',
        'One contact list: who the officers call, and who you call.',
      ] },
      { h: 'The first week' },
      { p: 'Problems tend to surface in the first shifts. Someone from the new provider’s leadership should be on site for the first one and report to you at the end of it, and daily through the first week, even when nothing happened.' },
      { h: 'Weeks two to four' },
      { p: 'The post orders are corrected for what the first shifts found. Relief officers learn the post before they are needed. Reports arrive in the form and on the schedule you asked for.' },
      { h: 'The 30-day review' },
      { p: 'At 30 days, review the transition with the new provider: any missed or late shifts, changes to the post orders, what the reports showed, and what comes next.' },
      { h: 'How Ares starts a new post' },
      { p: 'A member of our leadership walks the site before anything is signed, and we write the post orders with you. Leadership trains each officer on the post before the first shift and is on site for that shift. Every contract has on-call scheduling behind it, and we email you when staffing changes or something happens on a shift. A new post usually takes about a week to start, because every officer trains on the site first. Since 2021, we have missed fewer than 1% of shifts. Where a current contract is still running, we set the start date around its notice period.' },
    ],
    faq: [
      { q: 'How much notice do you have to give a security company?', a: 'Whatever your contract says. Check the notice period, how notice has to be given, and any automatic renewal date. Missing that date can renew the contract for another term.' },
      { q: 'How long does it take to switch security companies?', a: 'The current contract’s notice period, plus the time the new provider needs to start. At Ares a new post usually takes about a week, because every officer trains on the site first.' },
      { q: 'Can a new security company hire my current officers?', a: 'Sometimes. Check the current contract for a clause that limits it. An officer who changes employers also needs the city’s license under the new one; in Colorado Springs, an officer moving between licensed agencies files a transfer application with the City.' },
      { q: 'Should there be a gap between the old and new security company?', a: 'No. Set the transition for a single shift change, with the incoming provider’s first shift starting as the outgoing provider’s last one ends, and the access lists, keys, and badges handed over before it.' },
    ],
    sources: [SRC.cosAgency],
    related: [
      { label: 'How to choose a security company in Colorado', to: '/insights/how-to-choose-a-security-company-colorado' },
      { label: 'Who covers the post when an officer calls out?', to: '/insights/relief-surge-coverage' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
      { label: 'Security guard licensing in Colorado', to: '/insights/colorado-security-licensing' },
    ],
  },
  {
    // Access control (owner, 2026-11-19): picked from Search Console, where "onsite access control
    // officers" and "access control security guards" showed impressions on pages 4 to 6 next to the
    // escort cluster that already ranks. Federal rules from TSA's REAL ID final-rule release
    // (enforcement May 7, 2025), Offutt AFB's REAL ID notice for installations, DoDM 5200.08 Vol. 3,
    // FIPS 201-3 (PIV), and CISA's page on the ISC Risk Management Process. Ares facts as on
    // /services/access-control and the escort article: no badges issued, trained on the site's systems,
    // restricted areas on military installations alongside base security forces, the base unnamed, no
    // clearance claims (DESIGN.md, Clearances).
    slug: 'what-does-an-access-control-officer-do',
    service: 'access-control',
    title: 'What an access control officer does, and when a site needs one.',
    category: 'Operations',
    date: '2026-11-19',
    dateLabel: 'November 19, 2026',
    ...U4,
    summary: 'Badges and card readers set the rules for who gets in. An access control officer applies them at the door or gate, handles what the system cannot, and logs who came and went. What the post covers, and when a site needs one.',
    shortAnswer: 'An access control officer decides who and what gets into a site. The officer checks every person, vehicle, and delivery against the access list or a valid credential, signs in visitors, watches for tailgating, turns away anyone who does not qualify, and logs every entry, exit, and denial. Badges and card readers alone cannot do that.',
    body: [
      { p: 'The role is also called entrance control officer. Badges, card readers, and visitor software set the rules; the officer is the person at the door or gate who applies them and handles everything the system cannot.' },
      { h: 'What an access control officer does' },
      { list: [
        'Checks every person against the access list or a valid credential before entry, and does not wave anyone through on a familiar face.',
        'Signs in visitors: confirms who they are and who they are there to see, issues a temporary pass if the site uses them, and logs the visit.',
        'Checks vehicles and deliveries against the schedule or the site’s delivery list, and sends them to the right gate, dock, or door.',
        'Watches for tailgating, when someone follows an authorized person through a door or gate without using their own credential.',
        'Turns away anyone who does not meet the rules, and calls the contact the post orders name.',
        'Logs every entry, exit, denial, and incident, so the site can audit them later.',
      ] },
      { h: 'Access control officer, site officer, or patrol?' },
      { p: 'A site or lobby officer watches an area and responds to what happens in it. A patrol officer moves between places on a schedule. An access control officer holds an entry point and controls what passes through it. Many posts combine the roles, so the post orders should say which comes first. When a line forms at the gate, the gate is the job.' },
      { h: 'Why badges alone are not enough' },
      { p: 'Card readers and visitor software do a lot, but each leaves a gap a person has to cover:' },
      { list: [
        'A card reader confirms a badge, not the person holding it, and it cannot stop someone from following them through the door.',
        'Visitors, vendors, and new contractors often arrive without a badge, and someone has to decide whether they get in.',
        'A truck has to be matched to a delivery and a dock, not just let through a gate.',
        'When a reader fails or the power goes out, someone has to control the door by hand.',
        'Some contracts, leases, insurers, and regulations call for a staffed post at certain entry points.',
      ] },
      { h: 'When a site needs a staffed post' },
      { list: [
        'The site holds high-value goods, hazardous materials, or critical equipment.',
        'Many visitors, vendors, or contractors arrive every day, especially around shift changes.',
        'Trucks and deliveries come through a gate or dock that has to be checked.',
        'Part of the site is restricted, and only some people may enter it.',
        'A contract, lease, insurer, or regulation requires one.',
        'An entry point has had trespass, theft, or tailgating problems.',
      ] },
      { h: 'Federal buildings and military installations' },
      { p: 'Federal sites add rules of their own. Since May 7, 2025, a state driver’s license or ID card used to enter a federal facility that checks identification must be REAL ID compliant. A passport or another acceptable document works instead. Federal employees and contractors carry a PIV card, the credential the federal standard (FIPS 201) sets for physical access to federally controlled facilities.' },
      { p: 'On military installations, unescorted access takes proof of identity, a determination of fitness from a review of the person’s records, and an acceptable purpose, under the Defense Department’s installation access manual (DoDM 5200.08, Volume 3). Installations turn visitors away at the gate when their ID is not REAL ID compliant and they have no other acceptable document. Restricted areas inside a base are a second check: only people authorized for unescorted entry to the area may go in alone, and Security Forces verify identities and authorizations at its entry control point. Everyone else goes in under escort. On a construction or maintenance job inside a restricted area, contract security officers often handle the crew’s side of that entry, checking who needs an escort, inspecting what comes in, and keeping the log, alongside Security Forces.' },
      { p: 'Nonmilitary federal facilities set their protection through the Interagency Security Committee’s Risk Management Process, the standard for deciding a facility’s security level and the countermeasures that go with it. The access rules an officer enforces there come from that process and the agency’s own policy.' },
      { h: 'What to put in the post orders' },
      { list: [
        'Every entry point the post covers, and its hours.',
        'Who may enter, how they prove it, and where the current access list lives.',
        'How visitors sign in, who may sponsor them, and whether they need an escort.',
        'How vehicles and deliveries are checked, and where they go.',
        'What the officer does when someone is turned away, a reader fails, or someone tailgates, and who they call.',
        'What gets logged, in what form, and who reviews the log.',
      ] },
      { h: 'Armed or unarmed?' },
      { p: 'Most access control posts are unarmed. An armed post is usually for a site where the officer may have to stop a serious threat at the entry point, or where the contract or the site’s own rules call for one.' },
      { h: 'How Ares staffs access control' },
      { p: 'Ares staffs access control across Colorado, from the Front Range to the Western Slope and the San Luis Valley, licensed the way each city requires: gates and docks at data centers, utilities, and construction sites, building entries, and restricted areas on military installations, where we work alongside base security forces. Since 2025, Ares has provided restricted-area escort and access control on a Space Force base in Colorado, as a subcontractor on a federal construction program.' },
      { p: 'We write your access rules into the post orders, and train each officer on your entry points and your site’s own systems, such as card readers, visitor software, and intercoms, before the first shift. Every check is logged, so you can audit who came and went. Badges stay yours to issue; our officers enforce them. Every contract has on-call coverage behind it.' },
    ],
    faq: [
      { q: 'What does an access control officer do?', a: 'Checks every person, vehicle, and delivery against the site’s access list or credentials before entry, signs in visitors, watches for tailgating, turns away anyone who does not meet the rules, and logs who came and went.' },
      { q: 'What is an entrance control officer?', a: 'Another name for an access control officer: the officer who holds an entry point, checks people, vehicles, and deliveries against the site’s access list, signs in visitors, and logs who comes and goes.' },
      { q: 'What is tailgating in security?', a: 'Tailgating is when someone follows an authorized person through a controlled door or gate without using their own credential. A card reader cannot stop it; an officer at the entry point can.' },
      { q: 'Do I need a REAL ID to enter a federal building or military base?', a: 'Since May 7, 2025, a state driver’s license or ID card used to enter a federal facility that checks identification must be REAL ID compliant. A passport or another acceptable document works instead. Check the facility’s or installation’s own list before you go.' },
      { q: 'Do access control officers issue badges?', a: 'That depends on the site. Many sites keep badging with their own security or facilities team, and the officers check badges and enforce the rules. Ares officers enforce the site’s badges; issuing them stays with the site.' },
      // From Search Console (owner, 2026-12-10): the article showed for this question at about position 10.
      { q: 'Who maintains the list of people authorized to access a secure area?', a: 'The organization that runs the site, not the officer. Someone it names, such as its security or facilities manager, approves the list and keeps it current, and the access control officer enforces it at the entry point and reports exceptions. Federal standards spell this out: NIST SP 800-53 control PE-2 has the organization develop, approve, and maintain the list, review it on a set schedule, and remove people when they no longer need access.' },
    ],
    sources: [
      { label: 'TSA publishes final rule on REAL ID enforcement beginning May 7, 2025 (TSA)', url: 'https://tsa.gov/news/press/releases/2025/01/13/tsa-publishes-final-rule-real-id-enforcement-beginning-may-7-2025' },
      { label: 'REAL ID compliance for federal installations (Offutt Air Force Base)', url: 'https://www.offutt.af.mil/News/Article-Display/Article/4196916/real-id-compliance-for-federal-installations/' },
      { label: 'DoDM 5200.08, Volume 3: Physical Security Program: Access to DoD Installations', url: 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf' },
      { label: 'FIPS 201-3, Personal Identity Verification (PIV) of Federal Employees and Contractors (NIST)', url: 'https://pages.nist.gov/FIPS201/FIPS201.html' },
      { label: 'ISC Standard: Risk Management Process (CISA)', url: 'https://www.cisa.gov/publication/risk-management-process' },
      { label: 'NIST SP 800-53 Rev. 5, Security and Privacy Controls, control PE-2 (NIST)', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
    ],
    related: [
      { label: 'On-site access control officers', to: '/services/access-control' },
      { label: 'Escorted access on military bases: how escorts work', to: '/insights/contractor-escorts-military-bases' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
      { label: 'Armed or unarmed security: how to decide', to: '/insights/armed-or-unarmed-security' },
      { label: 'Critical & High-Liability Sites', to: '/industries/critical-infrastructure' },
    ],
  },
  {
    // Topic 6 of the copy audit's Insights list (owner picked it, 2026-11-09): what primes check before
    // naming a security subcontractor. Rules from the FAR as published on Acquisition.gov (FAC 2026-01):
    // 19.702 (plan thresholds), 52.219-9 (goals, eSRS, good faith, relying on representations), 52.219-14
    // and 19.001 (limitations on subcontracting, similarly situated), 52.222-41 (SCA flow-down); the 5%
    // goal from SBA's WOSB page; Denver's goals from DSBO. Ares facts as on /teaming and the Capability
    // Statement; the base stays unnamed and there are no clearance claims (DESIGN.md, Clearances).
    // 2026-11-30 (owner): which wage rules cover security posts on a construction contract, from DOL's
    // Davis-Bacon Field Operations Handbook (15e11, 15a03); Ares now licensed Colorado-wide, not three cities.
    slug: 'what-primes-look-for-security-subcontractor',
    service: 'teaming',
    title: 'What prime contractors look for in a small-business security subcontractor.',
    category: 'Federal & teaming',
    date: '2026-11-09',
    dateLabel: 'November 9, 2026',
    ...U4,
    summary: 'Primes bring in a security subcontractor to staff posts and to meet small-business goals. What they check before naming one in a proposal: whether the work counts, whether the status can be verified, and whether the posts will be covered.',
    shortAnswer: 'Primes check two things before naming a security subcontractor: whether it can staff the posts, and whether its work counts toward the small-business goals in their contract. They also check that its status is verifiable, that it is licensed where the posts are, and that it will work under the prime’s contract and wage rules.',
    body: [
      { h: 'Does the work count toward the prime’s goals?' },
      { p: 'On a federal contract expected to exceed $900,000 ($2 million for construction), a prime that is not a small business must have a small-business subcontracting plan. The plan sets separate goals for small businesses and for women-owned, small disadvantaged, HUBZone, veteran-owned, and service-disabled veteran-owned small businesses. The prime reports what it actually paid them in the Electronic Subcontracting Reporting System (eSRS).' },
      { p: 'The goals carry weight. Failing to make a good-faith effort to meet the plan is a material breach of the contract, and it can count against the prime in past performance evaluations. A women-owned small business counts toward both the small-business goal and the women-owned goal. Government-wide, the goal is to award at least 5% of federal contracting dollars to women-owned small businesses.' },
      { h: 'When the prime is a small business' },
      { p: 'On a small-business set-aside the rule runs the other way. A small prime on a services contract may not pay more than 50% of what the government pays it to subcontractors that are not similarly situated. A similarly situated subcontractor has the same small-business status that qualified the prime for the award, and is small under the NAICS code the prime assigns to the subcontract.' },
      { list: [
        'On a small-business set-aside, any small business is similarly situated.',
        'On a women-owned small business set-aside, a women-owned small business is.',
        'Work a similarly situated subcontractor passes on to another company still counts toward the prime’s 50%.',
      ] },
      { h: 'Can its status be checked?' },
      { p: 'A prime takes a subcontractor’s status on its word only as far as the rules allow. It may rely on a current written representation or on the subcontractor’s representations in SAM.gov, and a prime acting in good faith is not liable for a subcontractor’s misrepresentation. Most primes check anyway:' },
      { list: [
        'SAM.gov, for an active registration, the UEI, and the size and status the company represents.',
        'SBA’s Small Business Search, for the company’s profile, NAICS codes, and SBA certifications such as WOSB.',
        'The certifier itself for other certifications: WBENC for a Women’s Business Enterprise, the City and County of Denver for Denver M/WBE and SBE.',
      ] },
      { h: 'Commercial and city work' },
      { p: 'Outside federal contracts, the goals come from the client. Companies with supplier-diversity programs may ask for certified women- or minority-owned suppliers. The City and County of Denver sets M/WBE participation goals on projects funded with city dollars or on city land, including contracts for goods and services.' },
      { h: 'Can it staff the posts?' },
      { p: 'Credit does not help a prime whose posts go empty. Before naming a security subcontractor, primes look for:' },
      { list: [
        'Licenses in the city where the work is. Colorado has no statewide security license, so the subcontractor needs that city’s license, and armed posts need the city’s armed endorsement or license.',
        'Past performance on similar work, and references the prime can call.',
        'Officers it can put on the posts, and the date they can start.',
        'Relief for call-outs, so a missing officer does not become the prime’s problem.',
        'Insurance that meets what the prime’s contract requires of its subcontractors.',
      ] },
      { h: 'Will it work under the prime’s contract?' },
      { p: 'A subcontractor works to the prime’s contract, not its own habits. On a federal service contract, the Service Contract Labor Standards clause goes into every subcontract the statute covers, so the subcontractor pays the wages and benefits in the contract’s wage determination. Primes also look for a subcontractor that writes the post orders with them, trains its officers on the post, keeps the logs the contract calls for, and will sign a mutual non-solicitation agreement for the people on the shared contract.' },
      { h: 'On a construction contract, which wage rules cover the officers?' },
      { p: 'Teaming a security subcontractor onto a federal construction program raises a labor question builders do not usually face. Under the Labor Department’s Davis-Bacon guidance, guards whose duties are only watching or guarding are not laborers or mechanics, so the project’s Davis-Bacon wage rates do not cover them. A guard who also does manual work on the project is paid as a laborer or mechanic for that time. The Contract Work Hours and Safety Standards Act does still cover guards on contracts over $100,000, so overtime past 40 hours in a week applies.' },
      { p: 'Which wage standard does cover the posts is a question for the contracting officer, so settle it with the prime before pricing. The answer sets the officers’ wages, health and welfare, and paid leave, and a subcontractor that has priced posts under a federal construction program already knows to ask.' },
      { h: 'Can it answer before the proposal is due?' },
      { p: 'Teaming often happens on a proposal deadline. A subcontractor that can send its capability statement, identifiers, past performance, and pricing for the posts in time is easier to name in a bid.' },
      { h: 'How Ares answers these' },
      { p: 'Ares is a minority woman-owned small business: SBA-certified as a woman-owned small business (WOSB250470), WBENC-certified as a Women’s Business Enterprise (WBE2303571), and certified by Denver as an M/WBE and SBE (B2G vendor 21353671). We are active on SAM.gov (UEI XQXDN6E33SF4, CAGE 9KL18) and hold GSA MAS contract 47QSMS25D009Q under SIN 561612.' },
      { p: 'Since 2025, Ares has provided restricted-area escort and access control on a Space Force base in Colorado, as a subcontractor on a federal construction program. We are licensed and bonded for armed and unarmed security in Colorado Springs, Denver, and Pueblo, hold what each other city we staff across Colorado requires, and get licensed in a new city before its posts start. We write the post orders with the prime, a member of our leadership trains each officer on the post before the first shift, and every contract has on-call coverage behind it. Since 2021 we have missed fewer than 1% of shifts, and we are open to a mutual non-solicitation agreement on a shared contract.' },
    ],
    faq: [
      { q: 'When does a prime contractor need a small-business subcontracting plan?', a: 'On a federal contract expected to exceed $900,000 ($2 million for construction), unless the prime is itself a small business. The plan sets goals for small businesses and for women-owned, small disadvantaged, HUBZone, veteran-owned, and service-disabled veteran-owned small businesses.' },
      { q: 'Does a woman-owned security subcontractor count toward a prime’s goals?', a: 'Yes. Work subcontracted to a women-owned small business counts toward both the small-business goal and the women-owned small business goal in the prime’s subcontracting plan.' },
      { q: 'How much of a set-aside services contract can a small prime subcontract?', a: 'A small prime on a set-aside services contract may not pay more than 50% of what the government pays it to subcontractors that are not similarly situated. A small-business subcontractor is similarly situated on a small-business set-aside, and a women-owned small business on a women-owned set-aside.' },
      { q: 'Do Davis-Bacon wage rates apply to security guards on a construction project?', a: 'Not to guards whose duties are only watching or guarding. The Labor Department does not count them as laborers or mechanics under Davis-Bacon, though a guard who also does manual work on the project is paid the wage determination rate for that time, and on contracts over $100,000 the Contract Work Hours and Safety Standards Act still covers guards for overtime past 40 hours a week. Ask the contracting officer which wage standard covers the security posts before pricing them.' },
      { q: 'How does a prime check a subcontractor’s small-business status?', a: 'It may rely on the subcontractor’s current representations in writing or in SAM.gov. Most primes also look the company up on SAM.gov and SBA’s Small Business Search, and confirm other certifications, such as WBENC or Denver M/WBE, with the certifier.' },
    ],
    sources: [
      { label: 'FAR 19.702, Statutory requirements (subcontracting plans) (Acquisition.gov)', url: 'https://www.acquisition.gov/far/19.702' },
      { label: 'FAR 52.219-9, Small Business Subcontracting Plan (Acquisition.gov)', url: 'https://www.acquisition.gov/far/52.219-9' },
      { label: 'FAR 52.219-14, Limitations on Subcontracting (Acquisition.gov)', url: 'https://www.acquisition.gov/far/52.219-14' },
      { label: 'FAR 19.001, Definitions: similarly situated entity (Acquisition.gov)', url: 'https://www.acquisition.gov/far/19.001' },
      { label: 'FAR 52.222-41, Service Contract Labor Standards (Acquisition.gov)', url: 'https://www.acquisition.gov/far/52.222-41' },
      // FOH 15e11 (guards and watchmen whose duties are solely guarding are not laborers or mechanics under
      // DBRA; manual work on the project is paid at the wage determination rate) and 15a03 (CWHSSA covers
      // watchmen and guards), checked 2026-11-30.
      { label: 'Field Operations Handbook, Chapter 15: Davis-Bacon and Contract Work Hours and Safety Standards Acts, 15e11 (Department of Labor)', url: 'https://www.dol.gov/agencies/whd/field-operations-handbook/Chapter-15' },
      { label: 'Women-Owned Small Business Federal Contract program (SBA)', url: 'https://www.sba.gov/federal-contracting/contracting-assistance-programs/women-owned-small-business-federal-contract-program' },
      { label: 'Prime and subcontracting (SBA)', url: 'https://www.sba.gov/federal-contracting/contracting-guide/prime-subcontracting' },
      { label: 'Small Business Search (SBA)', url: 'https://search.certifications.sba.gov/' },
      { label: 'Certified Business Utilization (City and County of Denver)', url: 'https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Economic-Development-Opportunity/Business-Support/Navigate-City-Services-and-Requirements/Do-Business-With-the-City/Certified-Business-Utilization' },
      SRC.sam,
    ],
    related: [
      { label: 'Teaming & subcontracting', to: '/teaming' },
      { label: 'Restricted-Area Escort', to: '/services/restricted-area-escort' },
      { label: 'Escorted access on military bases: how escorts work', to: '/insights/contractor-escorts-military-bases' },
      { label: 'Capability Statement', to: '/capability-statement' },
    ],
  },
  {
    // Fourth monthly article (2026-10-26): contractor escorts on military installations, the work
    // Ares is growing toward. Rules from DoDM 5200.08 Volume 3 (installation access, escorts) and
    // AFFARS 5352.242-9000 (contractor access to Air Force and Space Force installations). Ares
    // facts as on the site: a Space Force base in Colorado (never named), alongside installation
    // security, as a subcontractor on a federal construction program, since 2025. No clearance
    // levels and no "cleared officers" (DESIGN.md, Clearances).
    slug: 'contractor-escorts-military-bases',
    service: 'restricted-area-escort',
    // Headline matched to the search title (owner, 2026-12-17): from Dec 6 the title read "Escorted Access
    // on Military Bases: How Escorts Work", but Google kept showing the old headline, "Escorts for
    // contractors on military bases: how they work", in its place. With the two the same it has
    // nothing to swap in. "Escort access" is the article's top search (568 a month at about 6).
    title: 'Escorted access on military bases: how escorts work.',
    category: 'Federal & teaming',
    date: '2026-10-26',
    dateLabel: 'October 26, 2026',
    // Refreshed 2026-11-29 (owner, buyer-demand research): it ranks ~9 for "can you escort someone on
    // a military base" and ~7 for "military escorts". A separate escorted-access article was drafted
    // and cut the same day (owner: too close to this one); its staffing planner and the access-list
    // section moved here (NIST SP 800-53 PE-2, checked on csf.tools; AFFARS 5352.242-9000, passes
    // through the contracting officer). Reframed 2026-11-30 (owner): most contractors get on and off a
    // base on their own pass; the escort work is in and out of restricted areas. So the article now
    // leads with restricted areas, keeping the title, URL, and the installation-access answer the
    // searches land on. The restricted-area practice (escort officials selected and trained, items and
    // vehicles searched in and out, escorted people positively controlled, Security Forces verifying
    // identity at entry, the example ratios) was checked 2026-11-30 against an Air Force base's own
    // security instruction, which is not publicly released, so it is stated as general practice and not
    // cited (owner). AF Form 2586 is public. Nothing in it comes from Ares's own post orders.
    ...U5,
    summary: 'Most contractors get onto a base on their own pass. The escorts are for restricted areas inside it. Who may escort, what a restricted-area escort does on a shift, and what to line up before a crew mobilizes.',
    shortAnswer: 'Most contractors reach a military base on their own base pass or Common Access Card. The escort is for restricted areas inside, which admit only people authorized for unescorted entry. Workers without that authorization can still work there if an escort official brings them in, keeps them under control the whole shift, and brings them out.',
    body: [
      { p: 'Can you escort someone onto a military base? Yes. Under the Defense Department’s installation access manual, an escort must be a U.S. citizen with a DoD affiliation who has unescorted access, provided by the organization or person sponsoring the visit, and the person escorted needs an acceptable purpose for being there. But for most contractor crews, the escort that matters is the one into a restricted area.' },
      { p: 'Restricted areas are where the flight lines, mission systems, and sensitive facilities are, and a construction or maintenance job inside one can mean escorted crews every shift, with someone to provide the escorts. This guide covers how the two kinds of access differ, who may escort, what an escort does on a shift, and what to line up before a crew mobilizes.' },
      { h: 'Base access and restricted-area access are different' },
      { p: 'Getting onto the installation is the first decision. Under the Defense Department’s installation access manual (DoDM 5200.08, Volume 3), unescorted access to an installation takes proof of identity, a determination of fitness (that the person is not likely a risk to the installation, from a review of their records), and an acceptable purpose. People who do not meet those requirements may be escorted onto the installation instead, if they have an acceptable purpose for being there.' },
      { p: 'Entering a restricted area is a second, separate decision. On Department of the Air Force installations, which include the Space Force’s, restricted areas fall under the Air Force’s integrated defense rules, and each base writes them into its own security instructions. Unescorted entry takes a restricted area badge, approved on AF Form 2586, Unescorted Entry Authorization Certificate, for that area. A worker with a base pass but no badge for the area enters only under escort.' },
      { p: 'So on most jobs the question is not whether the crew can get on base. It is whether they can get into the area where the work is.' },
      { h: 'Escorted access and unescorted access' },
      { p: 'Unescorted access means a person may enter an area on their own authorization: a base pass for the installation, or a restricted area badge for an area inside it. Escorted access means they may enter only with an escort who holds that authorization, stays with them, and answers for them until they leave. Most contractor crews have unescorted access to the base and escorted access to the restricted area where they work.' },
      { h: 'Who can serve as a restricted-area escort' },
      { p: 'Inside a restricted area, escorts are escort officials: people who hold unescorted entry to that area, are designated by the unit that sponsors the visit, and are trained for the job. Each base sets the details in its own instructions, including how many people one escort may take, what the escort training covers, and which items may not come in. On one Air Force base, for example, an escort official may take up to 25 people into its restricted areas, and no more than five into its most sensitive ones.' },
      { p: 'Escorting someone onto the installation itself has a lower bar. Under DoDM 5200.08, Volume 3, that escort:' },
      { list: [
        'Is a U.S. citizen with a DoD affiliation: DoD military or civilian, or a DoD contractor or subcontractor. People with no DoD affiliation cannot escort others onto an installation.',
        'Has been granted unescorted access to the installation.',
        'Is provided by the organization or person sponsoring the visit.',
        'Stays within reasonable visual contact of the people they escort at all times.',
      ] },
      { p: 'Either way, the installation’s security office and the unit that owns the area are the place to start.' },
      { h: 'What a restricted-area escort does on a shift' },
      { list: [
        'Briefs the crew on the area’s rules before entry: where they may go, what they may not bring, and what to do if something goes wrong.',
        'Searches each person before entry: bags, containers, pockets, outer layers, and shoes, and lists what each person carries in.',
        'Searches each vehicle: under the hood, the compartments and door pockets, under the seats, the trunk, and the undercarriage with a mirror.',
        'Keeps the crew, their items, and their vehicles in sight from the search to the entry control point.',
        'Brings the crew to the entry control point, where Security Forces verify each person’s identity before letting anyone in.',
        'Keeps every escorted person under control the whole time inside the area, and keeps the crew to the areas the work allows.',
        'Searches people and vehicles again on the way out, and reports anything outside the rules to Security Forces right away.',
      ] },
      { p: 'The escort answers for what the group carries in, so inspection and custody have to be one unbroken chain, from the search to the area and back out. Each handoff gets written down: which escort has the group, where, from what time to what time, and how many people, whether the group is being searched, with Security Forces, in transit, or at work inside. A supervisor reviews and signs the record. An item missed at the start is the escort’s problem inside.' },
      { h: 'Why contractors hire escort officers' },
      { p: 'Escorting takes people off the work. A crew lead who is escorting cannot also run the crew, and a job with several crews, shifts, or work areas inside the restricted area can need several escorts at once. Many prime contractors staff restricted-area escorts as a security post instead, with post orders built around the base’s rules, so the trades keep working and the escort ratio holds. On a federal contract, a small-business escort subcontractor can also count toward the prime’s small-business subcontracting goals.' },
      { h: 'How many escorts a crew takes' },
      { p: 'Each base sets its own escort ratio, and some set different ratios for different areas, so get the number from the installation’s security office first. The ratio then decides staffing: a crew of eleven on a one-to-five ratio needs three escorts, not two, and the count has to hold through breaks, deliveries, and a crew that splits up to work in two places. Work out your own below.' },
      { tool: 'escort-planner' },
      { h: 'Who keeps the list of people allowed in' },
      { p: 'The installation does, not the escort and not the security company. On Air Force and Space Force installations, the contractor requests passes in writing through the contracting officer; the installation and the unit that owns each restricted area decide who may enter it unescorted, and Security Forces check people against those authorizations at the entry control point. Federal agencies’ security controls, NIST SP 800-53 control PE-2, put the same duty in four steps: develop, approve, and maintain a list of individuals with authorized access to the facility; issue credentials; review the list on a set schedule; and remove people who no longer need access.' },
      { p: 'The escort works with that list rather than holding it. They know which workers on the crew need an escort, present them for verification at entry, and report anyone who should not be there. The site sends the escort company every change to the crew, and the post orders say who approves a name.' },
      { h: 'What to line up before a crew mobilizes' },
      { list: [
        'Base access for every worker: base passes, the visitor control center, and who sponsors the request. On Air Force and Space Force installations, the contractor requests passes in writing through the contracting officer.',
        'Which restricted areas the work is in, and which workers hold unescorted entry and which need an escort.',
        'The escort ratio for each area, the items the area prohibits, and any escort training the base requires.',
        'Where inspections happen, and the entry control point’s hours.',
        'Shift times, start dates, and how far ahead the escort schedule has to be set.',
        'Who the escorts report to on site, and who they call when something is outside the rules.',
        'Relief for call-outs, so a missing escort does not stop the crew.',
      ] },
      { p: 'Those answers become the escort post order. Ours is a sample of one, with the installation’s values left blank: who may enter, how items are inspected and kept in custody, when the escort stops work, and what gets reported.' },
      { doc: SAMPLE_POST_ORDER },
      { h: 'Colorado installations' },
      { p: 'Colorado’s Front Range has a dense cluster of military installations, among them Peterson, Schriever, and Buckley Space Force Bases, Cheyenne Mountain Space Force Station, Fort Carson, and the U.S. Air Force Academy. Each sets its own access, restricted-area, and escort rules within DoD and service policy, so the escort plan starts with the installation’s security office.' },
      { h: 'Ares on military installations' },
      { p: 'Since 2025, Ares has provided restricted-area escort and access control on a Space Force base in Colorado, alongside installation security, as a subcontractor on a federal construction program. We build the post orders around the base’s rules, train each officer on the post before the first shift, and back every contract with on-call scheduling. Every crew our escorts take in has a written inspection and custody record, from the first search to the last, reviewed by a supervisor.' },
      { p: 'Ares is an SBA-certified woman-owned small business (WOSB250470) and a WBENC-certified Women’s Business Enterprise (WBE2303571), and holds GSA MAS contract 47QSMS25D009Q.' },
    ],
    faq: [
      { q: 'Why do contractors need escorts on a military base?', a: 'Usually for restricted areas, not for the base itself. Most contractors get onto the installation on their own base pass or Common Access Card. Restricted areas inside it admit only people authorized for unescorted entry to that area, so workers without that authorization need an escort official to bring them in, keep them under control, and bring them out.' },
      { q: 'What is escorted access?', a: 'Entry to a controlled area only in the company of an escort who is authorized for it, stays with the escorted person the whole time, and answers for them until they leave. On a military base, contractors usually have escorted access to restricted areas and unescorted access to the base itself.' },
      { q: 'Can you escort someone on a military base?', a: 'Onto the installation, yes, within its rules. Under DoDM 5200.08, Volume 3, an escort must be a U.S. citizen with a DoD affiliation who has unescorted access, provided by the organization or person sponsoring the visit, and the person escorted must have an acceptable purpose for being there. Into a restricted area, only escort officials designated for that area may escort, under the base’s own rules.' },
      { q: 'Who can escort contractors into a restricted area?', a: 'An escort official: someone with unescorted entry to that restricted area, designated by the sponsoring unit and trained as the base requires. Many prime contractors staff these escorts through a security subcontractor as a post, under post orders built around the base’s rules.' },
      { q: 'How many people can one escort take?', a: 'It depends on the base and the area. On one Air Force base, for example, an escort official may take up to 25 people into its restricted areas and no more than five into its most sensitive ones. Ask the installation’s security office for the ratio before you plan crews and shifts.' },
      { q: 'Who is responsible for maintaining a list of people who are authorized to access secure areas?', a: 'The organization responsible for the site, not the escort or the security company. On a military installation that is the installation and the unit that owns each restricted area, with Security Forces checking people at entry. Under NIST SP 800-53 control PE-2, the organization develops, approves, and maintains the list of individuals with authorized access, issues their credentials, reviews the list on a set schedule, and removes people who no longer need access.' },
      { q: 'Can a security company provide escorts for a construction contractor?', a: 'Yes. Escorts are often staffed by a security subcontractor as a post, under post orders built around the base’s rules, so the trades keep working.' },
    ],
    sources: [
      { label: 'DoDM 5200.08, Volume 3: Physical Security Program: Access to DoD Installations', url: 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf' },
      { label: 'AFFARS 5352.242-9000, Contractor Access to Department of the Air Force Installations (Acquisition.gov)', url: 'https://www.acquisition.gov/node/57328/printable/print' },
      { label: 'AF Form 2586, Unescorted Entry Authorization Certificate (Department of the Air Force e-Publishing)', url: 'https://static.e-publishing.af.mil/production/1/af_a4/form/af2586/af2586.pdf' },
      { label: 'DoD Installation Access Guide (U.S. Army)', url: 'https://api.army.mil/e2/c/downloads/2025/08/19/a79c298c/dod-installation-access-guide.pdf' },
      { label: 'NIST SP 800-53 Rev. 5, Security and Privacy Controls, control PE-2 (NIST)', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
    ],
    related: [
      { label: 'Restricted-area escort services', to: '/services/restricted-area-escort' },
      { label: 'Government & Defense', to: '/industries/government-defense' },
      { label: 'Teaming & subcontracting', to: '/teaming' },
      { label: 'What an access control officer does, and when a site needs one', to: '/insights/what-does-an-access-control-officer-do' },
      { label: 'Who covers the post when an officer calls out?', to: '/insights/relief-surge-coverage' },
    ],
  },
  {
    // Third monthly article (2026-10-26): the vetting checklist, written for the questions
    // buyers ask AI assistants ("how do I choose a security company in Denver"). Every Ares fact
    // is already on the site: the city licenses, the site walk, post orders and training on the
    // post by leadership, on-call scheduling and the missed-shift record, the same officers on a
    // site (About, "What clients told us"), and the federal identifiers. Ares staffs posts with
    // both W-2 and 1099 officers (owner, 2026-10-26), so the employment section stays neutral.
    // The rest is general, checkable practice.
    // Refreshed 2026-11-29 (owner, buyer-demand research): 132 impressions, no clicks. Added the
    // Colorado Springs and Denver insurance minimums (each city's own page, checked 2026-11-29) and the
    // documents to ask for, the checks buyers make before hiring.
    slug: 'how-to-choose-a-security-company-colorado',
    title: 'How to choose a security company in Colorado.',
    category: 'Buying security',
    date: '2026-10-26',
    dateLabel: 'October 26, 2026',
    ...U3,
    summary: 'Most security companies look alike on paper. What to check before you sign: the city license, the insurance certificate, who the officers work for, and who covers the post when something goes wrong.',
    shortAnswer: 'Check the security license for the city where your site is, since Colorado has no statewide license. Get a certificate of insurance before the first shift, and ask who trains, supervises, and covers each officer. Ask how a post starts and who answers when something goes wrong. The differences between companies show up after the contract starts.',
    body: [
      { p: 'Most security companies look alike on paper: licensed, insured, trained, available around the clock. The differences show up after the contract starts, when an officer calls out, a post order changes, or something goes wrong on a shift. These questions find those differences before you sign.' },
      { h: 'Check the license for the city your site is in' },
      { p: 'Colorado has no statewide license for security companies or officers. Cities such as Denver, Colorado Springs, and Pueblo license them instead, so a company licensed in one city is not automatically licensed in another. Ask for the license number in the city where your site is, and look it up yourself. If the post is armed, confirm the license covers armed work.' },
      { h: 'Ask for the insurance certificate, not a promise' },
      { p: 'Ask for a certificate of insurance before the first shift, and ask to be named as an additional insured if your lease, lender, or contract requires it. Check general liability and workers’ compensation, and for an armed post, that the coverage includes armed work. Compare the limits to what your own contracts and insurer require.' },
      { p: 'Two cities set a floor. Colorado Springs requires a contract security agency to carry commercial general liability of $1,000,000/$2,000,000, workers’ compensation and employer’s liability of $1,000,000, and automobile liability of $1,000,000, with the City as certificate holder. Denver requires a private security employer to carry at least $1,000,000 in general liability per occurrence, $100,000 in employer’s liability, and $100,000 in workers’ compensation. Those are the minimums to hold the license, not what your site needs.' },
      { h: 'Ask who the officers work for' },
      { p: 'Security companies staff posts with their own employees, independent contractors, or both. Either can work. What matters is that the answers are the same for every officer on your post: who trains them on your site, who supervises them, who covers for them when they call out, and whose insurance applies if one is hurt on your property. Ask the company to answer for every officer it would send, not only its employees.' },
      { h: 'Ask how a post starts' },
      { p: 'A good company walks your site before anything is signed, then sends a proposal scoped to that site: posts, hours, duties, armed or unarmed. A quote sent without a site walk is a guess. Ask who writes the post orders, and who trains the officer on them before the first shift.' },
      { h: 'Ask who covers a call-out' },
      { p: 'Every roster runs short sometimes. Ask what happens when an officer calls out at 2 a.m.: who finds the replacement, how fast, and whether the relief officer has ever seen your site. Ask for the company’s missed-shift record if it keeps one.' },
      { h: 'Ask whether you will see the same officers' },
      { p: 'Officers who know a site notice what is out of place. Officers who rotate every week do not. Ask whether the company keeps the same officers on a post, and how a new officer learns the site when someone does step in.' },
      { h: 'Ask who answers when something goes wrong' },
      { p: 'Ask for the name of the person you will call, and whether someone in leadership answers after hours. Ask how you will hear about a late officer, a staffing change, or an incident: a call, an email, a report, or the next invoice.' },
      { h: 'For federal agencies and prime contractors' },
      { list: [
        'Look up the company’s UEI on SAM.gov to confirm its registration is active.',
        'If it says it holds a GSA Schedule, look up the contract number on GSA eLibrary.',
        'If you need small-business or diverse-supplier credit, get the certificate numbers and confirm them with the certifier: the SBA for WOSB, WBENC for WBE, the city for local certifications.',
        'Ask for past performance on similar posts, and references you can call.',
      ] },
      { h: 'Documents to ask for before the first shift' },
      { list: [
        'The company’s license for the city where your site is, with its number.',
        'Each officer’s individual license in that city, where the city licenses officers, and for an armed post their firearm endorsement or armed license.',
        'A certificate of insurance with your company as certificate holder, and as additional insured if your contracts require it.',
        'The post orders for your site, or a draft, before the first shift.',
        'Who covers a call-out, by name and phone number.',
        'For federal work, the company’s SAM.gov registration and the certificate numbers for any small-business status you are counting.',
      ] },
      { h: 'Red flags' },
      { list: [
        'No license number for the city where your site is, or one you cannot verify.',
        'A price quoted without anyone seeing the site.',
        'No clear answer on who covers a call-out.',
        'No certificate of insurance before the first shift.',
        'A contact who can only be reached during business hours.',
      ] },
      { h: 'How Ares answers these' },
      { p: 'Ares holds what each city requires for armed and unarmed security across Colorado, from Colorado Springs, Denver, and Pueblo to the Western Slope and the San Luis Valley. Our city pages list each license number, with a link to look up the Colorado Springs and Denver licenses in the city’s own records. A member of our leadership walks every site before anything is signed, and we write the post orders for every post. Every officer we send, employee or contractor, trains on them with our leadership, on the post, before the first shift. Every contract has on-call scheduling behind it, and since 2021 we have missed fewer than 1% of shifts. We keep the same officers on a site whenever we can.' },
      { p: 'For federal buyers, Ares holds GSA MAS contract 47QSMS25D009Q, is active on SAM.gov (UEI XQXDN6E33SF4, CAGE 9KL18), and is an SBA-certified woman-owned small business (WOSB250470).' },
    ],
    faq: [
      { q: 'Does a security company need a state license in Colorado?', a: 'No. Colorado has no statewide license for security companies or officers. Cities such as Denver, Colorado Springs, and Pueblo license them instead, so check the license for the city where your site is.' },
      { q: 'What insurance should a Colorado security company carry?', a: 'Ask for a certificate of insurance before the first shift showing general liability and workers’ compensation, with coverage for armed work on an armed post, and limits that meet what your own contracts and insurer require. Colorado Springs requires a contract security agency to carry general liability of $1,000,000/$2,000,000, and $1,000,000 each in workers’ compensation and employer’s liability and in auto liability; Denver requires a private security employer to carry at least $1,000,000 in general liability, $100,000 in employer’s liability, and $100,000 in workers’ compensation.' },
      { q: 'What documents should I get from a security company before it starts?', a: 'Its license for the city where your site is, each officer’s license and any firearm endorsement, a certificate of insurance naming you as certificate holder, the post orders for your site, and the name and number of whoever covers a call-out.' },
      { q: 'Should a security company see my site before quoting?', a: 'Yes. A quote sent without a site walk is a guess. A good company walks the site first, then sends a proposal scoped to its posts, hours, and duties.' },
    ],
    sources: [SRC.sam, SRC.elibrary, SRC.denverSecurity, SRC.denverEmployer, SRC.cosAgency],
    related: [
      { label: 'Security guard licensing in Colorado', to: '/insights/colorado-security-licensing' },
      { label: 'Who covers the post when an officer calls out?', to: '/insights/relief-surge-coverage' },
      { label: 'Capability Statement', to: '/capability-statement' },
    ],
  },
  {
    // Topic 1 of the copy audit's Insights list (2026-10-19): what drives the price, with no
    // rates (the audit's note). Every Ares fact is already on the site: the site walk before
    // anything is signed, the scoped proposal, training on the post, on-call relief, the GSA
    // schedule, and the city licenses. The rest is general, checkable practice.
    // Refreshed 2026-11-19 (owner): 2027 minimum wages (Colorado $15.71, Denver $19.84, from August 2026 reports; Denver Labor's page did not show 2027 yet), a short answer up top for the 'how much' searches it ranks for (position ~7, no clicks), the city firearm endorsements, and federal price transparency (eLibrary price lists; GSA's SCLS guidance for orders).
    // Refreshed 2026-11-29 (owner, buyer-demand research): it ranks ~7 on page 1 with no clicks, and
    // the searches ask "per month", "armed", and "24/7". Rates stay unpublished (the owner's decision),
    // so it adds only the hours math (about 730 a month, 4.2 officers). A coverage planner and officer
    // pay a month were tried and cut the same day (owner: too much; pay figures anchor buyers below a
    // real quote).
    slug: 'security-guard-cost-colorado',
    title: 'How much do security guards cost in Colorado in 2027?',
    category: 'Buying security',
    date: '2026-10-19',
    dateLabel: 'October 19, 2026',
    ...U3,
    summary: 'Officer pay starts at the minimum wage where the post is: $15.71 an hour in Colorado and $19.84 in Denver from January 1, 2027. What a 24/7 post takes in hours a week and a month, what else is in the rate, and what drives the price up or down.',
    shortAnswer: 'Security guard cost depends on hours, armed or unarmed coverage, a fixed post or a patrol, and the duties, so most companies quote each site. Officer pay starts at the local minimum wage: $15.71 an hour in Colorado and $19.84 in Denver from January 1, 2027. A post staffed around the clock takes about 730 hours a month.',
    body: [
      { p: 'Two posts with the same title can differ in hours, arming, patrol, and duties, which is why we quote each site rather than publish rates. The rate a security company bills is higher than the officer’s pay, because it also covers payroll taxes, insurance, training, supervision, and the relief that keeps the post covered.' },
      { h: 'Hours are the biggest factor' },
      { p: 'A post is billed by the hour it is staffed, so the schedule sets most of the cost. A post staffed around the clock is 168 hours a week and about 730 hours a month (24 hours a day for 365 days, over 12 months). That is the work of 4.2 full-time officers at 40 hours a week, before anyone covers their vacations, sick days, and training. Holidays, overnight shifts, and overtime can raise the cost of the same hours.' },
      { p: 'Before asking for a quote, decide which hours actually need an officer. Many sites need a full post only at night and on weekends.' },
      { h: 'Wage rules set a floor' },
      { p: 'Officer pay is most of the price, and the law sets its floor. In 2026 Colorado’s minimum wage is $15.16 an hour and Denver’s is $19.29. On January 1, 2027, they rise to $15.71 and $19.84, so the same post costs more inside Denver. At Denver’s 2027 minimum, the officer pay alone for a post staffed around the clock is more than $3,300 a week, before payroll taxes, insurance, overtime, training, and supervision.' },
      { p: 'Market pay sits above the minimum. The Bureau of Labor Statistics’ May 2025 estimates put the average Colorado security guard at $45,870 a year, about $22 an hour, against $20.42 an hour nationally. Minimum wages change every January 1, so check the current figure for the city where your site is.' },
      { h: 'Armed or unarmed' },
      { p: 'Armed officers cost more. They need firearms training and current qualifications, and they carry more liability. In Denver and Colorado Springs an armed officer also needs a firearm endorsement on their city license, and Pueblo issues a separate armed license. Most sites are well served by unarmed officers; some contracts, insurers, and risks call for armed ones.' },
      { h: 'A fixed post or a patrol' },
      { p: 'A fixed post keeps one officer on site for the whole shift. A mobile patrol visits on a schedule and checks the site, so its cost is shared with other stops on the route. A site that needs eyes on it a few times a night may not need a full post.' },
      { h: 'What the post asks of the officer' },
      { list: [
        'Access control, visitor screening, or an access system to run.',
        'Restricted areas or escort duty, with their own rules for entry.',
        'Training on the site, its post orders, and its systems.',
        'Reports, logs, and checkpoints the client wants to review.',
      ] },
      { p: 'Each one adds skill or time, and so cost. Each one is also a reason the cheapest officer may not be the right one for the post.' },
      { h: 'Federal posts' },
      { p: 'On federal work, prices are easier to see. Every GSA Schedule holder’s price list is public on GSA eLibrary. Federal service contracts usually fall under the Service Contract Act, so on a security order the agency puts the Department of Labor wage determination for the place of performance into the order, and the contractor pays at least those wages and benefits. Schedule prices are nationwide, and GSA tells agencies to seek a price reduction when the work is in an area with lower rates.' },
      { h: 'Relief and supervision belong in the price' },
      { p: 'A low hourly rate can leave out what keeps a post covered: relief officers for call-outs and vacations, supervision, and training on the site. Ask what happens when an officer calls out, and whether that cover is part of the rate. At Ares, every contract has on-call scheduling behind it, and a member of our leadership trains each officer on the post before the first shift.' },
      { h: 'How to compare quotes' },
      { list: [
        'Give every vendor the same scope: posts, hours, armed or unarmed, and duties.',
        'Ask what the rate includes, such as relief, supervision, training, and reports.',
        'Ask for the vendor’s license in the city where the site is, since Colorado has no statewide security license.',
        'Ask to walk the site before anything is signed.',
      ] },
      { p: 'We walk every site before anything is signed, then send a scoped proposal for that site. Agencies can also order through our GSA Schedule, which carries pre-negotiated ceiling prices.' },
    ],
    faq: [
      { q: 'How much does a security guard cost in Colorado?', a: 'It depends on the hours, armed or unarmed coverage, and the duties, so most companies quote each site. Officer pay starts at the minimum wage where the post is, $15.71 an hour in Colorado and $19.84 in Denver from January 1, 2027, and the billed rate also covers payroll taxes, insurance, training, supervision, and relief.' },
      { q: 'What is the minimum wage for a security guard in Denver?', a: 'Denver’s citywide minimum wage applies to security officers working in Denver: $19.29 an hour in 2026, rising to $19.84 on January 1, 2027. The statewide minimum rises from $15.16 to $15.71.' },
      { q: 'How much more does armed security cost?', a: 'There is no set premium, but armed officers cost more than unarmed ones. They need firearms training, current qualifications, and in Denver and Colorado Springs a firearm endorsement on their city license, and they carry more liability. Ask vendors to quote the same post both ways.' },
      { q: 'How much do security guards make in Colorado?', a: 'The Bureau of Labor Statistics’ May 2025 estimates put the average Colorado security guard at $45,870 a year, about $22 an hour, against $20.42 an hour nationally.' },
      { q: 'How many officers does a 24/7 security post take?', a: 'A post staffed around the clock is 168 hours a week and about 730 hours a month, the work of 4.2 full-time officers at 40 hours a week, before relief for call-outs and vacations.' },
      { q: 'Do federal security contracts set officer wages?', a: 'Usually. Federal service contracts generally fall under the Service Contract Act, which sets wages and benefits for each area from the Department of Labor’s wage determination. On a GSA Schedule order, the agency names the wage determination for the place of performance.' },
    ],
    // Each source backs a claim in the article (2026-10-26): the state and Denver minimum wages, the
    // BLS pay estimates, the Service Contract Act wage determinations, and GSA's schedule prices.
    sources: [SRC.coWage, SRC.coWage2027, SRC.denverWage, SRC.denverWage2027, SRC.blsState, SRC.wageDeterminations, SRC.gsaScls, SRC.elibrary, SRC.denverGuards],
    related: [
      { label: 'Mobile Patrol', to: '/services/mobile-patrol' },
      { label: 'Commercial & Retail', to: '/industries/commercial-property' },
      { label: 'Armed or unarmed security: how to decide', to: '/insights/armed-or-unarmed-security' },
      { label: 'How to choose a security company in Colorado', to: '/insights/how-to-choose-a-security-company-colorado' },
    ],
  },
  {
    // First of the copy audit's monthly topics (owner asked for a draft, 2026-10-11). Every
    // fact is already on the site: the relief schedule's fill times (owner, 2026-10-10), the
    // missed-shift record, training on the post, and the certification numbers.
    slug: 'relief-surge-coverage',
    service: 'relief-surge-coverage',
    // Retitled as a question (web audit, 2026-10-18) so it stops competing with the service page.
    title: 'Who covers the post when an officer calls out?',
    category: 'Operations',
    date: '2026-10-11',
    dateLabel: 'October 11, 2026',
    ...U,
    summary: 'Every security roster runs short sometimes. What to arrange before a call-out, an inspection, or a contract change leaves a post empty.',
    shortAnswer: 'Arrange cover before the gap opens. Relief fills a regular post when its officer is out, overflow adds posts, and surge staffs a short busy stretch. Keep current post orders for every post, list the dates you know will be hard, and ask the security company how relief officers learn the site before their first shift.',
    body: [
      { p: 'Every security roster runs short sometimes. An officer calls out, a vacation lands on a holiday week, an inspection needs extra posts, or a contract changes hands. The sites that handle it well arranged the coverage before the gap opened.' },
      { h: 'Relief, overflow, and surge are different needs' },
      { list: [
        'Relief covers a regular post when its officer is out: call-outs, vacations, and training days.',
        'Overflow adds posts when a site adds entrances, phases, or hours.',
        'Surge staffs a short, busy stretch: an inspection, an outage or storm event, a construction phase, or a contract transition.',
      ] },
      { p: 'All three need officers who can stand the post on short notice and know its rules when they arrive.' },
      { h: 'What to line up in advance' },
      { list: [
        'Current post orders for every post that might need cover, so a relief officer works to the same instructions as the regular one.',
        'The dates you already know will be hard to cover, such as holidays, inspections, and planned shutdowns.',
        'What a new officer needs to get on site: badges, access lists, or an escort.',
        'Who calls for cover, who they call, and how much notice they can usually give.',
        'Uniforms, agreed up front.',
      ] },
      { h: 'Train before the shift, not during it' },
      { p: 'A relief officer who has never seen the site is the weakest point in a roster. Ask the security company how its relief officers learn a post. At Ares, a member of our leadership trains each officer on the post before the first shift, relief and surge officers included.' },
      { h: 'Ask how fast cover really comes' },
      { p: 'Get an answer for your posts, not a general promise. Posts we already staff are covered the same shift from our relief schedule. A new post usually takes about a week, because every officer trains on the site first.' },
      { p: 'Since 2021, Ares has missed fewer than 1% of shifts, with on-call scheduling in every contract.' },
      { h: 'For prime contractors and other security companies' },
      { p: 'Relief and surge work is often subcontracted. If you hold the contract, check that the subcontractor is licensed in the city where the site is, will work under your post orders, and counts toward your small-business goals. Ares is an SBA-certified woman-owned small business (WOSB250470) and a WBENC-certified Women\u2019s Business Enterprise (WBE2303571), licensed and bonded in Colorado Springs, Denver, and Pueblo, and holding what each other city we staff across Colorado requires.' },
    ],
    faq: [
      { q: 'How fast can Ares cover a call-out?', a: 'Posts we already staff are covered the same shift from our relief schedule. A new post usually takes about a week, because every officer trains on the site first.' },
      { q: 'What is the difference between relief and surge coverage?', a: 'Relief covers a regular post when its officer is out. Surge staffs a short, busy stretch, such as an inspection, an outage or storm event, a construction phase, or a contract transition.' },
      { q: 'Can a prime contractor subcontract relief coverage?', a: 'Yes. Check that the subcontractor is licensed in the city where the site is, will work under your post orders, and counts toward your small-business goals.' },
    ],
    related: [
      { label: 'Relief & Surge Coverage', to: '/services/relief-surge-coverage' },
      { label: 'Construction, Industrial & Logistics', to: '/industries/construction-industrial' },
      { label: 'Teaming & subcontracting', to: '/teaming' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
    ],
  },
  {
    // Refreshed 2026-11-19 (owner): each city's firearm rules spelled out, from the licensing article's sources (Denver's guard licensing FAQ, the Colorado Springs Contract Security Agency License page, the Pueblo PD application).
    // Refreshed 2026-11-29 (owner, buyer-demand research): "difference between armed and unarmed
    // security guard" and "armed or unarmed" sit on pages 2 to 6, so the difference is stated plainly
    // up top, from the city rules already in the article.
    slug: 'armed-or-unarmed-security',
    title: 'Armed or unarmed security: how to decide.',
    category: 'Buying security',
    ...D,
    ...U7,
    summary: 'Most sites need unarmed officers. Some need armed ones. The difference is what the officer may have to stop, and what the contract, the insurer, and the law require.',
    shortAnswer: 'Most sites need unarmed officers. Choose armed coverage when the officer may have to stop a serious threat, such as at cash handling, high-value goods, isolated night posts, or a site with a history of violence, or when the contract or insurer requires it. Armed officers cost more, carry more liability, and need a city firearm endorsement or armed license.',
    body: [
      { p: 'The choice is not about how serious a site is. It is what the officer may have to stop, and what the contract, the insurer, and the law require.' },
      { h: 'The difference between armed and unarmed security officers' },
      { p: 'An armed officer carries a firearm on duty. In Denver, Colorado Springs, and Pueblo that takes the city’s firearm endorsement or armed license on top of the officer’s security license, with firearms training and a current qualification, and it costs more. An unarmed officer carries no firearm and works by being seen, controlling who comes in, watching, reporting, and calling police when something needs them. Both are trained on the post and work from its post orders.' },
      { h: 'Start with the risk on site' },
      { p: 'Look at what is there and what has happened before. Armed coverage is usually considered for:' },
      { list: [
        'Cash handling, such as banks, cash rooms, and armored pickups.',
        'High-value or regulated goods, materials, or equipment.',
        'Isolated posts at night, far from help.',
        'A history of violence or armed incidents at or near the site.',
      ] },
      { p: 'Lobbies, offices, building entries, most retail, and construction sites are usually well served by trained, visible unarmed officers.' },
      { h: 'Check what you are required to have' },
      { p: 'Read the solicitation, the lease, and the insurance policy before deciding. Some federal posts and contracts specify armed officers. Some properties and insurers prohibit firearms on site. Either requirement settles the question.' },
      { h: 'Weigh the cost of getting it wrong' },
      { p: 'Armed officers cost more and carry more liability. An armed officer where a visible unarmed presence would do adds cost without adding much protection. An unarmed officer where the risk calls for an armed one leaves a gap.' },
      { h: 'What armed officers need' },
      { p: 'Colorado has no statewide security license, so the city where the post is sets the rules for armed officers:' },
      { list: [
        'Denver: a firearm endorsement on the officer’s security guard license. It takes at least five hours of classroom instruction and three hours of live fire from a POST- or NRA-certified instructor, with a range score of at least 80% within the last six months, and it renews every year.',
        'Colorado Springs: a firearm endorsement on the officer’s Private Security Guard license, backed by a 16-hour firearm safety and familiarization course. Concealed carry takes a concealed firearm endorsement and a Colorado concealed handgun permit, and any discharge must be reported within 24 hours.',
        'Pueblo: an armed license from the Pueblo Police Department, which adds a firearms training certificate to the basic training.',
      ] },
      { p: 'Ask any vendor for its license in the city where your site is, and confirm that each armed officer’s endorsement and firearms qualification are current at the time of post.' },
      { h: 'If you are not sure' },
      { p: 'Walk the site with the security company before anything is signed. A good vendor will tell you when unarmed coverage is enough.' },
    ],
    faq: [
      { q: 'What is the difference between armed and unarmed security guards?', a: 'An armed officer carries a firearm on duty, which in Denver, Colorado Springs, and Pueblo takes the city’s firearm endorsement or armed license, with firearms training and a current qualification. An unarmed officer carries no firearm and works by presence, access control, observation, and reporting. Armed coverage costs more and carries more liability.' },
      { q: 'Do most sites need armed security?', a: 'No. Lobbies, offices, most retail, and construction sites are usually well served by trained, visible unarmed officers. Armed coverage is usually considered for cash handling, high-value or regulated goods, isolated night posts, or a history of violence.' },
      { q: 'Who decides whether a post must be armed?', a: 'Often the contract, the lease, or the insurer. Some federal posts specify armed officers, and some properties and insurers prohibit firearms on site. Either requirement settles the question.' },
      { q: 'What does an armed security officer need in Colorado?', a: 'It depends on the city. Denver requires a firearm endorsement on the officer’s license, with at least five hours of classroom instruction, three hours of live fire, and a range score of at least 80%, renewed every year. Colorado Springs requires a firearm endorsement backed by a firearm safety and familiarization course. Pueblo issues an armed license that adds a firearms training certificate to the basic training.' },
      { q: 'Do armed security guards need a separate license in Denver?', a: 'Yes. Beyond the individual security guard license, an armed officer in Denver needs a firearm endorsement, which takes classroom and live-fire training and a qualifying range score, and renews every year.' },
    ],
    sources: [SRC.denverGuards, SRC.cosAgency, SRC.cosOrd2653, SRC.puebloGuard],
    related: [
      { label: 'Armed Security Officers', to: '/services/armed-security-officers' },
      { label: 'Unarmed Security Officers', to: '/services/unarmed-security-officers' },
      { label: 'Armed security guards in Colorado: what to require before they carry', to: '/insights/hiring-armed-security-colorado' },
      { label: 'Security guard licensing in Colorado', to: '/insights/colorado-security-licensing' },
      { label: 'How much do security guards cost in Colorado in 2027?', to: '/insights/security-guard-cost-colorado' },
    ],
  },
  {
    // Refreshed 2026-11-19 (owner): it was the thinnest article (about 200 words) and ranks around 28 for 'post orders', 'what does post security mean', and 'security guard post orders example' (around 70). Added what 'post' means, general orders, a sample outline, an example entry, and paper versus electronic post orders.
    slug: 'what-is-a-post-order',
    title: 'What a security post order is, with an example.',
    category: 'Operations',
    ...D,
    ...U2,
    summary: 'A post order is the written instruction set for one security post. What “post” means, what a good post order covers, a sample outline with an example entry, and how to keep it current on paper or on a device.',
    shortAnswer: 'A post order is the written instruction set for one security post, such as a gate, lobby desk, loading dock, or patrol route. It covers the post’s hours and purpose, duties in shift order, access rules, patrol checkpoints, who to call for each problem, what to log, and when the order was last revised and approved.',
    body: [
      { p: 'A post order is how a site gets the same coverage on every shift, whoever is standing the post.' },
      { h: 'What “post” means in security' },
      { p: 'A post is the place an officer is assigned to work from: a gate, a lobby desk, a loading dock, a control room, or a patrol route. Post orders are the instructions for that one post. Many sites also have general orders, the rules that apply to every officer at every post, such as conduct, uniforms, and how to report an emergency. Post orders add what is specific to the post.' },
      { h: 'What a good post order covers' },
      { list: [
        'The post itself: location, hours, and whether it is fixed or patrol.',
        'Its purpose: what the post is there to protect or control.',
        'Duties, in the order they happen on a shift.',
        'Access rules: who may enter, what they must show, and what to do when someone does not qualify.',
        'Patrol routes and checkpoints, and how each is logged.',
        'Who to call, in order, for each kind of problem.',
        'What to write down, and where the reports go.',
        'When the order was last revised, and who approved it.',
      ] },
      { h: 'A sample post order outline' },
      { p: 'Here is how those sections read for a single gate post. The details are an example; every site’s are its own.' },
      { list: [
        'Post and hours: North gate, fixed post, weekdays 6:00 a.m. to 6:00 p.m.',
        'Purpose: control vehicle and pedestrian entry to the north lot and the loading dock.',
        'Start of shift: open the gate at 6:00, test the radio, read the pass-down log, and check today’s delivery list.',
        'Access: badge holders enter; visitors sign in and wait at the gate for their host.',
        'Deliveries: match the driver and company to the delivery list, send trucks to dock 3, and log the time in and out.',
        'Patrol: walk the north fence line at 10:00 and 2:00 and log each checkpoint.',
        'Contacts, in order: 911 for any emergency, then the site supervisor, then the facilities manager, then the security company’s on-call supervisor.',
        'Reports: log every entry and denial; write an incident report before the end of the shift.',
        'End of shift: brief the relief officer, write the pass-down log, and lock the gate at 6:00.',
        'Last revised: the date, and who approved it.',
      ] },
      { h: 'An example entry' },
      { p: 'Each duty should say exactly what the officer does, in order. For example, a visitor without an appointment: do not admit them. Ask for their name, company, and who they are there to see. Call the host at the number on the contact list. If the host approves, sign the visitor in, issue a visitor pass, and log the time and the host’s name. If the host does not answer, the visitor waits outside the gate, and the officer notes it in the log.' },
      { h: 'A full sample post order' },
      { p: 'Here is a complete one, the kind of post order Ares writes for a contractor escort post on a military installation: post information, who does what, start of shift, entry and inspection, custody of items, stop-work, emergencies, reporting, and the officer’s acknowledgment. Values that differ from site to site, such as the escort ratio and the entry point, are left blank in yellow. It is a sample, not the post order for any real site.' },
      { doc: SAMPLE_POST_ORDER },
      { h: 'Who writes it' },
      { p: 'The security company writes it with the client. The client knows the site and its rules. The security company knows how to turn them into instructions an officer can follow at three in the morning.' },
      { h: 'Paper or electronic post orders' },
      { p: 'Post orders used to live in a binder at the post. Many sites now keep them in a guard management app or a shared document on the officer’s device, which makes it easier to push a change to every shift at once, add photos and maps, and record that each officer has read the latest version. Either way the rule is the same: one current version, at the post, that every officer has read. Keep a printed copy as a backup for when a device or the network fails.' },
      { h: 'Keep it current' },
      { p: 'A post order is only as good as its last update. Change it when gates, hours, tenants, or contacts change, and retrain the officers who stand the post.' },
      { p: 'At Ares we write the post orders for every post with the client, and a member of our leadership trains each officer on them, on the post, before the first shift.' },
    ],
    faq: [
      { q: 'What is a security post order?', a: 'The written instruction set for one security post: its location and hours, its purpose, the duties in order, access rules, patrol routes and checkpoints, who to call for each kind of problem, and what to report.' },
      { q: 'What does post security mean?', a: 'In security, a post is the place an officer is assigned to work from, such as a gate, a lobby desk, a loading dock, or a patrol route, and post security is coverage built around those posts. Post orders are the instructions for that one post; general orders apply to every post at a site.' },
      { q: 'What is the difference between general orders and post orders?', a: 'General orders apply to every officer at every post, such as conduct, uniforms, and emergency reporting. Post orders add what is specific to one post: its hours, duties, access rules, and contacts.' },
      { q: 'Who writes post orders?', a: 'The security company writes them with the client. The client knows the site and its rules; the security company turns them into instructions an officer can follow on any shift.' },
      { q: 'How often should post orders be updated?', a: 'Whenever gates, hours, tenants, or contacts change, with the officers who stand the post retrained on the change. Each version should show when it was revised and who approved it.' },
      // From Search Console (owner, 2026-12-10): "what is the purpose of post orders" and its variants.
      { q: 'What is the main purpose of post orders?', a: 'To give the officer on a post site-specific instructions: the duties for each shift, who may enter, and what to do and whom to call in an emergency. Post orders are not the schedule or the incident log; the schedule and the daily reports do those jobs.' },
    ],
    related: [
      { label: 'Unarmed Security Officers', to: '/services/unarmed-security-officers' },
      { label: 'Access Control Officers', to: '/services/access-control' },
      { label: 'Who covers the post when an officer calls out?', to: '/insights/relief-surge-coverage' },
      { label: 'What an access control officer does, and when a site needs one', to: '/insights/what-does-an-access-control-officer-do' },
    ],
  },
  {
    // Refreshed 2026-11-19 (owner): its search title promised a checklist the page did not have. Added the checklist and building on a military installation or federal site (DoDM 5200.08 Vol. 3, as in the escort article), with Ares' facts as on the site.
    // Refreshed 2026-11-29 (owner, buyer-demand research): "construction gate security" sits ~18 and
    // copper theft is Colorado Springs' sharpest site-security story of 2026 (KRDO, May 4; The Gazette
    // via Police1, May 28: Lumen's 99 incidents, about $680K, against 78 in 2025; CenturyLink's 40+
    // Colorado Springs cases and $440K+; HB26-1101 signed, date not given). Added what a gate officer
    // does and a copper section. Nothing claims Ares stopped a theft.
    slug: 'construction-site-security',
    title: 'Construction site security: a checklist for every phase of a build.',
    category: 'Operations',
    ...D,
    ...U4,
    summary: 'An active build is open in ways a finished building is not. A checklist for the gate, the perimeter, and after hours, copper and wire theft, how coverage should change as the site does, and what changes on a military installation or federal site.',
    shortAnswer: 'Secure a build with one logged entry for people and one for deliveries, a current list of who may be on site, lighting, locked equipment keys, and copper, wire, and tools stored out of sight. Log perimeter rounds, cover after hours with an officer, a patrol, or both, and review coverage at every phase.',
    body: [
      { p: 'An active build is open in ways a finished building is not. Fences move, gates change, and equipment and materials sit on the ground overnight. Most theft and trespass happen in the hours nobody is there.' },
      { h: 'The gate' },
      { p: 'Every person, vehicle, and delivery that enters should be checked against a list and logged. A staffed gate is also the simplest deterrent a site has.' },
      { p: 'On a busy build the gate officer checks workers against the day’s list, matches trucks to the delivery schedule, and calls the superintendent before letting in anyone who is not on the list. Name who sends the gate that list each morning.' },
      { h: 'Copper and wire theft' },
      { p: 'Copper wire theft spiked in Colorado in 2026, and Colorado Springs was hit hardest. Lumen counted 99 copper wire thefts across the state in the first months of the year, about $680,000 in damage, against 78 in all of 2025, and in Colorado Springs alone CenturyLink counted more than 40 cases and more than $440,000 in damage. The state answered with HB26-1101, which tightens how scrap dealers may buy and pay for the metal used in utility and telecom networks. The same metal sits on every build: wire, cable, and pipe waiting to go in.' },
      { p: 'On site, wire and copper are safest delivered close to when they go in, locked in a container or cage out of sight, and on a perimeter round or under an officer’s eye after hours. Copper left on the ground overnight is the easiest target on a site.' },
      { h: 'The perimeter' },
      { p: 'Rounds on a set schedule catch cut fences, open gates, and damage before they become losses. Each checkpoint should be logged with a time.' },
      { h: 'After hours' },
      { p: 'Sites that close at night need either an officer on post or a patrol that checks the site on a schedule and responds when an alarm trips. Many builds use both at different phases.' },
      { h: 'A construction site security checklist' },
      { list: [
        'One controlled entry for people and one for deliveries, each logged.',
        'A current list of who may be on site, updated when trades come and go.',
        'A delivery schedule the gate can check trucks against.',
        'Lighting on the gate, the laydown yard, and tool storage.',
        'Equipment keys locked away, and machines disabled or blocked in at night.',
        'Copper, wire, tools, and fuel stored out of sight or under watch.',
        'Perimeter checkpoints, logged with a time on every round.',
        'After-hours coverage: an officer on post, a patrol on a schedule, or both.',
        'Alarms or cameras, with a named person who responds when one trips.',
        'Post orders that say who to call, in order, for a break-in, an injury, or a fire.',
        'A date to review coverage at each change of phase.',
      ] },
      { h: 'Change coverage as the site changes' },
      { p: 'A build at excavation needs different coverage than a build at fit-out. Revisit the post orders and staffing whenever gates, hours, or the value on site change.' },
      { h: 'Building on a military installation or federal site' },
      { p: 'Federal construction adds access rules of its own. Every worker needs base access before the first day, and most crews get through the gate on their own pass. The escorts are for restricted areas inside the base, which admit only people authorized for unescorted entry to that area. Workers without that authorization can still work there under an escort, and on a busy job that can mean escorts every shift. Many general contractors staff restricted-area escorts and access control as a security post so the trades keep working. On a federal contract, a small-business security subcontractor can also count toward the prime’s subcontracting goals.' },
      { p: 'Ares staffs armed and unarmed security across Colorado and holds what each city requires. Since 2025, Ares has provided restricted-area escort and access control on a Space Force base in Colorado, as a subcontractor on a federal construction program.' },
    ],
    faq: [
      { q: 'What should a construction site security checklist include?', a: 'A controlled gate with a log, a current list of who may be on site, a delivery schedule, lighting, locked equipment keys, secured materials, logged perimeter rounds, after-hours coverage, alarms with someone to respond, post orders with a call list, and a review of coverage at each phase.' },
      { q: 'When does construction site theft usually happen?', a: 'Most theft and trespass on a build happen after hours, when nobody is on site. That is when an officer on post or a scheduled patrol matters most.' },
      { q: 'Does a construction site need a guard or a patrol?', a: 'It depends on the phase and the value on site. A staffed gate controls who enters during work hours; after hours, a site needs an officer on post or a patrol that checks it on a schedule and responds to alarms. Many builds use both at different phases.' },
      { q: 'What should a construction gate officer log?', a: 'Every person, vehicle, and delivery that enters, checked against a list, with the time.' },
      { q: 'How do you protect a construction site from copper theft?', a: 'Have wire and copper delivered close to when it goes in, lock it in a container or cage out of sight, and keep it on a perimeter round or under an officer’s eye after hours. Copper theft rose sharply in Colorado in 2026, with Colorado Springs among the hardest hit.' },
      { q: 'Do construction workers need an escort on a military base?', a: 'Usually only inside restricted areas. Most crews get onto the base on their own pass, but a restricted area admits only people authorized for unescorted entry to it, so workers without that authorization work there under an escort. Many contractors staff those escorts as a security post.' },
    ],
    sources: [
      { label: 'DoDM 5200.08, Volume 3: Physical Security Program: Access to DoD Installations', url: 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520008_vol3.pdf' },
      { label: 'Colorado law aims to crack down on copper wire crime (The Gazette, via Police1, May 28, 2026)', url: 'https://www.police1.com/911-and-dispatch/colo-law-aims-to-crack-down-on-copper-wire-crime-as-theft-spike-puts-911-services-at-risk' },
      { label: 'Growing concern of copper theft in Colorado Springs (KRDO, May 4, 2026)', url: 'https://krdo.com/news/2026/05/04/growing-concern-of-copper-theft-in-colorado-springs-having-the-most-cases-in-the-state/' },
    ],
    related: [
      { label: 'Construction, Industrial & Logistics', to: '/industries/construction-industrial' },
      { label: 'Mobile Patrol', to: '/services/mobile-patrol' },
      { label: 'What a security post order is, with an example', to: '/insights/what-is-a-post-order' },
      { label: 'Escorted access on military bases: how escorts work', to: '/insights/contractor-escorts-military-bases' },
      { label: 'What prime contractors look for in a small-business security subcontractor', to: '/insights/what-primes-look-for-security-subcontractor' },
    ],
  },
  {
    // Refreshed 2026-11-19 (owner): ranks around 11. Added how to find schedule holders on eLibrary by SIN, and how Service Contract Labor Standards wage determinations work on schedule orders (GSA's SCLS guidance).
    // Refreshed 2026-12-04 (owner, Bing: 21 Copilot citations in 3 months): escort and access control.
    // GSA's own SIN 561612 text (eLibrary, checked 2026-12-04) is "Protective Service Occupations ...
    // to support on-site security operations, such as security guards, alarm monitors, baggage
    // inspectors, corrections and court security officers, etc." It names neither escort nor access
    // control, so the article says so and does not claim they are named. GSA Advantage's Services
    // search reports "Matches found in Terms & Conditions" (checked 2026-12-04). Ares is not claimed
    // to come up in those searches (owner: the price list wording is being updated).
    slug: 'buying-security-through-gsa',
    title: 'How agencies can buy security services through a GSA Schedule.',
    category: 'Federal & teaming',
    ...D,
    ...U6,
    summary: 'The GSA Multiple Award Schedule lets agencies order security services at pre-negotiated ceiling prices through streamlined procedures. How ordering works, what security work fits SIN 561612, including escort and access control posts, how to find schedule holders in Colorado, how wage determinations apply, and how to check a vendor.',
    shortAnswer: 'Federal agencies can order security officers through the GSA Multiple Award Schedule under SIN 561612, Protective Service Occupations. Orders follow FAR subpart 8.4, usually through a request for quotes on GSA eBuy, with no new full and open competition. Agencies can set orders aside for small and women-owned small businesses and find holders in GSA eLibrary.',
    body: [
      { p: 'The GSA Multiple Award Schedule (MAS) is a set of long-term, government-wide contracts with pre-negotiated ceiling prices.' },
      { h: 'How ordering works' },
      { p: 'Agencies place orders against a vendor’s schedule contract using the ordering procedures in FAR subpart 8.4, often by sending a request for quotes to schedule holders through GSA eBuy. There is no need to open a new full and open competition, and agencies can still ask for a price reduction on a specific order.' },
      { h: 'What security work can be ordered this way' },
      { p: 'GSA describes SIN 561612 as protective service occupations that support on-site security operations, such as security guards, alarm monitors, baggage inspectors, and corrections and court security officers. A security order has to fit that scope and the services on the vendor’s own schedule contract.' },
      { list: [
        'Armed and unarmed officer posts. The SIN names security guards without dividing them into armed and unarmed, so check which guard labor categories each vendor’s price list offers.',
        'Access control and restricted-area escort. GSA’s description does not name these posts. Many SIN 561612 holders describe access control or escort work in their terms and price lists, and whether a particular post fits the SIN and a vendor’s contract is for the ordering contracting officer to confirm.',
      ] },
      { h: 'Set-asides' },
      { p: 'Agencies may set aside orders under the schedule for small businesses, including women-owned small businesses, at their discretion.' },
      { h: 'How to find schedule holders' },
      { list: [
        'Search GSA eLibrary for SIN 561612 to list every contractor on it, with each one’s city and state.',
        'Open a contractor’s page for its socioeconomic status, contract period, and price list.',
        'Search GSA Advantage’s Services catalog for the post you need together with the state, such as “escort Colorado” or “access control Colorado”. The search matches words in each contractor’s Terms & Conditions and price list, so it finds vendors whose documents name that work. It also returns vendors that do other kinds of work, so check that each one holds SIN 561612. The SIN 561612 list on eLibrary has its own search of terms and price lists, which keeps the results to that SIN.',
        'Send a request for quotes through GSA eBuy to the schedule holders you choose, or set the order aside for small businesses.',
      ] },
      { h: 'Wage determinations on security orders' },
      { p: 'Security services fall under the Service Contract Labor Standards, and the Department of Labor’s wage determinations are built into every schedule contract that offers services. When an agency places a security order, its ordering contracting officer identifies the place of performance and names the wage determination for that location in the order, and the contractor pays at least those wages and benefits. Wage determinations differ by area, so a post in Denver and a post in Pueblo can carry different minimums.' },
      { p: 'Schedule prices are nationwide. GSA tells agencies to seek a price reduction when the work is in an area with lower wage rates, and after the annual wage determination update a contractor may ask for an order price adjustment, at the ordering contracting officer’s discretion.' },
      { h: 'How to check a vendor' },
      { list: [
        'Look up the contract number on GSA eLibrary to confirm the schedule and SIN.',
        'Look up the vendor’s UEI on SAM.gov to confirm the registration is active.',
        'Ask for the vendor’s licenses in the city where the work is, since Colorado has no statewide security license.',
      ] },
      { h: 'Ares on the schedule' },
      { p: 'Ares staffs armed and unarmed security officers, access control posts, and restricted-area escorts in Colorado. It holds GSA MAS contract 47QSMS25D009Q under SIN 561612, is active on SAM.gov (UEI XQXDN6E33SF4, CAGE 9KL18), and is an SBA-certified woman-owned small business (WOSB250470).' },
    ],
    faq: [
      { q: 'Which GSA Schedule SIN covers security guard services?', a: 'SIN 561612, Protective Service Occupations, under the GSA Multiple Award Schedule. GSA describes it as protective service occupations that support on-site security operations, such as security guards, alarm monitors, baggage inspectors, and corrections and court security officers.' },
      { q: 'Can an agency buy restricted-area escort or access control through a GSA Schedule?', a: 'GSA’s description of SIN 561612 does not name escort or access control posts; it covers protective service occupations that support on-site security operations, such as security guards. Many SIN 561612 holders describe access control and escort work in their terms and price lists. Search for those words on GSA Advantage or within the SIN on eLibrary, read the vendor’s price list, and confirm with the ordering contracting officer that the post fits the SIN and the vendor’s contract.' },
      { q: 'Does an agency need full and open competition to order from a GSA Schedule?', a: 'No. Orders follow the procedures in FAR subpart 8.4, often through a request for quotes sent to schedule holders on GSA eBuy, and agencies can still ask for a price reduction on a specific order.' },
      { q: 'Can GSA Schedule orders be set aside for small businesses?', a: 'Yes. Agencies may set aside orders under the schedule for small businesses, including women-owned small businesses, at their discretion.' },
      { q: 'How do I find GSA Schedule security contractors in Colorado?', a: 'Search GSA eLibrary for SIN 561612. The list shows each contractor’s city and state, and each contractor’s page shows its socioeconomic status, contract period, and price list. To find vendors for a particular post, search GSA Advantage’s Services catalog for the post and the state, such as “escort Colorado”, which matches words in contractors’ Terms & Conditions and price lists.' },
      { q: 'Do Service Contract Act wages apply to GSA Schedule security orders?', a: 'Yes. Security services are covered by the Service Contract Labor Standards. The ordering contracting officer names the wage determination for the place of performance in the order, and the contractor must pay at least those wages and benefits.' },
    ],
    sources: [SRC.sin561612, SRC.far84, SRC.elibrary, SRC.gsaAdvantage, SRC.gsaScls, SRC.wageDeterminations, SRC.sam],
    related: [
      { label: 'Government & Defense', to: '/industries/government-defense' },
      { label: 'Capability Statement', to: '/capability-statement' },
      { label: 'How to choose a security company in Colorado', to: '/insights/how-to-choose-a-security-company-colorado' },
    ],
  },
  {
    // Expanded 2026-10-26 for AI search: the article now answers what each city requires of
    // companies and officers, from the cities' own pages, and settles the statewide question with
    // the state's 2023 sunrise review and HB25-1262 (postponed indefinitely, April 7, 2025). The
    // slug stays; the title now names the guard license, the way people search for it.
    // Refreshed 2026-11-29 (owner, buyer-demand research): the best-clicked article and 10 Copilot
    // citations. The licensing questions people typed into Bing are now headings (getting and
    // renewing a Denver license, whether the state licenses companies, POST certification), from
    // Denver's guard FAQ and its employer application page (checked 2026-11-29). Colorado Springs
    // stays at the City license page's $1,000,000/$2,000,000 general liability and $1,000,000 for
    // workers' comp/employer's liability and auto (Ordinance 26-53, effective Oct 5, 2026; the
    // patch's $1M/$500K/$100K were the old code's limits, and the City's code site, still pending
    // codification, shows them), and the 2027-2029 fees ($135, $160, $190, late +50%). Added the
    // other seven Ares cities (CITIES in locations/data.ts) and how to check a company. Not answered
    // yet, so not claimed: Pueblo County's armed rules.
    // 2026-12-04 (owner, Bing: "Does a subcontracted security officer need a local office in Pueblo?"):
    // the City's Merchant Patrol chapter (Title IX, Ch. 12, read in full on Municode 2026-12-04) has no
    // office or place-of-business requirement. The answer says the chapter has none (our reading of the
    // code, owner OK), what it does require (9-12-2, 9-12-3, 9-12-6), and to confirm other City rules.
    slug: 'colorado-security-licensing',
    title: 'Security guard licensing in Colorado: what each city requires.',
    category: 'Licensing',
    ...D,
    ...U7,
    summary: 'Colorado has no statewide security license. What Denver, Colorado Springs, Pueblo, and nine other cities require of security companies and officers, how to get and renew a Denver license, and how to check a company’s license and insurance.',
    shortAnswer: 'Colorado has no statewide license for security companies or officers. Cities license them instead, so the rules depend on where the post is. Denver, Colorado Springs, and Pueblo each license individual officers, with their own training, background, insurance, and firearm rules. Many other Colorado cities license no security at all, so ask any company for the license in your city.',
    body: [
      { h: 'Are Colorado security companies licensed by the state?' },
      { p: 'No. In 2023 the state’s Office of Policy, Research and Regulatory Reform studied a request to license security guards statewide. It did not recommend a state license; it recommended standard minimum training instead. A 2025 bill to create state licenses, HB25-1262, was postponed indefinitely in committee on April 7, 2025, and did not become law. For now, the city is the licensing authority.' },
      { h: 'Denver' },
      { list: [
        'Security companies need a Private Security Employer license, renewed every year: a $100 application fee and a $100 license fee with one to 24 guards in Denver, $200 each with 25 or more.',
        'For the whole term, the employer must carry at least $1,000,000 in general liability per occurrence, $100,000 in employer’s liability, and $100,000 in workers’ compensation.',
        'Each officer needs an individual security guard license before starting work. A guard’s firearm, plainclothes, or explosive-detection canine endorsement needs a letter from the guard’s employer, signed by both.',
      ] },
      { h: 'How to get a Denver security guard license' },
      { p: 'Denver’s individual security guard license is what people often call a Denver guard card: the city makes a badge from the photo you upload when you apply. Colorado itself issues no guard card.' },
      { list: [
        'Get hired by a company that holds a Denver Private Security Employer license. The employer completes a letter of hire, signed by the employer and by you, within 60 days of your application.',
        'Complete the 16-hour course from an eligible training provider. It covers a guard’s duties, communication, working with law enforcement, and use of force. Some employers are eligible providers and train their own officers.',
        'Gather the rest: an affidavit of your criminal and employment history (five years of employment or education), a certificate of physical and mental fitness from a physician, physician assistant, or registered nurse licensed in Colorado, an FBI background check, a headshot, and valid ID.',
        'Apply to Denver Business Licensing before your first shift. The city aims to finish an application within seven days.',
        'For an armed post, add a firearm endorsement: at least five hours of classroom instruction and three hours of live fire from a POST- or NRA-certified instructor, with a range score of at least 80% within the last six months. It renews every year.',
      ] },
      { h: 'When can you renew a Denver security guard license?' },
      { p: 'Denver’s guidance is to apply for the new license 30 days before the current one expires. A renewal takes an 8-hour refresher course on the same topics as the first course, and a firearm endorsement needs a qualifying range score of at least 80% within the last six months.' },
      { h: 'Does an armed officer in Denver need POST certification?' },
      { p: 'No. In Colorado, POST certification is for peace officers. Denver requires an armed security officer’s firearms training to be taught by a POST- or NRA-certified instructor; the officer holds the city’s security guard license and its firearm endorsement.' },
      { h: 'Colorado Springs' },
      { list: [
        'Companies that provide officers on contract need a Contract Security Agency license, valid for one year from the date it is issued or renewed. The annual fee is $135 in 2027, $160 in 2028, and $190 in 2029, and a late renewal adds half the fee.',
        'The agency must carry commercial general liability of $1,000,000/$2,000,000, workers’ compensation and employer’s liability of $1,000,000, and automobile liability of $1,000,000, with the City of Colorado Springs as certificate holder.',
        'Each officer needs a Private Security Guard license (the Private Security Officer license until October 5, 2026), renewed every year, with a background check, a certificate from a security officer training program, and a request for issuance from the agency.',
        'Carrying a firearm takes a firearm endorsement, backed by a 16-hour firearm safety and familiarization course. Concealed carry takes a concealed firearm endorsement and a Colorado concealed handgun permit, and conducted energy weapons take their own endorsement.',
        'Any firearm or conducted energy weapon discharge must be reported to the City Clerk within 24 hours.',
      ] },
      { h: 'Pueblo' },
      { list: [
        'The Pueblo Police Department licenses security guards, with separate unarmed and armed licenses.',
        'An unarmed license takes a basic security guard training certificate from an approved training company, two reference letters from local residents, fingerprints, and a records check. A felony in the last 10 years is grounds for denial.',
        'An armed license adds a firearms training certificate.',
        'Licenses expire on December 31 of the year they are issued, so Pueblo guards renew every year.',
        'The City also licenses the security company, under its Merchant Patrol code (Title IX, Chapter 12): a merchant patrol or security guard service license, with a bond and liability insurance. The application needs written statements from two reputable citizens of the City who have known the applicant for at least two years. Pueblo officers must work for a licensed company.',
        'The chapter does not require the company or its officers to have an office in Pueblo.',
      ] },
      { h: 'The other cities we staff' },
      { p: 'Most Colorado cities license no security, though many require a business license of any company working there. What the other nine cities where Ares works require, from each city’s code, its own licensing pages, and its written answers to Ares:' },
      { list: [
        'Aurora: no security license; a general business license, on a two-year term, for any business with employees working in the city.',
        'Lakewood: no security license; the City’s sales and use tax license, which serves as its business license, on a two-year term.',
        'Fort Collins: the City’s sales and use tax license, which it calls its business license, for a company that sends employees to work in the city.',
        'Grand Junction: no city license for security companies.',
        'Glenwood Springs: a city business license, on a two-year term.',
        'Montrose: no business license; a sales tax license applies to retail only.',
        'Durango: a city business license, renewed each year.',
        'Alamosa: a contract security license for the company and for every officer.',
        'Trinidad: a city business license, renewed each year.',
      ] },
      { p: 'The state’s 2023 review also found Greeley licensing security guards. Rules change, so check with the city where your site is before you hire.' },
      { h: 'How to check a security company’s license and insurance' },
      { list: [
        'Ask for its license number in the city where your site is, and look it up in the city’s own records.',
        'Ask whether every officer it would send holds an individual license in that city, where the city licenses officers.',
        'For an armed post, ask for each officer’s firearm endorsement or armed license, and confirm it is current.',
        'Ask whether it is bonded, and for a certificate of insurance naming you as certificate holder. Compare its limits with the city’s minimums above and with what your own contracts require.',
        'Ask who trains its officers, and whether it is an approved training provider in that city.',
      ] },
      { h: 'For officers: do you need a license to work security in Colorado?' },
      { p: 'In Denver, Colorado Springs, and Pueblo, yes. You need the city’s individual license before you stand a post there, and a firearm endorsement or armed license to carry on duty. The training comes first, from a provider the city approves; some security companies, Ares included, are approved providers.' },
      { h: 'Ares’ licenses' },
      { p: 'Ares is licensed and bonded for armed and unarmed security in Colorado Springs (Contract Security Agency license 0850744L), Denver (Private Security Employer license 2021-BFN-0001984), and Pueblo (merchant patrol and security license 26422, through the Pueblo Police Department), and is an approved training provider for armed and unarmed officers in all three cities. Each license is listed on our city pages, with a way to verify it or request a copy. Beyond those three we hold what Aurora, Lakewood, Fort Collins, Grand Junction, Glenwood Springs, Montrose, Durango, Alamosa, and Trinidad each require; our Service Areas page lists them city by city. Ask for copies of our licenses and our certificate of insurance when you request a quote.' },
    ],
    faq: [
      { q: 'Does Colorado have a statewide security guard license?', a: 'No. Colorado has no statewide license for security companies or officers. A 2025 bill to create one, HB25-1262, was postponed indefinitely in committee and did not become law. Cities such as Denver, Colorado Springs, and Pueblo license security themselves.' },
      { q: 'Is there a Colorado guard card?', a: 'Not a statewide one. Colorado issues no guard card or state security license. Cities license guards themselves: Denver, for example, issues an individual security guard license with a badge made from the guard’s photo, and the guard must first be hired by a company with a Denver Private Security Employer license. That license is what people usually mean by a Denver guard card.' },
      { q: 'How do you get a Denver security guard license?', a: 'Get hired by a company with a Denver Private Security Employer license, which signs a letter of hire with you. Complete the 16-hour course from an eligible training provider, then apply with an FBI background check, a fitness certificate, an affidavit of your criminal and employment history, a headshot, and valid ID. The city aims to finish an application within seven days.' },
      { q: 'How early can you renew a Denver security guard license?', a: 'Denver’s guidance is to apply for the new license 30 days before the current one expires, with an 8-hour refresher course. A firearm endorsement also needs a range score of at least 80% within the last six months.' },
      { q: 'What insurance does Colorado Springs require of a security company?', a: 'A contract security agency must carry commercial general liability of $1,000,000/$2,000,000, workers’ compensation and employer’s liability of $1,000,000, and automobile liability of $1,000,000, with the City of Colorado Springs as certificate holder.' },
      { q: 'Does a subcontracted security officer need a local office in Pueblo?', a: 'Pueblo’s Merchant Patrol code (Title IX, Chapter 12) has no office requirement for the officer or the company. What it requires is licensing: the officer holds a Pueblo security guard license and works for a company that holds the City’s merchant patrol or security guard service license, with a bond and liability insurance, and working for an unlicensed company is unlawful. Other City requirements outside that chapter can still apply, so confirm with the City for your site.' },
      { q: 'What insurance does Denver require of a security company?', a: 'A private security employer must carry at least $1,000,000 in general liability per occurrence, $100,000 in employer’s liability, and $100,000 in workers’ compensation for the whole term of its license.' },
    ],
    sources: [
      SRC.denverGuards,
      SRC.denverSecurity,
      SRC.denverEmployer,
      SRC.cosAgency,
      SRC.cosOrd2653,
      SRC.puebloGuard,
      { label: 'Pueblo Code of Ordinances, Title IX, Chapter 12, Merchant Patrol (Municode)', url: 'https://library.municode.com/co/pueblo/codes/code_of_ordinances?nodeId=TITIXLIPE_CH12MEPA' },
      { label: '2023 Sunrise Review: Private Security Guards (Colorado DORA, COPRRR)', url: 'https://coprrr.colorado.gov/sites/coprrr/files/documents/2023-Sunrise-Private-Security-Guards.pdf' },
      { label: 'HB25-1262, Regulate Private Security Officers & Agencies (Colorado General Assembly)', url: 'https://leg.colorado.gov/bills/hb25-1262' },
    ],
    related: [
      { label: 'Colorado Springs', to: '/locations/colorado-springs' },
      { label: 'Denver', to: '/locations/denver' },
      { label: 'Pueblo', to: '/locations/pueblo' },
      { label: 'Every city we staff, and what each requires', to: '/locations' },
      { label: 'Armed or unarmed security: how to decide', to: '/insights/armed-or-unarmed-security' },
      { label: 'How to choose a security company in Colorado', to: '/insights/how-to-choose-a-security-company-colorado' },
      { label: 'Careers', to: '/careers' },
    ],
  },
];

export const insightBySlug = (slug?: string) => INSIGHTS.find((i) => i.slug === slug);
