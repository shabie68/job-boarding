import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import apiClient from '../services/apiClient';

const API_ROOT = '/api';

/** The job board route. Jobs have no page of their own, so open roles link here. */
const JOB_BOARD_PATH = '/home';

/** Reviews are capped client-side so the panel stays readable. */
const COMMENT_MAX_LENGTH = 1000;

/** Open roles listed before the panel points at the job board. */
const ROLES_SHOWN = 5;

/** Parallel paginator requests, in case an endpoint ever returns more than one page. */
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

const JOB_TYPE_LABELS = {
    'full-time': 'Full time',
    'part-time': 'Part time',
    contract: 'Contract',
    internship: 'Internship',
};

const RATING_WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/**
 * Page styles, scoped with the `scp-` prefix so nothing else in the app is affected.
 * Colours follow the app palette (teal #238a85, charcoal #2f3e3c, mint #e8f5f1).
 */
const PAGE_CSS = `
.scp-page {
    color: #263238;
    padding-bottom: 56px;
    max-width: 1150px;
    margin: 0 auto;
}

.scp-back {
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
.scp-back:hover {
    background: #e8f5f1;
    color: #1b7874;
}
.scp-back:focus-visible,
.scp-btn:focus-visible,
.scp-star-btn:focus-visible,
.scp-alert-close:focus-visible {
    outline: 2px solid #238a85;
    outline-offset: 2px;
}

.scp-alert {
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
.scp-alert > svg {
    flex-shrink: 0;
    color: #238a85;
}
.scp-alert.is-error {
    border-color: #f1c4c0;
    background: #fdecea;
    color: #7d2520;
}
.scp-alert.is-error > svg {
    color: #c0392b;
}
.scp-alert-text {
    flex: 1;
    min-width: 0;
}
.scp-alert-close {
    display: inline-flex;
    padding: 4px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: inherit;
    cursor: pointer;
}
.scp-alert-close:hover {
    background: rgba(0, 0, 0, 0.06);
}

.scp-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
    gap: 36px;
    padding: 32px;
    border: 1px solid #e3e9e6;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
}
.scp-hero-head {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 22px;
    min-width: 0;
}
.scp-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 84px;
    height: 84px;
    border: 1px solid #dcebe8;
    border-radius: 14px;
    background: #e8f5f1;
    color: #238a85;
    font-size: 34px;
    font-weight: 700;
    overflow: hidden;
}
.scp-logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: #fff;
}
.scp-hero-title {
    min-width: 0;
}
.scp-industry {
    display: inline-block;
    margin-bottom: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 12px;
    font-weight: 600;
}
.scp-title {
    margin: 0;
    color: #2f3e3c;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.2;
    overflow-wrap: anywhere;
}
.scp-hero-rating {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
    color: #65716f;
    font-size: 13px;
}
.scp-hero-rating strong {
    color: #2f3e3c;
}
.scp-hero-rating.is-empty {
    color: #8a9492;
    font-style: italic;
}
.scp-section-label {
    margin: 0 0 10px;
    color: #196d68;
    font-size: 15px;
    font-weight: 700;
}
.scp-desc {
    color: #667673;
    font-size: 15px;
    line-height: 1.85;
    overflow-wrap: anywhere;
}
.scp-desc > :first-child {
    margin-top: 0;
}
.scp-desc > :last-child {
    margin-bottom: 0;
}
.scp-desc p {
    margin: 0 0 12px;
}
.scp-desc ul,
.scp-desc ol {
    margin: 0 0 12px;
    padding-left: 22px;
}
.scp-desc li {
    margin-bottom: 4px;
}
.scp-desc a {
    color: #238a85;
    text-decoration: underline;
    text-underline-offset: 3px;
}
.scp-desc h1,
.scp-desc h2,
.scp-desc h3 {
    margin: 16px 0 8px;
    color: #2f3e3c;
    font-size: 18px;
}
.scp-desc strong {
    color: #2f3e3c;
}
.scp-desc blockquote {
    margin: 0 0 12px;
    padding: 4px 14px;
    border-left: 3px solid #cfe6e3;
    color: #5c6a68;
}
.scp-desc pre,
.scp-desc code {
    border-radius: 4px;
    background: #f1f4f3;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
}
.scp-desc pre {
    padding: 12px;
    overflow: auto;
}
.scp-desc code {
    padding: 1px 5px;
}
.scp-desc img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
}
.scp-desc-empty {
    margin: 0;
    color: #8a9492;
    font-size: 15px;
    font-style: italic;
}

.scp-facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    align-content: start;
}
.scp-fact {
    min-width: 0;
    padding: 16px;
    border: 1px solid #e3f0ed;
    border-radius: 10px;
    background: #f1f8f6;
}
.scp-fact-full {
    grid-column: 1 / -1;
}
.scp-fact-icon {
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
.scp-fact-label {
    display: block;
    margin-bottom: 4px;
    color: #718381;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}
.scp-fact-value {
    color: #2f3e3c;
    font-size: 17px;
    font-weight: 700;
    line-height: 1.35;
    overflow-wrap: anywhere;
}
.scp-fact-value a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #238a85;
    text-decoration: none;
}
.scp-fact-value a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
}
.scp-muted {
    color: #8a9492;
    font-size: 14px;
    font-weight: 500;
}

.scp-panels {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: 24px;
    align-items: start;
    margin-top: 28px;
}
.scp-panel {
    min-width: 0;
    padding: 26px;
    border: 1px solid #e3e9e6;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
}
.scp-panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 18px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e5eeeb;
}
.scp-panel-head h2 {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    color: #2f3e3c;
    font-size: 20px;
    font-weight: 700;
}
.scp-count {
    padding: 3px 9px;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 12px;
    font-weight: 700;
}

.scp-btn {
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
.scp-btn-primary {
    background: #238a85;
    color: #fff;
}
.scp-btn-primary:hover:not(:disabled) {
    background: #1b7874;
    color: #fff;
}
.scp-btn-outline {
    border-color: #238a85;
    background: #fff;
    color: #238a85;
}
.scp-btn-outline:hover {
    background: #e2f5f0;
    color: #1b7874;
}
.scp-btn-ghost {
    background: none;
    color: #5a6664;
}
.scp-btn-ghost:hover:not(:disabled) {
    background: #f1f4f3;
    color: #2f3e3c;
}
.scp-btn-sm {
    min-height: 36px;
    padding: 6px 13px;
    font-size: 13px;
}
.scp-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}
.scp-spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(255, 255, 255, 0.4);
    border-top-color: #fff;
    border-radius: 50%;
    animation: scp-spin 0.7s linear infinite;
}
@keyframes scp-spin {
    to { transform: rotate(360deg); }
}

.scp-prompt {
    padding: 26px 8px 18px;
    text-align: center;
}
.scp-prompt-icon,
.scp-empty-icon,
.scp-missing-icon {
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
.scp-prompt h3,
.scp-empty h3 {
    margin: 0 0 8px;
    color: #2f3e3c;
    font-size: 16px;
    font-weight: 700;
}
.scp-prompt p,
.scp-empty p {
    max-width: 380px;
    margin: 0 auto 18px;
    color: #718381;
    font-size: 13px;
    line-height: 1.65;
}
.scp-empty {
    padding: 30px 10px;
    text-align: center;
}
.scp-empty p {
    margin-bottom: 0;
}

.scp-reviewed {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 16px;
    border-radius: 10px;
    background: #f1f8f6;
    color: #174f4b;
    font-size: 14px;
    line-height: 1.6;
}
.scp-reviewed > svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #238a85;
}
.scp-reviewed strong {
    color: #123d39;
}

.scp-form {
    display: grid;
    gap: 18px;
}
.scp-form-label {
    display: block;
    margin-bottom: 8px;
    color: #2f3e3c;
    font-size: 14px;
    font-weight: 600;
}
.scp-star-picker {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
}
.scp-star-buttons {
    display: inline-flex;
    gap: 2px;
}
.scp-star-btn {
    display: inline-flex;
    padding: 4px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: #cfd8d6;
    cursor: pointer;
    transition: color 0.15s, transform 0.15s;
}
.scp-star-btn:hover:not(:disabled) {
    transform: scale(1.12);
}
.scp-star-btn.is-on {
    color: #e6a817;
}
.scp-star-btn:disabled {
    cursor: not-allowed;
}
.scp-star-hint {
    color: #718381;
    font-size: 13px;
}
.scp-textarea {
    width: 100%;
    min-height: 128px;
    padding: 12px;
    border: 1px solid #d9e0df;
    border-radius: 8px;
    background: #fff;
    color: #263238;
    font: inherit;
    font-size: 14px;
    line-height: 1.6;
    resize: vertical;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.scp-textarea::placeholder {
    color: #9aa4a2;
}
.scp-textarea:focus {
    outline: none;
    border-color: #238a85;
    box-shadow: 0 0 0 3px rgba(35, 138, 133, 0.12);
}
.scp-textarea:disabled {
    background: #f7f9f8;
}
.scp-counter {
    display: block;
    margin-top: 6px;
    color: #8a9492;
    font-size: 12px;
    text-align: right;
}
.scp-form-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
.scp-error-text {
    margin: -8px 0 0;
    color: #c0392b;
    font-size: 13px;
}

.scp-stars {
    position: relative;
    display: inline-flex;
    line-height: 0;
    vertical-align: middle;
}
.scp-stars-base,
.scp-stars-fill {
    display: inline-flex;
    gap: 2px;
}
.scp-stars-base {
    color: #d5dddb;
}
.scp-stars-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    overflow: hidden;
    color: #e6a817;
    white-space: nowrap;
}
.scp-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
}

.scp-summary {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 22px;
    margin-bottom: 18px;
    padding: 16px 18px;
    border-radius: 12px;
    background: #f7faf9;
}
.scp-summary-score-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 120px;
}
.scp-summary-score {
    color: #2f3e3c;
    font-size: 40px;
    font-weight: 700;
    line-height: 1;
}
.scp-summary-meta {
    color: #718381;
    font-size: 12px;
    text-align: center;
}
.scp-dist {
    display: grid;
    flex: 1;
    gap: 6px;
    min-width: 180px;
}
.scp-dist-row {
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr) 24px;
    align-items: center;
    gap: 8px;
    color: #718381;
    font-size: 12px;
}
.scp-dist-label {
    display: inline-flex;
    align-items: center;
    gap: 3px;
}
.scp-dist-bar {
    display: block;
    height: 8px;
    border-radius: 999px;
    background: #e5eeeb;
    overflow: hidden;
}
.scp-dist-fill {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: #e6a817;
    transition: width 0.4s ease;
}
.scp-dist-count {
    text-align: right;
}

.scp-reviews,
.scp-role-list {
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
}
.scp-review {
    display: flex;
    gap: 14px;
    padding: 16px;
    border: 1px solid #e5eeeb;
    border-radius: 12px;
    background: #fff;
}
.scp-review.is-mine {
    border-color: #cfe6e3;
    background: #fbfefd;
}
.scp-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #238a85;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    text-transform: uppercase;
}
.scp-review-body {
    flex: 1;
    min-width: 0;
}
.scp-review-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 10px;
}
.scp-review-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #2f3e3c;
    font-size: 14px;
    font-weight: 700;
    overflow-wrap: anywhere;
}
.scp-you {
    padding: 2px 7px;
    border-radius: 999px;
    background: #e8f5f1;
    color: #1b7874;
    font-size: 11px;
    font-weight: 700;
}
.scp-review-date {
    color: #8a9492;
    font-size: 12px;
}
.scp-review-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
}
.scp-review-norating {
    color: #8a9492;
    font-size: 12px;
    font-style: italic;
}
.scp-review-text {
    margin: 8px 0 0;
    color: #667673;
    font-size: 14px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}
.scp-review-text.is-empty {
    color: #8a9492;
    font-style: italic;
}

.scp-roles {
    margin-top: 24px;
}
.scp-role {
    padding: 14px 0;
    border-bottom: 1px solid #eef3f1;
}
.scp-role:last-child {
    padding-bottom: 0;
    border-bottom: 0;
}
.scp-role-main {
    min-width: 0;
}
.scp-role-title {
    margin: 0;
    color: #2f3e3c;
    font-size: 15px;
    font-weight: 700;
    overflow-wrap: anywhere;
}
.scp-role-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
}
.scp-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 9px;
    border-radius: 999px;
    background: #f1f8f6;
    color: #4b5a58;
    font-size: 12px;
    font-weight: 600;
}
.scp-tag svg {
    color: #238a85;
}
.scp-tag-accent {
    background: #e8f5f1;
    color: #1b7874;
}
.scp-more {
    margin: 14px 0 0;
    color: #718381;
    font-size: 13px;
}
.scp-more a {
    color: #238a85;
    font-weight: 600;
    text-decoration: none;
}
.scp-more a:hover {
    text-decoration: underline;
}

.scp-missing {
    padding: 56px 24px;
    border: 1px dashed #d9e0df;
    border-radius: 14px;
    background: #fff;
    color: #78817f;
    text-align: center;
}
.scp-missing h1 {
    margin: 0 0 8px;
    color: #2f3e3c;
    font-size: 22px;
    font-weight: 700;
}
.scp-missing p {
    max-width: 460px;
    margin: 0 auto 20px;
    font-size: 14px;
    line-height: 1.65;
}

.scp-skel {
    display: inline-block;
    width: 96px;
    height: 14px;
    border-radius: 6px;
    background: linear-gradient(90deg, #e3ecea 25%, #f3f7f6 50%, #e3ecea 75%);
    background-size: 200% 100%;
    animation: scp-shimmer 1.4s ease-in-out infinite;
    vertical-align: middle;
}
@keyframes scp-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

@media (max-width: 899px) {
    .scp-hero {
        grid-template-columns: 1fr;
        gap: 26px;
        padding: 24px;
    }
    .scp-panels {
        grid-template-columns: 1fr;
    }
    .scp-title {
        font-size: 26px;
    }
}
@media (max-width: 599px) {
    .scp-hero {
        padding: 20px;
    }
    .scp-hero-head {
        align-items: flex-start;
        gap: 14px;
    }
    .scp-logo {
        width: 68px;
        height: 68px;
        font-size: 28px;
    }
    .scp-title {
        font-size: 24px;
    }
    .scp-facts {
        grid-template-columns: 1fr;
    }
    .scp-fact-full {
        grid-column: auto;
    }
    .scp-panel {
        padding: 20px;
    }
    .scp-form-actions .scp-btn {
        flex: 1;
    }
    .scp-summary {
        gap: 16px;
        padding: 14px;
    }
    .scp-summary-score-wrap {
        min-width: 100px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .scp-skel,
    .scp-spinner {
        animation: none;
    }
    .scp-star-btn,
    .scp-dist-fill {
        transition: none;
    }
}
`;

