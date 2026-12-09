// REFERENCE ORACLE — do not edit.
// The original prototype dashboard logic, kept verbatim (embedded images
// replaced by placeholder names) so tests can prove the TypeScript port in
// ../ produces exactly the same numbers, labels and insight copy.
/* eslint-disable */
import { DCLogic } from "./dc-logic-stub.js";

var MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
var PLATFORMS = [{ id: 'ig', name: 'Instagram' }, { id: 'yt', name: 'YouTube' }];
var ENG_MULT = { ig: 1.0, yt: 2.6 };
var COMP_METRIC_LABELS = { posts: 'Posts', engagements: 'Engagements', influencers: 'Creators', views: 'Reel views' };
var METRIC_TITLES = { posts: 'Posts', engagements: 'Engagements', er: 'Engagement rate', influencers: 'Creators', views: 'Reel views' };
var TIER_NAMES = ['Nano', 'Micro', 'Macro', 'Mega'];
var TIER_COLORS = ['#5788F1', '#543FBE', '#79CE44', '#F09F01'];
var FORMAT_NAMES = ['Reels/Shorts', 'Static Post', 'Carousel', 'Videos'];
var FORMAT_COLORS = ['#543FBE', '#5788F1', '#79CE44', '#F09F01'];
var CAT_NAMES = ['Beauty', 'Fashion', 'Lifestyle', 'Arts & Ent.', 'Family', 'Food', 'Travel'];
var CAT_COLORS = ['#1F36C7', '#3D55D6', '#5C72E2', '#7C8AE0', '#9FA9E9', '#C2C8F1', '#DDE1F8'];

var CIM_AVATARS = ["avatar-1", "avatar-2", "avatar-3", "avatar-4"];
var CIM_THUMBS = ["post-1", "post-2", "post-3", "post-4"];
var CREATORS = [
  { face: 0, handle: 'aashnashroff', name: 'Aashna Shroff', initials: 'AS', tier: 'Mega', verified: true, brand: 'lakme', platform: 'ig', followers: 1020000, posts: 67, avgViews: 3100000, avgEng: 4800, er: 0.39 },
  { face: 1, handle: 'im_shanaya0', name: 'Shanaya Pandit', initials: 'SP', tier: 'Micro', verified: false, brand: 'lakme', platform: 'ig', followers: 42000, posts: 24, avgViews: 35000, avgEng: 1040, er: 2.96 },
  { face: 0, handle: 'ritu.glows', name: 'Ritu Mehra', initials: 'RM', tier: 'Macro', verified: true, brand: 'maybelline', platform: 'ig', followers: 286000, posts: 41, avgViews: 410000, avgEng: 9200, er: 2.24 },
  { face: 1, handle: 'thebeautyfix', name: 'Nandini Rao', initials: 'NR', tier: 'Micro', verified: false, brand: 'maybelline', platform: 'yt', followers: 68000, posts: 18, avgViews: 94000, avgEng: 2100, er: 2.23 },
  { face: 2, handle: 'kabir.styles', name: 'Kabir Anand', initials: 'KA', tier: 'Nano', verified: false, brand: 'dotkey', platform: 'ig', followers: 7400, posts: 31, avgViews: 11000, avgEng: 420, er: 3.81 },
  { face: 0, handle: 'skinwithsana', name: 'Sana Qureshi', initials: 'SQ', tier: 'Macro', verified: true, brand: 'dotkey', platform: 'yt', followers: 312000, posts: 22, avgViews: 520000, avgEng: 11400, er: 2.19 },
  { face: 1, handle: 'everyday.aarti', name: 'Aarti Nair', initials: 'AN', tier: 'Nano', verified: false, brand: 'plum', platform: 'ig', followers: 5100, posts: 44, avgViews: 8600, avgEng: 340, er: 3.95 },
  { face: 3, handle: 'maya.unfiltered', name: 'Maya Dsouza', initials: 'MD', tier: 'Micro', verified: true, brand: 'loreal', platform: 'ig', followers: 54000, posts: 29, avgViews: 71000, avgEng: 1620, er: 2.28 },
  { face: 1, handle: 'glowbyjia', name: 'Jiya Kapoor', initials: 'JK', tier: 'Mega', verified: true, brand: 'loreal', platform: 'yt', followers: 1400000, posts: 12, avgViews: 2600000, avgEng: 38000, er: 1.46 },
  { face: 0, handle: 'thedailyrituals', name: 'Priya Sethi', initials: 'PS', tier: 'Micro', verified: false, brand: 'plum', platform: 'ig', followers: 31000, posts: 26, avgViews: 44000, avgEng: 980, er: 2.23 },
  { face: 1, handle: 'beautyby.neha', name: 'Neha Varma', initials: 'NV', tier: 'Macro', verified: true, brand: 'lakme', platform: 'ig', followers: 198000, posts: 35, avgViews: 265000, avgEng: 6400, er: 2.42 },
  { face: 0, handle: 'routine.with.r', name: 'Rhea Malhotra', initials: 'RM', tier: 'Nano', verified: false, brand: 'maybelline', platform: 'ig', followers: 9200, posts: 19, avgViews: 14000, avgEng: 510, er: 3.64 },
  { face: 2, handle: 'tanvi.tries', name: 'Tanvi Joshi', initials: 'TJ', tier: 'Nano', verified: false, brand: 'lakme', platform: 'ig', followers: 8300, posts: 27, avgViews: 12500, avgEng: 470, er: 3.72 },
  { face: 1, handle: 'kritika.kohl', name: 'Kritika Bhalla', initials: 'KB', tier: 'Mega', verified: true, brand: 'maybelline', platform: 'yt', followers: 1180000, posts: 14, avgViews: 1900000, avgEng: 29500, er: 1.55 },
  { face: 3, handle: 'dewy.dhruv', name: 'Dhruv Sethi', initials: 'DS', tier: 'Micro', verified: false, brand: 'dotkey', platform: 'ig', followers: 47000, posts: 23, avgViews: 52000, avgEng: 1310, er: 2.52 },
  { face: 0, handle: 'meghaglam', name: 'Megha Iyer', initials: 'MI', tier: 'Mega', verified: true, brand: 'dotkey', platform: 'ig', followers: 1650000, posts: 9, avgViews: 2400000, avgEng: 41000, er: 1.71 },
  { face: 1, handle: 'ishita.everyday', name: 'Ishita Ghosh', initials: 'IG', tier: 'Macro', verified: true, brand: 'plum', platform: 'yt', followers: 241000, posts: 20, avgViews: 330000, avgEng: 7600, er: 2.30 },
  { face: 2, handle: 'arjun.grooms', name: 'Arjun Batra', initials: 'AB', tier: 'Mega', verified: true, brand: 'plum', platform: 'ig', followers: 1090000, posts: 11, avgViews: 1700000, avgEng: 26800, er: 1.58 },
  { face: 0, handle: 'pooja.paints', name: 'Pooja Menon', initials: 'PM', tier: 'Nano', verified: false, brand: 'loreal', platform: 'ig', followers: 6900, posts: 33, avgViews: 9900, avgEng: 390, er: 3.94 },
  { face: 1, handle: 'zoya.looks', name: 'Zoya Khan', initials: 'ZK', tier: 'Macro', verified: true, brand: 'loreal', platform: 'ig', followers: 224000, posts: 30, avgViews: 300000, avgEng: 7100, er: 2.37 }
];
(function () {
  var seen = {};
  CREATORS.forEach(function (c) {
    var k = seen[c.brand] = (seen[c.brand] || 0);
    seen[c.brand] = k + 1;
    c.formats = [FORMAT_NAMES[k % 4], FORMAT_NAMES[(k + 1) % 4]];
    c.cats = [CAT_NAMES[(2 * k) % 7], CAT_NAMES[(2 * k + 1) % 7]];
  });
})();
var POSTS = [
  { c: 1, brand: 'lakme', format: 'Reel', date: '09 Dec 2025', caption: '#ad My Secret Santa knows I glow \u2014 three shades, one week, zero touch-ups.', likes: 1040, comments: 34, views: 35000, shares: 96, saves: 1000, er: 2.96 },
  { c: 0, brand: 'lakme', format: 'Reel', date: '02 Dec 2025', caption: 'Party-proof base in four steps. Swipe for the shade I keep going back to.', likes: 48200, comments: 612, views: 3100000, shares: 2400, saves: 18900, er: 0.39 },
  { c: 2, brand: 'maybelline', format: 'Carousel', date: '28 Nov 2025', caption: 'Five minutes, one palette. The everyday edit I actually repeat.', likes: 9200, comments: 288, views: 410000, shares: 540, saves: 4100, er: 2.24 },
  { c: 3, brand: 'maybelline', format: 'Videos', date: '21 Nov 2025', caption: 'Full review after six weeks of daily wear \u2014 what held up and what did not.', likes: 2100, comments: 164, views: 94000, shares: 210, saves: 1600, er: 2.23 },
  { c: 4, brand: 'dotkey', format: 'Static Post', date: '18 Nov 2025', caption: 'Dry-skin winter routine, cut down to the three things that matter.', likes: 420, comments: 51, views: 11000, shares: 38, saves: 390, er: 3.81 },
  { c: 5, brand: 'dotkey', format: 'Videos', date: '12 Nov 2025', caption: 'Testing the hyped serum for 30 days \u2014 honest before and after.', likes: 11400, comments: 702, views: 520000, shares: 1900, saves: 9800, er: 2.19 },
  { c: 8, brand: 'loreal', format: 'Reel', date: '05 Nov 2025', caption: 'Backstage shade matching, no filter, straight off the shoot.', likes: 38000, comments: 940, views: 2600000, shares: 3100, saves: 15200, er: 1.46 },
  { c: 6, brand: 'plum', format: 'Reel', date: '29 Oct 2025', caption: 'Small-batch skincare that fits a shelf this size. Honest take.', likes: 340, comments: 29, views: 8600, shares: 22, saves: 280, er: 3.95 },
  { c: 10, brand: 'lakme', format: 'Carousel', date: '22 Oct 2025', caption: 'Festive looks, three budgets. Save the one you want to try.', likes: 6400, comments: 221, views: 265000, shares: 480, saves: 3300, er: 2.42 },
  { c: 7, brand: 'loreal', format: 'Static Post', date: '14 Oct 2025', caption: 'The one product I have rebought four times this year.', likes: 1620, comments: 97, views: 71000, shares: 120, saves: 1250, er: 2.28 },
  { c: 9, brand: 'plum', format: 'Reel', date: '08 Oct 2025', caption: 'Morning routine on a weekday that actually fits in ten minutes.', likes: 980, comments: 64, views: 44000, shares: 71, saves: 820, er: 2.23 },
  { c: 11, brand: 'maybelline', format: 'Reel', date: '01 Oct 2025', caption: 'First try, no edits \u2014 the drugstore find everyone keeps sending me.', likes: 510, comments: 43, views: 14000, shares: 31, saves: 420, er: 3.64 },
  { c: 10, brand: 'lakme', format: 'Static Post', date: '26 Sep 2025', caption: 'One compact, three looks. Which one are you wearing to the wedding?', likes: 6100, comments: 188, views: 241000, shares: 140, saves: 2200, er: 2.53 },
  { c: 12, brand: 'lakme', format: 'Videos', date: '18 Sep 2025', caption: 'Full festive routine, start to finish, under ten minutes.', likes: 420, comments: 29, views: 11800, shares: 22, saves: 310, er: 3.56 },
  { c: 2, brand: 'maybelline', format: 'Static Post', date: '12 Sep 2025', caption: 'The mascara that survived a monsoon commute. Proof in the last slide.', likes: 8900, comments: 241, views: 372000, shares: 205, saves: 3100, er: 2.39 },
  { c: 14, brand: 'dotkey', format: 'Reel', date: '05 Sep 2025', caption: 'Morning glow check: SPF, serum, done. Thirty seconds flat.', likes: 1250, comments: 61, views: 49000, shares: 88, saves: 940, er: 2.55 },
  { c: 15, brand: 'dotkey', format: 'Carousel', date: '29 Aug 2025', caption: 'Swipe for my week-by-week skin diary with the new barrier cream.', likes: 39500, comments: 840, views: 2200000, shares: 3100, saves: 15200, er: 1.80 },
  { c: 19, brand: 'loreal', format: 'Carousel', date: '21 Aug 2025', caption: 'Five hair colours I tried this year, ranked honestly.', likes: 6800, comments: 214, views: 286000, shares: 190, saves: 2600, er: 2.38 },
  { c: 8, brand: 'loreal', format: 'Videos', date: '14 Aug 2025', caption: 'I tested every serum in the range for a month. Here is the verdict.', likes: 36100, comments: 1900, views: 2450000, shares: 2800, saves: 9800, er: 1.47 },
  { c: 9, brand: 'plum', format: 'Static Post', date: '07 Aug 2025', caption: 'Shelfie update: the vegan picks that stayed.', likes: 920, comments: 38, views: 41000, shares: 26, saves: 610, er: 2.24 },
  { c: 16, brand: 'plum', format: 'Carousel', date: '30 Jul 2025', caption: 'My 4-step night routine, every product linked in order.', likes: 7300, comments: 166, views: 318000, shares: 240, saves: 2900, er: 2.30 },
  { c: 17, brand: 'plum', format: 'Videos', date: '22 Jul 2025', caption: 'Grooming basics for men who think they do not need skincare.', likes: 25400, comments: 980, views: 1620000, shares: 2100, saves: 8100, er: 1.57 }
];
var TIER_FILTERS = ['All', 'Nano', 'Micro', 'Macro', 'Mega'];
var FORMAT_FILTERS = ['All', 'Reel', 'Static Post', 'Carousel', 'Videos'];
var TIER_TONE = { Nano: ['#5788F1', '#0B2340'], Micro: ['#543FBE', '#FFFFFF'], Macro: ['#79CE44', '#14380A'], Mega: ['#F09F01', '#3A2600'] };

