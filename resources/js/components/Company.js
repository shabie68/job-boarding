import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';

const API_ROOT = 'http://127.0.0.1:8000/api';

/** Cards per page. Filtering happens in the browser, so pagination is client-side too. */
const COMPANIES_PER_PAGE = 9;

/** Parallel paginator requests. The companies endpoint returns one company per page,
 *  so assembling the full list costs one request per registered company. */
const FETCH_CHUNK = 8;

/** Values offered by the Add Company form, mapped to readable labels. */
const INDUSTRY_LABELS = {
    electronics: 'Electronics',
    ecommerce: 'Ecommerce',
    education: 'Education',
    marketing: 'Marketing',
    'real-state': 'Real Estate',
    entertainment: 'Entertainment',
    logistics: 'Transportation and Logistics',
    energy: 'Energy',
    finance: 'Finance',
    'health-care': 'Health Care',
    technology: 'Technology',
    'food-store': 'Food Store',
};

const EMPTY_FILTERS = { search: '', industry: '', location: '' };

/**
 * Page styles, scoped with the `cmp-` prefix so nothing else in the app is affected.
 * Colours follow the app palette (teal #238a85, charcoal #4f4a47, off-white #fbfff6).
 */
const PAGE_CSS = `
.cmp-page {
    color: #263238;
    padding-bottom: 48px;
}

.cmp-alert {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #e2f5f0;
    border: 1px solid #b9e2da;
    border-radius: 10px;
    color: #174f4b;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 14px;
}
.cmp-alert-close {
    display: inline-flex;
    background: none;
    border: 0;
    padding: 4px;
    color: #174f4b;
    cursor: pointer;
    border-radius: 6px;
}
.cmp-alert-close:hover {
    background: rgba(23, 79, 75, 0.08);
}

.cmp-heading {
    text-align: center;
    margin: 8px auto 30px;
    max-width: 720px;
}
.cmp-heading h1 {
    font-size: 30px;
    font-weight: 700;
    color: #2f3e3c;
    margin: 0 0 12px;
}
.cmp-heading p {
    color: #68716f;
    font-size: 15px;
    line-height: 1.65;
    margin: 0;
}

.cmp-callout {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    background: #e8f5f1;
    border: 1px solid #cfe6e3;
    border-radius: 12px;
    padding: 14px 18px;
    margin-bottom: 26px;
    font-size: 14px;
    color: #174f4b;
}
.cmp-callout strong {
    font-size: 14px;
}

.cmp-search {
    background: #fff;
    border: 1px solid #e3e9e6;
    border-radius: 12px;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
    padding: 20px;
    margin-bottom: 30px;
}
.cmp-search-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr auto;
    gap: 12px;
    align-items: center;
}
.cmp-input-wrap {
    position: relative;
}
.cmp-input-wrap > svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #8a9492;
    pointer-events: none;
}
.cmp-search input,
.cmp-search select {
    width: 100%;
    height: 44px;
    padding: 0 12px;
    border: 1px solid #d9e0df;
    border-radius: 7px;
    background: #fff;
    color: #263238;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.cmp-search input.cmp-has-icon {
    padding-left: 38px;
}
.cmp-search input::placeholder {
    color: #9aa4a2;
}
.cmp-search input:focus,
.cmp-search select:focus {
    border-color: #238a85;
    box-shadow: 0 0 0 3px rgba(35, 138, 133, 0.12);
}

.cmp-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 20px;
    border: 1px solid transparent;
    border-radius: 7px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.3;
    cursor: pointer;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.cmp-btn:focus-visible,
.cmp-page-btn:focus-visible,
.cmp-card:focus-visible,
.cmp-alert-close:focus-visible {
    outline: 2px solid #238a85;
    outline-offset: 2px;
}
.cmp-btn-primary {
    background: #238a85;
    color: #fff;
}
.cmp-btn-primary:hover {
    background: #1b7874;
    color: #fff;
}
.cmp-btn-outline {
    background: #fff;
    color: #238a85;
    border-color: #238a85;
}
.cmp-btn-outline:hover {
    background: #e2f5f0;
    color: #1b7874;
}
.cmp-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}
.cmp-clear {
    background: none;
    border: 0;
    padding: 0;
    color: #238a85;
    font-size: 14px;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;
}
.cmp-clear:hover {
    color: #1b7874;
}

.cmp-results {
    scroll-margin-top: 90px;
}
.cmp-section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 18px;
}
.cmp-section-header h2 {
    font-size: 22px;
    font-weight: 700;
    color: #2f3e3c;
    margin: 0;
}
.cmp-result-count {
    color: #78817f;
    font-size: 14px;
}

.cmp-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
}
.cmp-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    background: #fff;
    border: 1px solid #e3e9e6;
    border-radius: 12px;
    padding: 22px;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}
.cmp-card:hover,
.cmp-card:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
    border-color: #cfe6e3;
}
.cmp-card-static {
    cursor: default;
}
.cmp-card-static:hover {
    transform: none;
    box-shadow: none;
    border-color: #e3e9e6;
}
.cmp-card-top {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 16px;
    min-width: 0;
}
.cmp-logo {
    width: 60px;
    height: 60px;
    flex-shrink: 0;
    border-radius: 10px;
    background: #e8f5f1;
    color: #238a85;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    font-weight: 700;
    overflow: hidden;
}
.cmp-logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: #fff;
}
.cmp-card-title {
    min-width: 0;
}
.cmp-name {
    font-size: 18px;
    font-weight: 700;
    color: #2f3e3c;
    margin: 0 0 3px;
    overflow-wrap: anywhere;
}
.cmp-industry {
    color: #78817f;
    font-size: 13px;
    margin: 0;
}
.cmp-rating {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 600;
    color: #65716f;
}
.cmp-rating svg {
    color: #e6a817;
}
.cmp-rating-count {
    font-weight: 400;
    color: #8a9492;
}
.cmp-desc {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: calc(1.65em * 3);
    margin: 0 0 16px;
    font-size: 14px;
    line-height: 1.65;
    color: #68716f;
    overflow-wrap: anywhere;
}
.cmp-facts {
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-top: 1px solid #edf0ef;
    padding-top: 14px;
    font-size: 13px;
    color: #65716f;
}
.cmp-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}
.cmp-fact-label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
}
.cmp-fact-label svg {
    color: #8a9492;
}
.cmp-fact-value {
    min-width: 0;
    font-weight: 600;
    color: #2f3e3c;
    text-align: right;
    overflow-wrap: anywhere;
}
.cmp-fact-value.is-accent {
    color: #238a85;
}
.cmp-fact a {
    min-width: 0;
    color: #238a85;
    font-weight: 600;
    text-align: right;
    overflow-wrap: anywhere;
}
.cmp-fact a:hover {
    text-decoration: underline;
}
.cmp-card-btn {
    margin-top: auto;
    padding-top: 18px;
}
.cmp-card-btn .cmp-btn {
    width: 100%;
}

.cmp-empty,
.cmp-error {
    text-align: center;
    background: #fff;
    border: 1px dashed #d9e0df;
    border-radius: 12px;
    padding: 56px 20px;
    color: #78817f;
}
.cmp-empty h3,
.cmp-error h3 {
    font-size: 18px;
    font-weight: 700;
    color: #2f3e3c;
    margin: 14px 0 8px;
}
.cmp-empty p,
.cmp-error p {
    font-size: 14px;
    margin: 0 0 18px;
}
.cmp-empty-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #e8f5f1;
    color: #238a85;
}

.cmp-skel-line {
    display: block;
    height: 12px;
    border-radius: 6px;
    background: linear-gradient(90deg, #eef2f0 25%, #f7f9f8 50%, #eef2f0 75%);
    background-size: 200% 100%;
    animation: cmp-shimmer 1.4s ease-in-out infinite;
}
.cmp-skel-logo {
    width: 60px;
    height: 60px;
    border-radius: 10px;
    flex-shrink: 0;
}
.cmp-skel-inline {
    width: 72px;
    height: 14px;
}
.cmp-skel-gap {
    margin-top: 8px;
}
@keyframes cmp-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

.cmp-pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 36px;
}
.cmp-page-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 38px;
    height: 38px;
    padding: 0 10px;
    border: 1px solid #d9e0df;
    border-radius: 7px;
    background: #fff;
    color: #263238;
    font-size: 14px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}
.cmp-page-btn:hover:not(:disabled):not(.is-current) {
    border-color: #238a85;
    color: #238a85;
}
.cmp-page-btn.is-current {
    background: #238a85;
    border-color: #238a85;
    color: #fff;
    cursor: default;
}
.cmp-page-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}
.cmp-page-gap {
    color: #78817f;
    padding: 0 2px;
}
.cmp-page-summary {
    flex-basis: 100%;
    text-align: center;
    color: #78817f;
    font-size: 13px;
    margin-top: 6px;
}

@media (max-width: 1099px) {
    .cmp-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}
@media (max-width: 899px) {
    .cmp-search-row {
        grid-template-columns: 1fr 1fr;
    }
    .cmp-search-submit {
        grid-column: 1 / -1;
    }
    .cmp-search-submit .cmp-btn {
        width: 100%;
    }
}
@media (max-width: 599px) {
    .cmp-search {
        padding: 16px;
    }
    .cmp-search-row {
        grid-template-columns: 1fr;
    }
    .cmp-heading h1 {
        font-size: 24px;
    }
    .cmp-grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }
    .cmp-card {
        padding: 18px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .cmp-skel-line {
        animation: none;
    }
    .cmp-card,
    .cmp-card:hover,
    .cmp-card:focus-visible {
        transform: none;
        transition: none;
    }
}
`;

