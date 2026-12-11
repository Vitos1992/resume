'use strict';
const projects = [
  [
    "Royal Street Hotel",
    "wp",
    "WordPress · PHP · Polylang",
    "Customized room templates and integrated an external booking system for a multilingual hotel website.",
    "Кастомізація шаблонів номерів та інтеграція зовнішньої системи бронювання мультимовного сайту готелю.",
    "https://royalstreet.com.ua",
    "#b6a58b",
    "Your stay in Odesa",
    "BOOK NOW"
  ],
  [
    "Moon Beauty SPA",
    "wp",
    "WordPress · CSS · Polylang",
    "Multilingual interface customization, localized contact information and theme adjustments.",
    "Кастомізація мультимовного інтерфейсу, локалізація контактів та налаштування теми.",
    "https://moon-beauty-spa.com.ua",
    "#d6bcb3",
    "Beauty & Relaxation",
    "DISCOVER"
  ],
  [
    "Thewatchspot",
    "js",
    "HTML5 · CSS3 · JavaScript",
    "Responsive wristwatch landing page with interactive interface elements.",
    "Адаптивний лендінг наручних годинників з інтерактивними елементами.",
    "https://vitiukvv.github.io/project-wristwatch/",
    "#466256",
    "Timeless design",
    "COLLECTION"
  ],
  [
    "Avtosklo",
    "js",
    "HTML5 · CSS3 · JavaScript",
    "Responsive automotive glass service website with interactive navigation.",
    "Адаптивний сайт сервісу автомобільного скла з інтерактивною навігацією.",
    "https://vitos1992.github.io/avtosklo.nask_01/",
    "#7496ba",
    "Automotive glass service",
    "SERVICES"
  ],
  [
    "Vanilla JS Application",
    "js",
    "JavaScript · DOM · HTML · CSS",
    "Application built without frameworks, using event-driven logic and native JavaScript.",
    "Застосунок без фреймворків з обробкою подій та логікою на нативному JavaScript.",
    "https://vitos1992.github.io/app-from-scratch/",
    "#9a92c4",
    "Interactive application",
    "GET STARTED"
  ]
];
const uk = {available:'Відкритий до пропозицій',name:'Віталій Стойков',about:'Створюю адаптивні сайти та інтерактивні вебзастосунки на JavaScript і React. Маю практичний досвід кастомізації WordPress, мультимовних сайтів та інтеграції систем бронювання.',phone:'Телефон',skills:'Технічні навички',projects:'Обрані проєкти',all:'Усі',note:'Мініатюри проєктів — умовні макети, а не скриншоти.',education:'Освіта',university:'Миколаївський національний аграрний університет',languages:'Мови',levels:'Українська — рідна · Англійська — базова'};
const nodes = [...document.querySelectorAll('[data-i18n]')];
const en = Object.fromEntries(nodes.map(el=>[el.dataset.i18n,el.textContent]));
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,value){try{localStorage.setItem(key,value)}catch{}}
let lang=read('lang')==='uk'?'uk':'en', theme=read('theme')==='light'?'light':'dark', filter='all';
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function render(){document.documentElement.lang=lang;nodes.forEach(el=>el.textContent=(lang==='uk'?uk:en)[el.dataset.i18n]);const langButton=document.getElementById('lang');langButton.textContent=lang==='en'?'🇺🇦 UA':'🇬🇧 EN';langButton.setAttribute('aria-label',lang==='en'?'Switch to Ukrainian':'Перемкнути на англійську');const container=document.getElementById('projects');container.replaceChildren();for(const [name,type,tech,english,ukrainian,url,bg,headline,cta] of projects){if(filter!=='all'&&filter!==type)continue;const card=element('article','project'),preview=element('div','preview'),mock=element('div','mock'),hero=element('div','mockhero',headline),body=element('div','projectbody');preview.style.background=bg;preview.setAttribute('aria-hidden','true');hero.append(element('span','mockbutton',cta));mock.append(element('div','mocknav',name.toUpperCase()),hero);preview.append(mock);const link=element('a','',lang==='en'?'Live Demo ↗':'Переглянути сайт ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';body.append(element('h3','',name),element('div','tech',tech),element('p','',lang==='en'?english:ukrainian),link);card.append(preview,body);container.append(card)}}
function applyTheme(){document.documentElement.dataset.theme=theme;const button=document.getElementById('theme');button.textContent=theme==='light'?'☾':'☀';button.setAttribute('aria-label',lang==='uk'?'Змінити тему':'Toggle theme')}
document.getElementById('lang').addEventListener('click',()=>{lang=lang==='en'?'uk':'en';save('lang',lang);render();applyTheme()});
document.getElementById('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';save('theme',theme);applyTheme()});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render()}));
render();applyTheme();