import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import { GBP_URL, GSA_ELIBRARY } from './home/links';
import { PDF_URL, SAM_ACTIVE_THROUGH, SAM_VERIFY } from './capability/data';
import { responsive } from '../lib/responsive';

// The footer (owner, 2026-10-06; Mobbin: Retool's ruled columns, Railway's wordmark under
// glass, Windsurf's and Opacity's light). No quote button: every page's close and the nav
// carry it. The mark and the company line with the phone, email, and profiles beside them;
// the columns; the certification marks; then the ARES wordmark set large over a slow rust
// light, its foot under a band of dark glass that holds the legal row.

// LinkedIn, Google (GBP_URL, home/links.ts), and Indeed match the sameAs links in index.html.
const PROFILES = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aressecurity' },
  { label: 'Google', href: GBP_URL },
  { label: 'Indeed', href: 'https://www.indeed.com/cmp/Ares-Security-1' },
];

// The copyright year is the year the site is built, so it rolls over with the first build
// of each new year.
const YEAR = new Date().getFullYear();

// The certification marks, in the order the email signature uses. On phones (owner, 2026-10-23) GSA
// sits on its own above the others and they run SBA, Denver, Women Owned, WBENC; CSS does that.
const CERTS = [
  { key: 'gsa', src: '/images/cert-gsa-footer.png', alt: 'GSA Contract Holder' },
  { key: 'sba', src: '/images/cert-sba-footer.png', alt: 'U.S. Small Business Administration' },
  { key: 'women', src: '/images/cert-women-owned.png', alt: 'Women Owned' },
  { key: 'wbenc', src: '/images/cert-wbenc.png', alt: "Certified WBENC Women's Business Enterprise" },
  // Denver M/WBE and SBE, approved Sept 25, 2026 (copy audit round 2).
  { key: 'denver', src: '/images/cert-denver-edo.webp', alt: 'Denver Economic Development & Opportunity, M/WBE and SBE certified' },
];

export default function Footer() {
  return (
    <footer className="ds ds-footer">
      <div className="ds-container">
        <div className="ds-ft-top">
          <div className="ds-ft-intro">
            <Link to="/" className="ds-brand ds-ft-brand" aria-label="Ares Security home">
              <span className="ds-mark" aria-hidden="true" />
              <span className="ds-ft-divider" aria-hidden="true" />
              <span className="ds-ft-wordmark" aria-hidden="true" />
            </Link>
            <p className="ds-ft-statement">
              A minority woman-owned, employee-focused security firm. Founded 2021 in Colorado
              Springs.
            </p>
          </div>

          <div className="ds-ft-reach">
            <a href="tel:+17196963966" className="ds-data ds-ft-phone">719-696-3966</a>
            <a href="mailto:contact@aressecurity.co" className="ds-data ds-ft-email">contact@aressecurity.co</a>
            <ul className="ds-ft-profiles" aria-label="Ares Security elsewhere">
              {PROFILES.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.label}
                    <Arrow external size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ds-footer-cols">
          <div>
            <p id="ft-company" className="ds-ft-label">Company</p>
            <ul aria-labelledby="ft-company">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              {/* Insights and Careers swapped (owner, 2026-11-22). */}
              <li><Link to="/insights">Insights</Link></li>
              <li><Link to="/capability-statement">Capability Statement</Link></li>
              <li><Link to="/teaming">Teaming</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          <div>
            <p id="ft-areas" className="ds-ft-label">Service areas</p>
            <ul aria-labelledby="ft-areas">
              <li><Link to="/locations/colorado-springs">Colorado Springs</Link></li>
              <li><Link to="/locations/denver">Denver</Link></li>
              {/* Fort Collins and Grand Junction (owner, 2026-12-05): the column reads statewide. */}
              <li><Link to="/locations/fort-collins">Fort Collins</Link></li>
              <li><Link to="/locations/pueblo">Pueblo</Link></li>
              <li><Link to="/locations/grand-junction">Grand Junction</Link></li>
              <li><Link to="/locations">All service areas</Link></li>
            </ul>
          </div>

          <div>
            <p id="ft-contracting" className="ds-ft-label">Contracting</p>
            <ul aria-labelledby="ft-contracting" className="ds-ft-ids">
              <li>
                <span>GSA MAS</span>
                <a href={GSA_ELIBRARY} target="_blank" rel="noopener noreferrer" className="ds-data">47QSMS25D009Q</a>
              </li>
              <li>
                <span>UEI</span>
                <span className="ds-data">XQXDN6E33SF4</span>
              </li>
              <li>
                <span>CAGE</span>
                <span className="ds-data">9KL18</span>
              </li>
              {/* The rest of the email signature's row (copy audit round 2, 2026-10-10). */}
              <li>
                <span>SBA WOSB</span>
                <span className="ds-data">WOSB250470</span>
              </li>
              <li>
                <span>WBENC</span>
                <span className="ds-data">WBE2303571</span>
              </li>
              <li>
                <span>DENVER</span>
                <span>M/WBE and SBE</span>
              </li>
              <li>
                <span>B2G VID</span>
                <span className="ds-data">21353671</span>
              </li>
            </ul>
            {/* The one-page PDF from any page (copy audit group 2, 2026-10-10). */}
            <a href={PDF_URL} className="ds-ft-pdf" download>
              Capability Statement (PDF)
              <Arrow size={12} />
            </a>
          </div>

          <div>
            <p id="ft-registration" className="ds-ft-label">Registration</p>
            <p className="ds-ft-status">
              <span className="ds-ft-light" aria-hidden="true" />
              Active on SAM.gov
            </p>
            <p className="ds-ft-status-note">Through {SAM_ACTIVE_THROUGH}</p>
            <a href={SAM_VERIFY} target="_blank" rel="noopener noreferrer" className="ds-ft-verify">
              Verify
              <Arrow external size={12} />
            </a>
          </div>
        </div>

        {/* The marks and the lines between them share the row evenly (owner, 2026-10-10): every
            gap is the same and each line sits midway. The lines are their own (hidden) items so
            the spacing can do that. Phones lay the same list out as GSA on its own band over a 2x2. */}
        <ul className="ds-certs" aria-label="Certifications and contract vehicles">
          {CERTS.map((c, i) => (
            <Fragment key={c.src}>
              {i > 0 && <li className="ds-certs-rule" aria-hidden="true" />}
              <li data-mark={c.key}><img {...responsive(c.src)} alt={c.alt} loading="lazy" /></li>
            </Fragment>
          ))}
        </ul>
      </div>

      <div className="ds-ft-stage">
        <div className="ds-ft-aurora" aria-hidden="true" />
        <div className="ds-container">
          <div className="ds-ft-giant" aria-hidden="true" />
        </div>
        <div className="ds-ft-glass">
          <div className="ds-container">
            <div className="ds-legal">
              <span>© {YEAR} Ares Security LLC. All rights reserved.</span>
              <span>Colorado Springs, Colorado</span>
              <ul>
                <li><Link to="/privacy">Privacy</Link></li>
                <li><Link to="/terms">Terms</Link></li>
                <li><Link to="/accessibility">Accessibility</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
