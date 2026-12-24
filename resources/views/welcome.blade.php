
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Laravel</title>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">

    <!-- Styles -->
    <style>
        /*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */
        html{line-height:1.15;-webkit-text-size-adjust:100%}
        body{margin:0}
        a{background-color:transparent}
        [hidden]{display:none}
        html{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}
        *,:after,:before{box-sizing:border-box;border:0 solid #e2e8f0}
        a{color:inherit;text-decoration:inherit}
        svg,video{display:block;vertical-align:middle}
        video{max-width:100%;height:auto}
        .bg-white{--bg-opacity:1;background-color:#fff;background-color:rgba(255,255,255,var(--bg-opacity))}
        .bg-gray-100{--bg-opacity:1;background-color:#f7fafc;background-color:rgba(247,250,252,var(--bg-opacity))}
        .border-gray-200{--border-opacity:1;border-color:#edf2f7;border-color:rgba(237,242,247,var(--border-opacity))}
        .border-t{border-top-width:1px}
        .flex{display:flex}
        .grid{display:grid}
        .hidden{display:none}
        .items-center{align-items:center}
        .justify-center{justify-content:center}
        .font-semibold{font-weight:600}
        .h-5{height:1.25rem}
        .h-8{height:2rem}
        .h-16{height:4rem}
        .text-sm{font-size:.875rem}
        .text-lg{font-size:1.125rem}
        .leading-7{line-height:1.75rem}
        .mx-auto{margin-left:auto;margin-right:auto}
        .ml-1{margin-left:.25rem}
        .mt-2{margin-top:.5rem}
        .mr-2{margin-right:.5rem}
        .ml-2{margin-left:.5rem}
        .mt-4{margin-top:1rem}
        .ml-4{margin-left:1rem}
        .mt-8{margin-top:2rem}
        .ml-12{margin-left:3rem}
        .-mt-px{margin-top:-1px}
        .max-w-6xl{max-width:72rem}
        .min-h-screen{min-height:100vh}
        .overflow-hidden{overflow:hidden}
        .p-6{padding:1.5rem}
        .py-4{padding-top:1rem;padding-bottom:1rem}
        .px-6{padding-left:1.5rem;padding-right:1.5rem}
        .pt-8{padding-top:2rem}
        .fixed{position:fixed}
        .relative{position:relative}
        .top-0{top:0}
        .right-0{right:0}
        .shadow{box-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px 0 rgba(0,0,0,.06)}
        .text-center{text-align:center}
        .text-gray-200{--text-opacity:1;color:#edf2f7;color:rgba(237,242,247,var(--text-opacity))}
        .text-gray-300{--text-opacity:1;color:#e2e8f0;color:rgba(226,232,240,var(--text-opacity))}
        .text-gray-400{--text-opacity:1;color:#cbd5e0;color:rgba(203,213,224,var(--text-opacity))}
        .text-gray-500{--text-opacity:1;color:#a0aec0;color:rgba(160,174,192,var(--text-opacity))}
        .text-gray-600{--text-opacity:1;color:#718096;color:rgba(113,128,150,var(--text-opacity))}
        .text-gray-700{--text-opacity:1;color:#4a5568;color:rgba(74,85,104,var(--text-opacity))}
        .text-gray-900{--text-opacity:1;color:#1a202c;color:rgba(26,32,44,var(--text-opacity))}
        .underline{text-decoration:underline}
        .antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
        .w-5{width:1.25rem}
        .w-8{width:2rem}
        .w-auto{width:auto}
        .grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}

        @media (min-width:640px){
            .sm\:rounded-lg{border-radius:.5rem}
            .sm\:block{display:block}
            .sm\:items-center{align-items:center}
            .sm\:justify-start{justify-content:flex-start}
            .sm\:justify-between{justify-content:space-between}
            .sm\:h-20{height:5rem}
            .sm\:ml-0{margin-left:0}
            .sm\:px-6{padding-left:1.5rem;padding-right:1.5rem}
            .sm\:pt-0{padding-top:0}
            .sm\:text-left{text-align:left}
            .sm\:text-right{text-align:right}
        }

        @media (min-width:768px){
            .md\:border-t-0{border-top-width:0}
            .md\:border-l{border-left-width:1px}
            .md\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
        }

        @media (min-width:1024px){
            .lg\:px-8{padding-left:2rem;padding-right:2rem}
        }

        @media (prefers-color-scheme:dark){
            .dark\:bg-gray-800{--bg-opacity:1;background-color:#2d3748;background-color:rgba(45,55,72,var(--bg-opacity))}
            .dark\:bg-gray-900{--bg-opacity:1;background-color:#1a202c;background-color:rgba(26,32,44,var(--bg-opacity))}
            .dark\:border-gray-700{--border-opacity:1;border-color:#4a5568;border-color:rgba(74,85,104,var(--border-opacity))}
            .dark\:text-white{--text-opacity:1;color:#fff;color:rgba(255,255,255,var(--text-opacity))}
            .dark\:text-gray-400{--text-opacity:1;color:#cbd5e0;color:rgba(203,213,224,var(--text-opacity))}
        }
    </style>

    <style>
        body {
            font-family: 'Nunito';
        }

        .bj-bg-one {
            background: #fbfff6;
        }

        .bj-end {
            display: flex;
            justify-content: end;
        }

        .bj-header-img {
            height: 225px;
            flex-direction: column;
            justify-content: end;
            color: #fbfff6;
            position: relative;
            z-index: 3;
        }

        .bj-gradient {
            background: linear-gradient(45deg, #238a85, #4f4a47);
        }

        .bj-header-img button {
            font-weight: bold;
        }

        .bj-btn {
            padding: 10px 20px;
            border-width: 1px;
            border-style: #dee2e6;
            border-radius: 0.375rem;
            border-color: #8f1d1d00;
        }

        .bj-text-prime {
            color: #fbfff6;
        }

        .bj-btn-prime {
            background: #99902c;
            color: #fbfff6;
        }

        .bg-three {
            background-color: #238a85;
        }

        .bg-secondary {
            background-color: #99902c;
        }

        .bj-text-secondary {
            color: #4f4a47;
        }

        .bg-two {
            background: #4f4a47;
        }

        .bj-p-10 {
            padding: 10px;
        }

        .bj-font-logo {
            font-size: 36px;
        }

        .gorgeous-flex {
            display: flex;
        }

        .bj-slider {
            justify-content: space-evenly;
        }

        .bj-justify-between {
            justify-content: space-between;
        }

        .bj-img-container {
            background-repeat: no-repeat;
            background-size: 100%;
            border-radius: 10px;
        }

        .bj-talent-container[data-idx="1"] div {
            background-image: url('images/health.jpg');
        }

        .bj-talent-container[data-idx="2"] div {
            background-image: url('images/marketing.jpg');
        }

        .bj-talent-container[data-idx="3"] div {
            background-image: url('images/accounting.jpg');
        }

        .bj-talent-container[data-idx="4"] div {
            background-image: url('images/hr.jpg');
        }

        .bj-talent-container[data-idx="5"] div {
            background-image: url('images/programming.jpg');
        }

        .bj-talent-container[data-idx="6"] div {
            background-image: url('images/project-management.jpg');
        }

        .bj-talent-container[data-idx="7"] div {
            background-image: url('images/ui_ux.jpg');
        }

        .bj-talent-container[data-idx="8"] div {
            background-image: url('images/data_science.jpg');
        }

        .bj-talent-container[data-idx="9"] div {
            background-image: url('images/job.jpg');
        }

        .bj-items-center {
            align-items: center;
        }

        .bj-content-evenly {
            justify-content: space-evenly;
        }

        .bj-vertical-middle {
            vertical-align: middle;
        }

        .bj-my-4 {
            margin: 20px 0;
        }

        #bj-next-btn svg path {
            fill: none;
        }

        #bj-next-btn:hover svg path {
            fill: #99902c;
        }

        #bj-prev-btn svg path {
            fill: none;
        }

        #bj-prev-btn:hover svg path {
            fill: #99902c;
        }

        .bj-cursor {
            cursor: pointer;
        }

        .slide-right {
            transform: translateX(100%);
        }

        .slide-left {
            transform: translateX(-100%);
        }

        .bj-justify-end {
            justify-content: end;
        }

        .bj-justify-center {
            justify-content: center;
        }

        .bj-align-center {
            align-items: center;
        }

        .bj-border-line {
            height: 2px;
            background-color: #238a85;
        }

        .bj-talent-container {
            transition: all 0.3s ease-in-out 0.2s;
        }

        .bj-text-three {
            color: #238a85;
        }

        .bj-font-size-18 {
            font-size: 18px;
        }

        .bj-margin-32 {
            margin-bottom: 32px;
        }

        li {
            margin-bottom: 8px;
        }

        .bj-border-radius {
            border-radius: 10px;
        }

        .bj-justify-evenly {
            justify-content: space-evenly;
        }

        .gorgeous-justify-between {
            justify-content: space-between;
        }

        .bj-w-25 {
            width: 25%;
        }

        .bj-w-50 {
            width: 50%;
        }

        .bj-w-100 {
            width: 100%;
        }

        .gorgeous-m {
            margin: 0 0 8px 0;
        }

        .gorgeous-observe {
            visibility: hidden;
        }

        .gorgeous-animate {
            visibility: visible;
            animation: scaleVertical 2s 1;
        }

        .gorgeous-scaleX {
            animation: scaleHorizontalPositive 2s 1;
        }

        .gorgeous-scalex {
            animation: scaleHorizontalNegative 2s 1;
        }

        .slider-wrapper {
            margin-bottom: 32px;
        }

        .gorgeous-company-img {
            width: 40%;
        }

        .gorgeous-mt-24 {
            margin-top: 24px;
        }

        .gorgeous-mt-32 {
            margin-top: 32px;
        }

        .gorgeous-section-divider {
            display: flex;
            justify-content: space-between;
            color: #4f4a47;
        }

        .gorgeous-mb-16 {
            margin-bottom: 16px;
        }

        .gorgeous-mb-32 {
            margin-bottom: 32px;
        }

        .gorgeous-company-header {
            display: flex;
            width: 100%;
            justify-content: space-between;
        }

        .gorgeous-company-title {
            display: flex;
            justify-content: space-between;
            margin-top: 8px;
        }

        .gorgeous-company-desc {
            width: 80%;
        }

        .gorgeous-company-title p {
            margin: 0;
        }

        .gorgeous-nav-link {
            color: white;
            font-weight: 700;
            border: 2px solid;
            padding: 8px;
            border-radius: 10px;
        }

        .gorgeous-text-end {
            text-align: end;
        }

        .gorgeous-menu {
            background: linear-gradient(150deg, #238a85, #4f4a47);
            position: fixed;
            top: 0;
            right: 0;
            width: 100%;
            z-index: 3;
            padding: 20px;
        }

        .gorgeous-z-10 {
            position: relative;
            z-index: 10;
        }

        .gorgeous-cursor {
            cursor: pointer;
        }

        @media(min-width: 100px) {
            .gorgeous-r-w {
                width: 100%;
            }

            .gorgeous-display {
                display: flex;
                flex-direction: row-reverse;
                gap: 16px;
            }

            .gorgeous-img-w {
                width: 40%;
            }

            .gorgeous-px {
                padding: 0;
                align-self: start;
            }

            .gorgeous-img-w img {
                width: 100%;
            }

            .gorgeous-desc {
                margin: auto;
                width: 100%;
            }

            .gorgeous-mt-16 {
                margin-top: 16px;
            }

            .bj-img-container {
                width: 100px;
                height: 100px;
            }

            .bj-talent-container {
                width: 100px;
                height: 100px;
            }

            .bj-border-line {
                width: 12.5%;
            }

            .gorgeous-border {
                width: 75%;
            }

            .gorgeous-px-4 {
                padding: 0 20px;
            }

            .gorgeous-company-logo {
                width: 25%;
            }

            .bj-header-img {
                padding: 16px 20px;
            }
        }

        @media(min-width: 768px) {
            .bj-img-container {
                width: 150px;
                height: 150px;
            }

            .bj-talent-container {
                width: 150px;
                height: 150px;
            }

            .bj-border-line {
                width: 30%;
            }

            .gorgeous-px-4 {
                padding: 0 60px;
            }

            .gorgeous-company-logo {
                width: 15%;
            }

            .gorgeous-img-w {
                width: 25%;
            }

            .bj-header-img {
                padding: 20px 60px;
            }
        }

        @media(min-width: 992px) {
            .gorgeous-r-w {
                width: 50%;
            }

            .gorgeous-display {
                display: flex;
                flex-direction: row;
                gap: 0;
            }

            .gorgeous-img-w {
                width: 20%;
            }

            .gorgeous-px {
                align-self: start;
            }

            .gorgeous-img-w img {
                width: 100%;
            }

            .gorgeous-desc {
                margin: 0 0 16px 0;
                width: 85%;
            }

            .gorgeous-mt-16 {
                margin-top: 16px;
            }

            .bj-img-container {
                width: 200px;
                height: 200px;
            }

            .bj-talent-container {
                width: 200px;
                height: 200px;
            }

            .gorgeous-px-30 {
                padding: 0 30px;
            }

            .gorgeous-px-4 {
                padding: 0 80px;
            }

            .bj-header-img {
                padding: 20px 80px;
            }
        }

        @keyframes scaleVertical {
            0% {
                opacity: 0;
                transform: translateY(50px);
            }

            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes scaleHorizontalPositive {
            0% {
                opacity: 0;
                transform: translateX(50%);
            }

            100% {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes scaleHorizontalNegative {
            0% {
                opacity: 0;
                transform: translateX(-75%);
            }

            100% {
                opacity: 1;
                transform: translateX(0);
            }
        }

        /* Homepage hero and navigation */

        .bj-home-hero {
            position: relative;
            overflow: hidden;
            min-height: 510px;
            color: #fbfff6;
            background: linear-gradient(120deg, #238a85 0%, #356e69 48%, #4f4a47 100%);
        }

        .bj-home-nav {
            position: relative;
            z-index: 5;
            width: 100%;
            min-height: 76px;
            padding: 15px 5%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 25px;
            border-bottom: 1px solid rgba(255,255,255,.14);
        }

        .bj-home-brand {
            color: #fff;
            font-size: 25px;
            font-weight: 800;
            letter-spacing: -.8px;
            text-decoration: none;
            white-space: nowrap;
        }

        .bj-home-brand span {
            color: #d6c85c;
        }

        .bj-home-links {
            display: flex;
            align-items: center;
            gap: 28px;
        }

        .bj-home-links a {
            color: rgba(255,255,255,.88);
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
            transition: color .2s ease;
        }

        .bj-home-links a:hover {
            color: #e3d66d;
        }

        .bj-home-auth {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .bj-nav-login,
        .bj-nav-register {
            padding: 9px 17px;
            border-radius: 7px;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            transition: .2s ease;
        }

        .bj-nav-login {
            color: #fff;
            border: 1px solid rgba(255,255,255,.65);
        }

        .bj-nav-login:hover {
            color: #fff;
            background: rgba(255,255,255,.12);
        }

        .bj-nav-register {
            color: #4f4a47;
            background: #d6c85c;
            border: 1px solid #d6c85c;
        }

        .bj-nav-register:hover {
            color: #4f4a47;
            background: #e5d978;
        }

        .bj-hero-content {
            width: 100%;
            max-width: 1250px;
            min-height: 430px;
            margin: auto;
            padding: 65px 35px 75px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 55px;
        }

        .bj-hero-text {
            flex: 1 1 55%;
            max-width: 650px;
        }

        .bj-hero-eyebrow {
            display: inline-block;
            margin-bottom: 20px;
            padding: 8px 13px;
            border: 1px solid rgba(255,255,255,.28);
            border-radius: 30px;
            color: #f0e69a;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
        }

        .bj-hero-text h1 {
            margin: 0 0 20px;
            color: #fff;
            font-size: clamp(38px, 5vw, 59px);
            font-weight: 800;
            line-height: 1.13;
            letter-spacing: -1.8px;
        }

        .bj-hero-text h1 span {
            color: #e0d36c;
        }

        .bj-hero-text > p {
            max-width: 550px;
            margin-bottom: 28px;
            color: rgba(255,255,255,.82);
            font-size: 16px;
            line-height: 1.8;
        }

        .bj-hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 13px;
        }

        .bj-hero-primary,
        .bj-hero-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 13px;
            min-height: 48px;
            padding: 12px 21px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            transition: .2s ease;
        }

        .bj-hero-primary {
            color: #4f4a47;
            background: #d6c85c;
        }

        .bj-hero-primary:hover {
            color: #4f4a47;
            background: #e7d979;
            transform: translateY(-2px);
        }

        .bj-hero-primary span {
            font-size: 19px;
        }

        .bj-hero-secondary {
            color: #fff;
            border: 1px solid rgba(255,255,255,.55);
        }

        .bj-hero-secondary:hover {
            color: #fff;
            background: rgba(255,255,255,.12);
        }

        .bj-hero-note {
            margin-top: 25px;
            color: rgba(255,255,255,.7);
            font-size: 12px;
        }

        .bj-hero-visual {
            position: relative;
            flex: 0 1 390px;
            min-width: 280px;
            min-height: 290px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .bj-hero-visual-card {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 350px;
            padding: 25px;
            border: 1px solid rgba(255,255,255,.35);
            border-radius: 17px;
            background: rgba(255,255,255,.12);
            box-shadow: 0 25px 65px rgba(0,0,0,.18);
            backdrop-filter: blur(12px);
        }

        .bj-hero-card-top {
            display: flex;
            align-items: center;
            gap: 9px;
            color: rgba(255,255,255,.75);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 1.2px;
        }

        .bj-hero-card-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #d6c85c;
        }

        .bj-hero-card-icon {
            width: 58px;
            height: 58px;
            margin: 35px 0 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 13px;
            color: #4f4a47;
            background: #d6c85c;
            font-size: 33px;
            font-weight: 700;
        }

        .bj-hero-visual-card h3 {
            color: #fff;
            font-size: 25px;
            font-weight: 800;
            line-height: 1.35;
        }

        .bj-hero-visual-card p {
            margin-top: 10px;
            color: rgba(255,255,255,.75);
            font-size: 13px;
        }

        .bj-hero-card-line {
            height: 1px;
            margin: 25px 0 15px;
            background: rgba(255,255,255,.2);
        }

        .bj-hero-card-bottom {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            color: rgba(255,255,255,.7);
            font-size: 11px;
        }

        .bj-hero-card-bottom strong {
            color: #e0d36c;
        }

        .bj-hero-decoration {
            position: absolute;
            border: 1px solid rgba(255,255,255,.15);
            border-radius: 50%;
        }

        .bj-hero-decoration-one {
            width: 300px;
            height: 300px;
        }

        .bj-hero-decoration-two {
            width: 230px;
            height: 230px;
        }

        @media (max-width: 767.98px) {
            .bj-home-nav {
                padding: 15px 20px;
                flex-wrap: wrap;
                gap: 15px;
            }

            .bj-home-brand {
                font-size: 22px;
            }

            .bj-home-links {
                order: 3;
                width: 100%;
                justify-content: center;
                flex-wrap: wrap;
                gap: 12px 20px;
            }

            .bj-home-links a {
                font-size: 12px;
            }

            .bj-home-auth {
                gap: 7px;
            }

            .bj-nav-login,
            .bj-nav-register {
                padding: 8px 11px;
                font-size: 12px;
            }

            .bj-hero-content {
                min-height: auto;
                padding: 55px 22px;
                flex-direction: column;
                align-items: stretch;
                gap: 35px;
            }

            .bj-hero-text {
                max-width: none;
            }

            .bj-hero-text h1 {
                font-size: clamp(37px, 9vw, 48px);
            }

            .bj-hero-text > p {
                font-size: 14px;
            }

            .bj-hero-visual {
                width: 100%;
                min-width: 0;
                min-height: 270px;
            }

            .bj-hero-visual-card {
                max-width: 340px;
            }
        }

        @media (max-width: 400px) {
            .bj-home-nav {
                justify-content: center;
            }

            .bj-home-auth {
                width: 100%;
                justify-content: center;
            }

            .bj-hero-actions {
                flex-direction: column;
            }

            .bj-hero-actions a {
                width: 100%;
            }
        }

        /* Recently Registered Companies */

        .bj-companies-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 22px;
            width: 100%;
        }

        .bj-company-card {
            min-width: 0;
            min-height: 300px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            padding: 22px;
            background: #ffffff;
            border: 1px solid #E5EBE8;
            border-radius: 16px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.035);
            text-decoration: none;
            color: inherit;
            transition: transform 0.25s ease, box-shadow 0.25s ease,
                        border-color 0.25s ease;
        }

        .bj-company-card:hover {
            transform: translateY(-5px);
            border-color: #008F91;
            box-shadow: 0 12px 28px rgba(0, 143, 145, 0.12);
        }

        .bj-company-logo {
            width: 68px;
            height: 68px;
            min-width: 68px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #F7FFFE;
            border: 1px solid #E5EBE8;
            border-radius: 14px;
            overflow: hidden;
        }

        .bj-company-logo img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            padding: 8px;
            box-sizing: border-box;
        }

        .bj-company-logo-fallback {
            font-size: 28px;
            font-weight: 700;
            color: #008F91;
        }

        .bj-company-content {
            width: 100%;
            min-width: 0;
        }

        .bj-company-title {
            font-size: 17px;
            font-weight: 700;
            line-height: 1.4;
            color: #333333;
            margin: 0 0 8px;
            overflow-wrap: anywhere;
        }

        .bj-company-description {
            font-size: 13px;
            line-height: 1.6;
            color: #666666;
            margin: 0 0 14px;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            overflow: hidden;
        }

        .bj-company-meta {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            margin-top: 9px;
            font-size: 12px;
            line-height: 1.5;
            color: #666666;
            min-width: 0;
        }

        .bj-company-meta > span:last-child {
            min-width: 0;
            overflow-wrap: anywhere;
        }

        .bj-company-meta-icon {
            color: #008F91;
            font-size: 15px;
            flex-shrink: 0;
        }

        .bj-company-link {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            margin-top: auto;
            padding-top: 12px;
            font-size: 13px;
            font-weight: 700;
            color: #008F91;
            transition: gap 0.2s ease;
        }

        .bj-company-card:hover .bj-company-link {
            gap: 11px;
        }

        @media (max-width: 991px) {
            .bj-companies-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 20px;
            }
        }

        @media (max-width: 575px) {
            .bj-companies-grid {
                grid-template-columns: minmax(0, 1fr);
                gap: 18px;
            }

            .bj-company-card {
                min-height: 260px;
                padding: 20px;
            }

            .bj-company-logo {
                width: 56px;
                height: 56px;
                min-width: 56px;
            }

            .bj-company-title {
                font-size: 16px;
            }
        }

        /* Homepage Features */
        .bj-features-section {
            max-width: 1200px;
            margin: 65px auto;
            padding: 0 24px;
        }

        .bj-feature-list {
            display: flex;
            flex-direction: column;
            gap: 28px;
        }

        .bj-feature-row {
            display: flex;
            align-items: center;
            gap: 48px;
            padding: 32px;
            background: #ffffff;
            border: 1px solid #E5EBE8;
            border-radius: 20px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.035);
            transition: transform 0.25s ease, box-shadow 0.25s ease,
                        border-color 0.25s ease;
        }

        .bj-feature-row:hover {
            transform: translateY(-4px);
            border-color: #B8DEDA;
            box-shadow: 0 14px 32px rgba(0, 143, 145, 0.10);
        }

        .bj-feature-row-reverse .bj-feature-image {
            order: 2;
        }

        .bj-feature-row-reverse .bj-feature-content {
            order: 1;
        }

        .bj-feature-image,
        .bj-feature-content {
            flex: 1;
            min-width: 0;
        }

        .bj-feature-image {
            flex: 0 0 32%;
            width: 32%;
            height: 175px;
            overflow: hidden;
            border-radius: 14px;
            background: #F1F7F4;
        }

        .bj-feature-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
        }

        .bj-feature-row:hover .bj-feature-image img {
            transform: scale(1.04);
        }

        .bj-feature-content {
            min-width: 0;
        }

        .bj-feature-number {
            display: inline-block;
            margin-bottom: 12px;
            color: #238a85;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.3px;
        }

        .bj-feature-content h3 {
            margin: 0 0 14px;
            color: #333333;
            font-size: 24px;
            font-weight: 800;
            line-height: 1.35;
        }

        .bj-feature-content p {
            margin: 0 0 16px;
            color: #6e716f;
            font-size: 15px;
            line-height: 1.75;
        }

        .bj-feature-content ul {
            margin: 0;
            padding-left: 20px;
        }

        .bj-feature-content li {
            margin-bottom: 8px;
            padding-left: 3px;
            color: #555555;
            font-size: 14px;
            line-height: 1.6;
        }

        @media (max-width: 767px) {
            .bj-features-section {
                margin: 45px auto;
                padding: 0 18px;
            }

            .bj-features-heading {
                gap: 12px;
                margin-bottom: 24px;
            }

            .bj-features-heading h2 {
                font-size: 23px;
            }

            .bj-feature-list {
                gap: 22px;
            }

            .bj-feature-row {
                flex-direction: column;
                align-items: stretch;
                padding: 20px;
                gap: 22px;
                border-radius: 16px;
            }

            .bj-feature-row-reverse .bj-feature-image,
            .bj-feature-row-reverse .bj-feature-content {
                order: initial;
            }

            .bj-feature-image {
                flex: none;
                width: 100%;
                height: 150px;
            }

            .bj-feature-content h3 {
                font-size: 21px;
            }

            .bj-feature-content p {
                font-size: 14px;
            }
        }



        /* ========================================
        JOB CATEGORIES SECTION
        ======================================== */

        .bj-category-section {
            padding: 85px 5%;
            background: #FAFFF5;
            overflow: hidden;
            padding-top: 45px;

        }

        .bj-category-heading {
            text-align: center;
            margin-bottom: 42px;
        }

        .bj-category-heading > span {
            display: inline-block;
            color: #008F91;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 2px;
            margin-bottom: 12px;
        }

        .bj-category-heading h2 {
            color: #333333;
            font-size: 34px;
            font-weight: 700;
            margin: 0 0 12px;
        }

        .bj-category-heading p {
            color: #666666;
            font-size: 15px;
            margin: 0;
        }

        .bj-category-slider {
            position: relative;
            max-width: 650px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            gap: 18px;
        }

        .bj-category-track {
            display: flex;
            gap: 22px;
            width: 100%;
            overflow-x: auto;
            scroll-behavior: smooth;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            padding: 10px 3px 20px;
            justify-content: flex-start;
            flex: 1;
            width: auto;
        }

        .bj-category-track::-webkit-scrollbar {
            display: none;
        }

        .bj-category-card {
            position: relative;
            min-width: 0;
            background: #FFFFFF;
            border: 1px solid #E5EBE8;
            border-radius: 16px;
            padding: 14px;
            text-decoration: none;
            color: inherit;
            scroll-snap-align: start;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            flex: 0 0 252px;
        }

        .bj-category-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 28px rgba(0, 143, 145, 0.12);
            border-color: #B8DEDA;
        }

        .bj-category-image {
            width: 100%;
            height: 155px;
            overflow: hidden;
            border-radius: 12px;
            background: #F1F7F4;
        }

        .bj-category-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.35s ease;
        }

        .bj-category-card:hover .bj-category-image img {
            transform: scale(1.06);
        }

        .bj-category-info {
            padding: 17px 30px 8px 2px;
        }

        .bj-category-info h3 {
            color: #333333;
            font-size: 17px;
            font-weight: 700;
            margin: 0 0 7px;
        }

        .bj-category-info p {
            color: #666666;
            font-size: 13px;
            margin: 0;
        }

        .bj-category-arrow {
            position: absolute;
            right: 17px;
            bottom: 25px;
            color: #008F91;
            font-size: 21px;
            transition: transform 0.2s ease;
        }

        .bj-category-card:hover .bj-category-arrow {
            transform: translateX(4px);
        }

        .bj-category-nav {
            flex: 0 0 42px;
            width: 42px;
            height: 42px;
            border: 1px solid #DCE9E5;
            border-radius: 50%;
            background: #FFFFFF;
            color: #008F91;
            font-size: 21px;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .bj-category-nav:hover {
            background: #008F91;
            color: #FFFFFF;
            border-color: #008F91;
        }

        @media (max-width: 991px) {
            .bj-category-card {
                flex-basis: calc((100% - 22px) / 2);
            }

            .bj-category-section {
                padding: 65px 4%;
            }
        }

        @media (max-width: 575px) {
            .bj-category-section {
                padding: 55px 20px;
            }

            .bj-category-heading h2 {
                font-size: 27px;
            }

            .bj-category-heading p {
                font-size: 14px;
            }

            .bj-category-slider {
                gap: 8px;
            }

            .bj-category-nav {
                flex-basis: 34px;
                width: 34px;
                height: 34px;
                font-size: 18px;
            }

            .bj-category-card {
                flex-basis: 100%;
            }

            .bj-category-image {
                height: 180px;
            }
        }

        .bj-section-description {
            color: #666666;
            font-size: 16px;
            line-height: 1.7;
            font-weight: 400;
        }


        @media (max-width: 575px) {
            .bj-section-description {
                font-size: 14px;
                line-height: 1.6;
                margin: 12px auto 28px;
                padding: 0 10px;
            }
        }

        .bj-recent-jobs-section {
            width: 100%;
            padding: 65px 24px;
        }

        .bj-recent-jobs-container {
            max-width: 1220px;
            margin: 0 auto;
        }

        .bj-recent-jobs-heading {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            gap: 20px;
            margin-bottom: 30px;
        }

        .bj-section-eyebrow {
            display: inline-block;
            margin-bottom: 10px;
            color: #238a85;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
        }

        .bj-recent-jobs-heading h2 {
            margin: 0 0 9px;
            color: #4f4a47;
            font-size: clamp(25px, 3vw, 34px);
            font-weight: 800;
        }

        .bj-recent-jobs-heading p {
            margin: 0;
            color: #777;
            font-size: 15px;
        }

        .bj-view-all-jobs {
            flex-shrink: 0;
            color: #238a85;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
        }

        .bj-view-all-jobs:hover {
            color: #176c68;
        }

        .bj-recent-jobs-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
        }

        .bj-recent-job-card {
            display: flex;
            flex-direction: column;
            min-width: 0;
            min-height: 205px;
            padding: 23px;
            background: #fff;
            border: 1px solid #e9eeec;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(45, 70, 65, .045);
            transition: transform .2s ease, box-shadow .2s ease;
        }

        .bj-recent-job-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(45, 70, 65, .09);
        }

        .bj-recent-job-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
        }

        .bj-recent-job-top h3 {
            margin: 0 0 7px;
            color: #4f4a47;
            font-size: 17px;
            font-weight: 750;
            line-height: 1.4;
            overflow-wrap: anywhere;
        }

        .bj-recent-job-company {
            margin: 0;
            color: #777;
            font-size: 13px;
        }

        .bj-recent-job-badge {
            flex-shrink: 0;
            padding: 5px 9px;
            color: #176c68;
            background: #e7f4f1;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 700;
        }

        .bj-recent-job-meta {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 9px 15px;
            margin: 22px 0;
            color: #777;
            font-size: 12px;
        }

        .bj-recent-job-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            margin-top: auto;
            padding-top: 14px;
            border-top: 1px solid #edf0ef;
        }

        .bj-recent-job-footer small {
            color: #999;
            font-size: 11px;
        }

        .bj-recent-job-footer a {
            color: #238a85;
            font-size: 12px;
            font-weight: 700;
            text-decoration: none;
        }

        .bj-no-recent-jobs {
            padding: 30px;
            color: #777;
            text-align: center;
            background: #fff;
            border-radius: 10px;
        }

        @media (max-width: 991px) {
            .bj-recent-jobs-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media (max-width: 575px) {
            .bj-recent-jobs-section {
                padding: 45px 18px;
            }

            .bj-recent-jobs-heading {
                align-items: flex-start;
                flex-direction: column;
            }

            .bj-recent-jobs-grid {
                grid-template-columns: 1fr;
            }

            .bj-recent-job-card {
                min-height: 180px;
            }
        }

        .bj-companies-section {
            max-width: 1220px;
            margin: 70px auto;
            padding: 0 24px;
        }

    </style>
</head>

<body class="antialiased bj-bg-one bj-text-prime">
    <div class="relative items-top justify-center min-h-screen sm:items-center sm:pt-0">

        <!-- Homepage Hero -->
        <section class="bj-home-hero">
            <header class="bj-home-nav">
                <a href="/" class="bj-home-brand">Board<span>Job</span></a>

                <nav class="bj-home-links">
                    <a href="/search-new">Find Jobs</a>
                    <a href="/about-us">About</a>
                    <a href="/contact-us">Contact</a>
                    <a href="/faqs">FAQs</a>
                </nav>

                <div class="bj-home-auth">
                    @if (Route::has('login'))
                        @auth
                            <a href="{{ url('home') }}" class="bj-nav-login">Dashboard</a>
                        @else
                            <a href="{{ route('login') }}" class="bj-nav-login">Log In</a>

                            @if (Route::has('register'))
                                <a href="{{ route('register') }}" class="bj-nav-register">Register</a>
                            @endif
                        @endauth
                    @endif
                </div>
            </header>

            <div class="bj-hero-content">
                <div class="bj-hero-text">
                    <span class="bj-hero-eyebrow">
                        YOUR NEXT OPPORTUNITY STARTS HERE
                    </span>

                    <h1>
                        Find the right job.<br/>
                        <span>Build your future.</span>
                    </h1>

                    <p>
                        Discover opportunities that match your skills, connect
                        with employers, and take the next step in your career.
                    </p>


                    <div class="bj-hero-actions">
                        <a href="/search-new" class="bj-hero-primary">
                            Explore Jobs <span>→</span>
                        </a>

                        @if (Route::has('register'))
                            <a href="{{ route('register') }}" class="bj-hero-secondary">
                                Create an Account
                            </a>
                        @endif
                    </div>

                    <div class="bj-hero-note">
                        Find opportunities across remote, onsite and hybrid roles.
                    </div>
                </div>

                <div class="bj-hero-visual">
                    <div class="bj-hero-decoration bj-hero-decoration-one"></div>
                    <div class="bj-hero-decoration bj-hero-decoration-two"></div>

                    <div class="bj-hero-visual-card">
                        <div class="bj-hero-card-top">
                            <span class="bj-hero-card-dot"></span>
                            <span>CAREER OPPORTUNITIES</span>
                        </div>

                        <div class="bj-hero-card-icon">↗</div>

                        <h3>Your skills deserve<br/>the right opportunity.</h3>

                        <p>Discover. Connect. Grow.</p>

                        <div class="bj-hero-card-line"></div>

                        <div class="bj-hero-card-bottom">
                            <span>Find your next chapter</span>
                            <strong>BoardJob</strong>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div>
            <section class="text-start gorgeous-px-4 bj-text-secondary">
                <div>
                    <section class="bj-recent-jobs-section">
                        <div class="bj-recent-jobs-container">
                            <div class="bj-recent-jobs-heading">
                                <div>
                                    <span class="bj-section-eyebrow">FRESH OPPORTUNITIES</span>
                                    <h2>Recently Posted Jobs</h2>
                                    <p>Explore the latest opportunities from companies on BoardJob.</p>
                                </div>

                                <a href="/search-new" class="bj-view-all-jobs">
                                    View All Jobs <span>→</span>
                                </a>
                            </div>

                            @if($recentJobs->isNotEmpty())
                                <div class="bj-recent-jobs-grid">
                                    @foreach($recentJobs as $job)
                                        <article class="bj-recent-job-card">
                                            <div class="bj-recent-job-top">
                                                <div>
                                                    <h3>{{ $job->title }}</h3>

                                                    @if($job->company)
                                                        <p class="bj-recent-job-company">
                                                            {{ $job->company->title }}
                                                        </p>
                                                    @endif
                                                </div>

                                                @if($job->is_remote)
                                                    <span class="bj-recent-job-badge">Remote</span>
                                                @endif
                                            </div>

                                            <div class="bj-recent-job-meta">
                                                @if($job->location && strtolower(trim($job->location)) !== 'remote')
                                                    <span>📍 {{ $job->location }}</span>
                                                @endif

                                                @if($job->job_type)
                                                    <span>{{ ucfirst(str_replace('-', ' ', $job->job_type)) }}</span>
                                                @endif
                                            </div>

                                            <div class="bj-recent-job-footer">
                                                <small>{{ $job->created_at->diffForHumans() }}</small>

                                                <a href="{{ url('/jobs/' . $job->id) }}">
                                                    View Details →
                                                </a>
                                            </div>
                                        </article>
                                    @endforeach
                                </div>
                            @else
                                <p class="bj-no-recent-jobs">
                                    No active jobs have been posted yet. Please check back soon.
                                </p>
                            @endif
                        </div>
                    </section>
                    <!-- Recently Registered Companies -->
                    <section class="gorgeous-mt-32 bj-companies-section ">
                        <div class=" bj-text-secondary">

                            <h2 class="gorgeous-border">Recently registered companies</h2>

                        </div>

                        <p class="bj-section-description">
                                Discover companies joining BoardJob and explore the organizations
                                creating new career opportunities.
                            </p>

                        <div class="gorgeous-companies-container bj-companies-grid">
                            <div class="bj-companies-loading">
                                Loading companies...
                            </div>
                        </div>
                    </section>

                    <!-- Features -->
                    <section class="bj-features-section gorgeous-mb-32">

                        <h2>Features that we offer</h2>

                        <p class="bj-section-description">
                            Everything you need to discover opportunities, connect with recruiters,
                            and take the next step in your career.
                        </p>

                        <div class="bj-feature-list">

                            <!-- Feature 1 -->
                            <article class="bj-feature-row">
                                <div class="bj-feature-image">
                                    <img
                                        src="images/js.jpg"
                                        alt="Searching and applying for jobs"
                                        loading="lazy"
                                    >
                                </div>

                                <div class="bj-feature-content">
                                    <span class="bj-feature-number">01 / JOB SEARCH</span>

                                    <h3>Find and apply to jobs</h3>

                                    <p>
                                        Discover opportunities that match your skills
                                        and take the next step in your career.
                                    </p>



                                    <ul>
                                        <li>Search and filter relevant job opportunities</li>
                                        <li>Apply to jobs in just a few steps</li>
                                        <li>Track your application status</li>
                                    </ul>
                                </div>
                            </article>

                            <!-- Feature 2 -->
                            <article class="bj-feature-row bj-feature-row-reverse">
                                <div class="bj-feature-image">
                                    <img
                                        src="images/message.jpg"
                                        alt="Messaging with recruiters"
                                        loading="lazy"
                                    >
                                </div>

                                <div class="bj-feature-content">
                                    <span class="bj-feature-number">02 / COMMUNICATION</span>

                                    <h3>Connect with recruiters</h3>

                                    <p>
                                        Stay connected with recruiters and communicate
                                        about your job applications.
                                    </p>

                                    <ul>
                                        <li>Chat directly with recruiters</li>
                                        <li>Ask questions about opportunities</li>
                                        <li>Keep conversations in one place</li>
                                    </ul>
                                </div>
                            </article>

                            <!-- Feature 3 -->
                            <article class="bj-feature-row">
                                <div class="bj-feature-image">
                                    <img
                                        src="images/feedback.jpg"
                                        alt="Company reviews and feedback"
                                        loading="lazy"
                                    >
                                </div>

                                <div class="bj-feature-content">
                                    <span class="bj-feature-number">03 / COMPANY INSIGHTS</span>

                                    <h3>Explore company reviews</h3>

                                    <p>
                                        Learn from workplace experiences shared by people
                                        and make more informed career decisions.
                                    </p>

                                    <ul>
                                        <li>Read employee experiences and feedback</li>
                                        <li>Understand workplace culture</li>
                                        <li>Compare insights before applying</li>
                                    </ul>
                                </div>
                            </article>

                        </div>
                    </section>

                </div>
            </section>

            @php
                $categoryImages = [
                    'Programming' => 'images/programming.jpg',
                    'Design' => 'images/ui_ux.jpg',
                    'Health' => 'images/health.jpg',
                    'Marketing' => 'images/marketing.jpg',
                    'Accounting' => 'images/accounting.jpg',
                    'Human Resource' => 'images/hr.jpg',
                    'Project Management' => 'images/project-management.jpg',
                    'Data Science' => 'images/data_science.jpg',
                ];
            @endphp

            <!-- Job Categories -->

            <!-- Job Categories -->
            <section class="bj-category-section">
                <div class="bj-category-heading">
                    <span>EXPLORE OPPORTUNITIES</span>
                    <h2>Explore Jobs by Category</h2>
                    <p>Discover opportunities across different professional fields.</p>
                </div>

                <div class="bj-category-slider">
                    <button type="button" class="bj-category-nav bj-category-prev" aria-label="Previous categories">
                        &#8592;
                    </button>

                    <div class="bj-category-track" id="bj-category-track">
                        @foreach($categories as $category)
                            @php
                                $image = $categoryImages[$category->category] ?? 'images/job.jpg';
                            @endphp

                            <a
                                href="{{ route('jobs.index', ['category' => $category->category]) }}"
                                class="bj-category-card"
                            >
                                <div class="bj-category-image">
                                    <img
                                        src="{{ asset($image) }}"
                                        alt="{{ $category->category }}"
                                        loading="lazy"
                                    >
                                </div>

                                <div class="bj-category-info">
                                    <h3>{{ $category->category }}</h3>

                                    <p>
                                        {{ $category->jobs_count }}
                                        {{ $category->jobs_count == 1 ? 'job' : 'jobs' }}
                                        available
                                    </p>
                                </div>

                                <span class="bj-category-arrow">&#8594;</span>
                            </a>
                        @endforeach
                    </div>

                    <button type="button" class="bj-category-nav bj-category-next" aria-label="Next categories">
                        &#8594;
                    </button>
                </div>
            </section>


            <!-- Footer -->
            <section class="bj-p-10 bj-gradient bj-footer position-relative w-100 bottom-0 bj-text-prime">
                <div class="gorgeous-flex bj-content-evenly bj-items-center">
                    <div>
                        <strong class="bj-font-logo bj-text-prime">Gorgeous</strong>
                    </div>

                    <a href="/about-us" class="text-decoration-none bj-text-prime">About</a>
                    <a href="/contact-us" class="text-decoration-none bj-text-prime">Contact us</a>
                    <a href="/faqs" class="text-decoration-none bj-text-prime">Faq's</a>
                </div>

                <div class="bj-text-prime text-center">
                    ©2024 Gorgeous All Rights Reserved
                </div>
            </section>
        </div>

        <script>
            let count = 3;

            document.querySelectorAll('.bj-talent-container').forEach((element) => {
                let attribute = element.getAttribute('data-idx');

                if (attribute > 3) {
                    element.style.display = 'none';
                }
            });

            const next = () => {
                if (count < 9) {
                    count = count + 3;

                    document.querySelectorAll('.bj-talent-container').forEach((element) => {
                        element.style.display = 'none';

                        let attribute = element.getAttribute('data-idx');

                        if (attribute > (count - 3) && attribute < count + 1) {
                            document.querySelector('#bj-prev-btn svg path').style.fill = 'white';
                            element.style.display = 'block';
                            element.classList.remove('gorgeous-scalex');
                            element.classList.add('gorgeous-scaleX');
                            document.querySelector('#bj-next-btn svg path').style.fill = '#99902c';
                        }
                    });

                    return;
                }

                document.querySelector('#bj-next-btn svg path').style.fill = '#99902c';
            };

            const prev = () => {
                if (count > 3) {
                    count = count - 3;

                    document.querySelectorAll('.bj-talent-container').forEach((element) => {
                        element.style.display = 'none';

                        let attribute = element.getAttribute('data-idx');

                        if (attribute >= (count - 2) && attribute <= count) {
                            element.style.display = 'block';
                            element.classList.remove('gorgeous-scaleX');
                            element.classList.add('gorgeous-scalex');
                            document.querySelector('#bj-next-btn svg path').style.fill = 'white';
                        }
                    });

                    return;
                }

                document.querySelector('#bj-prev-btn svg path').style.fill = '#99902c';
            };

            document.querySelector('#bj-next-btn')?.addEventListener('click', next);
            document.querySelector('#bj-prev-btn')?.addEventListener('click', prev);

            const animateElements = (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.intersectionRatio > 0.75) {
                        entry.target.classList.toggle('gorgeous-animate');
                        observer.unobserve(entry.target);
                    }
                });
            };

            const options = {
                rootMargin: "0px",
                threshold: 0.75
            };

            const observer = new IntersectionObserver(animateElements, options);

            let elementsToObserve = document.querySelectorAll('.gorgeous-observe');

            elementsToObserve.forEach((element) => {
                observer.observe(element);
            });

            const appendCompanies = async () => {
                const container = document.querySelector('.gorgeous-companies-container');

                if (!container) return;

                try {
                    const response = await fetch('/api/get-recent-companies');

                    if (!response.ok) {
                        throw new Error('Failed to load companies');
                    }

                    const data = await response.json();

                    container.innerHTML = '';

                    if (!Array.isArray(data.companies) || data.companies.length === 0) {
                        container.textContent = 'No companies available yet.';
                        return;
                    }


                    data.companies.forEach((company) => {
                        const card = document.createElement('a');
                        card.className = 'bj-company-card';
                        card.href = `/companies/show-company/${company.id}`;


                        // Company logo
                        const logoWrapper = document.createElement('div');
                        logoWrapper.className = 'bj-company-logo';

                        const fallback = document.createElement('div');
                        fallback.className = 'bj-company-logo-fallback';
                        fallback.textContent = (company.title || 'C').charAt(0).toUpperCase();

                        if (company.logo) {
                            const image = document.createElement('img');
                            image.src = '/uploads/images/' + encodeURIComponent(company.logo);
                            image.alt = (company.title || 'Company') + ' logo';
                            image.loading = 'lazy';

                            image.onload = () => fallback.remove();

                            image.onerror = () => image.remove();

                            logoWrapper.append(image, fallback);
                        } else {
                            logoWrapper.appendChild(fallback);
                        }

                        // Company content
                        const content = document.createElement('div');
                        content.className = 'bj-company-content';

                        const title = document.createElement('h4');
                        title.className = 'bj-company-title';
                        title.textContent = company.title || 'Company';

                        const description = document.createElement('p');
                        description.className = 'bj-company-description';

                        const plainDescription = (company.description || '')
                            .replace(/<[^>]*>/g, ' ')
                            .replace(/\s+/g, ' ')
                            .trim();

                        description.textContent = plainDescription
                            ? plainDescription.substring(0, 120) +
                                (plainDescription.length > 120 ? '...' : '')
                            : 'Discover more about this company.';

                        // Location
                        const location = document.createElement('div');
                        location.className = 'bj-company-meta';

                        const locationIcon = document.createElement('span');
                        locationIcon.className = 'bj-company-meta-icon';
                        locationIcon.textContent = '⌖';

                        const locationText = document.createElement('span');
                        locationText.textContent = company.locations || 'Location not specified';

                        location.append(locationIcon, locationText);

                        // Industry
                        const industry = document.createElement('div');
                        industry.className = 'bj-company-meta';

                        const industryIcon = document.createElement('span');
                        industryIcon.className = 'bj-company-meta-icon';
                        industryIcon.textContent = '◈';

                        const industryText = document.createElement('span');
                        industryText.textContent = company.industry || 'Industry not specified';

                        industry.append(industryIcon, industryText);

                        // Profile link
                        const link = document.createElement('span');
                        link.className = 'bj-company-link';
                        link.textContent = 'View company →';

                        content.append(
                            title,
                            description,
                            location,
                            industry
                        );

                        card.append(logoWrapper, content, link);
                        container.appendChild(card);
                    });


                } catch (error) {
                    console.error('Error loading companies:', error);
                    container.textContent = 'Unable to load companies right now.';
                }
            };

            appendCompanies();
        </script>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const track = document.getElementById('bj-category-track');
            const prevBtn = document.querySelector('.bj-category-prev');
            const nextBtn = document.querySelector('.bj-category-next');

            if (!track || !prevBtn || !nextBtn) return;

            function getScrollAmount() {
                const card = track.querySelector('.bj-category-card');
                if (!card) return 270;

                const gap = parseFloat(getComputedStyle(track).gap) || 0;
                return card.getBoundingClientRect().width + gap;
            }

            prevBtn.addEventListener('click', function () {
                track.scrollBy({
                    left: -getScrollAmount(),
                    behavior: 'smooth'
                });
            });

            nextBtn.addEventListener('click', function () {
                track.scrollBy({
                    left: getScrollAmount(),
                    behavior: 'smooth'
                });
            });
        });
        </script>
</body>
</html>