/* ---------------------------------------------------------------- helpers */

function industryLabel(value) {
    if (!value) return '';
    const key = String(value).toLowerCase();
    if (INDUSTRY_LABELS[key]) return INDUSTRY_LABELS[key];
    return key.replace(/[-_]+/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/** Quill stores rich text; the cards only need a plain-text summary. */
function htmlToText(html) {
    if (!html) return '';
    const spaced = String(html)
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<\/(p|div|li|h[1-6]|ul|ol|blockquote|pre)>/gi, ' ')
        .replace(/<[^>]*>/g, '');
    const decoder = document.createElement('textarea');
    decoder.innerHTML = spaced;
    return decoder.value.replace(/\s+/g, ' ').trim();
}

/** `locations` is free text; "Lahore, Pakistan" becomes two selectable locations. */
function splitLocations(value) {
    return String(value ?? '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);
}

function websiteHref(url) {
    if (!url) return null;
    return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function websiteLabel(url) {
    return String(url ?? '').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

/** `feedback` is an array of { rating, comment, name } reviews. */
function ratingSummary(feedback) {
    const ratings = (Array.isArray(feedback) ? feedback : [])
        .map((review) => Number(review?.rating))
        .filter((n) => n >= 1 && n <= 5);
    if (!ratings.length) return null;
    const average = ratings.reduce((sum, n) => sum + n, 0) / ratings.length;
    return { average: Math.round(average * 10) / 10, count: ratings.length };
}

/** Page numbers to render: first, last, current +/- 1, with gaps collapsed to an ellipsis. */
function pageWindow(current, last) {
    const pages = [];
    for (let p = 1; p <= last; p++) {
        if (p === 1 || p === last || Math.abs(p - current) <= 1) pages.push(p);
    }
    const items = [];
    let previous = 0;
    pages.forEach((p) => {
        if (p - previous > 1) items.push(`gap-${p}`);
        items.push(p);
        previous = p;
    });
    return items;
}

/**
 * Reads every page of a Laravel paginator. `pick` extracts the paginator object from a
 * response body; returns the concatenated `data` rows plus the first response body.
 */
async function fetchAllPages(url, params, pick) {
    const first = await apiClient.get(url, { params: { ...params, page: 1 } });
    const items = [...(pick(first.data)?.data ?? [])];
    const lastPage = pick(first.data)?.last_page ?? 1;

    for (let start = 2; start <= lastPage; start += FETCH_CHUNK) {
        const end = Math.min(start + FETCH_CHUNK - 1, lastPage);
        const batch = [];
        for (let p = start; p <= end; p++) {
            batch.push(apiClient.get(url, { params: { ...params, page: p } }));
        }
        const responses = await Promise.all(batch);
        responses.forEach((response) => items.push(...(pick(response.data)?.data ?? [])));
    }

    return { items, body: first.data };
}

/* ------------------------------------------------------------------ icons */

const Icon = ({ children, size = 16, filled = false }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const SearchIcon = () => (
    <Icon>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
    </Icon>
);
const MapPinIcon = () => (
    <Icon>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
    </Icon>
);
const UsersIcon = () => (
    <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
    </Icon>
);
const BriefcaseIcon = () => (
    <Icon>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </Icon>
);
const GlobeIcon = () => (
    <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 0 20a15.3 15.3 0 0 1 0-20z" />
    </Icon>
);
const StarIcon = () => (
    <Icon size={13} filled>
        <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
    </Icon>
);
const ChevronLeftIcon = () => (
    <Icon>
        <path d="m15 18-6-6 6-6" />
    </Icon>
);
const ChevronRightIcon = () => (
    <Icon>
        <path d="m9 18 6-6-6-6" />
    </Icon>
);
const BuildingIcon = () => (
    <Icon size={26}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
    </Icon>
);
const DismissIcon = () => (
    <Icon size={14}>
        <path d="M18 6 6 18M6 6l12 12" />
    </Icon>
);

/* ------------------------------------------------------ sub-components */

/**
 * One company. `openings` is the number of active job posts (undefined until the
 * jobs request resolves); `openingsState` decides between skeleton, value or hidden row.
 */
function CompanyCard({ company, summary, openings, openingsState, onOpen }) {
    const [logoFailed, setLogoFailed] = useState(false);
    const rating = ratingSummary(company.feedback);
    const website = websiteHref(company.website);
    const showOpenings = openingsState !== 'error';
    const hasOpenings = Number(openings) > 0;

    const open = () => onOpen(company);

    // Only react to keys pressed on the card itself, not on the website link inside it.
    const onKeyDown = (event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            open();
        }
    };

    return (
        <article
            className="cmp-card"
            role="button"
            tabIndex={0}
            aria-label={`View ${company.title}`}
            onClick={open}
            onKeyDown={onKeyDown}
        >
            <div className="cmp-card-top">
                <div className="cmp-logo" aria-hidden="true">
                    {company.logo && !logoFailed ? (
                        <img
                            src={`/uploads/images/${company.logo}`}
                            alt=""
                            onError={() => setLogoFailed(true)}
                        />
                    ) : (
                        (company.title || '?').charAt(0).toUpperCase()
                    )}
                </div>

                <div className="cmp-card-title">
                    <h3 className="cmp-name">{company.title}</h3>
                    {company.industry && <p className="cmp-industry">{industryLabel(company.industry)}</p>}
                    {rating && (
                        <span className="cmp-rating" title={`${rating.average} out of 5`}>
                            <StarIcon />
                            {rating.average.toFixed(1)}
                            <span className="cmp-rating-count">
                                ({rating.count} {rating.count === 1 ? 'review' : 'reviews'})
                            </span>
                        </span>
                    )}
                </div>
            </div>

            <p className="cmp-desc">{summary || 'This company has not added a description yet.'}</p>

            <div className="cmp-facts">
                <div className="cmp-fact">
                    <span className="cmp-fact-label">
                        <MapPinIcon /> Location
                    </span>
                    <span className="cmp-fact-value">{company.locations || 'Not specified'}</span>
                </div>

                <div className="cmp-fact">
                    <span className="cmp-fact-label">
                        <UsersIcon /> Employees
                    </span>
                    <span className="cmp-fact-value">
                        {company.total_employees != null && company.total_employees !== ''
                            ? company.total_employees
                            : 'Not specified'}
                    </span>
                </div>

                {showOpenings && (
                    <div className="cmp-fact">
                        <span className="cmp-fact-label">
                            <BriefcaseIcon /> Open roles
                        </span>
                        {openingsState === 'ready' ? (
                            <span className={`cmp-fact-value ${hasOpenings ? 'is-accent' : ''}`}>
                                {hasOpenings ? `${openings} ${Number(openings) === 1 ? 'opening' : 'openings'}` : 'None right now'}
                            </span>
                        ) : (
                            <span className="cmp-skel-line cmp-skel-inline" aria-label="Loading open roles" />
                        )}
                    </div>
                )}

                {website && (
                    <div className="cmp-fact">
                        <span className="cmp-fact-label">
                            <GlobeIcon /> Website
                        </span>
                        <a
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            onKeyDown={(event) => event.stopPropagation()}
                        >
                            {websiteLabel(company.website)}
                        </a>
                    </div>
                )}
            </div>

            <div className="cmp-card-btn">
                <button
                    type="button"
                    className="cmp-btn cmp-btn-outline"
                    onClick={(event) => {
                        event.stopPropagation();
                        open();
                    }}
                >
                    View Company Profile <ChevronRightIcon />
                </button>
            </div>
        </article>
    );
}

function SkeletonCard() {
    return (
        <div className="cmp-card cmp-card-static" aria-hidden="true">
            <div className="cmp-card-top">
                <div className="cmp-skel-line cmp-skel-logo" />
                <div className="cmp-card-title" style={{ flex: 1 }}>
                    <div className="cmp-skel-line" style={{ width: '60%' }} />
                    <div className="cmp-skel-line cmp-skel-gap" style={{ width: '40%' }} />
                </div>
            </div>
            <div className="cmp-skel-line" style={{ marginBottom: 8 }} />
            <div className="cmp-skel-line" style={{ width: '80%', marginBottom: 18 }} />
            <div className="cmp-skel-line" style={{ width: '70%', marginBottom: 10 }} />
            <div className="cmp-skel-line" style={{ width: '55%' }} />
        </div>
    );
}

function Pagination({ current, last, total, onChange }) {
    if (last <= 1) return null;

    return (
        <nav className="cmp-pagination" aria-label="Company pages">
            <button
                type="button"
                className="cmp-page-btn"
                onClick={() => onChange(current - 1)}
                disabled={current === 1}
                aria-label="Previous page"
            >
                <ChevronLeftIcon />
            </button>

            {pageWindow(current, last).map((item) =>
                typeof item === 'number' ? (
                    <button
                        key={item}
                        type="button"
                        className={`cmp-page-btn ${item === current ? 'is-current' : ''}`}
                        aria-current={item === current ? 'page' : undefined}
                        onClick={() => onChange(item)}
                    >
                        {item}
                    </button>
                ) : (
                    <span key={item} className="cmp-page-gap" aria-hidden="true">…</span>
                )
            )}

            <button
                type="button"
                className="cmp-page-btn"
                onClick={() => onChange(current + 1)}
                disabled={current === last}
                aria-label="Next page"
            >
                <ChevronRightIcon />
            </button>

            <span className="cmp-page-summary">
                Page {current} of {last} · {total} {total === 1 ? 'company' : 'companies'}
            </span>
        </nav>
    );
}

/* --------------------------------------------------------------- page */

function Company(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const resultsRef = useRef(null);

    const [companies, setCompanies] = useState([]);
    const [status, setStatus] = useState('loading'); // loading | ready | error
    const [reloadKey, setReloadKey] = useState(0);
    const [openings, setOpenings] = useState({}); // company id -> number of active job posts
    const [openingsState, setOpeningsState] = useState('idle'); // idle | loading | ready | error
    const [role, setRole] = useState(0);
    const [user, setUser] = useState(null);
    const [hasCompany, setHasCompany] = useState(false);
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [page, setPage] = useState(1);
    const [success, setSuccess] = useState(Boolean(location.state?.addCompany));

    // Close the mobile menu if it is open (same behaviour as before).
    useEffect(() => {
        if (!document.querySelector('.bj-close')?.classList.contains('d-none')) {
            props.closeMenu?.();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!success) return undefined;
        const timer = setTimeout(() => setSuccess(false), 4000);
        return () => clearTimeout(timer);
    }, [success]);

    useEffect(() => {
        let cancelled = false;
        setStatus('loading');
        setOpenings({});
        setOpeningsState('loading');

        fetchAllPages(`${API_ROOT}/company/show-companies`, {}, (body) => body.companies)
            .then(({ items, body }) => {
                if (cancelled) return;
                setCompanies(items);
                setRole(body.role ?? 0);
                setUser(body.user ?? null);
                setHasCompany(Boolean(body.hasCompany));
                setStatus('ready');
            })
            .catch(() => {
                if (!cancelled) setStatus('error');
            });

        return () => {
            cancelled = true;
        };
    }, [reloadKey]);

    // "Open roles" per company. Best effort: the page works without it.
    useEffect(() => {
        if (status !== 'ready') return undefined;
        let cancelled = false;
        setOpeningsState('loading');

        fetchAllPages(`${API_ROOT}/jobs/search`, { per_page: 200 }, (body) => body.jobs)
            .then(({ items }) => {
                if (cancelled) return;
                const counts = {};
                items.forEach((job) => {
                    if (job?.company_id != null) {
                        counts[job.company_id] = (counts[job.company_id] ?? 0) + 1;
                    }
                });
                setOpenings(counts);
                setOpeningsState('ready');
            })
            .catch(() => {
                if (!cancelled) setOpeningsState('error');
            });

        return () => {
            cancelled = true;
        };
    }, [status, reloadKey]);

    const summaries = useMemo(
        () => new Map(companies.map((company) => [company.id, htmlToText(company.description)])),
        [companies]
    );

    const industryOptions = useMemo(() => {
        const options = new Map();
        companies.forEach((company) => {
            if (company.industry && !options.has(company.industry)) {
                options.set(company.industry, industryLabel(company.industry));
            }
        });
        return [...options.entries()].sort((a, b) => a[1].localeCompare(b[1]));
    }, [companies]);

    const locationOptions = useMemo(() => {
        const options = new Set();
        companies.forEach((company) => splitLocations(company.locations).forEach((part) => options.add(part)));
        return [...options].sort((a, b) => a.localeCompare(b));
    }, [companies]);

    // A selected option that no longer exists in the data (e.g. after a reload) is ignored.
    const activeIndustry = industryOptions.some(([value]) => value === filters.industry) ? filters.industry : '';
    const activeLocation = locationOptions.includes(filters.location) ? filters.location : '';

    const filtered = useMemo(() => {
        const query = filters.search.trim().toLowerCase();

        return companies.filter((company) => {
            if (activeIndustry && company.industry !== activeIndustry) return false;
            if (activeLocation) {
                const places = splitLocations(company.locations).map((part) => part.toLowerCase());
                if (!places.includes(activeLocation.toLowerCase())) return false;
            }
            if (query) {
                const haystack = [company.title, summaries.get(company.id), industryLabel(company.industry), company.locations]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase();
                if (!haystack.includes(query)) return false;
            }
            return true;
        });
    }, [companies, summaries, filters, activeIndustry, activeLocation]);

    const lastPage = Math.max(1, Math.ceil(filtered.length / COMPANIES_PER_PAGE));
    const current = Math.min(page, lastPage);
    const visible = filtered.slice((current - 1) * COMPANIES_PER_PAGE, current * COMPANIES_PER_PAGE);
    const hasFilters = Boolean(filters.search || activeIndustry || activeLocation);
    const canAddCompany = Number(role) === 1 && !hasCompany;

    const updateFilter = (key, value) => {
        setFilters((previous) => ({ ...previous, [key]: value }));
        setPage(1);
    };

    const clearFilters = () => {
        setFilters(EMPTY_FILTERS);
        setPage(1);
    };

    const scrollToResults = () => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const onSearchSubmit = (event) => {
        event.preventDefault();
        setPage(1);
        scrollToResults();
    };

    const goToPage = (next) => {
        setPage(Math.min(Math.max(1, next), lastPage));
        scrollToResults();
    };

    // SingleCompany reads the company and the viewer from the router state.
    const openCompany = (company) => {
        navigate('show-company/' + company.id, { state: { company, user } });
    };

    return (
        <div className="cmp-page">
            <style>{PAGE_CSS}</style>

            {success && (
                <div className="cmp-alert" role="status">
                    <span>Company created successfully!</span>
                    <button type="button" className="cmp-alert-close" aria-label="Dismiss" onClick={() => setSuccess(false)}>
                        <DismissIcon />
                    </button>
                </div>
            )}

            <section className="cmp-heading">
                <h1>Explore Companies</h1>
                <p>
                    Browse the companies registered with us, see what they do, and read reviews from people who have
                    worked with them. Reviews are checked by each company before they appear, so keep them fair and
                    accurate.
                </p>
            </section>

            {canAddCompany && (
                <div className="cmp-callout">
                    <span>
                        <strong>Hiring?</strong> Add your company to start posting jobs and receiving applications.
                    </span>
                    <Link to="/add-company" className="cmp-btn cmp-btn-primary">
                        Add Company
                    </Link>
                </div>
            )}

            <form className="cmp-search" role="search" onSubmit={onSearchSubmit}>
                <div className="cmp-search-row">
                    <div className="cmp-input-wrap">
                        <SearchIcon />
                        <input
                            type="text"
                            className="cmp-has-icon"
                            placeholder="Search company name..."
                            aria-label="Search companies"
                            value={filters.search}
                            onChange={(event) => updateFilter('search', event.target.value)}
                        />
                    </div>

                    <select
                        aria-label="Filter by industry"
                        value={filters.industry}
                        onChange={(event) => updateFilter('industry', event.target.value)}
                    >
                        <option value="">All Industries</option>
                        {industryOptions.map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>

                    <select
                        aria-label="Filter by location"
                        value={filters.location}
                        onChange={(event) => updateFilter('location', event.target.value)}
                    >
                        <option value="">All Locations</option>
                        {locationOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>

                    <div className="cmp-search-submit">
                        <button type="submit" className="cmp-btn cmp-btn-primary">
                            <SearchIcon /> Search
                        </button>
                    </div>
                </div>
            </form>

            <section ref={resultsRef} className="cmp-results" aria-busy={status === 'loading'}>
                <div className="cmp-section-header">
                    <h2>Registered Companies</h2>
                    {status === 'ready' && (
                        <span className="cmp-result-count" aria-live="polite">
                            {filtered.length} {filtered.length === 1 ? 'company' : 'companies'} found
                            {hasFilters && (
                                <>
                                    {' · '}
                                    <button type="button" className="cmp-clear" onClick={clearFilters}>
                                        Clear filters
                                    </button>
                                </>
                            )}
                        </span>
                    )}
                </div>

                {status === 'loading' && (
                    <div className="cmp-grid" aria-label="Loading companies">
                        {Array.from({ length: 6 }, (_, index) => (
                            <SkeletonCard key={index} />
                        ))}
                    </div>
                )}

                {status === 'error' && (
                    <div className="cmp-error">
                        <span className="cmp-empty-icon"><BuildingIcon /></span>
                        <h3>We couldn&rsquo;t load the companies</h3>
                        <p>Something went wrong while contacting the server. Check your connection and try again.</p>
                        <button type="button" className="cmp-btn cmp-btn-primary" onClick={() => setReloadKey((key) => key + 1)}>
                            Try again
                        </button>
                    </div>
                )}

                {status === 'ready' && filtered.length === 0 && (
                    <div className="cmp-empty">
                        <span className="cmp-empty-icon"><BuildingIcon /></span>
                        {companies.length === 0 ? (
                            <>
                                <h3>No companies have registered yet</h3>
                                <p>Companies that join Gorgeous will appear here.</p>
                                {canAddCompany && (
                                    <Link to="/add-company" className="cmp-btn cmp-btn-primary">Add Company</Link>
                                )}
                            </>
                        ) : (
                            <>
                                <h3>No companies match your search</h3>
                                <p>Try a different name, industry or location.</p>
                                <button type="button" className="cmp-btn cmp-btn-outline" onClick={clearFilters}>
                                    Clear filters
                                </button>
                            </>
                        )}
                    </div>
                )}

                {status === 'ready' && filtered.length > 0 && (
                    <>
                        <div className="cmp-grid">
                            {visible.map((company) => (
                                <CompanyCard
                                    key={company.id}
                                    company={company}
                                    summary={summaries.get(company.id)}
                                    openings={openings[company.id]}
                                    openingsState={openingsState}
                                    onOpen={openCompany}
                                />
                            ))}
                        </div>

                        <Pagination current={current} last={lastPage} total={filtered.length} onChange={goToPage} />
                    </>
                )}
            </section>
        </div>
    );
}

export default Company;
