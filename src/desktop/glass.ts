import { useEffect, useRef, useSyncExternalStore } from 'react';

/**
 * Material tiers, from richest to cheapest:
 * - liquid: blur + SVG refraction at the edges (macOS 26 "Liquid Glass"). Chromium only,
 *   since it is the only engine that accepts `backdrop-filter: url(#filter)`.
 * - blur:   classic frosted glass (backdrop-filter blur + saturate) with specular rims.
 * - solid:  no backdrop-filter at all, near opaque surfaces. Used when the browser lacks
 *   backdrop-filter, the user asks for reduced transparency, or the machine is too slow.
 */
export type GlassLevel = 'liquid' | 'blur' | 'solid';
export type GlassPreference = 'auto' | GlassLevel;

const STORAGE_KEY = 'glass';
const ORDER: GlassLevel[] = ['liquid', 'blur', 'solid'];

const supportsBackdrop = () =>
    typeof CSS !== 'undefined'
    && (CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)'));

const isChromium = () => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    return Boolean(brands?.some((b) => b.brand === 'Chromium'));
};

export const supportsLiquid = () => supportsBackdrop() && isChromium();

const reducedTransparency = () => window.matchMedia?.('(prefers-reduced-transparency: reduce)').matches ?? false;

/** Best level the device can afford before any runtime measurement. */
const autoLevel = (): GlassLevel => {
    if (!supportsBackdrop() || reducedTransparency()) return 'solid';
    const cores = navigator.hardwareConcurrency ?? 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    if (cores < 4 || memory < 4) return 'blur';
    return supportsLiquid() ? 'liquid' : 'blur';
};

const readPreference = (): GlassPreference => {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'liquid' || v === 'blur' || v === 'solid' ? v : 'auto';
};

let preference: GlassPreference = readPreference();
// Steps down from autoLevel() when the frame-rate probe finds the machine struggling
let autoPenalty = 0;
const listeners = new Set<() => void>();

const resolve = (): GlassLevel => {
    if (preference === 'auto') {
        const base = ORDER.indexOf(autoLevel());
        return ORDER[Math.min(base + autoPenalty, ORDER.length - 1)];
    }
    if (preference === 'liquid' && !supportsLiquid()) return supportsBackdrop() ? 'blur' : 'solid';
    if (preference === 'blur' && !supportsBackdrop()) return 'solid';
    return preference;
};

let level: GlassLevel = resolve();

const apply = () => {
    level = resolve();
    document.documentElement.dataset.glass = level;
    listeners.forEach((l) => l());
};

export const setGlassPreference = (p: GlassPreference) => {
    preference = p;
    if (p === 'auto') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, p);
    apply();
};

const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
};

export const useGlass = () => {
    const current = useSyncExternalStore(subscribe, () => level);
    const pref = useSyncExternalStore(subscribe, () => preference);
    return { level: current, preference: pref };
};

/**
 * Measures the frame rate for a short while with the glass on screen. If it is poor,
 * auto mode drops one tier (liquid → blur → solid) and measures again.
 */
const probeFrameRate = () => {
    if (preference !== 'auto' || level === 'solid' || document.hidden) return;

    const frames: number[] = [];
    let last = performance.now();
    const tick = (now: number) => {
        frames.push(now - last);
        last = now;
        if (frames.length < 90) return void requestAnimationFrame(tick);

        // Ignore the warm-up frames, then look at the median frame time
        const sorted = frames.slice(10).sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        if (median > 1000 / 40 && preference === 'auto' && level !== 'solid') {
            autoPenalty++;
            apply();
            setTimeout(probeFrameRate, 500);
        }
    };
    requestAnimationFrame(tick);
};

export const initGlass = () => {
    apply();
    window.matchMedia?.('(prefers-reduced-transparency: reduce)').addEventListener?.('change', apply);
    // Give the first paint and fonts time to settle before measuring
    setTimeout(probeFrameRate, 1500);
};

/* ------------------------------------------------------------------------------------------ */
/* Liquid refraction                                                                          */
/* ------------------------------------------------------------------------------------------ */

const SVG_NS = 'http://www.w3.org/2000/svg';
let filterHost: SVGSVGElement | null = null;
let filterCount = 0;

const host = () => {
    if (!filterHost) {
        filterHost = document.createElementNS(SVG_NS, 'svg');
        filterHost.setAttribute('aria-hidden', 'true');
        Object.assign(filterHost.style, { position: 'absolute', width: '0', height: '0', overflow: 'hidden' });
        document.body.appendChild(filterHost);
    }
    return filterHost;
};

/**
 * Displacement map for a rounded rectangle: neutral (no shift) in the middle, and near the
 * border the backdrop is pulled inward along the edge normal, like the rim of a glass lens.
 * R encodes the x shift and G the y shift, 128 meaning none.
 */
