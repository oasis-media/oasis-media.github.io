



const IMG = '/assets/ayutthaya/';

const BRUSH_PATH = "M2774.44,1366.861C2774.548,1370.56 2772.394,1374.074 2768.887,1375.388C2768.68,1375.465 2768.472,1375.542 2768.265,1375.617C2757.599,1383.507 2756.43,1392.67 2752.889,1401.612C2749.546,1410.056 2750.057,1424.398 2750.095,1425.341C2751.556,1429.598 2749.667,1434.39 2745.663,1436.288C2741.45,1438.285 2736.481,1436.327 2734.573,1431.918C2734.024,1430.649 2733.27,1427.555 2733.085,1423.267C2732.776,1416.072 2733.643,1404.403 2737.407,1394.896C2738.834,1391.292 2740.05,1387.719 2741.453,1384.199C2732.943,1387.736 2726.611,1390.909 2724.872,1391.779C2708.737,1399.847 2617.118,1436.864 2589.592,1519.441C2588.068,1524.012 2583.286,1526.428 2578.919,1524.833C2574.552,1523.239 2572.244,1518.233 2573.768,1513.663C2603.231,1425.273 2700.377,1384.586 2717.647,1375.951C2718.064,1375.743 2718.725,1375.412 2719.603,1374.983C2709.166,1372.096 2693.027,1365.095 2686.146,1361.056C2682.609,1358.98 2680.675,1356.762 2680.057,1355.692C2677.665,1351.549 2678.937,1346.153 2682.895,1343.649C2686.289,1341.503 2690.563,1342.175 2693.22,1345.022C2695.131,1345.964 2714.694,1355.563 2724.298,1358.136C2732.013,1360.203 2741.943,1362.699 2752.652,1361.428C2756.405,1360.202 2760.261,1359.065 2764.116,1358.101C2767.631,1357.223 2771.297,1358.808 2773.195,1362.026C2773.664,1362.821 2774.007,1363.686 2774.214,1364.595C2774.386,1365.349 2774.459,1366.11 2774.44,1366.861Z";

const brushSVG = (cls = '') => `
<svg ${cls ? `class="${cls}"` : ''} width="100%" height="100%" viewBox="0 0 117 69" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
  <g transform="matrix(1,0,0,1,-2531.551198,-2037.888723)">
    <g transform="matrix(1,0,-0,3.895381,-20.911887,-257.093656)">
      <g transform="matrix(-0.211634,-0.123543,0.459786,-0.051907,2513.903262,1003.203457)">
        <path d="${BRUSH_PATH}" style="fill:rgb(188,25,25);"/>
      </g>
    </g>
  </g>
</svg>`;

const SPARK_D = "M1655,2402.491C1655,2402.491 1655.389,2543.471 1808.509,2554.485C1808.509,2554.485 1667.529,2556.389 1656.515,2709.509C1656.515,2709.509 1656.126,2567.014 1503.006,2556C1503.006,2556 1643.986,2555.611 1655,2402.491";
const PILL_D = "M2504.103,6503.337C2511.66,6503.337 2517.795,6509.472 2517.795,6517.028C2517.795,6524.585 2511.66,6530.72 2504.103,6530.72L2487.331,6530.72C2479.774,6530.72 2473.639,6524.585 2473.639,6517.028C2473.639,6509.472 2479.774,6503.337 2487.331,6503.337L2504.103,6503.337Z";

let arrowCount = 0;   // gives every arrow's mask a unique id, even across several frises

// the arrow itself, shared by fils and frere
const arrowBody = (uid) => `
<g transform="matrix(1.892249,0,0,0.315825,-1393.834281,24.981766)">
  <g opacity="0.3">
    <path d="M1704.823,1913.159L1697.875,1879.52L1782.256,1970.414L1697.875,2061.308L1704.823,2027.668L1585.527,2027.668L1585.527,1913.159L1704.823,1913.159Z" style="fill:white;"/>
  </g>
</g>`;

// arrow + icon. The icon sits in its own <g class="icon"> so CSS can keep it upright.
const arrowSVG = (cls, uid, icon, extraStyle = '') => `
<svg class="${cls}" viewBox="0 0 373 224" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;${extraStyle}">
  <g transform="matrix(1,0,0,1,-1627.73882,-2419.275013)">
    <g transform="matrix(1,0,0,3.895381,0,0)">
      <g transform="matrix(1,0,0,1,21.361136,2.480871)">${arrowBody(uid)}</g>
    </g>
  </g>
  <g class="icon">
    <g transform="matrix(1,0,0,1,-1627.73882,-2419.275013)">
      <g transform="matrix(1,0,0,3.895381,0,0)">
        <g transform="matrix(1,0,0,1,21.361136,2.480871)">${icon}</g>
      </g>
    </g>
  </g>
</svg>`;