var SPONSOR_MIX = {
  lakme: { sp: 0.46, likely: 0.22, org: 0.32 },
  maybelline: { sp: 0.52, likely: 0.18, org: 0.30 },
  loreal: { sp: 0.38, likely: 0.27, org: 0.35 },
  dotkey: { sp: 0.31, likely: 0.24, org: 0.45 },
  plum: { sp: 0.27, likely: 0.21, org: 0.52 }
};
var SPONSOR_ER = { allsp: 1, sp: 0.9, likely: 1.06, org: 1.32 };
var SPONSOR_LABELS = { allsp: 'All sponsored', sp: 'Sponsored', likely: 'Likely sponsored', org: 'Organic' };
var BOOST = { lakme: 0.03, maybelline: 0.05, loreal: 0.08, dotkey: 0.015, plum: 0.01 };
var TAGS = [
  ['#glassskin', 1.6, 3.4], ['#grwm', 0.5, 2.9], ['#festivelook', -0.3, 2.6], ['#skincareroutine', 0.4, 3.1],
  ['#makeuptutorial', 0.1, 2.4], ['#nomakeupmakeup', 0.9, 3.3], ['#lipstickswatch', -0.2, 2.2], ['#monsoonmakeup', 1.1, 2.7],
  ['#everydaymakeup', 0.2, 2.5], ['#sunscreen', 1.3, 3.0], ['#dewyskin', 0.8, 3.2], ['#bridalmakeup', -0.4, 2.1],
  ['#selfcare', 0.3, 3.5], ['#makeuphacks', 0.6, 2.8], ['#kajal', -0.1, 2.3], ['#ootd', 0.0, 2.0]
];
function hashRand(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
var BRANDS = [
  { id: 'lakme', name: 'Lakme', short: 'LK', color: '#5788F1', primary: true,
    posts: [1420, 1150, 1610, 1240, 1780, 1300, 1690, 1210, 1850, 1380, 1760, 1020],
    split: { ig: 0.76, yt: 0.24 }, engPerPost: 1180, reach: 56000,
    influencers: 640, unique: 310, tiers: [34, 41, 16, 9], formats: [58, 16, 18, 8],
    categories: [62, 17, 10, 6, 3, 1, 1], overlap: { maybelline: 186, loreal: 72, dotkey: 144, plum: 63 } },
  { id: 'maybelline', name: 'Maybelline', short: 'MB', color: '#543FBE',
    posts: [1180, 1530, 1090, 1640, 1220, 1710, 1150, 1750, 1260, 1690, 1330, 900],
    split: { ig: 0.69, yt: 0.31 }, engPerPost: 1320, reach: 51000,
    influencers: 520, unique: 268, tiers: [28, 44, 19, 9], formats: [52, 19, 17, 12],
    categories: [54, 24, 12, 5, 3, 1, 1], overlap: { lakme: 186, loreal: 58, dotkey: 96, plum: 41 } },
  { id: 'loreal', name: "L'Oreal", short: 'LO', color: '#79CE44',
    posts: [1010, 1240, 1380, 950, 1460, 1120, 1520, 1290, 1080, 1560, 1170, 760],
    split: { ig: 0.53, yt: 0.47 }, engPerPost: 1540, reach: 50000,
    influencers: 410, unique: 236, tiers: [22, 40, 24, 14], formats: [41, 15, 16, 28],
    categories: [70, 12, 8, 6, 2, 1, 1], overlap: { lakme: 72, maybelline: 58, dotkey: 34, plum: 19 } },
  { id: 'dotkey', name: 'Dot & Key Skincare', short: 'DK', color: '#F09F01',
    posts: [760, 980, 820, 1190, 870, 1260, 940, 1110, 1370, 990, 1420, 690],
    split: { ig: 0.82, yt: 0.18 }, engPerPost: 1650, reach: 42000,
    influencers: 300, unique: 142, tiers: [46, 38, 12, 4], formats: [66, 12, 16, 6],
    categories: [66, 8, 14, 4, 5, 2, 1], overlap: { lakme: 144, maybelline: 96, loreal: 34, plum: 48 } },
  { id: 'plum', name: 'Plum Goodness', short: 'PG', color: '#E0528B',
    posts: [620, 840, 1030, 780, 1110, 820, 1180, 900, 1240, 870, 1290, 610],
    split: { ig: 0.90, yt: 0.10 }, engPerPost: 1420, reach: 41000,
    influencers: 215, unique: 118, tiers: [52, 35, 10, 3], formats: [71, 11, 13, 5],
    categories: [58, 10, 16, 4, 6, 4, 2], overlap: { lakme: 63, maybelline: 41, loreal: 19, dotkey: 48 } }
];

function fmt(n) {
  if (n >= 1000000) { return (n / 1000000).toFixed(1) + 'M'; }
  if (n >= 1000) { return (n / 1000).toFixed(1) + 'K'; }
  return String(Math.round(n));
}
function pct(n) { return (Math.round(n * 10) / 10).toFixed(1) + '%'; }
function inkOn(hex) {
  var h = hex.replace('#', '');
  var c = [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  var L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return L > 0.18 ? '#111827' : '#FFFFFF';
}
function tipBox(x, y, W, rows, title, sub, side) {
  var right = side ? x > W / 2 : x > W - 220, left = side ? !right : x < 220;
  var tx = right ? 'calc(-100% - 14px)' : left ? '14px' : '-50%';
  var ty = side ? '0' : (right || left) ? '-50%' : 'calc(-100% - 14px)';
  return {
    show: true, title: title, sub: sub || '', hasSub: !!sub, rows: rows,
    style: 'position: absolute; left: ' + x.toFixed(1) + 'px; top: ' + y.toFixed(1) + 'px; transform: translate(' + tx + ', ' + ty + '); z-index: 20; pointer-events: none; min-width: 190px; max-width: 260px; padding: 10px 12px; border-radius: 10px; background: #111827; color: #FFFFFF; box-shadow: 0 12px 28px -10px rgba(17, 24, 39, 0.55); display: flex; flex-direction: column; gap: 6px;'
  };
}
function tipRow(label, value, color) {
  return { label: label, value: value, hasDot: !!color,
    dotStyle: 'width: 8px; height: 8px; border-radius: 4px; flex-shrink: 0; background: ' + (color || 'transparent') + ';' };
}
var NO_TIP = { show: false, title: '', sub: '', hasSub: false, rows: [], style: 'display: none;' };
function chartLabel(x, y, anchor, css) {
  var tx = anchor === 'end' ? '-100%' : anchor === 'start' ? '0' : '-50%';
  return 'position: absolute; left: ' + (+x).toFixed(1) + 'px; top: ' + (+y).toFixed(1) + 'px; transform: translate(' + tx + ', -50%); white-space: nowrap; line-height: 1; pointer-events: none; ' + (css || '');
}
function niceScale(max, n) {
  n = n || 4;
  if (!(max > 0)) { return n; }
  var raw = max / n, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), norm = raw / mag;
  var step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  return step * n;
}
function ordinal(n) { return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : n + 'th'; }
function alphaHex(a) {
  var v = Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16);
  return v.length < 2 ? '0' + v : v;
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      hidden: {}, platform: 'all', percent: false,
      stand: 'posts', metric: 'posts', focus: 'lakme', module: 'dashboard', tierFilter: 'All', formatFilter: 'All', drill: null, postDrill: null, hover: null, sponsor: 'allsp', mixBy: 'tiers', learnOpen: {}, moveMetric: 'posts', boostMetric: 'posts', tagMode: 'most',
      compMetric: { tiers: 'posts', formats: 'posts', categories: 'posts' },
      compOpen: {}
    };
  }

  sf(b) {
    var m = SPONSOR_MIX[b.id] || { sp: 0.4, likely: 0.2, org: 0.4 };
    var k = this.state.sponsor;
    if (k === 'sp') { return m.sp; }
    if (k === 'likely') { return m.likely; }
    if (k === 'org') { return m.org; }
    return m.sp + m.likely;
  }
  bf(b) { return this._nb ? 1 - (BOOST[b.id] || 0.03) : 1; }
  pw(b) { return (this.state.platform === 'all' ? 1 : b.split[this.state.platform]) * this.sf(b) * this.bf(b); }
  ew(b) {
    var p = this.state.platform;
    if (p !== 'all') { return b.split[p] * ENG_MULT[p]; }
    return b.split.ig * ENG_MULT.ig + b.split.yt * ENG_MULT.yt;
  }
  postTotal(b) { return b.posts.reduce(function (a, v) { return a + v; }, 0) * this.pw(b); }
  total(b, m) {
    var p = this.postTotal(b);
    if (m === 'posts') { return p; }
    if (m === 'engagements') { return p * b.engPerPost * this.ew(b); }
    if (m === 'influencers') { return Math.round(b.influencers * this.pw(b)); }
    if (m === 'er') { return b.engPerPost * this.ew(b) / b.reach * 100 * SPONSOR_ER[this.state.sponsor] * (this._nb ? 1 + (BOOST[b.id] || 0.03) * 1.6 : 1); }
    return p * b.engPerPost * 7.4;
  }
  monthly(b, m) {
    var w = this.pw(b), e = this.ew(b), erK = SPONSOR_ER[this.state.sponsor] * (this._nb ? 1 + (BOOST[b.id] || 0.03) * 1.6 : 1);
    return b.posts.map(function (v, i) {
      if (m === 'posts') { return v * w; }
      if (m === 'engagements') { return v * b.engPerPost * e; }
      if (m === 'influencers') { return Math.round(b.influencers * w * (0.36 + i * 0.013)); }
      if (m === 'er') { return b.engPerPost * e / b.reach * 100 * (0.92 + (i % 4) * 0.04) * erK; }
      return v * w * b.engPerPost * 7.4;
    });
  }
  visible() { var h = this.state.hidden; return BRANDS.filter(function (b) { return !h[b.id]; }); }

  renderVals() {
    var self = this, s = this.state;
    var BI = Object.assign({ score: true, moved: true, tiers: true, formats: true, categories: true, shared: true, tags: true }, s.boostIncl || {});
    function useB(key) { self._nb = !BI[key]; }
    self._nb = false;
    var vis = this.visible();
    var single = s.platform !== 'all';
    var platformName = single ? PLATFORMS.filter(function (p) { return p.id === s.platform; })[0].name : 'All platforms';

    function seg(active) {
      return 'height: 28px; padding: 0 11px; border: none; border-radius: 7px; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; ' +
        (active ? 'background: #FFFFFF; color: #15247F; box-shadow: 0 1px 2px rgba(17, 24, 39, 0.10);' : 'background: transparent; color: #6B7280;');
    }
    function mark(b, d) {
      return 'width: ' + d + 'px; height: ' + d + 'px; flex-shrink: 0; border-radius: 6px; background: ' + b.color + '1A; border: 1.5px solid ' + b.color + '; display: flex; align-items: center; justify-content: center; font-size: ' + (d <= 22 ? 9 : 9.5) + 'px; font-weight: 700; color: #111827;';
    }

    // ---- standing band ----
    var standKey = s.metric === 'er' ? 'posts' : s.metric;
    var standVals = vis.map(function (b) { return self.total(b, standKey); });
    var standSum = standVals.reduce(function (a, v) { return a + v; }, 0) || 1;
    var ordered = vis.map(function (b, i) { return { b: b, v: standVals[i] }; })
      .sort(function (x, y) { return y.v - x.v; });
    var primary = vis.filter(function (b) { return b.primary; })[0] || vis[0];
    var pIdx = vis.indexOf(primary);
    var pShare = (standVals[pIdx] / standSum) * 100;
    var pRank = 1;
    ordered.forEach(function (r, i) { if (r.b.id === primary.id) { pRank = i + 1; } });
    var standLabels = { posts: 'posts', engagements: 'engagements', influencers: 'creators', views: 'views' };
    var runnerUp = ordered.filter(function (r) { return r.b.id !== primary.id; })[0];

    var metricBlocked = false;
    var chartMetric = standKey;
    var series = vis.map(function (b) { return { b: b, vals: self.monthly(b, chartMetric) }; });
    var lineMax = 1;
    series.forEach(function (r) { r.vals.forEach(function (v) { if (v > lineMax) { lineMax = v; } }); });
    var x0 = 56, x1 = 744, y0 = 18, y1 = 236;
    function px(i) { return x0 + i * ((x1 - x0) / 11); }
    function py(v) { return y1 - (v / lineMax) * (y1 - y0); }
    function smooth(vals) {
      var p = vals.map(function (v, i) { return { x: px(i), y: py(v) }; });
      var d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1);
      for (var i = 0; i < p.length - 1; i++) {
        var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
        var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) +
             ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
      }
      return d;
    }
    var line = {
      grid: [0, 1, 2, 3].map(function (i) { return { y: (y0 + i * ((y1 - y0) / 4)).toFixed(1) }; }),
      yTicks: [0, 1, 2, 3, 4].map(function (i) {
        var v = lineMax * (1 - i / 4);
        return { ty: (y0 + i * ((y1 - y0) / 4) + 4).toFixed(1), label: chartMetric === 'er' ? pct(v) : fmt(v) };
      }),
      xLabels: MONTHS.map(function (m, i) { return { x: px(i).toFixed(1), label: m }; }),
      series: series.map(function (r) {
        var lead = !!r.b.primary;
        return {
          d: smooth(r.vals),
          style: 'fill: none; stroke: ' + r.b.color + '; stroke-width: ' + (lead ? '2.6' : '1.9') +
            '; stroke-linecap: round; stroke-linejoin: round;' + (lead ? '' : ' opacity: 0.82;'),
          endX: px(11).toFixed(1),
          endY: py(r.vals[11]).toFixed(1),
          endStyle: 'fill: #FFFFFF; stroke: ' + r.b.color + '; stroke-width: ' + (lead ? '2.6' : '2') + ';'
        };
      })
    };

    // ---- composition ----
    var COMP_DEFS = [
      { id: 'tiers', num: '02', title: 'Creator tier mix', note: 'Which size of creator does the work',
        names: TIER_NAMES, colors: TIER_COLORS, subs: ['1k - 10k', '10k - 100k', '100k - 500k', '500k+'], mult: [1.42, 1.15, 0.88, 0.62], dark: [false, true, false, false] },
      { id: 'formats', num: '03', title: 'Post format mix', note: 'Which deliverables each brand leans on',
        names: FORMAT_NAMES, colors: FORMAT_COLORS, mult: [1.18, 0.72, 0.95, 1.30], dark: [true, false, false, false] },
      { id: 'categories', num: '04', title: 'Category mix', note: 'What the content is actually about',
        names: CAT_NAMES, colors: CAT_COLORS, mult: [1.0, 1.05, 0.95, 1.12, 0.88, 1.08, 1.15], dark: [true, true, true, false, false, false, false] }
    ];
    var COMP_TABS = [
      { id: 'posts', label: 'Posts' }, { id: 'engagements', label: 'Engagements' },
      { id: 'influencers', label: 'Creators' }, { id: 'views', label: 'Reel Views' }
    ];
    function niceMax(v) {
      if (v <= 0) { return 1; }
      var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
      var steps = [1, 1.2, 1.6, 2, 2.4, 3, 4, 6, 8, 10];
      for (var k = 0; k < steps.length; k++) { if (steps[k] * p >= v) { return steps[k] * p; } }
      return 10 * p;
    }

    var compSections = COMP_DEFS.map(function (def) {
      var m = s.compMetric[def.id] || 'posts';
      if (m === 'er') { m = 'posts'; }
      var isRate = false;
      var blocked = m === 'views' && !single;
      var matrixOpen = !!s.compOpen[def.id];

      function value(b, bi) {
        var share = b[def.id][bi] / 100;
        if (isRate) { return self.total(b, 'er') * (def.mult[bi] || 1); }
        var base = self.total(b, m);
        if (m === 'engagements') { return base * share * (def.mult[bi] || 1); }
        return base * share;
      }
      var matrix = vis.map(function (b) { return def.names.map(function (x, bi) { return value(b, bi); }); });
      var rateMax = 1;
      matrix.forEach(function (row) { row.forEach(function (v) { if (v > rateMax) { rateMax = v; } }); });

      // ---- combo: stacked brand bars per segment + avg ER% line ----
      var n = def.names.length;
      var cx0 = 76, cx1 = 1084, cy0 = 28, cy1 = 250;
      var slot = (cx1 - cx0) / n;
      var barW = Math.min(64, slot * 0.46);
      var segTotals = def.names.map(function (x, bi) {
        return matrix.reduce(function (a, row) { return a + row[bi]; }, 0);
      });
      var grand = segTotals.reduce(function (a, v) { return a + v; }, 0) || 1;
      var volMax = niceMax(Math.max.apply(null, segTotals.concat([1])) * 1.05);
      var erSeg = def.names.map(function (x, bi) {
        var num = 0, den = 0;
        vis.forEach(function (b, ri) {
          var w = matrix[ri][bi] || 0;
          num += self.total(b, 'er') * (def.mult[bi] || 1) * w;
          den += w;
        });
        if (!den) {
          return vis.reduce(function (a, b) { return a + self.total(b, 'er') * (def.mult[bi] || 1); }, 0) / (vis.length || 1);
        }
        return num / den;
      });
      var erTop = Math.max.apply(null, erSeg.concat([0.5]));
      var erMax = Math.max(2, Math.ceil((erTop * 1.25) / 2) * 2);
      function sx(bi) { return cx0 + slot * (bi + 0.5); }
      function vy(v) { return cy1 - (v / volMax) * (cy1 - cy0); }
      function ey(v) { return cy1 - (v / erMax) * (cy1 - cy0); }

      var bars = [];
      def.names.forEach(function (dim, bi) {
        var acc = 0;
        vis.forEach(function (b, ri) {
          var v = matrix[ri][bi];
          if (!v) { return; }
          var yTop = vy(acc + v), yBot = vy(acc);
          acc += v;
          bars.push({
            tip: b.name + ' · ' + dim + ': ' + fmt(v) + (def.id === 'formats' ? ' — click to view posts' : ' — click to view creators'),
            open: function () {
              if (def.id === 'formats') {
                var pf = dim === 'Reels/Shorts' ? 'Reel' : dim;
                self.setState({ module: 'content', formatFilter: pf, postDrill: { brand: b.id, from: def.title } });
                return;
              }
              var drill = { brand: b.id, from: def.title };
              var next = { module: 'influencers', tierFilter: 'All', drill: drill };
              if (def.id === 'tiers') { next.tierFilter = dim; }
              if (def.id === 'categories') { drill.cat = dim; }
              self.setState(next);
            },
            x: (sx(bi) - barW / 2).toFixed(1),
            y: yTop.toFixed(1),
            w: barW.toFixed(1),
            h: Math.max(0.8, yBot - yTop).toFixed(1),
            style: 'fill: ' + b.color + '; stroke: #FFFFFF; stroke-width: 1; cursor: pointer;'
          });
        });
      });
      var erPts = erSeg.map(function (v, bi) { return { x: sx(bi), y: ey(v), v: v }; });
      var chart = {
        grid: [0, 1, 2, 3, 4].map(function (i) { return { y: (cy0 + i * ((cy1 - cy0) / 4)).toFixed(1) }; }),
        yTicks: [0, 1, 2, 3, 4].map(function (i) {
          return { ty: (cy0 + i * ((cy1 - cy0) / 4) + 4).toFixed(1), label: fmt(volMax * (1 - i / 4)) };
        }),
        erTicks: [0, 1, 2, 3, 4].map(function (i) {
          return { ty: (cy0 + i * ((cy1 - cy0) / 4) + 4).toFixed(1), label: pct(erMax * (1 - i / 4)) };
        }),
        bars: bars,
        erPath: erPts.map(function (p, k) { return (k ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join(' '),
        erDots: erPts.map(function (p) {
          return { cx: p.x.toFixed(1), cy: p.y.toFixed(1), lx: (p.x + 9).toFixed(1), ly: (p.y - 9).toFixed(1), label: pct(p.v) };
        }),
        totals: def.names.map(function (x, bi) {
          return { x: sx(bi).toFixed(1), y: (vy(segTotals[bi]) - 7).toFixed(1), label: fmt(segTotals[bi]) };
        }),
        xLabels: def.names.map(function (x, bi) {
          return { x: sx(bi).toFixed(1), name: x, sub: (def.subs && def.subs[bi]) ? def.subs[bi] : '' };
        })
      };
      // insight line
      var topIdx = 0, bestIdx = 0;
      segTotals.forEach(function (v, bi) { if (v > segTotals[topIdx]) { topIdx = bi; } });
      erSeg.forEach(function (v, bi) { if (v > erSeg[bestIdx]) { bestIdx = bi; } });
      var avgEr = erSeg.reduce(function (a, v) { return a + v; }, 0) / (n || 1);
      var topShare = (segTotals[topIdx] / grand) * 100;
      var metricWord = (COMP_METRIC_LABELS[m] || 'Posts').toLowerCase();
      var insight = def.names[topIdx] + ' leads on ' + metricWord + ' (' + pct(topShare) + ' of the total) ' +
        (erSeg[topIdx] < avgEr ? 'but its ER% (' + pct(erSeg[topIdx]) + ') is below the ' + pct(avgEr) + ' average' : 'and its ER% (' + pct(erSeg[topIdx]) + ') is above the ' + pct(avgEr) + ' average') +
        (bestIdx !== topIdx ? '. ' + def.names[bestIdx] + ' earns the highest ER% (' + pct(erSeg[bestIdx]) + ') with only ' + pct((segTotals[bestIdx] / grand) * 100) + ' of the volume, so it is worth testing more.' : ', so it is pulling its weight.');

      var gridCols = '1.7fr repeat(' + def.names.length + ', minmax(0, 1fr))';
      return {
        id: def.id, num: def.num, title: def.title, note: def.note,
        clickHint: def.id === 'formats' ? '\u00b7 Click a bar to see its posts' : '\u00b7 Click a bar to see its creators',
        tabs: COMP_TABS.map(function (x) {
          return {
            label: x.label, style: seg(m === x.id),
            select: function () {
              var next = Object.assign({}, self.state.compMetric);
              next[def.id] = x.id;
              self.setState({ compMetric: next });
            }
          };
        }),
        blocked: blocked,
        hasBody: !blocked,
        chart: chart,
        axisLabel: COMP_METRIC_LABELS[m] || 'Posts',
        insight: insight,
        brandLegend: vis.map(function (b) {
          return { name: b.name, style: 'width: 10px; height: 10px; border-radius: 3px; background: ' + b.color + ';' };
        }),
        legend: def.names.map(function (n, i) {
          return {
            name: n + ((def.subs && def.subs[i]) ? ' (' + def.subs[i] + ')' : ''),
            style: 'width: 10px; height: 10px; border-radius: 3px; background: ' + def.colors[i] + ';'
          };
        }),
        toggleMatrix: function () {
          var next = Object.assign({}, self.state.compOpen);
          next[def.id] = !next[def.id];
          self.setState({ compOpen: next });
        },
        matrixLabel: matrixOpen ? 'Hide numbers' : 'Show numbers',
        showMatrix: matrixOpen && !blocked,
        matrixHeadStyle: 'display: grid; grid-template-columns: ' + gridCols + '; padding: 10px 4px; border-bottom: 1px solid #EEF1F6;',
        matrixCols: def.names.map(function (n) { return { name: n }; }),
        matrixRows: vis.map(function (b, ri) {
          var vals = matrix[ri];
          var sum = vals.reduce(function (a, v) { return a + v; }, 0) || 1;
          return {
            name: b.name,
            dotStyle: 'width: 9px; height: 9px; flex-shrink: 0; border-radius: 3px; background: ' + b.color + ';',
            rowStyle: 'display: grid; grid-template-columns: ' + gridCols + '; padding: 9px 4px; align-items: center; border-bottom: 1px solid #F4F6FA;',
            cells: vals.map(function (v) {
              return {
                value: isRate ? pct(v) : (s.percent ? pct((v / sum) * 100) : fmt(v)),
                style: 'text-align: right; font-size: 12.5px; color: #1F2937;'
              };
            })
          };
        })
      };
    });


    // ---- overlap ----
    var focus = vis.filter(function (b) { return b.id === s.focus; })[0] || vis[0];
    var others = vis.filter(function (b) { return b.id !== focus.id; });
    var ovVals = others.map(function (b) { return (focus.overlap && focus.overlap[b.id]) || 0; });
    var ovMax = Math.max.apply(null, ovVals.concat([1]));

    function brandById(id) {
      return BRANDS.filter(function (x) { return x.id === id; })[0] || BRANDS[0];
    }
    var visIds = {};
    vis.forEach(function (b) { visIds[b.id] = true; });
    var shownCreators = CREATORS.filter(function (c) {
      var d = s.drill;
      if (d && d.brand && c.brand !== d.brand) { return false; }
      if (d && d.format && c.formats.indexOf(d.format) < 0) { return false; }
      if (d && d.cat && c.cats.indexOf(d.cat) < 0) { return false; }
      return visIds[c.brand] && (s.tierFilter === 'All' || c.tier === s.tierFilter) &&
        (!single || c.platform === s.platform);
    });
    var shownPosts = POSTS.filter(function (p) {
      if (s.postDrill && s.postDrill.brand && p.brand !== s.postDrill.brand) { return false; }
      return visIds[p.brand] && (s.formatFilter === 'All' || p.format === s.formatFilter) &&
        (!single || CREATORS[p.c].platform === s.platform);
    });


    // ================= V3 dashboard values =================
    var KPI_DEFS = [
      { id: 'posts', label: 'Posts', unit: 'posts' },
      { id: 'engagements', label: 'Engagements', unit: 'engagements' },
      { id: 'influencers', label: 'Creators', unit: 'creators' },
      { id: 'er', label: 'Avg ER%', unit: 'ER%' }
    ];
    var selMetric = s.metric === 'views' ? 'posts' : s.metric;
    function sparkPath(vals, w, h, max) {
      var mx = max || Math.max.apply(null, vals.concat([1e-9]));
      return vals.map(function (v, i) {
        var x = (i / (vals.length - 1)) * w, y = h - 2 - (v / mx) * (h - 4);
        return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }).join(' ');
    }
    function momentum(vals) {
      var a = vals.slice(-3).reduce(function (x, v) { return x + v; }, 0);
      var b = vals.slice(-6, -3).reduce(function (x, v) { return x + v; }, 0) || 1;
      return (a / b - 1) * 100;
    }
    var kpis = KPI_DEFS.map(function (k) {
      var vals = vis.map(function (b) { return self.total(b, k.id); });
      var pv = vals[pIdx];
      var others = vals.filter(function (v, i) { return i !== pIdx; });
      var avgO = others.length ? others.reduce(function (a, v) { return a + v; }, 0) / others.length : pv;
      var rank = 1 + vals.filter(function (v) { return v > pv; }).length;
      var delta = avgO ? (pv / avgO - 1) * 100 : 0;
      var on = selMetric === k.id;
      var mvals = self.monthly(primary, k.id);
      return {
        label: k.label,
        value: k.id === 'er' ? pct(pv) : fmt(pv),
        rank: '#' + rank + ' of ' + vis.length,
        delta: (delta >= 0 ? '+' : '−') + Math.abs(delta).toFixed(0) + '% vs other brands',
        deltaStyle: 'font-size: 12px; font-weight: 600; color: ' + (delta >= 0 ? '#0B6B3A' : '#A4361B') + ';',
        spark: sparkPath(mvals, 220, 44),
        sparkFill: sparkPath(mvals, 220, 44) + ' L220 44 L0 44 Z',
        pressed: on ? 'true' : 'false',
        select: function () { self.setState({ metric: k.id }); },
        style: 'text-align: left; font-family: inherit; cursor: pointer; padding: 18px 20px 14px; border-radius: 16px; display: flex; flex-direction: column; gap: 6px; position: relative; overflow: hidden; ' +
          (on ? 'background: #15247F; border: 1px solid #15247F; box-shadow: 0 14px 30px -16px rgba(21, 36, 127, 0.7);' : 'background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 1px 2px rgba(17, 24, 39, 0.04);'),
        labelStyle: 'font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ' + (on ? '#B9C2F2' : '#6B7280') + ';',
        valueStyle: 'font-size: 30px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.1; color: ' + (on ? '#FFFFFF' : '#111827') + ';',
        rankStyle: 'height: 22px; padding: 0 8px; border-radius: 11px; display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; ' +
          (on ? 'background: rgba(255, 255, 255, 0.16); color: #FFFFFF;' : (rank === 1 ? 'background: #FFF3CF; color: #7A5200;' : 'background: #F1F3FA; color: #374151;')),
        deltaStyle2: 'font-size: 12px; font-weight: 600; color: ' + (on ? (delta >= 0 ? '#9BE7BF' : '#FFC2AE') : (delta >= 0 ? '#0B6B3A' : '#A4361B')) + ';',
        lineStyle: 'fill: none; stroke: ' + (on ? '#FFFFFF' : '#1F36C7') + '; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round;',
        areaStyle: 'fill: ' + (on ? '#FFFFFF' : '#1F36C7') + '; fill-opacity: ' + (on ? '0.12' : '0.07') + '; stroke: none;'
      };
    });

    // race (share of voice + momentum)
    var raceVals = vis.map(function (b) { return self.total(b, selMetric); });
    var raceSum = raceVals.reduce(function (a, v) { return a + v; }, 0) || 1;
    var raceOrder = vis.map(function (b, i) { return { b: b, v: raceVals[i] }; }).sort(function (x, y) { return y.v - x.v; });
    var raceTop = raceOrder[0] ? raceOrder[0].v : 1;
    var raceMonthly = vis.map(function (b) { return self.monthly(b, selMetric); });
    var raceMax = 1e-9;
    raceMonthly.forEach(function (arr) { arr.forEach(function (v) { if (v > raceMax) { raceMax = v; } }); });
    var isRateSel = selMetric === 'er';
    var race = raceOrder.map(function (r, i) {
      var me = r.b.id === primary.id;
      var mv = raceMonthly[vis.indexOf(r.b)];
      var mo = momentum(mv);
      return {
        rank: String(i + 1), name: r.b.name, short: r.b.short, isPrimary: me,
        markStyle: mark(r.b, 30),
        value: isRateSel ? pct(r.v) : fmt(r.v),
        share: isRateSel ? '' : pct((r.v / raceSum) * 100),
        barStyle: 'display: block; height: 100%; border-radius: 7px; background: ' + r.b.color + '; width: ' + Math.max(2, (r.v / raceTop) * 100).toFixed(1) + '%;',
        spark: sparkPath(mv, 140, 34, raceMax),
        sparkStyle: 'fill: none; stroke: ' + r.b.color + '; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round;',
        momentum: (mo >= 0 ? '↑ ' : '↓ ') + Math.abs(mo).toFixed(0) + '%',
        momentumStyle: 'justify-self: end; height: 24px; padding: 0 9px; border-radius: 12px; display: inline-flex; align-items: center; font-size: 12px; font-weight: 700; ' +
          (mo >= 0 ? 'background: #E3F6EC; color: #0B6B3A;' : 'background: #FDEBE4; color: #A4361B;'),
        rowStyle: 'display: grid; grid-template-columns: 34px 230px minmax(0, 1fr) 150px 120px; align-items: center; gap: 18px; padding: 12px 16px; border-radius: 14px; ' +
          (me ? 'background: #F3F5FF; box-shadow: inset 0 0 0 1px #D5DBF7;' : 'background: #FFFFFF;'),
        rankStyle: 'width: 28px; height: 28px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; ' +
          (i === 0 ? 'background: #FFF3CF; color: #7A5200;' : 'background: #F1F3FA; color: #4B5563;')
      };
    });
    var raceMetricLabel = { posts: 'posts', engagements: 'engagements', influencers: 'creators', er: 'engagement rate' }[selMetric];

    // heatmap (where brands win)
    var hmDef = {
      tiers: { names: TIER_NAMES, subs: ['1k–10k', '10k–100k', '100k–500k', '500k+'], mult: [1.42, 1.15, 0.88, 0.62], title: 'Creator tier mix' },
      formats: { names: FORMAT_NAMES, subs: null, mult: [1.18, 0.72, 0.95, 1.30], title: 'Post format mix' },
      categories: { names: CAT_NAMES, subs: null, mult: [1.0, 1.05, 0.95, 1.12, 0.88, 1.08, 1.15], title: 'Category mix' }
    }[s.mixBy] || null;
    var hmKey = s.mixBy;
    var hmShares = vis.map(function (b) { return hmDef.names.map(function (x, bi) { return b[hmKey][bi]; }); });
    var hmMax = 1;
    hmShares.forEach(function (row) { row.forEach(function (v) { if (v > hmMax) { hmMax = v; } }); });
    var hmEr = hmDef.names.map(function (x, bi) {
      var num = 0, den = 0;
      vis.forEach(function (b, ri) { var w = hmShares[ri][bi] * self.total(b, 'posts'); num += self.total(b, 'er') * hmDef.mult[bi] * w; den += w; });
      return den ? num / den : 0;
    });
    var bestEr = 0;
    hmEr.forEach(function (v, bi) { if (v > hmEr[bestEr]) { bestEr = bi; } });
    function heat(t) {
      var a = [243, 245, 255], z = [31, 54, 199];
      var c = a.map(function (v, k) { return Math.round(v + (z[k] - v) * t); });
      return 'rgb(' + c.join(', ') + ')';
    }
    var hmCols = 'grid-template-columns: 250px repeat(' + hmDef.names.length + ', minmax(0, 1fr));';
    var hmRows = vis.map(function (b, ri) {
      var me = b.id === primary.id;
      return {
        name: b.name, short: b.short, isPrimary: me, markStyle: mark(b, 28),
        rowStyle: 'display: grid; ' + hmCols + ' gap: 6px; align-items: stretch;',
        nameStyle: 'display: flex; align-items: center; gap: 10px; padding: 0 12px; border-radius: 12px; min-width: 0; ' + (me ? 'background: #F3F5FF; box-shadow: inset 0 0 0 1px #D5DBF7;' : ''),
        cells: hmDef.names.map(function (dim, bi) {
          var v = hmShares[ri][bi];
          var t = Math.min(1, v / hmMax);
          var er = self.total(b, 'er') * hmDef.mult[bi];
          return {
            value: Math.round(v) + '%',
            er: 'ER ' + pct(er),
            label: b.name + ', ' + dim + ': ' + Math.round(v) + '% of posts, ER ' + pct(er) + '. ' + (hmKey === 'formats' ? 'Open posts' : 'Open creators'),
            style: 'height: 60px; border: none; border-radius: 12px; font-family: inherit; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 0; background: ' + heat(0.08 + t * 0.92) + ';' + (bi === bestEr ? ' box-shadow: inset 0 0 0 2px #E3A200;' : ''),
            valueStyle: 'font-size: 16px; font-weight: 700; letter-spacing: -0.02em; color: ' + (t > 0.5 ? '#FFFFFF' : '#15247F') + ';',
            erStyle: 'font-size: 11px; font-weight: 600; color: ' + (t > 0.5 ? '#DCE1FA' : '#4B5563') + ';',
            open: function () {
              if (hmKey === 'formats') {
                self.setState({ module: 'content', formatFilter: dim === 'Reels/Shorts' ? 'Reel' : dim, postDrill: { brand: b.id, from: hmDef.title } });
                return;
              }
              var drill = { brand: b.id, from: hmDef.title };
              var next = { module: 'influencers', tierFilter: 'All', drill: drill };
              if (hmKey === 'tiers') { next.tierFilter = dim; }
              if (hmKey === 'categories') { drill.cat = dim; }
              self.setState(next);
            }
          };
        })
      };
    });
    var hmHead = hmDef.names.map(function (n, bi) {
      return {
        name: n, sub: hmDef.subs ? hmDef.subs[bi] : '', er: pct(hmEr[bi]), best: bi === bestEr,
        erStyle: 'height: 22px; padding: 0 8px; border-radius: 11px; display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 700; ' +
          (bi === bestEr ? 'background: #FFF3CF; color: #7A5200;' : 'background: #F1F3FA; color: #374151;')
      };
    });
    // opportunity insight for the primary brand
    var pRow = hmShares[pIdx];
    var oppIdx = -1, oppGap = 0;
    hmDef.names.forEach(function (x, bi) {
      var oth = hmShares.filter(function (r, ri) { return ri !== pIdx; });
      var avg = oth.length ? oth.reduce(function (a, r) { return a + r[bi]; }, 0) / oth.length : pRow[bi];
      var gap = (avg - pRow[bi]) * (hmEr[bi] / (hmEr[bestEr] || 1));
      if (gap > oppGap) { oppGap = gap; oppIdx = bi; }
    });
    var hmInsight;
    if (oppIdx >= 0) {
      var othAvg = hmShares.filter(function (r, ri) { return ri !== pIdx; }).reduce(function (a, r) { return a + r[oppIdx]; }, 0) / Math.max(1, vis.length - 1);
      hmInsight = primary.name + ' puts ' + Math.round(pRow[oppIdx]) + '% of its posts into ' + hmDef.names[oppIdx] + ', against ' + Math.round(othAvg) + '% for the other brands, and it averages ' + pct(hmEr[oppIdx]) + ' ER. That is the clearest gap to close.';
    } else {
      hmInsight = primary.name + ' already matches or beats the other brands in every column. ' + hmDef.names[bestEr] + ' has the best ER (' + pct(hmEr[bestEr]) + ').';
    }


    // ================= Reference-style dashboard values =================
    function share(v, t) { return t ? (v / t) * 100 : 0; }
    function p1(n) { return (Math.round(n * 10) / 10).toFixed(1); }
    function insight(key, head, rec, what, tips) {
      var open = !!(s.learnOpen && s.learnOpen[key]);
      return {
        head: head, rec: rec, what: what, open: open, closed: !open, expanded: open ? 'true' : 'false',
        label: open ? 'Hide guide' : 'How to read this',
        tips: tips.map(function (t) { return { text: t }; }),
        toggle: function () { var n = Object.assign({}, self.state.learnOpen); n[key] = !n[key]; self.setState({ learnOpen: n }); }
      };
    }
    function polyPts(vals, w, h) {
      var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      return vals.map(function (v, k) { return ((k / (vals.length - 1)) * w).toFixed(1) + ',' + (h - 2 - ((v - mn) / ((mx - mn) || 1)) * (h - 6)).toFixed(1); }).join(' ');
    }
    function goCreators(b) { self.setState({ module: 'influencers', tierFilter: 'All', drill: { brand: b.id, from: 'Dashboard' } }); }
    var P = primary;

    useB('score');
    // ---- 1. Scorecard
    var SC_PARTS = [['posts', 'Share of posts'], ['views', 'Share of views'], ['engagements', 'Share of engagements'], ['er', 'ER%']];
    var tots = {};
    ['posts', 'views', 'engagements'].forEach(function (m) { tots[m] = vis.reduce(function (a, b) { return a + self.total(b, m); }, 0); });
    var scRaw = vis.map(function (b) {
      return { b: b, posts: share(self.total(b, 'posts'), tots.posts), views: share(self.total(b, 'views'), tots.views),
        engagements: share(self.total(b, 'engagements'), tots.engagements), er: self.total(b, 'er') };
    });
    var scMax = {};
    SC_PARTS.forEach(function (pp) { scMax[pp[0]] = Math.max.apply(null, scRaw.map(function (r) { return r[pp[0]]; })) || 1; });
    scRaw.forEach(function (r) {
      r.norm = {};
      SC_PARTS.forEach(function (pp) { r.norm[pp[0]] = (r[pp[0]] / scMax[pp[0]]) * 100; });
      r.score = Math.round(SC_PARTS.reduce(function (a, pp) { return a + r.norm[pp[0]]; }, 0) / SC_PARTS.length);
    });
    var sc = scRaw.slice().sort(function (a, b) { return b.score - a.score; });
    var meSc = sc.filter(function (r) { return r.b.id === P.id; })[0];
    var meRank = sc.indexOf(meSc) + 1;
    var weak = SC_PARTS.map(function (pp) { return { k: pp[0], l: pp[1], v: meSc.norm[pp[0]] }; }).sort(function (a, b) { return a.v - b.v; })[0];
    var bestAt = sc.slice().sort(function (a, b) { return b[weak.k] - a[weak.k]; })[0];
    var scHead = vis.length < 2 ? P.name + ' scores ' + meSc.score + ' with no other brands shown'
      : meRank === 1 ? P.name + ' ranks #1 with a score of ' + meSc.score + ', ' + (meSc.score - sc[1].score) + ' points ahead of ' + sc[1].b.name
      : P.name + ' ranks #' + meRank + ' with a score of ' + meSc.score + '; ' + sc[0].b.name + ' leads with ' + sc[0].score;
    var scRec = bestAt.b.id === P.id ? P.name + ' already leads on every input; protect the lead on ' + (weak.k === 'er' ? 'ER%' : weak.l.toLowerCase()) + '.'
      : 'Its weakest input is ' + (weak.k === 'er' ? 'ER%' : weak.l.toLowerCase()) + ' (' + p1(meSc[weak.k]) + '% vs ' + p1(bestAt[weak.k]) + '% for ' + bestAt.b.name + '). Lifting it moves the score most.';
    var scoreCards = sc.map(function (r, i) {
      var me = r.b.id === P.id;
      return {
        rank: '#' + (i + 1), short: r.b.short, name: r.b.name, isPrimary: me, score: String(r.score),
        markStyle: mark(r.b, 24),
        open: function () { goCreators(r.b); },
        style: 'position: relative; overflow: hidden; text-align: left; font-family: inherit; cursor: pointer; padding: 18px 14px 14px; border-radius: 18px; display: flex; flex-direction: column; gap: 10px; ' +
          (me ? 'background: #F5F7FF; border: 1.5px solid #C8D1F4; box-shadow: 0 16px 32px -20px rgba(21, 36, 127, 0.55);' : 'background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 1px 2px rgba(17, 24, 39, 0.04);'),
        bandStyle: 'position: absolute; left: 0; top: 0; right: 0; height: 5px; background: ' + r.b.color + ';',
        medalStyle: 'height: 24px; min-width: 24px; padding: 0 8px; box-sizing: border-box; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; ' +
          (i === 0 ? 'background: #FFE9A8; color: #6B4700; box-shadow: inset 0 0 0 1px #E3B23C;' : i === 1 ? 'background: #E9ECF2; color: #3B4252; box-shadow: inset 0 0 0 1px #C5CBD6;' : i === 2 ? 'background: #F6DCC8; color: #6B3A16; box-shadow: inset 0 0 0 1px #D9A57E;' : 'background: #F4F6FA; color: #4B5563;'),
        ringLabel: r.b.name + ' scores ' + r.score + ' out of 100, rank ' + (i + 1),
        ringStyle: 'fill: none; stroke: ' + r.b.color + '; stroke-width: 10; stroke-linecap: round; stroke-dasharray: ' + (2.89026 * r.score).toFixed(1) + ' 289.03;',
        parts: SC_PARTS.map(function (pp) {
          var cmp = pp[0] === weak.k && bestAt.b.id !== P.id;
          var hl = cmp && r.b.id === P.id;
          var best = cmp && r.b.id === bestAt.b.id;
          return {
            label: pp[1], short: { posts: 'Posts share', views: 'Views share', engagements: 'Eng. share', er: 'ER%' }[pp[0]], value: p1(r[pp[0]]) + '%', hl: hl, best: best,
            rowStyle: 'display: flex; flex-direction: column; gap: 3px; padding: 8px 9px; border-radius: 10px; ' + (hl ? 'background: #FFF6DA; box-shadow: inset 0 0 0 1px #F0D48A;' : best ? 'background: #E8F7EF; box-shadow: inset 0 0 0 1px #A8DDBF;' : (me ? 'background: #FFFFFF;' : 'background: #F7F8FB;')),
            barStyle: 'display: block; height: 100%; border-radius: 2px; background: ' + r.b.color + '; width: ' + r.norm[pp[0]].toFixed(1) + '%;'
          };
        })
      };
    });

    // ---- 2. Where you stand
    var wm = (s.metric === 'er') ? 'posts' : s.metric;
    var WM_LABEL = { posts: 'posts', engagements: 'engagements', influencers: 'creators', views: 'views' };
    var wTot = vis.reduce(function (a, b) { return a + self.total(b, wm); }, 0) || 1;
    var mMonthly = vis.map(function (b) { return self.monthly(b, wm); });
    var mSum = MONTHS.map(function (x, k) { return mMonthly.reduce(function (a, arr) { return a + arr[k]; }, 0) || 1; });
    var wRows = vis.map(function (b, i) {
      var shs = mMonthly[i].map(function (v, k) { return (v / mSum[k]) * 100; });
      var h1 = shs.slice(0, 5).reduce(function (a, v) { return a + v; }, 0) / 5;
      var h2 = shs.slice(5, 11).reduce(function (a, v) { return a + v; }, 0) / 6;
      return { b: b, v: self.total(b, wm), s: share(self.total(b, wm), wTot), d: h2 - h1, shs: shs };
    }).sort(function (x, y) { return y.s - x.s; });
    var wMeIdx = 0;
    wRows.forEach(function (r, i) { if (r.b.id === P.id) { wMeIdx = i; } });
    var wMe = wRows[wMeIdx];
    var wStrip = wRows.map(function (r) {
      return { code: r.b.short, label: p1(r.s) + '%', show: r.s >= 7, title: r.b.name + ': ' + p1(r.s) + '%', open: function () { goCreators(r.b); },
        style: 'height: 100%; border: none; padding: 0 10px; font-family: inherit; cursor: pointer; display: flex; align-items: center; gap: 6px; color: #FFFFFF; background: ' + r.b.color + '; width: ' + r.s.toFixed(2) + '%; min-width: 4px; box-sizing: border-box; overflow: hidden;' };
    });
    var wCards = wRows.map(function (r, i) {
      var me = r.b.id === P.id;
      var gap = '';
      if (me && i > 0) { gap = p1(wRows[0].s - r.s) + ' pts behind ' + wRows[0].b.name; }
      if (me && i === 0 && wRows[1]) { gap = p1(r.s - wRows[1].s) + ' pts ahead of ' + wRows[1].b.name; }
      return {
        rank: String(i + 1), short: r.b.short, name: r.b.name, isPrimary: me, share: p1(r.s), gap: gap, hasGap: !!gap,
        sub: fmt(r.v) + ' ' + WM_LABEL[wm],
        delta: (r.d >= 0 ? '▲ ' : '▼ ') + p1(Math.abs(r.d)) + ' pts',
        pts: polyPts(r.shs, 100, 32),
        open: function () { goCreators(r.b); },
        markStyle: me ? 'width: 24px; height: 24px; border-radius: 6px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 9.5px; font-weight: 700; color: #111827; border: 1.5px solid ' + r.b.color + ';' : mark(r.b, 24),
        style: 'text-align: left; font-family: inherit; cursor: pointer; padding: 14px 16px 12px; border-radius: 14px; display: flex; flex-direction: column; gap: 6px; position: relative; overflow: hidden; border-top: 4px solid ' + r.b.color + '; ' +
          (me ? 'background: #15247F; border-left: none; border-right: none; border-bottom: none; color: #FFFFFF;' : 'background: #FFFFFF; border-left: 1px solid #E5E7EB; border-right: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB;'),
        rankStyle: 'width: 20px; height: 20px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; ' + (me ? 'background: rgba(255,255,255,0.18); color: #FFFFFF;' : 'background: #F1F3FA; color: #4B5563;'),
        nameStyle: 'font-size: 14px; font-weight: 700; color: ' + (me ? '#FFFFFF' : '#111827') + '; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;',
        shareStyle: 'font-size: 34px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; color: ' + (me ? '#FFFFFF' : '#111827') + ';',
        subStyle: 'font-size: 12px; color: ' + (me ? '#C9D0F5' : '#6B7280') + ';',
        deltaStyle: 'font-size: 12px; font-weight: 700; color: ' + (r.d >= 0 ? (me ? '#9BE7BF' : '#0B6B3A') : (me ? '#FFC2AE' : '#A4361B')) + ';',
        lineStyle: 'fill: none; stroke: ' + (me ? '#FFFFFF' : r.b.color) + '; stroke-width: 2;',
        gapStyle: 'font-size: 11.5px; font-weight: 600; color: #DCE1FA;'
      };
    });
    var wHead = P.name + ' holds ' + p1(wMe.s) + '% of ' + WM_LABEL[wm] + ', #' + (wMeIdx + 1) + ' of ' + vis.length + ' brands';
    var wRec = Math.abs(wMe.d) < 0.1 ? 'Its share held steady across the period. To grow it, look at 03\u201305 for the creator tiers, formats or categories where rivals are adding volume.' : wMe.d >= 0 ? 'Its share rose ' + p1(wMe.d) + ' pts in the second half. Keep the cadence and watch ' + (wMeIdx === 0 ? (wRows[1] ? wRows[1].b.name : 'the field') : wRows[0].b.name) + '.'
      : 'Its share slipped ' + p1(Math.abs(wMe.d)) + ' pts in the second half. Check 03\u201305 to see which creator tiers, formats or categories lost volume.';
    var wTabs = [['posts', 'Posts'], ['engagements', 'Engagements'], ['influencers', 'Creators'], ['views', 'Views']].map(function (x) {
      return { label: x[1], style: seg(wm === x[0]), select: function () { self.setState({ metric: x[0] }); } };
    });

    useB('moved');
    // ---- 3. How it moved
    var mvm = s.moveMetric;
    var mvSeries = vis.map(function (b) { return { b: b, vals: self.monthly(b, mvm) }; });
    var mvMax = 1e-9;
    mvSeries.forEach(function (r) { r.vals.forEach(function (v) { if (v > mvMax) { mvMax = v; } }); });
    mvMax = niceScale(mvMax * 1.02);
    var mx0 = 70, mx1 = 1200, my0 = 20, my1 = 250;
    function mpx(i) { return mx0 + i * ((mx1 - mx0) / 11); }
    function mpy(v) { return my1 - (v / mvMax) * (my1 - my0); }
    function msmooth(vals) {
      return vals.map(function (v, i) { return (i ? 'L' : 'M') + mpx(i).toFixed(1) + ' ' + mpy(v).toFixed(1); }).join(' ');
    }
    var mvGrowth = mvSeries.map(function (r) { return { b: r.b, g: (r.vals[10] / (r.vals[0] || 1) - 1) * 100 }; }).sort(function (a, b) { return b.g - a.g; });
    var mvMe = mvGrowth.filter(function (x) { return x.b.id === P.id; })[0];
    var MV_LABEL = { posts: 'posts', engagements: 'engagements', er: 'ER%', influencers: 'creators', views: 'views' };
    var mvHead = mvGrowth[0].b.name + ' ' + MV_LABEL[mvm] + ' grew ' + p1(mvGrowth[0].g) + '% over the period, the fastest of the brands shown';
    var mvRec = mvGrowth[0].b.id === P.id ? 'Keep the cadence, and track ER% in 03\u201305 so growth is not bought with weaker posts.'
      : P.name + ' grew ' + p1(mvMe.g) + '%. Look at what ' + mvGrowth[0].b.name + ' changed: open its creators from the chart legend in 01 or the mix sections 03\u201305.';
    var moved = {
      grid: [0, 1, 2, 3, 4].map(function (i) { return { y: (my0 + i * ((my1 - my0) / 4)).toFixed(1) }; }),
      yTicks: [0, 1, 2, 3, 4].map(function (i) { var v = mvMax * (1 - i / 4); return { ty: (my0 + i * ((my1 - my0) / 4) + 4).toFixed(1), label: mvm === 'er' ? pct(v) : fmt(v) }; }),
      xLabels: MONTHS.map(function (m, i) { return { x: mpx(i).toFixed(1), label: m + (i < 7 ? ' ’25' : ' ’26') }; }),
      series: mvSeries.map(function (r) {
        var lead = r.b.id === P.id;
        return { d: msmooth(r.vals), endX: mpx(11).toFixed(1), endY: mpy(r.vals[11]).toFixed(1),
          style: 'fill: none; stroke: ' + r.b.color + '; stroke-width: ' + (lead ? '3' : '2.2') + '; stroke-linecap: round; stroke-linejoin: round;' + (lead ? '' : ' opacity: 0.9;'),
          endStyle: 'fill: #FFFFFF; stroke: ' + r.b.color + '; stroke-width: 2.4;' };
      }),
      legend: vis.map(function (b) { return { name: b.name, style: 'width: 9px; height: 9px; border-radius: 5px; background: ' + b.color + ';', open: function () { goCreators(b); } }; })
    };
    var mvFmt = function (v) { return mvm === 'er' ? pct(v) : fmt(v); };
    moved.points = [];
    mvSeries.forEach(function (r) {
      var lead = r.b.id === P.id;
      r.vals.forEach(function (v, i) {
        moved.points.push({ cx: mpx(i).toFixed(1), cy: mpy(v).toFixed(1), r: lead ? '4' : '3',
          style: 'fill: ' + (i === 11 ? '#FFFFFF' : r.b.color) + '; stroke: ' + (i === 11 ? r.b.color : '#FFFFFF') + '; stroke-width: ' + (i === 11 ? '2' : '1.5') + ';' });
      });
    });
    var pSer = mvSeries.filter(function (r) { return r.b.id === P.id; })[0];
    var pkI = 0, dpI = 0;
    for (var q = 0; q < 11; q++) { if (pSer.vals[q] > pSer.vals[pkI]) { pkI = q; } if (pSer.vals[q] < pSer.vals[dpI]) { dpI = q; } }
    var bigI = 1, bigD = 0;
    for (var q2 = 1; q2 < 11; q2++) { var dd = Math.abs(pSer.vals[q2] - pSer.vals[q2 - 1]); if (dd > bigD) { bigD = dd; bigI = q2; } }
    var bigUp = pSer.vals[bigI] >= pSer.vals[bigI - 1];
    function callout(i, label, tone, below) {
      return { label: label,
        style: 'position: absolute; left: ' + mpx(i).toFixed(1) + 'px; top: ' + (mpy(pSer.vals[i]) + (below ? 14 : -14)).toFixed(1) + 'px; transform: translate(-50%, ' + (below ? '0' : '-100%') + '); pointer-events: none; white-space: nowrap; height: 22px; padding: 0 8px; border-radius: 11px; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700; box-shadow: 0 2px 6px rgba(17, 24, 39, 0.12); ' + tone };
    }
    moved.notes = (s.hover && s.hover.c === 'moved') ? [] : [
      callout(pkI, '\u25B2 Peak ' + mvFmt(pSer.vals[pkI]) + ' \u00b7 ' + MONTHS[pkI], 'background: #E3F6EC; color: #0B6B3A; border: 1px solid #A8DDBF;', false),
      callout(dpI, '\u25BC Low ' + mvFmt(pSer.vals[dpI]) + ' \u00b7 ' + MONTHS[dpI], 'background: #FDEBE4; color: #A4361B; border: 1px solid #F3C2B0;', true)
    ];
    if (!(s.hover && s.hover.c === 'moved') && bigI !== pkI && bigI !== dpI) {
      var ch = ((pSer.vals[bigI] / (pSer.vals[bigI - 1] || 1)) - 1) * 100;
      moved.notes.push(callout(bigI, 'Biggest swing ' + (ch >= 0 ? '+' : '') + ch.toFixed(0) + '% \u00b7 ' + MONTHS[bigI], 'background: #FFFFFF; color: #374151; border: 1px solid #D5DAE3;', !bigUp));
    }
    moved.legendNote = 'Each dot is one month. Callouts mark ' + P.name + '\u2019s highest month, lowest month and biggest month-to-month swing. Hover any month for exact values and the change vs the month before.';
    var mvStep = (mx1 - mx0) / 11;
    var mvHv = (s.hover && s.hover.c === 'moved') ? s.hover : null;
    moved.hits = MONTHS.map(function (m, i) {
      return { x: (mpx(i) - mvStep / 2).toFixed(1), w: mvStep.toFixed(1),
        enter: function () { self.setState({ hover: { c: 'moved', i: i } }); },
        leave: function () { self.setState({ hover: null }); } };
    });
    moved.tip = NO_TIP;
    moved.guide = { show: false, style: 'display: none;' };
    moved.dots = [];
    if (mvHv) {
      var hi = mvHv.i;
      var rowsM = mvSeries.map(function (r) { return { b: r.b, v: r.vals[hi] }; }).sort(function (a, b) { return b.v - a.v; });
      var tot = rowsM.reduce(function (a, r) { return a + r.v; }, 0) || 1;
      moved.tip = tipBox(mpx(hi), 24, 1240, rowsM.map(function (r) {
        return tipRow(r.b.name, (mvm === 'er' ? pct(r.v) : fmt(r.v)) + (mvm === 'er' ? '' : '  \u00b7  ' + pct((r.v / tot) * 100)), r.b.color);
      }), MONTHS[hi] + (hi < 7 ? ' 2025' : ' 2026') + (hi === 11 ? ' (partial)' : ''), MV_LABEL[mvm] + (mvm === 'er' ? '' : ' \u00b7 share of month'), true);
      moved.guide = { show: true, style: 'position: absolute; left: ' + mpx(hi).toFixed(1) + 'px; top: 20px; height: 230px; width: 0; border-left: 1.5px dashed #9AA1AE; pointer-events: none;' };
      moved.dots = mvSeries.map(function (r) {
        return { style: 'position: absolute; left: ' + mpx(hi).toFixed(1) + 'px; top: ' + mpy(r.vals[hi]).toFixed(1) + 'px; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 5px; background: #FFFFFF; border: 2.5px solid ' + r.b.color + '; box-sizing: border-box; pointer-events: none;' };
      });
    }
    moved.yTicks.forEach(function (t) { t.ls = chartLabel(58, +t.ty - 4, 'end', 'font-size: 11.5px; color: #4B5563;'); });
    moved.xLabels.forEach(function (t) { t.ls = chartLabel(t.x, 270, 'middle', 'font-size: 11.5px; color: #374151;'); });
    var mvTabs = [['posts', 'Posts'], ['engagements', 'Engagements'], ['er', 'Eng. Rate'], ['influencers', 'Creators'], ['views', 'Views']].map(function (x) {
      return { label: x[1], style: seg(mvm === x[0]), select: function () { self.setState({ moveMetric: x[0] }); } };
    });

    // ---- 4. Content & creator mix (grouped brand bars + ER line)
    var MIXD = {
      tiers: { title: 'Creator tier mix', names: TIER_NAMES, subs: ['1k – 10k', '10k – 100k', '100k – 500k', '500k+'], mult: [1.42, 1.15, 0.88, 0.62], word: 'creator tier' },
      formats: { title: 'Post format mix', names: FORMAT_NAMES, subs: null, mult: [1.18, 0.72, 0.95, 1.30], word: 'format' },
      categories: { title: 'Category mix', names: CAT_NAMES, subs: null, mult: [1.0, 1.05, 0.95, 1.12, 0.88, 1.08, 1.15], word: 'category' }
    };
    function buildMix(mk) {
    useB(mk);
    var md = MIXD[mk];
    var mm = s.compMetric[mk] || 'posts';
    if (mm === 'er') { mm = 'posts'; }
    var mixBlocked = mm === 'views' && !single;
    var mMat = vis.map(function (b) {
      return md.names.map(function (x, bi) {
        var sh = b[mk][bi] / 100, base = self.total(b, mm);
        return mm === 'engagements' ? base * sh * md.mult[bi] : base * sh;
      });
    });
    var mErSeg = md.names.map(function (x, bi) {
      var num = 0, den = 0;
      vis.forEach(function (b, ri) { var w = b[mk][bi] * self.total(b, 'posts'); num += self.total(b, 'er') * md.mult[bi] * w; den += w; });
      return den ? num / den : 0;
    });
    var gx0 = 76, gx1 = 1090, gy0 = 24, gy1 = 248, nseg = md.names.length;
    var gslot = (gx1 - gx0) / nseg;
    var gbw = Math.min(26, (gslot * 0.72) / Math.max(1, vis.length));
    var gMax = 1;
    mMat.forEach(function (row) { row.forEach(function (v) { if (v > gMax) { gMax = v; } }); });
    gMax = niceScale(gMax * 1.02);
    var eMax = niceScale(Math.max.apply(null, mErSeg.concat([0.5])) * 1.15);
    var hv = (s.hover && s.hover.c === mk) ? s.hover : null;
    var mixBars = [];
    md.names.forEach(function (dim, bi) {
      var cx = gx0 + gslot * (bi + 0.5), span = gbw * vis.length + 2 * (vis.length - 1);
      vis.forEach(function (b, ri) {
        var v = mMat[ri][bi], h = Math.max(1.5, (v / gMax) * (gy1 - gy0));
        mixBars.push({
          x: (cx - span / 2 + ri * (gbw + 2)).toFixed(1), y: (gy1 - h).toFixed(1), w: gbw.toFixed(1), h: h.toFixed(1),
          tip: b.name + ' \u00b7 ' + dim + ': ' + fmt(v),
          style: 'fill: ' + b.color + '; cursor: pointer; transition: opacity 0.12s;' + (hv && hv.t === 'bar' && !(hv.ri === ri && hv.bi === bi) ? ' opacity: 0.35;' : ''),
          enter: function () { self.setState({ hover: { c: mk, t: 'bar', ri: ri, bi: bi } }); },
          leave: function () { self.setState({ hover: null }); },
          open: function () {
            if (mk === 'formats') { self.setState({ module: 'content', formatFilter: dim === 'Reels/Shorts' ? 'Reel' : dim, postDrill: { brand: b.id, from: md.title } }); return; }
            var drill = { brand: b.id, from: md.title };
            var next = { module: 'influencers', tierFilter: 'All', drill: drill };
            if (mk === 'tiers') { next.tierFilter = dim; }
            if (mk === 'categories') { drill.cat = dim; }
            self.setState(next);
          }
        });
      });
    });
    var mixLine0 = null;
    var mixLine = md.names.map(function (x, bi) { return { x: gx0 + gslot * (bi + 0.5), y: gy1 - (mErSeg[bi] / eMax) * (gy1 - gy0), v: mErSeg[bi] }; });
    var mix = {
      title: md.title, blocked: mixBlocked, hasBody: !mixBlocked,
      grid: [0, 1, 2, 3, 4].map(function (i) { return { y: (gy0 + i * ((gy1 - gy0) / 4)).toFixed(1) }; }),
      yTicks: [0, 1, 2, 3, 4].map(function (i) { return { ty: (gy0 + i * ((gy1 - gy0) / 4) + 4).toFixed(1), label: fmt(gMax * (1 - i / 4)) }; }),
      eTicks: [0, 1, 2, 3, 4].map(function (i) { return { ty: (gy0 + i * ((gy1 - gy0) / 4) + 4).toFixed(1), label: pct(eMax * (1 - i / 4)) }; }),
      bars: mixBars,
      linePath: mixLine.map(function (p, k) { return (k ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join(' '),
      dots: mixLine.map(function (p) { return { cx: p.x.toFixed(1), cy: p.y.toFixed(1), ly: (p.y - 12).toFixed(1), label: pct(p.v) }; }),
      xLabels: md.names.map(function (n, bi) { return { x: (gx0 + gslot * (bi + 0.5)).toFixed(1), name: n, sub: md.subs ? md.subs[bi] : '' }; }),
      axis: COMP_METRIC_LABELS[mm] || 'Posts',
      legend: vis.map(function (b) { return { name: b.name, style: 'width: 9px; height: 9px; border-radius: 5px; background: ' + b.color + ';' }; }),
      tabs: [['posts', 'Posts'], ['influencers', 'Creators'], ['engagements', 'Engagements'], ['views', 'Reel Views']].map(function (x) {
        return { label: x[1], style: seg(mm === x[0]), select: function () { var n = Object.assign({}, self.state.compMetric); n[mk] = x[0]; self.setState({ compMetric: n }); } };
      }),
      byTabs: [['tiers', 'Creator tier'], ['formats', 'Post format'], ['categories', 'Category']].map(function (x) {
        return { label: x[1], style: seg(mk === x[0]), select: function () { self.setState({ mixBy: x[0] }); } };
      }),
      hint: mk === 'formats' ? 'Click a bar to see its posts' : 'Click a bar to see its creators'
    };
    mix.hits = mixLine.map(function (p, bi) {
      return { cx: p.x.toFixed(1), cy: p.y.toFixed(1),
        enter: function () { self.setState({ hover: { c: mk, t: 'dot', bi: bi } }); },
        leave: function () { self.setState({ hover: null }); } };
    });
    mix.tip = NO_TIP;
    if (hv && hv.t === 'bar') {
      var hb = vis[hv.ri], hvv = mMat[hv.ri][hv.bi];
      var segTot = mMat.reduce(function (a, row) { return a + row[hv.bi]; }, 0) || 1;
      mix.tip = tipBox(gx0 + gslot * (hv.bi + 0.5) + ((hv.ri - (vis.length - 1) / 2) * (gbw + 2)), gy1 - (hvv / gMax) * (gy1 - gy0), 1160, [
        tipRow(COMP_METRIC_LABELS[mm] || 'Posts', fmt(hvv), hb.color),
        tipRow('Share of ' + md.names[hv.bi], pct((hvv / segTot) * 100)),
        tipRow('Share of brand\u2019s mix', hb[mk][hv.bi] + '%'),
        tipRow('Brand ER% here', pct(self.total(hb, 'er') * md.mult[hv.bi]))
      ], hb.name, md.names[hv.bi] + (md.subs ? ' \u00b7 ' + md.subs[hv.bi] : '') + ' \u00b7 click to open');
    } else if (hv && hv.t === 'dot') {
      var segT = mMat.reduce(function (a, row) { return a + row[hv.bi]; }, 0);
      var topRi = 0;
      mMat.forEach(function (row, ri) { if (row[hv.bi] > mMat[topRi][hv.bi]) { topRi = ri; } });
      mix.tip = tipBox(mixLine[hv.bi].x, mixLine[hv.bi].y, 1160, [
        tipRow('Avg ER%', pct(mErSeg[hv.bi]), '#13804A'),
        tipRow('Total ' + (COMP_METRIC_LABELS[mm] || 'Posts').toLowerCase(), fmt(segT)),
        tipRow('Top brand', vis[topRi].name, vis[topRi].color),
        tipRow(P.name + ' ER% here', pct(self.total(P, 'er') * md.mult[hv.bi]), P.color)
      ], md.names[hv.bi], (md.subs ? md.subs[hv.bi] + ' \u00b7 ' : '') + 'all brands shown');
    }
    mix.yTicks.forEach(function (t) { t.ls = chartLabel(64, +t.ty - 4, 'end', 'font-size: 11.5px; color: #4B5563;'); });
    mix.eTicks.forEach(function (t) { t.ls = chartLabel(1100, +t.ty - 4, 'start', 'font-size: 11.5px; color: #0B6B3A;'); });
    mix.dots.forEach(function (t) { t.ls = chartLabel(t.cx, +t.ly - 4, 'middle', 'font-size: 12.5px; font-weight: 700; color: #0B6B3A; background: rgba(255, 255, 255, 0.9); padding: 2px 4px; border-radius: 4px;'); });
    mix.xLabels.forEach(function (t) {
      t.ls = chartLabel(t.x, 268, 'middle', 'font-size: 13px; font-weight: 700; color: #111827;');
      t.ss = chartLabel(t.x, 286, 'middle', 'font-size: 11px; color: #6B7280;');
    });
    var pMixRow = P[mk];
    var pTop = 0;
    pMixRow.forEach(function (v, bi) { if (v > pMixRow[pTop]) { pTop = bi; } });
    var pErSeg = md.names.map(function (x, bi) { return self.total(P, 'er') * md.mult[bi]; });
    var pBestEr = 0;
    pErSeg.forEach(function (v, bi) { if (v > pErSeg[pBestEr]) { pBestEr = bi; } });
    var othAvgBest = vis.filter(function (b) { return b.id !== P.id; }).reduce(function (a, b) { return a + b[mk][pBestEr]; }, 0) / Math.max(1, vis.length - 1);
    var mixHead = pTop === pBestEr ? md.names[pTop] + ' leads ' + P.name + '’s posts (' + pMixRow[pTop] + '%) and also earns its best ER% (' + pct(pErSeg[pTop]) + ')'
      : md.names[pTop] + ' dominates ' + P.name + '’s posts (' + pMixRow[pTop] + '%) but its ER% (' + pct(pErSeg[pTop]) + ') trails ' + md.names[pBestEr] + ' (' + pct(pErSeg[pBestEr]) + ')';
    var mixRec = pTop === pBestEr ? 'Keep investing there, and test the next-best ' + md.word + ' to reduce dependence on one bet.'
      : 'Shift some ' + md.names[pTop] + ' volume to ' + md.names[pBestEr] + '. ' + P.name + ' puts ' + pMixRow[pBestEr] + '% there vs ' + Math.round(othAvgBest) + '% for the other brands' + (pMixRow[pBestEr] >= othAvgBest ? ', so push further.' : ', so there is room to catch up.');
    return { mix: mix, head: mixHead, rec: mixRec, md: md, mm: mm };
    }
    var MX = { tiers: buildMix('tiers'), formats: buildMix('formats'), categories: buildMix('categories') };

    self._nb = false;
    // ---- 5. Boosted vs non-boosted
    var bm = s.boostMetric;
    function boostVals(b) {
      var Pp = self.total(b, 'posts'), sh = BOOST[b.id] || 0.03;
      var vpp = self.total(b, 'views') / (Pp || 1), er = self.total(b, 'er');
      var pb = Pp * sh, pn = Pp - pb, vb = pb * vpp * 4.5, vn = pn * vpp;
      var eb = vb * (er / 100) * 0.6, en = vn * (er / 100);
      return { posts: [pb, pn], views: [vb, vn], engagements: [eb, en], er: [er * 0.6, er] };
    }
    var bRows = vis.map(function (b) {
      var v = boostVals(b), t = v[bm][0] + v[bm][1], sh = share(v[bm][0], t);
      return {
        short: b.short, name: b.name, isPrimary: b.id === P.id, markStyle: mark(b, 24),
        bLabel: p1(sh) + '% boosted (' + fmt(v[bm][0]) + ')', nLabel: fmt(v[bm][1]) + ' non-boosted',
        bTextStyle: 'font-weight: 700; color: #111827;',
        segStyle: 'height: 100%; background: ' + b.color + '; width: ' + Math.max(sh, 1).toFixed(2) + '%; border-right: 2px solid #FFFFFF;',
        restStyle: 'flex-grow: 1; height: 100%; background: ' + b.color + '33;',
        erb: pct(v.er[0]), ern: pct(v.er[1]),
        rowStyle: 'display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; align-items: center; padding: 8px 12px; border-radius: 10px; ' + (b.id === P.id ? 'background: #F3F5FF;' : '')
      };
    });
    var bInfo = vis.map(function (b) { var v = boostVals(b); return { b: b, ps: share(v.posts[0], v.posts[0] + v.posts[1]), vs: share(v.views[0], v.views[0] + v.views[1]), erb: v.er[0], ern: v.er[1] }; });
    var bTop = bInfo.slice().sort(function (a, c) { return c.vs - a.vs; })[0];
    var bMe = bInfo.filter(function (x) { return x.b.id === P.id; })[0];
    var bHead = bTop.b.name + ' boosts ' + p1(bTop.ps) + '% of posts for ' + p1(bTop.vs) + '% of its views; ' + P.name + ' boosts ' + p1(bMe.ps) + '% for ' + p1(bMe.vs) + '%';
    var bRec = 'Boosting buys reach, not engagement: ' + P.name + '’s boosted posts get ' + Math.round((1 - bMe.erb / bMe.ern) * 100) + '% lower ER% (' + pct(bMe.erb) + ' vs ' + pct(bMe.ern) + '). Boost only posts that already perform well organically.';
    var bTabs = [['posts', 'Posts'], ['views', 'Views'], ['engagements', 'Engagements']].map(function (x) {
      return { label: x[1], style: seg(bm === x[0]), select: function () { self.setState({ boostMetric: x[0] }); } };
    });

    useB('tags');
    // ---- 6. Hashtags (trending + most used)
    var tagStats = TAGS.map(function (t) {
      var by = {}, tot = MONTHS.map(function () { return 0; });
      vis.forEach(function (b) {
        var r = hashRand(t[0] + b.id), w = r < 0.18 ? 0 : 0.2 + r * 1.4;
        var mv = self.monthly(b, 'posts').map(function (x, m) { return Math.max(0, x * 0.045 * w * Math.max(0.15, 1 + t[1] * Math.pow(m / 11, 2))); });
        by[b.id] = mv.reduce(function (a, x) { return a + x; }, 0);
        mv.forEach(function (x, m) { tot[m] += x; });
      });
      var prev = tot.slice(0, 5).reduce(function (a, x) { return a + x; }, 0) / 5, cur = tot.slice(5, 10).reduce(function (a, x) { return a + x; }, 0) / 5;
      return { t: t[0], by: by, tot: tot, posts: tot.reduce(function (a, x) { return a + x; }, 0), growth: prev ? (cur / prev - 1) * 100 : 0, er: t[2] * SPONSOR_ER[s.sponsor] };
    });
    var trending = s.tagMode === 'trending';
    var tagList = tagStats.slice().sort(function (a, b) { return trending ? b.growth - a.growth : b.posts - a.posts; }).slice(0, 10);
    var tagMaxPosts = Math.max.apply(null, tagList.map(function (x) { return x.posts; }).concat([1]));
    var tagRows = tagList.map(function (x, i) {
      var g = x.growth;
      return {
        rank: String(i + 1), tag: x.t, posts: fmt(x.posts), er: pct(x.er), isTrending: trending, isMost: !trending,
        growth: (g >= 0 ? '▲ ' : '▼ ') + Math.abs(g).toFixed(0) + '%',
        growthStyle: 'justify-self: end; height: 22px; padding: 0 8px; border-radius: 11px; display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; ' + (g >= 0 ? 'background: #E3F6EC; color: #0B6B3A;' : 'background: #FDEBE4; color: #A4361B;'),
        pts: polyPts(x.tot.slice(0, 11), 110, 26),
        split: vis.map(function (b) { return { style: 'height: 100%; background: ' + b.color + '; width: ' + ((x.by[b.id] / tagMaxPosts) * 100).toFixed(2) + '%;' }; }),
        users: vis.filter(function (b) { return x.by[b.id] >= 0.5; }).map(function (b, k) {
          return { code: b.short, name: b.name,
            style: 'width: 28px; height: 28px; box-sizing: border-box; border-radius: 14px; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; letter-spacing: 0.02em; color: ' + inkOn(b.color) + '; background: ' + b.color + '; border: 2px solid #FFFFFF; box-shadow: 0 1px 3px rgba(17, 24, 39, 0.18);' + (k ? ' margin-left: -4px;' : '') + ' position: relative; z-index: ' + (10 - k) + ';' };
        }),
        usedLabel: (function () { var n = vis.filter(function (b) { return x.by[b.id] >= 0.5; }).length; return n === vis.length ? 'All ' + n + ' brands' : n + ' of ' + vis.length + ' brands'; })(),
        primaryMissing: !(x.by[P.id] >= 0.5),
        missingLabel: 'Not used by ' + P.name
      };
    });
    var fastest = tagStats.slice().sort(function (a, b) { return b.growth - a.growth; })[0];
    var mostUsed = tagStats.slice().sort(function (a, b) { return b.posts - a.posts; })[0];
    var pTagTot = tagStats.reduce(function (a, x) { return a + x.by[P.id]; }, 0) || 1;
    var oTagTot = tagStats.reduce(function (a, x) { return a + x.posts - x.by[P.id]; }, 0) || 1;
    var tagHead = trending ? fastest.t + ' is the fastest-rising hashtag (+' + Math.round(fastest.growth) + '%), and ' + p1(share(fastest.by[P.id], pTagTot)) + '% of ' + P.name + '’s tagged posts use it vs ' + p1(share(fastest.posts - fastest.by[P.id], oTagTot)) + '% for the other brands'
      : mostUsed.t + ' is the market’s most used hashtag (' + fmt(mostUsed.posts) + ' posts, ' + pct(mostUsed.er) + ' ER)';
    var tagRec = trending ? (share(fastest.by[P.id], pTagTot) < share(fastest.posts - fastest.by[P.id], oTagTot) ? 'Add it to more briefs while it is rising.' : P.name + ' is already ahead on it; keep it in briefs and look at the next riser, ' + tagStats.slice().sort(function (a, b) { return b.growth - a.growth; })[1].t + '.')
      : 'Check whether ' + P.name + '’s top tags match the market’s; tags with high ER% and lower volume are cheap wins.';
    var tagTabs = [['trending', 'Trending'], ['most', 'Most used']].map(function (x) {
      return { label: x[1], style: seg(s.tagMode === x[0]), select: function () { self.setState({ tagMode: x[0] }); } };
    });

    useB('shared');
    // ---- 7. Shared creators insight
    var focusB = vis.filter(function (b) { return b.id === s.focus; })[0] || vis[0];
    var ovList = vis.filter(function (b) { return b.id !== focusB.id; }).map(function (b) { return { b: b, n: (focusB.overlap && focusB.overlap[b.id]) || 0 }; }).sort(function (a, b) { return b.n - a.n; });
    var fW = self.pw(focusB);
    var shHead = ovList.length ? focusB.name + ' shares ' + fmt(Math.round(ovList[0].n * fW)) + ' creators with ' + ovList[0].b.name + ', ' + p1(share(ovList[0].n, focusB.influencers)) + '% of its ' + fmt(Math.round(focusB.influencers * fW)) : focusB.name + ' has no other brands to compare';
    var shRec = ovList.length ? 'Brief the top shared creators on exclusivity, or find similar creators ' + ovList[0].b.name + ' does not use yet.' : '';

    function learnBlock(key, what, tips) {
      var open = !!(s.learnOpen && s.learnOpen[key]);
      return {
        what: what, open: open, expanded: open ? 'true' : 'false',
        label: open ? 'Hide tips' : 'How to use this',
        tips: tips.map(function (t) { return { text: t }; }),
        toggle: function () {
          var next = Object.assign({}, self.state.learnOpen);
          next[key] = !next[key];
          self.setState({ learnOpen: next });
        }
      };
    }

    return {
      onDashboard: s.module === 'dashboard',
      onInfluencers: s.module === 'influencers',
      onContent: s.module === 'content',
      backToDashboard: function () { self.setState({ module: 'dashboard' }); },

      tierFilters: TIER_FILTERS.map(function (x) {
        return { label: x, style: seg(s.tierFilter === x), select: function () { self.setState({ tierFilter: x }); } };
      }),
      formatFilters: FORMAT_FILTERS.map(function (x) {
        return { label: x, style: seg(s.formatFilter === x), select: function () { self.setState({ formatFilter: x }); } };
      }),
      hasPostDrill: !!s.postDrill,
      noPosts: shownPosts.length === 0,
      postDrillSource: s.postDrill ? 'From ' + s.postDrill.from + ':' : '',
      clearPostDrill: function () { self.setState({ postDrill: null, formatFilter: 'All' }); },
      postDrillChips: (function () {
        var d = s.postDrill;
        if (!d) { return []; }
        var out = [];
        if (d.brand) { out.push({ kind: 'Brand', value: brandById(d.brand).name, removeLabel: 'Remove Brand filter', remove: function () { self.setState({ postDrill: null }); } }); }
        if (s.formatFilter !== 'All') { out.push({ kind: 'Format', value: s.formatFilter, removeLabel: 'Remove Format filter', remove: function () { self.setState({ formatFilter: 'All' }); } }); }
        return out;
      })(),
      hasDrill: !!s.drill,
      noCreators: shownCreators.length === 0,
      drillSource: s.drill ? 'From ' + s.drill.from + ':' : '',
      clearDrill: function () { self.setState({ drill: null, tierFilter: 'All' }); },
      drillChips: (function () {
        var d = s.drill;
        if (!d) { return []; }
        var out = [];
        function drop(key) {
          return function () {
            var nd = Object.assign({}, self.state.drill);
            delete nd[key];
            self.setState({ drill: (nd.brand || nd.format || nd.cat) ? nd : null });
          };
        }
        if (d.brand) { out.push({ kind: 'Brand', value: brandById(d.brand).name, key: 'brand' }); }
        if (d.format) { out.push({ kind: 'Format', value: d.format, key: 'format' }); }
        if (d.cat) { out.push({ kind: 'Category', value: d.cat, key: 'cat' }); }
        if (s.tierFilter !== 'All') {
          out.push({ kind: 'Tier', value: s.tierFilter, key: '_tier' });
        }
        return out.map(function (x) {
          return {
            kind: x.kind, value: x.value, removeLabel: 'Remove ' + x.kind + ' filter',
            remove: x.key === '_tier' ? function () { self.setState({ tierFilter: 'All' }); } : drop(x.key)
          };
        });
      })(),
      creatorNote: shownCreators.length + ' of ' + CREATORS.length + ' creators \u00b7 ' + platformName + ' \u00b7 ' + vis.length + ' brands shown',
      postNote: shownPosts.length + ' of ' + POSTS.length + ' posts \u00b7 ' + platformName + ' \u00b7 ' + vis.length + ' brands shown',

      creators: shownCreators.map(function (c, i) {
        var b = brandById(c.brand);
        var tone = TIER_TONE[c.tier];
        return {
          handle: c.handle, name: c.name, initials: c.initials, tier: c.tier, verified: c.verified,
          isInstagram: c.platform === 'ig',
          isYouTube: c.platform === 'yt',
          tierStyle: 'height: 22px; padding: 0 9px; border-radius: 11px; display: inline-flex; align-items: center; font-size: 11px; font-weight: 700; background: ' + tone[0] + '; color: ' + tone[1] + ';',
          avatarStyle: 'width: 76px; height: 76px; border-radius: 38px; border: 2px solid ' + b.color + '; background-image: url(' + CIM_AVATARS[c.face % CIM_AVATARS.length] + '); background-size: cover; background-position: center;',
          stats: [
            { label: 'Posts', value: c.posts + ' posts', valueStyle: 'align-self: flex-start; height: 22px; padding: 0 8px; border-radius: 6px; border: 1px solid #C8CFF2; background: #ECEEFB; display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; color: #15247F;' },
            { label: 'Followers', value: fmt(c.followers), valueStyle: 'font-size: 15px; font-weight: 700; letter-spacing: -0.02em; color: #111827;' },
            { label: 'Avg. views', value: fmt(c.avgViews), valueStyle: 'font-size: 15px; font-weight: 700; letter-spacing: -0.02em; color: #111827;' },
            { label: 'Avg. eng.', value: fmt(c.avgEng), valueStyle: 'font-size: 15px; font-weight: 700; letter-spacing: -0.02em; color: #111827;' },
            { label: 'ER% by views', value: pct(c.er), valueStyle: 'font-size: 15px; font-weight: 700; letter-spacing: -0.02em; color: #111827;' },
            { label: 'Works with', value: b.name, valueStyle: 'font-size: 12.5px; font-weight: 600; color: ' + b.color + ';' }
          ]
        };
      }),

      posts: shownPosts.map(function (p, i) {
        var c = CREATORS[p.c];
        var b = brandById(p.brand);
        var tone = TIER_TONE[c.tier];
        return {
          handle: c.handle, name: c.name, initials: c.initials, tier: c.tier,
          caption: p.caption, date: p.date, format: p.format,
          isInstagram: c.platform === 'ig',
          isYouTube: c.platform === 'yt',
          brand: b.name,
          avatarStyle: 'width: 34px; height: 34px; flex-shrink: 0; border-radius: 17px; border: 1.5px solid ' + b.color + '; background-image: url(' + CIM_AVATARS[CREATORS[p.c].face % CIM_AVATARS.length] + '); background-size: cover; background-position: center;',
          tierStyle: 'height: 18px; padding: 0 7px; border-radius: 9px; display: inline-flex; align-items: center; font-size: 9.5px; font-weight: 700; flex-shrink: 0; background: ' + tone[0] + '; color: ' + tone[1] + ';',
          mediaStyle: 'position: relative; height: 210px; background-image: url(' + CIM_THUMBS[(i * 3) % CIM_THUMBS.length] + '); background-size: cover; background-position: center; border-top: 1px solid #EEF1F6; border-bottom: 1px solid #EEF1F6; display: flex; align-items: center; justify-content: center;',
          glyphStyle: 'width: 52px; height: 52px; border-radius: 26px; background: #FFFFFFE6; color: #111827; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(17, 24, 39, 0.28);',
          isVideo: p.format === 'Reel' || p.format === 'Videos',
          duration: p.format === 'Videos' ? '8:42' : '0:34',
          formatBadgeStyle: 'position: absolute; left: 10px; top: 10px; height: 22px; padding: 0 9px; border-radius: 6px; background: #543FBE; color: #FFFFFF; display: inline-flex; align-items: center; font-size: 10.5px; font-weight: 700;',
          brandChipStyle: 'height: 22px; padding: 0 9px; border-radius: 6px; background: #111827CC; color: #FFFFFF; display: inline-flex; align-items: center; font-size: 10.5px; font-weight: 600;',
          metrics: [
            { label: 'Likes', value: fmt(p.likes) }, { label: 'Comments', value: fmt(p.comments) },
            { label: 'Views', value: fmt(p.views) }, { label: 'Shares', value: fmt(p.shares) },
            { label: 'Saves', value: fmt(p.saves) }, { label: 'ER%', value: pct(p.er) }
          ]
        };
      }),
      moduleTabs: [
        { id: 'dashboard', label: 'Dashboard' }, { id: 'influencers', label: 'Influencers' }, { id: 'content', label: 'Content' }
      ].map(function (x) {
        var on = s.module === x.id;
        return {
          label: x.label,
          current: on ? 'page' : 'false',
          style: 'height: 40px; padding: 0 12px; border: none; background: transparent; font-family: inherit; font-size: 13.5px; cursor: pointer; display: flex; align-items: center; border-bottom: 2px solid ' +
            (on ? '#1F36C7' : 'transparent') + '; color: ' + (on ? '#15247F' : '#6B7280') + '; font-weight: ' + (on ? '600' : '400') + ';',
          select: function () { self.setState({ module: x.id }); }
        };
      }),
      percentChecked: s.percent ? 'true' : 'false',
      togglePercent: function () { self.setState({ percent: !self.state.percent }); },
      switchTrackStyle: 'width: 38px; height: 21px; border: none; border-radius: 11px; padding: 0; cursor: pointer; display: flex; align-items: center; background: ' + (s.percent ? '#1F36C7' : '#D6DBE5') + ';',
      switchKnobStyle: 'width: 17px; height: 17px; border-radius: 9px; background: #FFFFFF; box-shadow: 0 1px 2px rgba(17,24,39,0.25); margin-left: ' + (s.percent ? '19px' : '2px') + ';',

      brandChips: BRANDS.map(function (b) {
        var off = !!s.hidden[b.id];
        return {
          short: b.short, name: b.name, pressed: off ? 'false' : 'true',
          shown: !off, hidden: off,
          title: off ? 'Show ' + b.name : 'Hide ' + b.name,
          chipStyle: 'height: 34px; box-sizing: border-box; padding: 0 8px 0 4px; border-radius: 9px; font-family: inherit; font-size: 12.5px; font-weight: 600; display: flex; align-items: center; gap: 7px; cursor: pointer; flex-shrink: 0; white-space: nowrap; background: #FFFFFF; ' +
            (off ? 'border: 2px dashed #D6DBE5; color: #9AA1AE;' : 'border: 2px solid ' + b.color + '; color: #1F2937;'),
          dotStyle: 'width: 24px; height: 24px; flex-shrink: 0; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 9.5px; font-weight: 700; ' +
            (off ? 'background: #F4F6FA; color: #9AA1AE;' : 'background: ' + b.color + '1A; color: #111827;'),
          toggle: function () {
            var h = Object.assign({}, self.state.hidden);
            if (h[b.id]) { delete h[b.id]; } else if (self.visible().length > 1) { h[b.id] = true; }
            var next = { hidden: h };
            if (h[b.id] && self.state.focus === b.id) {
              var left = BRANDS.filter(function (x) { return !h[x.id]; });
              next.focus = left.length ? left[0].id : self.state.focus;
            }
            self.setState(next);
          }
        };
      }),
      platformTabs: [{ id: 'all', name: 'All' }].concat(PLATFORMS).map(function (p) {
        return { label: p.name, style: seg(s.platform === p.id), select: function () { self.setState({ platform: p.id }); } };
      }),
      selectInstagram: function () { self.setState({ platform: 'ig' }); },
      canAddBrand: BRANDS.length < 5,
      scopeLabel: platformName + ' \u00b7 ' + SPONSOR_LABELS[s.sponsor] + ' \u00b7 12 months to May 2026',

      leadShare: pct(pShare),
      leadRank: ordinal(pRank) + ' of ' + vis.length,
      leadRankStyle: 'height: 24px; padding: 0 9px; border-radius: 6px; background: ' + primary.color + '1A; border: 1px solid ' + primary.color + '; font-size: 12px; font-weight: 700; color: #111827; display: inline-flex; align-items: center;',
      leadSentence: primary.name + ' accounts for ' + pct(pShare) + ' of all ' + standLabels[standKey] +
        ' across the brands shown' + (runnerUp ? ', against ' + pct((runnerUp.v / standSum) * 100) + ' for ' + runnerUp.b.name + '.' : '.'),
      standDims: [
        { id: 'posts', label: 'Posts' }, { id: 'engagements', label: 'Engagements' },
        { id: 'influencers', label: 'Creators' }, { id: 'views', label: 'Views' }
      ].map(function (d) {
        return {
          label: d.label, title: d.label,
          style: seg(s.stand === d.id),
          select: function () { self.setState({ stand: d.id }); }
        };
      }),
      standScope: SPONSOR_LABELS[s.sponsor],
      standTitle: 'Share of ' + standLabels[standKey],
      standUnit: { posts: 'Posts', engagements: 'Engagements', influencers: 'Creators', views: 'Views' }[standKey],
      shareOfLabel: 'of all ' + standLabels[standKey],
      primaryName: primary.name,
      primaryShort: primary.short,
      heroMarkStyle: 'width: 30px; height: 30px; flex-shrink: 0; border-radius: 8px; background: #FFFFFF; border: 2px solid ' + primary.color + '; display: flex; align-items: center; justify-content: center; font-size: 10.5px; font-weight: 700; color: #111827;',
      rankShort: ordinal(pRank),
      rankOf: 'of ' + vis.length + ' brands',
      donutLabel: primary.name + ' holds ' + pct(pShare) + ' share, ranked ' + ordinal(pRank) + ' of ' + vis.length,
      donut: (function () {
        var C = 2 * Math.PI * 52, off = 0, gapPx = ordered.length > 1 ? 3 : 0;
        return ordered.map(function (r) {
          var len = (r.v / standSum) * C;
          var me = r.b.id === primary.id;
          var seg = { style: 'fill: none; stroke: #FFFFFF; stroke-opacity: ' + (me ? '1' : '0.30') + '; stroke-width: 13; stroke-dasharray: ' + Math.max(0, len - gapPx).toFixed(2) + ' ' + C.toFixed(2) + '; stroke-dashoffset: ' + (-off).toFixed(2) + ';' };
          off += len;
          return seg;
        });
      })(),
      gapLabel: (function () {
        var leader = ordered[0];
        if (!runnerUp) { return 'Only brand shown'; }
        if (leader.b.id === primary.id) { return '+' + pct(((leader.v - runnerUp.v) / standSum) * 100).replace('%', ' pts') + ' ahead of ' + runnerUp.b.name; }
        return pct(((leader.v - standVals[pIdx]) / standSum) * 100).replace('%', ' pts') + ' behind ' + leader.b.name;
      })(),
      gapStyle: 'margin-top: 6px; align-self: flex-start; max-width: 100%; height: 24px; box-sizing: border-box; padding: 0 9px; border-radius: 12px; display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; ' +
        (pRank === 1 ? 'background: #DDF5E8; color: #0B6B3A;' : 'background: #FFE9D6; color: #8A3B00;'),
      board: ordered.map(function (r, i) {
        var me = r.b.id === primary.id;
        var top = ordered[0].v || 1;
        return {
          rank: String(i + 1), short: r.b.short, name: r.b.name, isPrimary: me,
          markStyle: mark(r.b, 26),
          rankStyle: 'font-size: 13px; font-weight: 700; color: ' + (me ? '#1F36C7' : '#6B7280') + ';',
          rowStyle: 'display: grid; grid-template-columns: 30px 200px minmax(0, 1fr) 84px 60px; align-items: center; gap: 14px; padding: 8px 13px; border-radius: 11px; ' +
            (me ? 'background: #F3F5FF; border: 1px solid #D5DBF7;' : 'background: #FFFFFF; border: 1px solid #EEF1F6;'),
          barStyle: 'display: block; height: 100%; border-radius: 5px; background: ' + r.b.color + '; width: ' + Math.max(1.5, (r.v / top) * 100).toFixed(1) + '%;',
          value: fmt(r.v),
          share: pct((r.v / standSum) * 100)
        };
      }),
      standNote: (standKey === 'views' && !single)
        ? 'Instagram reel views and YouTube video views are counted differently; this combines them.'
        : '',
      showStandNote: standKey === 'views' && !single,
      spine: ordered.map(function (r) {
        var share = (r.v / standSum) * 100;
        return {
          inner: share >= 8 ? r.b.short + '  ' + pct(share) : '',
          style: 'display: flex; align-items: center; justify-content: center; height: 100%; background: ' + r.b.color + '; color: #FFFFFF; font-size: 12px; font-weight: 700; letter-spacing: 0.02em; width: ' + share.toFixed(2) + '%;'
        };
      }),
      standRows: vis.map(function (b, i) {
        return {
          short: b.short, name: b.name, markStyle: mark(b, 22),
          cardStyle: 'padding: 11px 12px; border-radius: 10px; display: flex; flex-direction: column; gap: 8px; border: 1px solid ' + (b.primary ? '#C8CFF2' : '#E5E7EB') + '; background: ' + (b.primary ? '#FAFBFF' : '#FFFFFF') + ';',
          value: s.percent ? pct((standVals[i] / standSum) * 100) : fmt(standVals[i])
        };
      }),

      metricTabs: [
        { id: 'posts', label: 'Posts' }, { id: 'engagements', label: 'Engagements' },
        { id: 'influencers', label: 'Creators' }, { id: 'views', label: 'Views' }
      ].map(function (m) {
        return { label: m.label, style: seg(s.metric === m.id), select: function () { self.setState({ metric: m.id }); } };
      }),
      blocked: metricBlocked,
      notBlocked: !metricBlocked,
      line: line,
      yAxisTitle: (METRIC_TITLES[chartMetric] || 'Posts') + (chartMetric === 'er' ? ' (%)' : ''),
      xAxisTitle: 'Month \u00b7 ' + (single ? platformName : 'all platforms'),
      legend: vis.map(function (b) {
        var v = self.total(b, chartMetric);
        return {
          name: b.name,
          value: chartMetric === 'er' ? pct(v) : fmt(v),
          markStyle: 'width: 16px; height: 4px; border-radius: 2px; flex-shrink: 0; background: ' + b.color + ';'
        };
      }),

      boostSw: (function () {
        var out = {};
        Object.keys(BI).forEach(function (k) {
          var on = BI[k];
          out[k] = {
            checked: on ? 'true' : 'false',
            label: on ? 'Incl. boosted' : 'Excl. boosted',
            toggle: function () { var n = Object.assign({}, self.state.boostIncl || {}); n[k] = !BI[k]; self.setState({ boostIncl: n }); },
            trackStyle: 'width: 34px; height: 20px; border: none; border-radius: 10px; padding: 0; cursor: pointer; display: flex; align-items: center; flex-shrink: 0; background: ' + (on ? '#1F36C7' : '#C9CFDA') + ';',
            knobStyle: 'width: 16px; height: 16px; border-radius: 8px; background: #FFFFFF; box-shadow: 0 1px 2px rgba(17, 24, 39, 0.3); margin-left: ' + (on ? '16px' : '2px') + ';'
          };
        });
        return out;
      })(),
      scoreCards: scoreCards,
      insScore: insight('score', scHead, scRec,
        'One score per brand out of 100: an equal blend of share of posts, share of views, share of engagements and ER%, each scaled so the best brand shown is 100.',
        ['The score shows overall competitive strength in one number; the four bars show what drives it.',
         'The highlighted input is your weakest one compared with the best brand. Improving it lifts the score most.',
         'Click a card to open that brand’s creators.']),
      wTabs: wTabs, wStrip: wStrip, wCards: wCards, wTitle: 'Share of ' + WM_LABEL[wm] + ' across the brands shown',
      insWys: insight('wys', wHead, wRec,
        'Each brand’s share of ' + WM_LABEL[wm] + ' across the brands shown. The strip adds up to 100%; each card shows the share, the raw number, the change between the two halves of the period and the monthly share trend.',
        ['Share tells you how much of the conversation each brand owns, regardless of how big the category is.',
         '▲▼ shows whether a brand is gaining or losing share. A small brand gaining fast is one to watch.',
         'Switch the tabs to compare posts, engagements, creators or views, and click a brand to see its creators.']),
      moved: moved, mvTabs: mvTabs, mvAxis: (METRIC_TITLES[mvm] || 'Posts') + (mvm === 'er' ? ' (%)' : ''), mvTitle: (METRIC_TITLES[mvm] || 'Posts') + ' by month',
      insMoved: insight('moved', mvHead, mvRec,
        'Month-by-month ' + MV_LABEL[mvm] + ' for every brand shown over the last 12 months. The last month is partial.',
        ['Look for lines that cross: that is where one brand overtook another.',
         'A steady climb is a sustained push; a single spike is usually a launch or campaign.',
         'Compare the shape of your line with the leader’s to see whether a gap is opening or closing.']),
      mixT: MX.tiers.mix,
      insMixT: insight('mixT', MX.tiers.head, MX.tiers.rec,
        'Bars show each brand\u2019s ' + (COMP_METRIC_LABELS[MX.tiers.mm] || 'Posts').toLowerCase() + ' in every ' + MX.tiers.md.word + '. The green line (right axis) is the average ER% of the brands shown in that ' + MX.tiers.md.word + ', weighted by posts.',
        ['Tall bars under a low point of the green line mean heavy investment where audiences engage less.',
         'A high point of the line over short bars is an opportunity: audiences respond well but brands post little there.',
         MX.tiers.mix.hint + '.']),
      mixF: MX.formats.mix,
      insMixF: insight('mixF', MX.formats.head, MX.formats.rec,
        'Bars show each brand\u2019s ' + (COMP_METRIC_LABELS[MX.formats.mm] || 'Posts').toLowerCase() + ' in every ' + MX.formats.md.word + '. The green line (right axis) is the average ER% of the brands shown in that ' + MX.formats.md.word + ', weighted by posts.',
        ['Tall bars under a low point of the green line mean heavy investment where audiences engage less.',
         'A high point of the line over short bars is an opportunity: audiences respond well but brands post little there.',
         MX.formats.mix.hint + '.']),
      mixC: MX.categories.mix,
      insMixC: insight('mixC', MX.categories.head, MX.categories.rec,
        'Bars show each brand\u2019s ' + (COMP_METRIC_LABELS[MX.categories.mm] || 'Posts').toLowerCase() + ' in every ' + MX.categories.md.word + '. The green line (right axis) is the average ER% of the brands shown in that ' + MX.categories.md.word + ', weighted by posts.',
        ['Tall bars under a low point of the green line mean heavy investment where audiences engage less.',
         'A high point of the line over short bars is an opportunity: audiences respond well but brands post little there.',
         MX.categories.mix.hint + '.']),
      bRows: bRows, bTabs: bTabs, bShareHead: 'Share of ' + bm,
      insBoost: insight('boost', bHead, bRec,
        'For each brand, the share of ' + bm + ' that comes from boosted posts (posts promoted with paid amplification), and the ER% of boosted vs non-boosted posts.',
        ['A small boosted share that brings a large share of views means paid reach is doing heavy lifting.',
         'If boosted ER% is far below non-boosted, the paid reach is not converting into engagement.',
         'Use this to decide which posts deserve a boost: the ones that already perform organically.']),
      tagRows: tagRows, tagTabs: tagTabs, tagTrending: trending, tagMost: !trending,
      tagColHead: trending ? 'Trend' : 'Posts by brand',
      insTags: insight('tags', tagHead, tagRec,
        trending ? 'The hashtags creators used across the brands shown, ranked by how fast they are rising (second half of the period vs the first).' : 'The hashtags creators used most across the brands shown; each bar is split by brand.',
        ['Rising tags show where the conversation is heading; get in early while they are still growing.',
         'Compare ER% across tags: a high-ER tag with modest volume is an easy win for briefs.',
         'The brand circles show who already uses each tag; an amber note flags tags your primary brand has not used yet.']),
      insShared: insight('shared', shHead, shRec,
        'How many creators each brand shares with the brand picked in “Seen from”, and how many work only with that brand.',
        ['High overlap means the same creators speak for several brands, which can dilute your message.',
         'Exclusive creators set you apart. Protect those relationships.',
         'Overlap with a rival also shows creators already proven in your category who could be approached next.']),
      kpis: kpis,
      race: race,
      raceTitle: isRateSel ? 'Engagement rate & momentum' : 'Share of ' + raceMetricLabel + ' & momentum',
      raceShareHead: isRateSel ? '' : 'Share',
      hmHead: hmHead,
      hmRows: hmRows,
      hmHeadStyle: 'display: grid; ' + hmCols + ' gap: 6px; align-items: end; padding-bottom: 6px;',
      hmInsight: hmInsight,
      hmClickHint: hmKey === 'formats' ? 'Click a cell to see its posts' : 'Click a cell to see its creators',
      learnRace: learnBlock('race', isRateSel
        ? 'Each brand’s average engagement rate, ranked, with its 12-month trend and the change over the last three months.'
        : 'Each brand’s share of all ' + raceMetricLabel + ' across the brands shown, ranked, with its 12-month trend and the change over the last three months.', [
        'The bar shows how far each brand is from the leader. The share tells you how much of the conversation each brand owns.',
        'Momentum compares the last three months with the three before. A smaller brand with strong momentum is one to watch.',
        'Pick a different tile above to rank by posts, engagements, creators or ER%, and use Content at the top to separate sponsored from organic.'
      ]),
      learnHeat: learnBlock('heat', 'Each row is a brand and each cell is the share of that brand’s posts in a ' + ({ tiers: 'creator tier', formats: 'post format', categories: 'category' })[hmKey] + '. Darker cells mean more focus. The chip above each column is the average ER for that column, and the gold outline marks the best one.', [
        'Read across a row to see a brand’s strategy at a glance; read down a column to see who owns that space.',
        'A pale cell in a column with a high ER chip is an opportunity: audiences respond well there but the brand is under-invested.',
        'Click any cell to open the creators or posts behind it.'
      ]),
      sponsorValue: s.sponsor,
      onSponsor: function (e) { self.setState({ sponsor: e.target.value }); },
      trendTitle: (METRIC_TITLES[chartMetric] || 'Posts') + ' by month',
      rankRows: ordered.map(function (r, i) {
        var me = r.b.id === primary.id;
        var top = ordered[0].v || 1;
        return {
          rank: String(i + 1), name: r.b.name, isPrimary: me,
          value: fmt(r.v), share: pct((r.v / standSum) * 100),
          rowStyle: 'display: flex; flex-direction: column; gap: 5px; padding: 8px 10px; border-radius: 10px; ' + (me ? 'background: #F3F5FF; border: 1px solid #D5DBF7;' : 'border: 1px solid transparent;'),
          rankStyle: 'width: 18px; flex-shrink: 0; font-size: 12px; font-weight: 700; color: ' + (me ? '#1F36C7' : '#6B7280') + ';',
          lineStyle: 'width: 14px; height: 4px; flex-shrink: 0; border-radius: 2px; background: ' + r.b.color + ';',
          barStyle: 'display: block; height: 100%; border-radius: 3px; background: ' + r.b.color + '; width: ' + Math.max(2, (r.v / top) * 100).toFixed(1) + '%;'
        };
      }),
      mixByTabs: [
        { id: 'tiers', label: 'Creator tier' }, { id: 'formats', label: 'Post format' }, { id: 'categories', label: 'Category' }
      ].map(function (x) {
        var on = s.mixBy === x.id;
        return {
          label: x.label, pressed: on ? 'true' : 'false',
          select: function () { self.setState({ mixBy: x.id }); },
          style: seg(on).replace('height: 28px;', 'height: 30px;').replace('padding: 0 11px;', 'padding: 0 14px;').replace('font-size: 12px;', 'font-size: 12.5px;')
        };
      }),
      mixSections: compSections.filter(function (c) { return c.id === s.mixBy; }),
      mixMetricTabs: (compSections.filter(function (c) { return c.id === s.mixBy; })[0] || compSections[0]).tabs,
      mixClickHint: s.mixBy === 'formats' ? 'Click a bar to see its posts' : 'Click a bar to see its creators',
      learnPerf: learnBlock('perf', standKey === 'views' && !single
        ? 'Each brand’s share of views across the brands shown, and how views moved month by month. Instagram and YouTube views are counted differently and are combined here.'
        : 'Each brand’s share of ' + standLabels[standKey] + ' across the brands shown, the ranking that share gives, and how it moved month by month.', [
        'Your share and rank tell you how visible your brand is compared with the set. The gap chip shows how far you are from the next position.',
        'A rising line with a flat share means the whole category is growing. A rising share means you are winning attention from rivals.',
        'Switch Content at the top to Sponsored or Organic to see whether paid activity or organic buzz is driving the difference.'
      ]),
      learnMix: learnBlock('mix', ({
        tiers: 'Stacked bars show each brand’s volume with Nano, Micro, Macro and Mega creators; the green line is the average ER% for that tier.',
        formats: 'Stacked bars show each brand’s volume in reels, static posts, carousels and videos; the green line is the average ER% for that format.',
        categories: 'Stacked bars show each brand’s volume by topic; the green line is the average ER% for that topic.'
      })[s.mixBy], ({
        tiers: [
          'Nano and Micro creators usually bring higher engagement rates and more voices; Macro and Mega bring reach.',
          'Compare your mix with the leader’s to spot a creator tier you are under-using.',
          'Where the green line peaks over a short bar, audiences respond well but few brands invest there. Click any bar segment to open those creators.'
        ],
        formats: [
          'A format with a high engagement rate but a low post count is an opportunity to post more of it.',
          'A tall bar with a dipping green line means brands are over-investing in a format audiences engage with less.',
          'Click any bar to see the posts behind it.'
        ],
        categories: [
          'Topics where rivals post a lot and you do not are gaps worth testing.',
          'Compare bar height with the green line: high volume with low ER% points to a crowded topic.',
          'Click any bar to open the creators who post about that topic.'
        ]
      })[s.mixBy]),
      learnShared: learnBlock('shared', 'How many creators each brand shares with the brand picked in “Seen from”, and how many work only with that brand.', [
        'High overlap means the same creators speak for several brands, which can dilute your message.',
        'Exclusive creators set you apart. Protect those relationships.',
        'Overlap with a rival also shows creators already proven in your category who could be approached next.'
      ]),
      compSections: compSections,


      focusOptions: vis.map(function (b) {
        var on = b.id === focus.id;
        return {
          short: b.short, name: b.name,
          style: 'height: 28px; min-width: 34px; padding: 0 8px; border-radius: 7px; font-family: inherit; font-size: 11px; font-weight: 700; cursor: pointer; ' +
            (on ? 'background: ' + b.color + '26; border: 2px solid ' + b.color + '; color: #111827;' : 'background: #FFFFFF; border: 1px solid #E5E7EB; color: #6B7280;'),
          select: function () { self.setState({ focus: b.id }); }
        };
      }),
      bubbles: [{
        short: focus.short,
        value: fmt(Math.round(focus.influencers * self.pw(focus))),
        style: 'position: absolute; left: 50%; top: 50%; width: 156px; height: 156px; margin: -78px 0 0 -78px; border-radius: 50%; background: ' + focus.color + '2E; border: 2px solid ' + focus.color + '; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; z-index: 2;',
        labelStyle: 'font-size: 13px; font-weight: 700; color: #111827;',
        valueStyle: 'font-size: 11px; color: #4B5563;'
      }].concat(others.map(function (b, i) {
        var ratio = ovVals[i] / ovMax;
        var size = 64 + ratio * 46;
        var dist = 132 - ratio * 20;
        var ang = (-90 + i * (360 / Math.max(1, others.length))) * Math.PI / 180;
        return {
          short: b.short,
          value: fmt(Math.round(ovVals[i] * self.pw(focus))),
          style: 'position: absolute; left: 50%; top: 50%; width: ' + size.toFixed(0) + 'px; height: ' + size.toFixed(0) + 'px; margin: ' +
            (Math.sin(ang) * dist - size / 2).toFixed(0) + 'px 0 0 ' + (Math.cos(ang) * dist - size / 2).toFixed(0) +
            'px; border-radius: 50%; background: ' + b.color + '26; border: 1.5px solid ' + b.color + '; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;',
          labelStyle: 'font-size: 11.5px; font-weight: 700; color: #111827;',
          valueStyle: 'font-size: 10.5px; color: #4B5563;'
        };
      })),
      focusName: focus.name,
      focusTotal: fmt(Math.round(focus.influencers * self.pw(focus))) + ' creators',
      focusUnique: fmt(Math.round(focus.unique * self.pw(focus))),
      overlapRows: others.map(function (b, i) {
        return {
          short: b.short, name: b.name, markStyle: mark(b, 20),
          value: fmt(Math.round(ovVals[i] * self.pw(focus))),
          barStyle: 'display: block; height: 100%; border-radius: 3px; background: ' + b.color + '; width: ' + ((ovVals[i] / ovMax) * 100).toFixed(1) + '%;'
        };
      })
    };
  }
}


export default Component;
