import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';

const API_ROOT = 'http://127.0.0.1:8000/api';

/** Role ids stored on the user (see Register.js). */
const ROLE_LABELS = { 1: 'Recruiter', 2: 'Job seeker' };

/** Fields a member fills in from the Update Profile form. */
const PROFILE_FIELDS = ['summary', 'phone_number', 'address', 'education', 'skills'];

/**
 * Page styles, scoped with the `pf-` prefix so nothing else in the app is affected.
 * Colours follow the app palette (teal #238a85, charcoal #2f3e3c, mint #e8f5f1) and
 * the page shares its panel/tile language with the company pages (`scp-`).
 */
const PAGE_CSS = `
.pf-page {
    color: #263238;
    padding-bottom: 56px;
    max-width: 1150px;
    margin: 0 auto;
}

.pf-back {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 18px;
    padding: 6px 10px 6px 6px;
    border: 0;
    border-radius: 7px;
    background: none;
    color: #238a85;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;
}
.pf-back:hover {
    background: #e8f5f1;
    color: #1b7874;
}
.pf-back:focus-visible,
.pf-btn:focus-visible,
.pf-alert-close:focus-visible {
    outline: 2px solid #238a85;
    outline-offset: 2px;
}

.pf-alert {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
    padding: 12px 14px 12px 16px;
    border: 1px solid #b9e2da;
    border-radius: 10px;
    background: #e2f5f0;
    color: #174f4b;
    font-size: 14px;
}
.pf-alert > svg {
    flex-shrink: 0;
    color: #238a85;
}
.pf-alert.is-error {
    border-color: #f1c4c0;
    background: #fdecea;
    color: #7d2520;
}
.pf-alert.is-error > svg {
    color: #c0392b;
}
.pf-alert-text {
    flex: 1;
    min-width: 0;
}
.pf-alert-close {
    display: inline-flex;
    padding: 4px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: inherit;
    cursor: pointer;
}
.pf-alert-close:hover {
    background: rgba(0, 0, 0, 0.06);
}

/* ------------------------------------------------------------------- hero */
.pf-hero {
    position: relative;
    overflow: hidden;
    padding: 32px;
    border: 1px solid #e3e9e6;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
}
.pf-hero::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 108px;
    background: linear-gradient(120deg, #238a85 0%, #1b7874 55%, #4f4a47 100%);
}
.pf-hero.is-skeleton::before {
    background: #eef4f2;
}
.pf-hero-body {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 24px;
}
.pf-hero-id {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    min-width: 0;
}
.pf-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 112px;
    height: 112px;
    border: 4px solid #fff;
    border-radius: 50%;
    background: #2f3e3c;
    color: #e8f5f1;
    font-size: 38px;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
}
.pf-hero-title {
    min-width: 0;
    padding-bottom: 4px;
}
.pf-role {
    display: inline-block;
    margin-bottom: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
}
.pf-name {
    margin: 0;
    color: #2f3e3c;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.2;
    overflow-wrap: anywhere;
}
.pf-email {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
    color: #65716f;
    font-size: 14px;
    overflow-wrap: anywhere;
}
.pf-email svg {
    color: #238a85;
}
.pf-email a {
    color: inherit;
    text-decoration: none;
}
.pf-email a:hover {
    color: #238a85;
    text-decoration: underline;
    text-underline-offset: 3px;
}
.pf-dot {
    color: #b4bdbb;
}
.pf-hero-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px;
    padding-bottom: 6px;
}

/* --------------------------------------------------------- completeness */
.pf-meter {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 26px;
    padding-top: 22px;
    border-top: 1px solid #e5eeeb;
}
.pf-ring {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    width: 64px;
    height: 64px;
}
.pf-ring svg {
    width: 64px;
    height: 64px;
    transform: rotate(-90deg);
}
.pf-ring-track {
    fill: none;
    stroke: #e5eeeb;
    stroke-width: 6;
}
.pf-ring-fill {
    fill: none;
    stroke: #238a85;
    stroke-width: 6;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.6s ease;
}
.pf-ring-value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #2f3e3c;
    font-size: 14px;
    font-weight: 700;
}
.pf-meter-text {
    min-width: 0;
}
.pf-meter-text strong {
    display: block;
    margin-bottom: 3px;
    color: #2f3e3c;
    font-size: 14px;
}
.pf-meter-text p {
    margin: 0;
    color: #718381;
    font-size: 13px;
    line-height: 1.55;
}
.pf-meter-text a {
    color: #238a85;
    font-weight: 600;
    text-decoration: none;
}
.pf-meter-text a:hover {
    text-decoration: underline;
}

.pf-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 42px;
    padding: 9px 18px;
    border: 1px solid transparent;
    border-radius: 8px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.3;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}
.pf-btn-primary {
    background: #238a85;
    color: #fff;
}
.pf-btn-primary:hover {
    background: #1b7874;
    color: #fff;
}

/* ----------------------------------------------------------------- panels */
.pf-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 24px;
    align-items: start;
    margin-top: 28px;
}
.pf-panel {
    min-width: 0;
    padding: 26px;
    border: 1px solid #e3e9e6;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
}
.pf-panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 18px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e5eeeb;
}
.pf-panel-head h2 {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    color: #2f3e3c;
    font-size: 20px;
    font-weight: 700;
}
.pf-panel-head h2 svg {
    color: #238a85;
}
.pf-count {
    padding: 3px 9px;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 12px;
    font-weight: 700;
}
.pf-section-label {
    margin: 0 0 10px;
    color: #196d68;
    font-size: 15px;
    font-weight: 700;
}
.pf-section + .pf-section {
    margin-top: 26px;
    padding-top: 24px;
    border-top: 1px solid #e5eeeb;
}
.pf-summary {
    margin: 0;
    color: #667673;
    font-size: 15px;
    line-height: 1.85;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}
.pf-muted {
    margin: 0;
    color: #8a9492;
    font-size: 14px;
    font-style: italic;
}
.pf-fact-value .pf-muted {
    font-weight: 500;
}

.pf-facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
}
.pf-fact {
    min-width: 0;
    padding: 16px;
    border: 1px solid #e3f0ed;
    border-radius: 10px;
    background: #f1f8f6;
}
.pf-fact-full {
    grid-column: 1 / -1;
}
.pf-fact-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    margin-bottom: 10px;
    border-radius: 8px;
    background: #fff;
    color: #238a85;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}
.pf-fact-label {
    display: block;
    margin-bottom: 4px;
    color: #718381;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}
.pf-fact-value {
    color: #2f3e3c;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.4;
    overflow-wrap: anywhere;
}
.pf-fact-value a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #238a85;
    text-decoration: none;
}
.pf-fact-value a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
}

/* ------------------------------------------------------------------ skills */
.pf-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
}
.pf-skill {
    padding: 6px 12px;
    border: 1px solid #cfe6e3;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 13px;
    font-weight: 600;
}
.pf-empty {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 16px;
    border: 1px dashed #d9e0df;
    border-radius: 10px;
    color: #718381;
    font-size: 14px;
    line-height: 1.6;
}
.pf-empty > svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #238a85;
}
.pf-empty p {
    margin: 0;
}
.pf-empty a {
    color: #238a85;
    font-weight: 600;
    text-decoration: none;
}
.pf-empty a:hover {
    text-decoration: underline;
}

.pf-education {
    display: flex;
    align-items: flex-start;
    gap: 14px;
}
.pf-edu-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: #e8f5f1;
    color: #238a85;
}
.pf-edu-text {
    min-width: 0;
    color: #667673;
    font-size: 15px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}

/* -------------------------------------------------- loading / error states */
.pf-missing {
    padding: 56px 24px;
    border: 1px dashed #d9e0df;
    border-radius: 14px;
    background: #fff;
    color: #78817f;
    text-align: center;
}
.pf-missing-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    margin-bottom: 12px;
    border-radius: 50%;
    background: #e8f5f1;
    color: #238a85;
}
.pf-missing h1 {
    margin: 0 0 8px;
    color: #2f3e3c;
    font-size: 22px;
    font-weight: 700;
}
.pf-missing p {
    max-width: 460px;
    margin: 0 auto 20px;
    font-size: 14px;
    line-height: 1.65;
}
.pf-skel {
    display: inline-block;
    border-radius: 6px;
    background: linear-gradient(90deg, #e3ecea 25%, #f3f7f6 50%, #e3ecea 75%);
    background-size: 200% 100%;
    animation: pf-shimmer 1.4s ease-in-out infinite;
    vertical-align: middle;
}
@keyframes pf-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}
.pf-skel-avatar {
    width: 112px;
    height: 112px;
    border: 4px solid #fff;
    border-radius: 50%;
}
.pf-skel-line {
    width: 160px;
    height: 14px;
}
.pf-skel-line-lg {
    width: 240px;
    height: 28px;
    margin: 6px 0;
}
.pf-skel-line-sm {
    width: 110px;
    height: 20px;
}
.pf-skel-panel {
    height: 220px;
    border-radius: 14px;
    animation: none;
}

@media (max-width: 899px) {
    .pf-hero {
        padding: 24px;
    }
    .pf-hero-body {
        grid-template-columns: 1fr;
        align-items: start;
    }
    .pf-hero-actions {
        justify-content: flex-start;
        padding-bottom: 0;
    }
    .pf-grid {
        grid-template-columns: 1fr;
    }
    .pf-name {
        font-size: 26px;
    }
}
@media (max-width: 599px) {
    .pf-hero {
        padding: 20px;
    }
    .pf-hero::before {
        height: 96px;
    }
    .pf-hero-id {
        flex-direction: column;
        align-items: flex-start;
        gap: 14px;
    }
    .pf-avatar,
    .pf-skel-avatar {
        width: 88px;
        height: 88px;
    }
    .pf-avatar {
        font-size: 30px;
    }
    .pf-name {
        font-size: 24px;
    }
    .pf-hero-actions .pf-btn {
        width: 100%;
    }
    .pf-facts {
        grid-template-columns: 1fr;
    }
    .pf-fact-full {
        grid-column: auto;
    }
    .pf-panel {
        padding: 20px;
    }
    .pf-meter {
        align-items: flex-start;
    }
}
@media (prefers-reduced-motion: reduce) {
    .pf-skel {
        animation: none;
    }
    .pf-ring-fill {
        transition: none;
    }
}
`;