const FILS_ICON = `
<g transform="matrix(0.352063,0,0,0.09038,1265.960042,410.320037)">
  <g transform="matrix(0.669432,0,0,1,534.908174,79.682363)"><path d="${SPARK_D}" style="fill:rgb(18,18,18);"/></g>
  <g transform="matrix(0.321757,0,0,0.510647,1035.25744,1227.82987)"><path d="${SPARK_D}" style="fill:rgb(18,18,18);"/></g>
  <g transform="matrix(0.185421,0,0,0.301784,1410.245785,1794.449216)"><path d="${SPARK_D}" style="fill:rgb(18,18,18);"/></g>
</g>`;

const FRERE_ICON = `
<g transform="matrix(1.425236,0,0,1.425236,-687.115017,-269.356188)">
  <g transform="matrix(1,0,0,0.256714,-731.621008,-1031.240593)"><path d="${PILL_D}" style="fill:none;stroke:rgb(18,18,18);stroke-width:7.52px;"/></g>
  <g transform="matrix(1,0,0,0.256714,-712.725551,-1028.483332)"><path d="${PILL_D}" style="fill:none;stroke:rgb(18,18,18);stroke-width:7.52px;"/></g>
</g>`;

const ARROWS = {
  fils:  { line: (cls, uid) => arrowSVG(cls, uid, FILS_ICON) },
  frere: { line: (cls, uid) => arrowSVG(cls, uid, FRERE_ICON, 'stroke-linecap:square;stroke-miterlimit:1.5;') },

  // no icon: the whole bolt rotates
  conflit: {
    line: (cls) => `
<svg class="${cls}"  viewBox="0 0 374 139" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
  <g transform="matrix(1,0,0,1,-1600.163928,-2450.324933)" opacity="0.3">
    <g transform="matrix(1,0,0,3.895381,0,0)">
      <g transform="matrix(-0.02404,-0.27655,0.812859,0.216478,-1098.62654,343.684459)">
        <path d="M1483.407,3363.99L1575.222,3375.247L1669.129,3530.492L1690.298,3510.951L1736.186,3591.287L1761.95,3569.032L1904.71,3835.553L1770.092,3656.424L1746.751,3678.137L1681.071,3588.573L1662.615,3606L1483.407,3363.99Z" style="fill:white;"/>
      </g>
    </g>
  </g>
</svg>`,
  },
};


function el(tag, cls, html = '') {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
}