/* ---------------------------------------------------------------- helpers */

function industryLabel(value) {
    if (!value) return '';
    const key = String(value).toLowerCase();
    if (INDUSTRY_LABELS[key]) return INDUSTRY_LABELS[key];
    return key
        .replace(/[-_]+/g, ' ')
        .split(' ')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function websiteHref(url) {
    if (!url) return null;
    const trimmed = String(url).trim();
    if (!trimmed) return null;
    const lower = trimmed.toLowerCase();
    return lower.startsWith('http://') || lower.startsWith('https://') ? trimmed : `https://${trimmed}`;
}

function websiteLabel(url) {
    let label = String(url ?? '').trim();
    const lower = label.toLowerCase();
    if (lower.startsWith('https://')) label = label.slice(8);
    else if (lower.startsWith('http://')) label = label.slice(7);
    while (label.endsWith('/')) label = label.slice(0, -1);
    return label;
}

function clampRating(value) {
    const rounded = Math.round(Number(value));
    return rounded >= 1 && rounded <= 5 ? rounded : 0;
}

/** `feedback` is an array of { rating, comment, name } reviews; anything else is ignored. */
function ratingSummary(feedback) {
    const ratings = (Array.isArray(feedback) ? feedback : [])
        .map((review) => clampRating(review?.rating))
        .filter((value) => value > 0);
    if (!ratings.length) return null;
    const average = ratings.reduce((sum, value) => sum + value, 0) / ratings.length;
    return { average: Math.round(average * 10) / 10, count: ratings.length };
}

function toTime(value) {
    if (!value) return 0;
    const time = new Date(value).getTime();
    return Number.isFinite(time) ? time : 0;
}

/**
 * Reviews newest first. Entries without a usable date keep their original (reversed)
 * order, since the backend appends new reviews at the end of the array.
 */
function normalizeReviews(feedback) {
    return (Array.isArray(feedback) ? feedback : [])
        .map((review, index) => ({
            key: `${index}-${review?.name ?? 'anonymous'}-${review?.created_at ?? ''}`,
            index,
            name: review?.name ? String(review.name) : 'Anonymous',
            rating: clampRating(review?.rating),
            comment: review?.comment ? String(review.comment) : '',
            created_at: toTime(review?.created_at) ? review.created_at : null,
        }))
        .sort((a, b) => toTime(b.created_at) - toTime(a.created_at) || b.index - a.index);
}

function formatReviewDate(value) {
    if (!toTime(value)) return '';
    return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function isoDate(value) {
    return toTime(value) ? new Date(value).toISOString() : undefined;
}

function initialsOf(name) {
    const parts = String(name ?? '').trim().split(' ').filter(Boolean);
    if (!parts.length) return '?';
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return parts[0].charAt(0) + last;
}

function firstNameOf(name) {
    return String(name ?? '').trim().split(' ').filter(Boolean)[0] ?? '';
}

function jobTypeLabel(job) {
    const raw = job?.job_type || job?.type;
    if (!raw) return '';
    const key = String(raw).toLowerCase();
    return JOB_TYPE_LABELS[key] ?? industryLabel(key);
}

function formatSalary(salary) {
    const amount = Number(salary);
    if (!Number.isFinite(amount) || amount <= 0) return '';
    return `$${amount.toLocaleString()}`;
}

function experienceLabel(min, max) {
    const low = Number(min) || 0;
    const high = Number(max) || 0;
    if (low && high && high !== low) return `${low}–${high} yrs exp`;
    if (low && high) return `${low} ${low === 1 ? 'yr' : 'yrs'} exp`;
    if (low) return `${low}+ yrs exp`;
    if (high) return `Up to ${high} ${high === 1 ? 'yr' : 'yrs'} exp`;
    return '';
}

function phoneHref(phone) {
    return String(phone ?? '')
        .split('')
        .filter((ch) => (ch >= '0' && ch <= '9') || ch === '+')
        .join('');
}

/** The Add Company form stores contact details as { phone_number, email }. */
function contactDetails(raw) {
    if (raw && typeof raw === 'object') {
        return {
            email: typeof raw.email === 'string' ? raw.email.trim() : '',
            phone: typeof raw.phone_number === 'string' ? raw.phone_number.trim() : '',
        };
    }
    if (typeof raw === 'string' && raw.trim()) {
        const value = raw.trim();
        return value.includes('@') ? { email: value, phone: '' } : { email: '', phone: value };
    }
    return { email: '', phone: '' };
}

/**
 * Reads every page of a Laravel paginator. `pick` extracts the paginator object from a
 * response body; the concatenated `data` rows are returned.
 */
async function fetchAllPages(url, params, pick) {
    const first = await apiClient.get(url, { params: { ...params, page: 1 } });
    const items = [...(pick(first.data)?.data ?? [])];
    const lastPage = pick(first.data)?.last_page ?? 1;

    for (let start = 2; start <= lastPage; start += FETCH_CHUNK) {
        const end = Math.min(start + FETCH_CHUNK - 1, lastPage);
        const batch = [];
        for (let page = start; page <= end; page++) {
            batch.push(apiClient.get(url, { params: { ...params, page } }));
        }
        const responses = await Promise.all(batch);
        responses.forEach((response) => items.push(...(pick(response.data)?.data ?? [])));
    }

    return items;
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

const STAR_PATH = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z';

const StarIcon = ({ size = 16 }) => (
    <Icon size={size} filled>
        <path d={STAR_PATH} />
    </Icon>
);

const MapPinIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </Icon>
);

const UsersIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icon>
);

const BriefcaseIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </Icon>
);

const GlobeIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Icon>
);

const BuildingIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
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

const ChatIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </Icon>
);

const ChevronLeftIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="m15 18-6-6 6-6" />
    </Icon>
);

const ChevronRightIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="m9 18 6-6-6-6" />
    </Icon>
);

const PlusIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M12 5v14M5 12h14" />
    </Icon>
);

const DismissIcon = ({ size = 16 }) => (
    <Icon size={size}>
        <path d="M18 6 6 18M6 6l12 12" />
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

/* -------------------------------------------------------- shared elements */

/** Five stars with a fractional fill (used for averages such as 4.3). */
function Stars({ value, size = 16 }) {
    const percent = Math.max(0, Math.min(100, (Number(value) / 5) * 100));
    const slots = [0, 1, 2, 3, 4];

    return (
        <span className="scp-stars" role="img" aria-label={`${Number(value).toFixed(1)} out of 5 stars`}>
            <span className="scp-stars-base" aria-hidden="true">
                {slots.map((slot) => <StarIcon key={slot} size={size} />)}
            </span>
            <span className="scp-stars-fill" aria-hidden="true" style={{ width: `${percent}%` }}>
                {slots.map((slot) => <StarIcon key={slot} size={size} />)}
            </span>
        </span>
    );
}

/** Keyboard-friendly star rating input: arrow keys change the value, hover previews it. */
function StarPicker({ value, onChange, disabled = false }) {
    const [hover, setHover] = useState(0);
    const buttons = useRef([]);
    const shown = hover || value;

    const onKeyDown = (event) => {
        if (disabled) return;
        let next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(5, (value || 0) + 1);
        if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(1, (value || 1) - 1);
        if (next === null) return;
        event.preventDefault();
        onChange(next);
        buttons.current[next - 1]?.focus();
    };

    return (
        <div className="scp-star-picker" role="radiogroup" aria-label="Your rating" onKeyDown={onKeyDown}>
            <span className="scp-star-buttons" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        role="radio"
                        ref={(element) => {
                            buttons.current[star - 1] = element;
                        }}
                        className={`scp-star-btn ${star <= shown ? 'is-on' : ''}`}
                        aria-checked={value === star}
                        aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                        tabIndex={(value || 1) === star ? 0 : -1}
                        disabled={disabled}
                        onMouseEnter={() => setHover(star)}
                        onFocus={() => setHover(star)}
                        onBlur={() => setHover(0)}
                        onClick={() => onChange(star)}
                    >
                        <StarIcon size={26} />
                    </button>
                ))}
            </span>
            <span className="scp-star-hint" aria-live="polite">
                {shown ? `${shown} of 5 · ${RATING_WORDS[shown]}` : 'Select a rating'}
            </span>
        </div>
    );
}