/* ---------------------------------------------------------------- helpers */

function text(value) {
    return typeof value === 'string' ? value.trim() : '';
}

/** `skills` is cast to an array server-side; accept a string or array defensively. */
function skillList(raw) {
    const list = Array.isArray(raw) ? raw : typeof raw === 'string' ? raw.split(',') : [];
    const seen = new Set();
    return list
        .map((skill) => text(skill))
        .filter((skill) => {
            const key = skill.toLowerCase();
            if (!skill || seen.has(key)) return false;
            seen.add(key);
            return true;
        });
}

function roleLabel(role) {
    const key = Number(role);
    return ROLE_LABELS[key] ?? '';
}

function phoneHref(phone) {
    return text(phone)
        .split('')
        .filter((ch) => (ch >= '0' && ch <= '9') || ch === '+')
        .join('');
}

function initialsOf(name) {
    const parts = text(name).split(' ').filter(Boolean);
    if (!parts.length) return '?';
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return parts[0].charAt(0) + last;
}

/** "April 2024" for the account creation date, or '' when it cannot be read. */
function memberSince(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

/** Share of editable fields that carry a value, as a whole percentage. */
function completeness(user) {
    if (!user) return { percent: 0, missing: PROFILE_FIELDS.length };
    const filled = PROFILE_FIELDS.filter((field) =>
        field === 'skills' ? skillList(user.skills).length > 0 : Boolean(text(user[field])),
    ).length;
    return {
        percent: Math.round((filled / PROFILE_FIELDS.length) * 100),
        missing: PROFILE_FIELDS.length - filled,
    };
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
        focusable="false"
        style={{ flexShrink: 0 }}
    >
        {children}
    </svg>
);

const ChevronLeftIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="m15 18-6-6 6-6" />
    </Icon>
);

const UserIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </Icon>
);

const MailIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
    </Icon>
);

const PhoneIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
    </Icon>
);

const MapPinIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </Icon>
);

const SparklesIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" />
        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
    </Icon>
);

const GraduationIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M22 10 12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        <path d="M22 10v6" />
    </Icon>
);

const PencilIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </Icon>
);

const CheckCircleIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
    </Icon>
);

const AlertIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
    </Icon>
);

const DismissIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M18 6 6 18M6 6l12 12" />
    </Icon>
);

const InfoIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
    </Icon>
);

const RefreshIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
    </Icon>
);

const CalendarIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
    </Icon>
);

/* -------------------------------------------------------- shared elements */

function FactTile({ icon, label, full = false, children }) {
    return (
        <div className={`pf-fact ${full ? 'pf-fact-full' : ''}`}>
            <span className="pf-fact-icon" aria-hidden="true">{icon}</span>
            <span className="pf-fact-label">{label}</span>
            <div className="pf-fact-value">{children}</div>
        </div>
    );
}

/** Circular progress ring for profile completeness. */
function CompletenessRing({ percent }) {
    const radius = 26;
    const circumference = 2 * Math.PI * radius;
    return (
        <span className="pf-ring" role="img" aria-label={`Profile ${percent}% complete`}>
            <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle className="pf-ring-track" cx="32" cy="32" r={radius} />
                <circle
                    className="pf-ring-fill"
                    cx="32"
                    cy="32"
                    r={radius}
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - percent / 100)}
                />
            </svg>
            <span className="pf-ring-value" aria-hidden="true">{percent}%</span>
        </span>
    );
}