function buildFrise(frise, ROIS) {
    let lastDyn = null;

    ROIS.forEach((r, i) => {
        const row = i + 1;

        // king box
        const box = el('div', 'kingbox');
        box.id = r.id;
        box.style.gridColumn = `${r.pos} / span ${r.size}`;
        box.style.gridRow = row;            // replaces sibling-index()

        const img = el('img', 'roi');
        img.src = `${IMG}kings/${r.id}.png`;
        img.alt = r.nom;
        img.style.rotate = `${r.rotate}deg`;
        box.append(img);

        frise.append(box);

        // infobox(es)
        r.notes.forEach((n) => {
            const info = el('div', 'infobox-king', brushSVG());
            const p = el('p');
            p.textContent = n.t;
            info.append(p);
            info.style.gridRow = row;
            info.style.gridColumn = `${n.posX} / span 4`;
            // frise.append(info);                      // was missing: notes were never inserted
        });

        // temples
        r.temples.forEach((t) => {
            const temple = el('div', 'temple');
            temple.style.gridRow = row;
            temple.style.gridColumn = `${t.posX} / span 4`;
            temple.style.alignSelf = t.posY;
            temple.style.height = t.height;
            temple.dataset.url = t.url;

            const star = el('img', 'star-background');
            star.src = '/star.svg';
            const tImg = el('img', 'temple-image');
            tImg.src = `${IMG}${t.t}.png`;
            tImg.alt = t.t;
            temple.append(star, tImg);
            // frise.append(temple);                    // was missing: temples were never inserted
        });

        // dynasty label, only when it changes
        if (r.dyn !== lastDyn && r.dyn) {
            const dyn = el('div', 'dynasty');
            dyn.style.gridRow = row;
            dyn.style.gridColumn = '1 / span 3';
            const star = el('img');
            star.src = '/star.svg';
            const span = el('span');
            span.textContent = r.dyn;
            dyn.append(star, span);
            frise.append(dyn);
            lastDyn = r.dyn;
        }

        // arrow to the next king
        if (r.succession && ROIS[i + 1]) {
            const set = ARROWS[r.succession] ?? ARROWS.fils;
            const arrow = el('div', 'arrow-test');
            arrow.dataset.from = i;                  // position in the list, not the id
            arrow.dataset.to = i + 1;
            arrow.dataset.type = r.succession;
            arrow.innerHTML = set.line('arrow-line', arrowCount++);
            frise.append(arrow);
        }
    });

    const kings = frise.querySelectorAll('.kingbox');   // this frise only, same order as the JSON

    // where an arrow leaves and arrives, as a fraction of the king box height
    // (0 = top edge, 1 = bottom edge). 0.75 / 0.25 = centre of the lower / upper half.
    const FROM_Y = 0.75;
    const TO_Y   = 0.25;

    const pointOf = (el, fy) => ({
        x: el.offsetLeft + el.offsetWidth / 2,
        y: el.offsetTop + el.offsetHeight * fy,
    });

    const OFFSET = { fils: 0, frere: 0, conflit: -10 };   // new arrows point right: no correction

    function placeArrow() {
        if (!frise.offsetWidth) return;                   // hidden (collapsed margin note)
        frise.querySelectorAll('.arrow-test').forEach((arrow) => {
            const a = kings[arrow.dataset.from];
            const b = kings[arrow.dataset.to];
            if (!a || !b) return;                         // one bad arrow doesn't stop the others
            const pa = pointOf(a, FROM_Y);
            const pb = pointOf(b, TO_Y);
            arrow.style.left = `${(pa.x + pb.x) / 2}px`;
            arrow.style.top  = `${(pa.y + pb.y) / 2}px`;
            const angle = Math.atan2(pb.y - pa.y, pb.x - pa.x) * 180 / Math.PI;
            arrow.style.setProperty('--angle', `${angle + (OFFSET[arrow.dataset.type] ?? 0)}deg`);
        });
    }

    // viewport that shows only kings from..to
    const vp = frise.closest('.viewport-frise');
    const ranged = vp && (vp.dataset.from || vp.dataset.to);
    let positioned = false;

    function fitViewport() {
        if (!ranged || !frise.offsetWidth) return;
        const first = Math.max(1, Number(vp.dataset.from) || 1);
        const last  = Math.min(kings.length, Number(vp.dataset.to) || kings.length);
        const a = kings[first - 1], b = kings[last - 1];
        if (!a || !b) return;

        const fr = frise.getBoundingClientRect();
        let bottom = b.getBoundingClientRect().bottom;

        // the last row's infobox hangs below it, so count it too
        frise.querySelectorAll('.infobox-king').forEach((n) => {
            if (n.style.gridRowStart === String(last)) {
                bottom = Math.max(bottom, n.getBoundingClientRect().bottom);
            }
        });

        const top = a.getBoundingClientRect().top - fr.top;
        vp.style.aspectRatio = 'auto';
        vp.style.height = `${bottom - fr.top - top}px`;

        if (!positioned) {            // only the first time, or every resize snaps the scroll back
            vp.scrollTop = top;
            positioned = true;
        }
    }

    // throttle to one run per frame
    let queued = false;
    function schedule() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            placeArrow();
            fitViewport();
        });
    }

    // window resize (browser zoom also fires this)
    window.addEventListener('resize', schedule);          // was inside schedule()

    // any size change of the frise or the boxes (also fires when a collapsed note opens)
    const ro = new ResizeObserver(schedule);
    ro.observe(frise);
    kings.forEach((k) => ro.observe(k));

    window.addEventListener('load', schedule);
    document.fonts.ready.then(schedule);

    // device pixel ratio change
    function watchDPR() {
        matchMedia(`(resolution: ${devicePixelRatio}dppx)`)
            .addEventListener('change', () => { schedule(); watchDPR(); }, { once: true });
    }
    watchDPR();

    schedule();
}


const FRISES = import.meta.glob('../../data/frise/*.json', { eager: true, import: 'default' });

document.querySelectorAll('.frise').forEach((root) => {
    const hit = Object.entries(FRISES).find(([path]) => path.endsWith(`/${root.dataset.src}.json`));
    if (!hit) return console.warn(`Unknown frise: ${root.dataset.src}`, Object.keys(FRISES));
    buildFrise(root, hit[1]);
});

// wheel over a frise viewport scrolls that viewport, whatever else is on the page
window.addEventListener('wheel', (e) => {
    const box = e.target.closest?.('.viewport-frise');
    if (!box) return;

    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;   // Firefox can report lines
    const atTop = box.scrollTop <= 0 && dy < 0;
    const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 1 && dy > 0;
    if (atTop || atEnd) return;       // at the limit: let the page scroll again

    e.preventDefault();
    e.stopImmediatePropagation();
    box.scrollTop += dy;
}, { passive: false, capture: true });