import { initialState as homeState, view as homeView, bind as homeBind } from './pages/home.js';
import { initialState as populationState, view as populationView, bind as populationBind } from './pages/population.js';
import { initialState as economyState, view as economyView, bind as economyBind } from './pages/economy.js';
import { initialState as labourState, view as labourView, bind as labourBind } from './pages/labour.js';
import { initialState as educationState, view as educationView, bind as educationBind } from './pages/education.js';
import { initialState as healthState, view as healthView, bind as healthBind } from './pages/health.js';
import { initialState as provincesState, view as provincesView, bind as provincesBind } from './pages/provinces.js';
import { PROVINCES } from '../data/provinces.js';

const ROUTES = {
  '': { title: 'NusaStat — Indonesia dalam Angka', module: { initialState: homeState, view: homeView, bind: homeBind } },
  penduduk: { title: 'Penduduk — NusaStat', module: { initialState: populationState, view: populationView, bind: populationBind } },
  ekonomi: { title: 'Ekonomi — NusaStat', module: { initialState: economyState, view: economyView, bind: economyBind } },
  ketenagakerjaan: { title: 'Ketenagakerjaan — NusaStat', module: { initialState: labourState, view: labourView, bind: labourBind } },
  pendidikan: { title: 'Pendidikan — NusaStat', module: { initialState: educationState, view: educationView, bind: educationBind } },
  kesehatan: { title: 'Kesehatan — NusaStat', module: { initialState: healthState, view: healthView, bind: healthBind } },
  provinsi: { title: 'Provinsi — NusaStat', module: { initialState: provincesState, view: provincesView, bind: provincesBind } },
};

const mount = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('#nav a'));
const stateCache = new Map();

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const route = pathPart.replace(/\/+$/, '');
  const params = new URLSearchParams(queryPart || '');
  return { route: ROUTES[route] ? route : '', params };
}

function applyParams(route, params, state) {
  if (route === 'provinsi') {
    const prov = params.get('prov');
    if (prov && PROVINCES.some((row) => row.name === prov)) state.province = prov;
    const metric = params.get('metric');
    if (metric) state.metric = metric;
  }
}

function setActiveNav(route) {
  for (const link of navLinks) {
    const target = link.getAttribute('data-route') || '';
    if (target === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function render({ resetScroll = true } = {}) {
  window.__shotReady = false;
  const { route, params } = parseRoute();
  const entry = ROUTES[route];
  if (!stateCache.has(route)) stateCache.set(route, entry.module.initialState());
  const state = stateCache.get(route);
  applyParams(route, params, state);

  document.title = entry.title;
  setActiveNav(route);
  mount.innerHTML = entry.module.view(state);
  window.__route = route || 'beranda';

  const refresh = () => {
    window.__shotReady = false;
    mount.innerHTML = entry.module.view(state);
    entry.module.bind(mount, state, refresh);
    window.__shotReady = true;
  };

  entry.module.bind(mount, state, refresh);
  if (resetScroll) window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => render());
render();