const displacementMap = (w: number, h: number, radius: number, bevel: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(w, h);
    const r = Math.min(radius, w / 2, h / 2);

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            // Signed distance to the rounded rect, and its outward normal
            const px = x + 0.5 - w / 2;
            const py = y + 0.5 - h / 2;
            const qx = Math.abs(px) - (w / 2 - r);
            const qy = Math.abs(py) - (h / 2 - r);
            let nx: number, ny: number, dist: number;
            if (qx > 0 && qy > 0) {
                const len = Math.hypot(qx, qy) || 1;
                dist = r - len;
                nx = (qx / len) * Math.sign(px);
                ny = (qy / len) * Math.sign(py);
            } else if (qx > qy) {
                dist = r - qx;
                nx = Math.sign(px);
                ny = 0;
            } else {
                dist = r - qy;
                nx = 0;
                ny = Math.sign(py);
            }

            // Convex lens profile: strongest at the very edge, fading out over `bevel` px
            const t = Math.max(0, 1 - dist / bevel);
            const strength = t * t * (3 - 2 * t);
            const i = (y * w + x) * 4;
            img.data[i] = 128 + nx * strength * 127;
            img.data[i + 1] = 128 + ny * strength * 127;
            img.data[i + 2] = 128;
            img.data[i + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
};

interface LiquidOptions {
    /** Corner radius of the surface, in px. */
    radius: number;
    /** Width of the refracting rim, in px. */
    bevel?: number;
    /** Max displacement, in px. */
    scale?: number;
    /**
     * Frosting, in px. Keep it high on panels that float over windows (menus, Spotlight):
     * with little blur, the edges of whatever is behind stay sharp and read as a shadow.
     */
    blur?: number;
    saturate?: number;
}

/**
 * Gives an element the liquid material when the liquid tier is active. Otherwise it leaves
 * the element alone and the CSS blur / solid tiers apply.
 */
export const useLiquidGlass = <T extends HTMLElement>({ radius, bevel = 16, scale = 28, blur = 32, saturate = 170 }: LiquidOptions) => {
    const ref = useRef<T>(null);
    const { level: current } = useGlass();

    useEffect(() => {
        const el = ref.current;
        if (!el || current !== 'liquid') return;

        const id = `liquid-glass-${++filterCount}`;
        const filter = document.createElementNS(SVG_NS, 'filter');
        filter.id = id;
        filter.setAttribute('color-interpolation-filters', 'sRGB');
        filter.setAttribute('filterUnits', 'userSpaceOnUse');
        filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
        // Two map slots, swapped only once the new map is decoded. Chrome loads an feImage
        // asynchronously: a missing map for even one frame shifts the whole backdrop by
        // scale / 2 and leaves a dark band along the edges.
        filter.innerHTML = `
            <feImage result="map-a" preserveAspectRatio="none" x="0" y="0"/>
            <feImage result="map-b" preserveAspectRatio="none" x="0" y="0"/>
            <feDisplacementMap in="SourceGraphic" in2="map-a" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>`;
        host().appendChild(filter);
        const [mapA, mapB, displace] = Array.from(filter.children);

        let size = '';
        let active: Element | null = null;
        let version = 0;
        let timer = 0;
        let disposed = false;

        const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        const regenerate = async (w: number, h: number) => {
            const v = ++version;
            const url = displacementMap(w, h, radius, bevel);
            const target = active === mapA ? mapB : mapA;
            target.setAttribute('href', url);
            try {
                const img = new Image();
                img.src = url;
                await img.decode();
            } catch { /* the swap below still happens */ }
            await nextFrame();
            if (disposed || v !== version) return;

            displace.setAttribute('in2', target.getAttribute('result')!);
            active = target;
            // Turn the refraction on only once a map is there (plain CSS blur until then)
            if (!el.classList.contains('liquid')) {
                el.style.backdropFilter = `blur(${blur}px) url(#${id}) saturate(${saturate}%)`;
                el.classList.add('liquid');
            }
        };

        const update = () => {
            const w = Math.round(el.offsetWidth);
            const h = Math.round(el.offsetHeight);
            if (!w || !h || `${w}x${h}` === size) return;
            size = `${w}x${h}`;
            // Resize right away: the current map is stretched (its middle is neutral anyway)
            for (const node of [filter, mapA, mapB]) {
                node.setAttribute('x', '0');
                node.setAttribute('y', '0');
                node.setAttribute('width', String(w));
                node.setAttribute('height', String(h));
            }
            // …and draw an exact one once the size settles (e.g. Spotlight while typing)
            clearTimeout(timer);
            if (!active) void regenerate(w, h);
            else timer = window.setTimeout(() => void regenerate(w, h), 150);
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);

        return () => {
            disposed = true;
            clearTimeout(timer);
            observer.disconnect();
            filter.remove();
            el.style.backdropFilter = '';
            el.classList.remove('liquid');
        };
    }, [current, radius, bevel, scale, blur, saturate]);

    return ref;
};