function Skeleton() {
    return (
        <>
            <section className="pf-hero is-skeleton" aria-hidden="true">
                <div className="pf-hero-body">
                    <div className="pf-hero-id">
                        <span className="pf-skel pf-skel-avatar" />
                        <div>
                            <div><span className="pf-skel pf-skel-line-sm" /></div>
                            <div><span className="pf-skel pf-skel-line-lg" /></div>
                            <div><span className="pf-skel pf-skel-line" /></div>
                        </div>
                    </div>
                </div>
                <div className="pf-meter">
                    <span className="pf-skel" style={{ width: 64, height: 64, borderRadius: '50%' }} />
                    <div>
                        <div><span className="pf-skel pf-skel-line" /></div>
                        <div style={{ marginTop: 8 }}>
                            <span className="pf-skel pf-skel-line-lg" style={{ height: 12 }} />
                        </div>
                    </div>
                </div>
            </section>
            <div className="pf-grid" aria-hidden="true">
                <div className="pf-skel pf-skel-panel" />
                <div className="pf-skel pf-skel-panel" />
            </div>
        </>
    );
}

/* ------------------------------------------------------------------- page */

function Profile({ closeMenu }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState(null);
    const [status, setStatus] = useState('loading'); // loading | ready | error
    const [attempt, setAttempt] = useState(0);
    const [toast, setToast] = useState(() =>
        location.state?.update ? { type: 'success', text: 'Your profile has been updated.' } : null,
    );

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 5000);
        return () => clearTimeout(timer);
    }, [toast]);

    useEffect(() => {
        let cancelled = false;
        setStatus('loading');

        apiClient
            .get(`${API_ROOT}/get-profile/`)
            .then((response) => {
                if (cancelled) return;
                const loaded = response.data?.user;
                if (!loaded || typeof loaded !== 'object') throw new Error('Malformed profile response');
                setUser(loaded);
                setStatus('ready');
            })
            .catch(() => {
                if (!cancelled) setStatus('error');
            });

        return () => {
            cancelled = true;
        };
    }, [attempt]);

    // Close the mobile menu if it was left open when navigating here.
    useEffect(() => {
        if (typeof closeMenu !== 'function') return;
        if (!document.querySelector('.bj-close')?.classList.contains('d-none')) closeMenu();
    }, [closeMenu]);

    const skills = useMemo(() => skillList(user?.skills), [user]);
    const stats = useMemo(() => completeness(user), [user]);

    const goBack = () => {
        if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
        else navigate('/home');
    };

    if (status === 'error') {
        return (
            <div className="pf-page">
                <style>{PAGE_CSS}</style>
                <button type="button" className="pf-back" onClick={goBack}>
                    <ChevronLeftIcon /> Back
                </button>
                <div className="pf-missing">
                    <span className="pf-missing-icon"><AlertIcon size={26} /></span>
                    <h1>We couldn&rsquo;t load your profile</h1>
                    <p>
                        Something went wrong while fetching your details. Check your connection and try again
                        in a moment.
                    </p>
                    <button type="button" className="pf-btn pf-btn-primary" onClick={() => setAttempt((n) => n + 1)}>
                        <RefreshIcon /> Try again
                    </button>
                </div>
            </div>
        );
    }

    const name = text(user?.name);
    const email = text(user?.email);
    const summary = text(user?.summary);
    const phone = text(user?.phone_number);
    const address = text(user?.address);
    const education = text(user?.education);
    const role = roleLabel(user?.role);
    const since = memberSince(user?.created_at);
    const editState = user ? { user } : undefined;
    const complete = stats.percent === 100;

    return (
        <div className="pf-page">
            <style>{PAGE_CSS}</style>

            <button type="button" className="pf-back" onClick={goBack}>
                <ChevronLeftIcon /> Back
            </button>

            {toast && (
                <div
                    className={`pf-alert ${toast.type === 'error' ? 'is-error' : ''}`}
                    role={toast.type === 'error' ? 'alert' : 'status'}
                >
                    {toast.type === 'error' ? <AlertIcon /> : <CheckCircleIcon />}
                    <span className="pf-alert-text">{toast.text}</span>
                    <button type="button" className="pf-alert-close" aria-label="Dismiss" onClick={() => setToast(null)}>
                        <DismissIcon />
                    </button>
                </div>
            )}

            {status === 'loading' ? (
                <Skeleton />
            ) : (
                <>
                    <section className="pf-hero" aria-labelledby="pf-name">
                        <div className="pf-hero-body">
                            <div className="pf-hero-id">
                                <div className="pf-avatar" aria-hidden="true">{initialsOf(name)}</div>
                                <div className="pf-hero-title">
                                    {role && <span className="pf-role">{role}</span>}
                                    <h1 id="pf-name" className="pf-name">{name || 'Your profile'}</h1>
                                    {(email || since) && (
                                        <span className="pf-email">
                                            {email && (
                                                <>
                                                    <MailIcon size={14} />
                                                    <a href={`mailto:${email}`}>{email}</a>
                                                </>
                                            )}
                                            {email && since && <span className="pf-dot" aria-hidden="true">·</span>}
                                            {since && (
                                                <>
                                                    <CalendarIcon size={14} />
                                                    <span>Member since {since}</span>
                                                </>
                                            )}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="pf-hero-actions">
                                <Link to="/update-profile" state={editState} className="pf-btn pf-btn-primary">
                                    <PencilIcon /> Edit profile
                                </Link>
                            </div>
                        </div>

                        <div className="pf-meter">
                            <CompletenessRing percent={stats.percent} />
                            <div className="pf-meter-text">
                                {complete ? (
                                    <>
                                        <strong>Your profile is complete</strong>
                                        <p>Recruiters and companies see everything you&rsquo;ve shared.</p>
                                    </>
                                ) : (
                                    <>
                                        <strong>Profile {stats.percent}% complete</strong>
                                        <p>
                                            {stats.missing} {stats.missing === 1 ? 'section is' : 'sections are'} still
                                            empty.{' '}
                                            <Link to="/update-profile" state={editState}>Finish your profile</Link>{' '}
                                            to stand out.
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                    </section>

                    <div className="pf-grid">
                        <section className="pf-panel" aria-labelledby="pf-about-title">
                            <div className="pf-panel-head">
                                <h2 id="pf-about-title"><UserIcon size={20} /> About</h2>
                            </div>

                            <div className="pf-section">
                                <h3 className="pf-section-label">Summary</h3>
                                {summary ? (
                                    <p className="pf-summary">{summary}</p>
                                ) : (
                                    <p className="pf-muted">
                                        No summary yet. Tell people who you are and what you&rsquo;re looking for.
                                    </p>
                                )}
                            </div>

                            <div className="pf-section">
                                <h3 className="pf-section-label">Contact</h3>
                                <div className="pf-facts">
                                    <FactTile icon={<PhoneIcon size={18} />} label="Phone">
                                        {phone ? (
                                            <a href={`tel:${phoneHref(phone)}`}>{phone}</a>
                                        ) : (
                                            <span className="pf-muted">Not provided</span>
                                        )}
                                    </FactTile>
                                    <FactTile icon={<MapPinIcon size={18} />} label="Address">
                                        {address || <span className="pf-muted">Not provided</span>}
                                    </FactTile>
                                    <FactTile full icon={<MailIcon size={18} />} label="Email">
                                        {email ? (
                                            <a href={`mailto:${email}`}>{email}</a>
                                        ) : (
                                            <span className="pf-muted">Not provided</span>
                                        )}
                                    </FactTile>
                                </div>
                            </div>
                        </section>

                        <section className="pf-panel" aria-labelledby="pf-pro-title">
                            <div className="pf-panel-head">
                                <h2 id="pf-pro-title"><SparklesIcon size={20} /> Skills &amp; education</h2>
                                {skills.length > 0 && <span className="pf-count">{skills.length}</span>}
                            </div>

                            <div className="pf-section">
                                <h3 className="pf-section-label">Skills</h3>
                                {skills.length > 0 ? (
                                    <ul className="pf-skills" aria-label="Skills">
                                        {skills.map((skill) => (
                                            <li key={skill.toLowerCase()} className="pf-skill">{skill}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="pf-empty">
                                        <InfoIcon />
                                        <p>
                                            No skills added yet.{' '}
                                            <Link to="/update-profile" state={editState}>Add your skills</Link> so
                                            recruiters can match you to the right roles.
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="pf-section">
                                <h3 className="pf-section-label">Education</h3>
                                {education ? (
                                    <div className="pf-education">
                                        <span className="pf-edu-icon" aria-hidden="true"><GraduationIcon size={20} /></span>
                                        <div className="pf-edu-text">{education}</div>
                                    </div>
                                ) : (
                                    <p className="pf-muted">No education details added yet.</p>
                                )}
                            </div>
                        </section>
                    </div>
                </>
            )}
        </div>
    );
}

export default Profile;