function FactTile({ icon, label, full = false, children }) {
    return (
        <div className={`scp-fact ${full ? 'scp-fact-full' : ''}`}>
            <span className="scp-fact-icon" aria-hidden="true">{icon}</span>
            <span className="scp-fact-label">{label}</span>
            <div className="scp-fact-value">{children}</div>
        </div>
    );
}

function RatingSummary({ reviews, summary }) {
    if (!summary) return null;
    const rows = [5, 4, 3, 2, 1].map((star) => ({
        star,
        count: reviews.filter((review) => review.rating === star).length,
    }));
    const max = Math.max(1, ...rows.map((row) => row.count));

    return (
        <div className="scp-summary">
            <div className="scp-summary-score-wrap">
                <span className="scp-summary-score">{summary.average.toFixed(1)}</span>
                <Stars value={summary.average} size={15} />
                <span className="scp-summary-meta">
                    Based on {summary.count} {summary.count === 1 ? 'review' : 'reviews'}
                </span>
            </div>
            <div className="scp-dist" aria-hidden="true">
                {rows.map(({ star, count }) => (
                    <div key={star} className="scp-dist-row">
                        <span className="scp-dist-label">{star} <StarIcon size={10} /></span>
                        <span className="scp-dist-bar">
                            <span className="scp-dist-fill" style={{ width: `${(count / max) * 100}%` }} />
                        </span>
                        <span className="scp-dist-count">{count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ReviewItem({ review, mine }) {
    return (
        <li className={`scp-review ${mine ? 'is-mine' : ''}`}>
            <span className="scp-avatar" aria-hidden="true">{initialsOf(review.name)}</span>
            <div className="scp-review-body">
                <div className="scp-review-top">
                    <span className="scp-review-name">
                        {review.name}
                        {mine && <span className="scp-you">You</span>}
                    </span>
                    {review.created_at && (
                        <time className="scp-review-date" dateTime={isoDate(review.created_at)}>
                            {formatReviewDate(review.created_at)}
                        </time>
                    )}
                </div>
                <div className="scp-review-rating">
                    {review.rating ? (
                        <>
                            <Stars value={review.rating} size={13} />
                            <span className="scp-sr-only">{review.rating} out of 5 stars</span>
                        </>
                    ) : (
                        <span className="scp-review-norating">No rating given</span>
                    )}
                </div>
                {review.comment ? (
                    <p className="scp-review-text">{review.comment}</p>
                ) : (
                    <p className="scp-review-text is-empty">No written comment.</p>
                )}
            </div>
        </li>
    );
}

function RoleRow({ job }) {
    const type = jobTypeLabel(job);
    const salary = formatSalary(job.salary);
    const experience = experienceLabel(job.min_experience, job.max_experience);

    return (
        <li className="scp-role">
            <div className="scp-role-main">
                <p className="scp-role-title">{job.title || 'Untitled role'}</p>
                <div className="scp-role-meta">
                    {job.location && <span className="scp-tag"><MapPinIcon size={12} /> {job.location}</span>}
                    {type && <span className="scp-tag"><BriefcaseIcon size={12} /> {type}</span>}
                    {job.is_remote != null && <span className="scp-tag">{job.is_remote ? 'Remote' : 'On-site'}</span>}
                    {experience && <span className="scp-tag">{experience}</span>}
                    {salary && <span className="scp-tag scp-tag-accent">{salary}</span>}
                </div>
            </div>
        </li>
    );
}

/* ------------------------------------------------------------------- page */


function SingleCompany() {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();

    // Use router state for instant navigation, provided it matches the URL.
    const initialCompany =
        String(location.state?.company?.id) === String(id)
            ? location.state.company
            : null;

    const [company, setCompany] = useState(initialCompany);
    const [companyLoading, setCompanyLoading] = useState(!initialCompany);

    const viewerName =
        typeof location.state?.user?.name === 'string'
            ? location.state.user.name
            : '';

    const [reviews, setReviews] = useState(() =>
        normalizeReviews(initialCompany?.feedback)
    );
    const [showForm, setShowForm] = useState(false);
    const [myRating, setMyRating] = useState(0);
    const [comment, setComment] = useState('');
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [toast, setToast] = useState(null);
    const [logoFailed, setLogoFailed] = useState(false);
    const [roles, setRoles] = useState({ state: 'idle', items: [] });

    const companyId = company?.id;

    // Load company details when opened directly or refreshed.
    useEffect(() => {
        if (String(company?.id) === String(id)) {
            setCompanyLoading(false);
            return undefined;
        }

        let cancelled = false;

        setCompany(null);
        setCompanyLoading(true);
        setReviews([]);
        setRoles({ state: 'idle', items: [] });

        apiClient
            .get(`${API_ROOT}/company/show-company/${id}`)
            .then((response) => {
                if (cancelled) return;

                const fetchedCompany = response.data.company;

                setCompany(fetchedCompany);
                setReviews(normalizeReviews(fetchedCompany?.feedback));
                setLogoFailed(false);
                setCompanyLoading(false);
            })
            .catch(() => {
                if (cancelled) return;

                setCompany(null);
                setCompanyLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, company?.id]);

    // Automatically dismiss notifications.
    useEffect(() => {
        if (!toast) return undefined;

        const timer = setTimeout(() => setToast(null), 5000);
        return () => clearTimeout(timer);
    }, [toast]);

    // Active job posts for this company. Best effort.
    useEffect(() => {
        if (!companyId) return undefined;

        let cancelled = false;
        setRoles({ state: 'loading', items: [] });

        fetchAllPages(
            `${API_ROOT}/jobs/search`,
            { company_id: companyId, per_page: 50 },
            (body) => body.jobs
        )
            .then((items) => {
                if (!cancelled) {
                    setRoles({ state: 'ready', items });
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setRoles({ state: 'error', items: [] });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [companyId]);

    const summary = useMemo(() => ratingSummary(reviews), [reviews]);
    const contact = useMemo(
        () => contactDetails(company?.contact_information),
        [company]
    );

    if (companyLoading) {
        return (
            <div className="scp-page">
                <style>{PAGE_CSS}</style>
                <div className="scp-missing">
                    <p>Loading company details...</p>
                </div>
            </div>
        );
    }

    if (!company) {
        return (
            <div className="scp-page">
                <style>{PAGE_CSS}</style>
                <div className="scp-missing">
                    <span className="scp-missing-icon"><BuildingIcon /></span>
                    <h1>We couldn&rsquo;t find that company</h1>
                    <p>
                        This company may no longer exist or the link may be incorrect.
                    </p>
                    <Link to="/companies" className="scp-btn scp-btn-primary">
                        <ChevronLeftIcon /> Back to companies
                    </Link>
                </div>
            </div>
        );
    }

    const hasReviewed = Boolean(viewerName) &&
        reviews.some((review) => review.name === viewerName);

    const canReview = Boolean(viewerName) && !hasReviewed;
    const website = websiteHref(company.website);
    const industry = industryLabel(company.industry);
    const description = typeof company.description === 'string'
        ? company.description
        : '';

    const employees =
        company.total_employees != null && company.total_employees !== ''
            ? company.total_employees
            : null;

    const visibleRoles = roles.items.slice(0, ROLES_SHOWN);
    const hiddenRoles = roles.items.length - visibleRoles.length;

    const goBack = () => {
        if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
        else navigate('/companies');
    };

    const openForm = () => {
        setFormError('');
        setShowForm(true);
    };

    const cancelForm = () => {
        setShowForm(false);
        setMyRating(0);
        setComment('');
        setFormError('');
    };

    const submitReview = (event) => {
        event.preventDefault();
        if (submitting) return;

        const text = comment.trim();

        if (myRating < 1) {
            setFormError('Please choose a star rating before posting your review.');
            return;
        }

        if (!text) {
            setFormError('Please write a few words about your experience.');
            return;
        }

        setFormError('');
        setSubmitting(true);

        const review = {
            rating: myRating,
            comment: text,
            name: viewerName,
            created_at: new Date().toISOString()
        };

        const formData = new FormData();
        formData.append('feedback', JSON.stringify(review));
        formData.append('_method', 'put');

        apiClient
            .post(`${API_ROOT}/company/add-review/${company.id ?? id}`, formData)
            .then(() => {
                setReviews((previous) =>
                    normalizeReviews([...previous, review])
                );

                setToast({
                    type: 'success',
                    text: 'Thanks! Your review has been posted.'
                });

                cancelForm();
            })
            .catch(() => {
                setToast({
                    type: 'error',
                    text: 'We couldn’t post your review. Please try again in a moment.'
                });
            })
            .finally(() => setSubmitting(false));
    };

    return (
        <div className="scp-page">
            <style>{PAGE_CSS}</style>

            <button type="button" className="scp-back" onClick={goBack}>
                <ChevronLeftIcon /> Back to companies
            </button>

            {toast && (
                <div
                    className={`scp-alert ${toast.type === 'error' ? 'is-error' : ''}`}
                    role={toast.type === 'error' ? 'alert' : 'status'}
                >
                    {toast.type === 'error' ? <AlertIcon /> : <CheckCircleIcon />}
                    <span className="scp-alert-text">{toast.text}</span>
                    <button
                        type="button"
                        className="scp-alert-close"
                        aria-label="Dismiss"
                        onClick={() => setToast(null)}
                    >
                        <DismissIcon />
                    </button>
                </div>
            )}

            <section className="scp-hero" aria-labelledby="scp-company-name">
                <div className="scp-hero-main">
                    <div className="scp-hero-head">
                        <div className="scp-logo" aria-hidden="true">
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

                        <div className="scp-hero-title">
                            {industry && (
                                <span className="scp-industry">{industry}</span>
                            )}

                            <h1 id="scp-company-name" className="scp-title">
                                {company.title}
                            </h1>

                            {summary ? (
                                <div className="scp-hero-rating">
                                    <Stars value={summary.average} size={15} />
                                    <strong>{summary.average.toFixed(1)}</strong>
                                    <span>
                                        · {summary.count} {summary.count === 1 ? 'review' : 'reviews'}
                                    </span>
                                </div>
                            ) : (
                                <div className="scp-hero-rating is-empty">
                                    No reviews yet
                                </div>
                            )}
                        </div>
                    </div>

                    <h2 className="scp-section-label">Who we are</h2>

                    {description ? (
                        <div
                            className="scp-desc"
                            dangerouslySetInnerHTML={{ __html: description }}
                        />
                    ) : (
                        <p className="scp-desc-empty">
                            This company has not added a description yet.
                        </p>
                    )}
                </div>

                <div className="scp-facts">
                    <FactTile icon={<UsersIcon size={18} />} label="Total employees">
                        {employees != null ? employees : <span className="scp-muted">Not specified</span>}
                    </FactTile>

                    <FactTile icon={<MapPinIcon size={18} />} label="Location">
                        {company.locations || <span className="scp-muted">Not specified</span>}
                    </FactTile>

                    <FactTile icon={<BriefcaseIcon size={18} />} label="Industry">
                        {industry || <span className="scp-muted">Not specified</span>}
                    </FactTile>

                    {roles.state !== 'error' && (
                        <FactTile icon={<BuildingIcon size={18} />} label="Open roles">
                            {roles.state === 'ready' ? (
                                roles.items.length > 0
                                    ? `${roles.items.length} open ${roles.items.length === 1 ? 'role' : 'roles'}`
                                    : <span className="scp-muted">None right now</span>
                            ) : (
                                <span className="scp-skel" aria-label="Loading open roles" />
                            )}
                        </FactTile>
                    )}

                    {website && (
                        <FactTile full icon={<GlobeIcon size={18} />} label="Website">
                            <a href={website} target="_blank" rel="noopener noreferrer">
                                {websiteLabel(company.website)}
                            </a>
                        </FactTile>
                    )}

                    {contact.email && (
                        <FactTile full icon={<MailIcon size={18} />} label="Contact email">
                            <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        </FactTile>
                    )}

                    {contact.phone && (
                        <FactTile full icon={<PhoneIcon size={18} />} label="Phone">
                            <a href={`tel:${phoneHref(contact.phone)}`}>{contact.phone}</a>
                        </FactTile>
                    )}
                </div>
            </section>

            <div className="scp-panels">
                <section className="scp-panel" aria-labelledby="scp-feedback-title">
                    <div className="scp-panel-head">
                        <h2 id="scp-feedback-title">Feedback</h2>

                        {canReview && !showForm && (
                            <button
                                type="button"
                                className="scp-btn scp-btn-primary scp-btn-sm"
                                onClick={openForm}
                            >
                                <PlusIcon /> Write a review
                            </button>
                        )}
                    </div>

                    {!viewerName && (
                        <div className="scp-reviewed">
                            <AlertIcon />
                            <span>Sign in to rate this company and share your experience.</span>
                        </div>
                    )}

                    {hasReviewed && (
                        <div className="scp-reviewed">
                            <CheckCircleIcon />
                            <span>
                                <strong>Thanks, {firstNameOf(viewerName)}!</strong>
                                {' '}You&rsquo;ve already reviewed {company.title}.
                                Your review is in the Reviews panel.
                            </span>
                        </div>
                    )}

                    {canReview && !showForm && (
                        <div className="scp-prompt">
                            <span className="scp-prompt-icon"><ChatIcon size={26} /></span>
                            <h3>Share your experience</h3>
                            <p>
                                Worked with {company.title}? Rate the company and tell others what to expect.
                                Reviews are checked by the company, so keep them fair and accurate.
                            </p>
                            <button
                                type="button"
                                className="scp-btn scp-btn-primary"
                                onClick={openForm}
                            >
                                <PlusIcon /> Write a review
                            </button>
                        </div>
                    )}

                    {canReview && showForm && (
                        <form className="scp-form" onSubmit={submitReview} noValidate>
                            <div>
                                <span className="scp-form-label" id="scp-rating-label">Your rating</span>
                                <StarPicker
                                    value={myRating}
                                    disabled={submitting}
                                    onChange={(value) => {
                                        setMyRating(value);
                                        if (formError) setFormError('');
                                    }}
                                />
                            </div>

                            <div>
                                <label className="scp-form-label" htmlFor="scp-comment">
                                    Your review
                                </label>
                                <textarea
                                    id="scp-comment"
                                    className="scp-textarea"
                                    rows={5}
                                    maxLength={COMMENT_MAX_LENGTH}
                                    placeholder="What is it like to work with this company? Share the highlights and anything others should know."
                                    value={comment}
                                    disabled={submitting}
                                    onChange={(event) => {
                                        setComment(event.target.value);
                                        if (formError) setFormError('');
                                    }}
                                />
                                <span className="scp-counter">
                                    {comment.length}/{COMMENT_MAX_LENGTH}
                                </span>
                            </div>

                            {formError && (
                                <p className="scp-error-text" role="alert">{formError}</p>
                            )}

                            <div className="scp-form-actions">
                                <button
                                    type="submit"
                                    className="scp-btn scp-btn-primary"
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <>
                                            <span className="scp-spinner" aria-hidden="true" />
                                            Posting…
                                        </>
                                    ) : (
                                        'Post review'
                                    )}
                                </button>

                                <button
                                    type="button"
                                    className="scp-btn scp-btn-ghost"
                                    onClick={cancelForm}
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </section>

                <section className="scp-panel" aria-labelledby="scp-reviews-title">
                    <div className="scp-panel-head">
                        <h2 id="scp-reviews-title">
                            Reviews {reviews.length > 0 && (
                                <span className="scp-count">{reviews.length}</span>
                            )}
                        </h2>
                    </div>

                    {reviews.length === 0 ? (
                        <div className="scp-empty">
                            <span className="scp-empty-icon"><ChatIcon size={26} /></span>
                            <h3>No reviews yet</h3>
                            <p>
                                There are no reviews for this company yet.
                                Be the first to share your experience.
                            </p>
                        </div>
                    ) : (
                        <>
                            <RatingSummary reviews={reviews} summary={summary} />
                            <ul className="scp-reviews">
                                {reviews.map((review) => (
                                    <ReviewItem
                                        key={review.key}
                                        review={review}
                                        mine={review.name === viewerName}
                                    />
                                ))}
                            </ul>
                        </>
                    )}
                </section>
            </div>

            {roles.state === 'ready' && roles.items.length > 0 && (
                <section className="scp-panel scp-roles" aria-labelledby="scp-roles-title">
                    <div className="scp-panel-head">
                        <h2 id="scp-roles-title">
                            Open roles <span className="scp-count">{roles.items.length}</span>
                        </h2>

                        <Link to={JOB_BOARD_PATH} className="scp-btn scp-btn-outline scp-btn-sm">
                            Browse all jobs <ChevronRightIcon />
                        </Link>
                    </div>

                    <ul className="scp-role-list">
                        {visibleRoles.map((job) => (
                            <RoleRow key={job.id ?? job.title} job={job} />
                        ))}
                    </ul>

                    {hiddenRoles > 0 && (
                        <p className="scp-more">
                            + {hiddenRoles} more open {hiddenRoles === 1 ? 'role' : 'roles'} on the{' '}
                            <Link to={JOB_BOARD_PATH}>job board</Link>
                        </p>
                    )}
                </section>
            )}
        </div>
    );
}


export default SingleCompany;
