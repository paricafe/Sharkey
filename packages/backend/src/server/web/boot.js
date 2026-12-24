/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

'use strict';

(async () => {
	window.onerror = (e) => {
		console.error(e);
		renderError('SOMETHING_HAPPENED', e);
	};
	window.onunhandledrejection = (e) => {
		console.error(e);
		renderError('SOMETHING_HAPPENED_IN_PROMISE', e.reason || e);
	};

	const forceError = localStorage.getItem('forceError');
	if (forceError != null) {
		renderError('FORCED_ERROR', 'This error is forced by having forceError in local storage.');
		return;
	}

	const langsVersion = typeof LANGS_VERSION !== 'undefined' ? LANGS_VERSION : VERSION;
	const supportedLangs = LANGS;

	function resolveSupportedBrowserLang() {
		const supportedByLower = new Map();
		const supportedByPrimary = new Map();
		for (const code of supportedLangs) {
			if (typeof code !== 'string' || code.length === 0) continue;
			const lower = code.toLowerCase();
			supportedByLower.set(lower, code);
			const primary = lower.split('-')[0];
			if (!supportedByPrimary.has(primary)) {
				supportedByPrimary.set(primary, code);
			}
		}

		const candidates = typeof navigator !== 'undefined'
			? (Array.isArray(navigator.languages) && navigator.languages.length > 0
				? [...navigator.languages, navigator.language]
				: [navigator.language])
			: [];

		for (const raw of candidates) {
			if (typeof raw !== 'string') continue;
			const normalized = raw.trim().replace(/_/g, '-').toLowerCase();
			if (!normalized) continue;

			const exact = supportedByLower.get(normalized);
			if (exact) return exact;

			const parts = normalized.split('-');
			const primary = parts[0];
			if (primary === 'zh') {
				const isTraditional = parts.includes('hant') || parts.includes('tw') || parts.includes('hk') || parts.includes('mo');
				const targetZh = isTraditional ? 'zh-tw' : 'zh-cn';
				const matchedZh = supportedByLower.get(targetZh);
				if (matchedZh) return matchedZh;
			}

			const primaryMatch = supportedByPrimary.get(primary);
			if (primaryMatch) return primaryMatch;
		}

		return 'en-US';
	}

	/** @type {string | null} */
	let lang = localStorage.getItem('lang');
	if (lang == null || !supportedLangs.includes(lang)) {
		lang = resolveSupportedBrowserLang();
	}
	if (lang == null || lang.toString == null || lang.toString() === 'null') {
		console.error('invalid lang value detected!!!', typeof lang, lang);
		lang = 'en-US';
	}
	localStorage.setItem('lang', lang);

	let isSafeMode = (localStorage.getItem('isSafeMode') === 'true');
	const searchParams = new URLSearchParams(window.location.search);
	if (!isSafeMode && searchParams.has('safemode') && searchParams.get('safemode') === 'true') {
		localStorage.setItem('isSafeMode', 'true');
		isSafeMode = true;
	}

	const clientManifestExists = typeof CLIENT_MANIFEST_EXISTS !== 'undefined' ? Boolean(CLIENT_MANIFEST_EXISTS) : true;
	const pakkiManifestExists = typeof PAKKI_MANIFEST_EXISTS !== 'undefined' ? Boolean(PAKKI_MANIFEST_EXISTS) : false;
	const pakkiEntry = (typeof PAKKI_ENTRY !== 'undefined' && typeof PAKKI_ENTRY === 'string' && PAKKI_ENTRY.length > 0) ? PAKKI_ENTRY : null;
	const pakkiPreloads = (typeof PAKKI_PRELOADS !== 'undefined' && Array.isArray(PAKKI_PRELOADS)) ? PAKKI_PRELOADS : [];
	const pakkiCss = (typeof PAKKI_CSS !== 'undefined' && Array.isArray(PAKKI_CSS)) ? PAKKI_CSS : [];
	const clientPreloads = (typeof CLIENT_PRELOADS !== 'undefined' && Array.isArray(CLIENT_PRELOADS)) ? CLIENT_PRELOADS : [];
	const clientCss = (typeof CLIENT_CSS !== 'undefined' && Array.isArray(CLIENT_CSS)) ? CLIENT_CSS : [];
	const pakkiAvailable = pakkiEntry != null || !clientManifestExists || pakkiManifestExists;

	function resolveBootUiState() {
		const sp = new URLSearchParams(window.location.search);
		const safeMode = localStorage.getItem('isSafeMode') === 'true'
			|| (sp.has('safemode') && sp.get('safemode') === 'true');
		const hasAcct = localStorage.getItem('account') != null;
		const pUi = sp.get('ui');
		const pPakki = sp.get('pakki');
		const rawUi = localStorage.getItem('ui');
		const sUi = rawUi === 'pakki-standalone' ? 'pakki' : rawUi;
		const normParamUi = pUi === 'pakki-standalone' ? 'pakki' : pUi;
		const actUi = (normParamUi === 'default' || normParamUi === 'deck' || normParamUi === 'pakki')
			? normParamUi
			: ((hasAcct || sUi === 'pakki') ? sUi : null);
		const expLegacy = pUi === 'default' || pUi === 'deck' || pUi === 'universal' || sp.has('zen');
		const pakkiReq = actUi === 'pakki' || pPakki === 'standalone';
		const pakkiBoot = !safeMode && !expLegacy && pakkiAvailable && pakkiReq;
		return { activeUi: actUi || 'default', isPakkiBoot: pakkiBoot };
	}

	if (localStorage.getItem('ui') === 'pakki-standalone') {
		localStorage.setItem('ui', 'pakki');
	}
	const initialBootUi = resolveBootUiState();
	const isPakkiBoot = initialBootUi.isPakkiBoot;

	window.addEventListener('pageshow', (ev) => {
		if (!ev.persisted) return;
		const currentBootUi = resolveBootUiState();
		if (currentBootUi.isPakkiBoot !== initialBootUi.isPakkiBoot || currentBootUi.activeUi !== initialBootUi.activeUi) {
			try {
				window.history.replaceState(null, '', '/');
			} catch {
			}
			window.location.replace('/');
		}
	});

	/**
	 * @param {string} key
	 * @returns {Record<string, any> | null}
	 */
	function parseStorageJson(key) {
		const raw = localStorage.getItem(key);
		if (!raw) return null;
		try {
			const parsed = JSON.parse(raw);
			if (parsed != null && typeof parsed === 'object' && !Array.isArray(parsed)) {
				return parsed;
			}
		} catch {
		}
		try {
			localStorage.removeItem(key);
		} catch {
		}
		return null;
	}

	/**
	 * @param {unknown} color
	 */
	function setMetaThemeColor(color) {
		if (!color || !document.head) return;
		for (const tag of document.head.children) {
			if (tag.tagName === 'META' && tag.getAttribute('name') === 'theme-color') {
				tag.setAttribute('content', String(color));
				break;
			}
		}
	}

	/**
	 * @param {unknown} value
	 */
	function isUnsetScopeField(value) {
		return value === null || value === undefined;
	}

	/**
	 * @param {Record<string, any> | null} profile
	 * @param {string} key
	 * @param {string | null} accountId
	 * @param {any} fallback
	 */
	function resolveStoredPrefValue(profile, key, accountId, fallback) {
		const records = profile && profile.preferences && Array.isArray(profile.preferences[key])
			? profile.preferences[key]
			: null;
		if (!records || records.length === 0) return fallback;
		const currentHost = window.location.host;
		if (accountId) {
			const exact = records.find((rec) => Array.isArray(rec) && rec[0] && rec[0].server === currentHost && rec[0].account === accountId && isUnsetScopeField(rec[0].device));
			if (exact) return exact[1];
		}
		const byServer = records.find((rec) => Array.isArray(rec) && rec[0] && rec[0].server === currentHost && isUnsetScopeField(rec[0].account) && isUnsetScopeField(rec[0].device));
		if (byServer) return byServer[1];
		const globalRec = records.find((rec) => Array.isArray(rec) && (!rec[0] || (isUnsetScopeField(rec[0].server) && isUnsetScopeField(rec[0].account) && isUnsetScopeField(rec[0].device))));
		if (globalRec) return globalRec[1];
		return fallback;
	}

	/** @type {string} */
	let appEntryUrl;
	/** @type {string[]} */
	const bootCssUrls = [];
	const localeUrl = `/assets/locales/${lang}.${langsVersion}.json`;

	if (isPakkiBoot) {
		appEntryUrl = pakkiEntry ? `/pakki_vite/${pakkiEntry}` : '/pakki_vite/src/boot.tsx';
		if (typeof fetch === 'function') {
			const localeController = typeof AbortController === 'function' ? new AbortController() : null;
			const localeTimer = localeController
				? window.setTimeout(() => localeController.abort(), 8000)
				: null;
			window.__PAKKI_LOCALE_PREFETCH__ = {
				url: localeUrl,
				promise: fetch(localeUrl, {
					credentials: 'same-origin',
					...(localeController ? { signal: localeController.signal } : {}),
				}).catch(() => null).finally(() => {
					if (localeTimer != null) window.clearTimeout(localeTimer);
				}),
			};
		}
		if (document.head) {
			for (const cssHref of pakkiCss) {
				if (typeof cssHref !== 'string' || cssHref.length === 0) continue;
				const url = `/pakki_vite/${cssHref}`;
				bootCssUrls.push(url);
				const preload = document.createElement('link');
				preload.rel = 'preload';
				preload.as = 'style';
				preload.href = url;
				document.head.appendChild(preload);
			}
			if (pakkiEntry == null) {
				const viteClient = document.createElement('script');
				viteClient.type = 'module';
				viteClient.src = '/pakki_vite/@vite/client';
				document.head.appendChild(viteClient);
			}
			const pakkiPreloadUrls = [appEntryUrl];
			for (const file of pakkiPreloads) {
				if (typeof file !== 'string' || file.length === 0) continue;
				const url = `/pakki_vite/${file}`;
				if (!pakkiPreloadUrls.includes(url)) {
					pakkiPreloadUrls.push(url);
				}
			}
			for (const url of pakkiPreloadUrls) {
				const preload = document.createElement('link');
				preload.rel = 'modulepreload';
				preload.href = url;
				document.head.appendChild(preload);
			}
		}
	} else {
		appEntryUrl = CLIENT_ENTRY ? `/vite/${CLIENT_ENTRY}` : '/vite/src/_boot_.ts';
		if (document.head) {
			for (const cssHref of clientCss) {
				if (typeof cssHref !== 'string' || cssHref.length === 0) continue;
				const url = `/vite/${cssHref}`;
				bootCssUrls.push(url);
				const preload = document.createElement('link');
				preload.rel = 'preload';
				preload.as = 'style';
				preload.href = url;
				document.head.appendChild(preload);
			}
			if (!clientManifestExists) {
				const viteClient = document.createElement('script');
				viteClient.type = 'module';
				viteClient.src = '/vite/@vite/client';
				document.head.appendChild(viteClient);
			} else {
				const preloadUrls = [appEntryUrl];
				for (const file of clientPreloads) {
					if (typeof file !== 'string' || file.length === 0) continue;
					const url = `/vite/${file}`;
					if (!preloadUrls.includes(url)) {
						preloadUrls.push(url);
					}
				}
				for (const url of preloadUrls) {
					const preload = document.createElement('link');
					preload.rel = 'modulepreload';
					preload.href = url;
					document.head.appendChild(preload);
				}
			}
		}
	}

	// Apply boot theme / font immediately before awaiting network
	if (isPakkiBoot) {
		const bootAccount = parseStorageJson('account');
		const bootAccountId = bootAccount && typeof bootAccount.id === 'string' ? bootAccount.id : null;
		const bootPrefProfile = parseStorageJson('preferences:pakki') || parseStorageJson('preferences');
		const rawSyncDeviceDarkMode = resolveStoredPrefValue(bootPrefProfile, 'syncDeviceDarkMode', bootAccountId, true);
		const syncDeviceDarkMode = typeof rawSyncDeviceDarkMode === 'boolean' ? rawSyncDeviceDarkMode : true;
		const storedScheme = localStorage.getItem('colorScheme');
		const storedDark = localStorage.getItem('darkMode');
		const storedDarkHint = storedScheme === 'dark'
			? true
			: storedScheme === 'light'
				? false
				: storedDark === 'true'
					? true
					: storedDark === 'false'
						? false
						: null;
		const prefersDark = Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
		const targetDark = syncDeviceDarkMode
			? prefersDark
			: (storedDarkHint !== null ? storedDarkHint : prefersDark);
		const expectedScheme = targetDark ? 'dark' : 'light';

		const cachedPakki = parseStorageJson('pakkiBootTheme');
		/** @type {'high' | 'medium' | 'low' | null} */
		const validCachedContrast = cachedPakki && (cachedPakki.contrast === 'high' || cachedPakki.contrast === 'medium' || cachedPakki.contrast === 'low')
			? cachedPakki.contrast
			: null;
		const prefContrast = resolveStoredPrefValue(bootPrefProfile, 'pakkiContrast', bootAccountId, 'high');
		/** @type {'high' | 'medium' | 'low'} */
		const resolvedContrast = validCachedContrast
			|| (prefContrast === 'high' || prefContrast === 'medium' || prefContrast === 'low' ? prefContrast : 'high');
		const validScheme = cachedPakki && cachedPakki.colorScheme === expectedScheme;
		const builtinId = validScheme && validCachedContrast
			? 'pakki-' + cachedPakki.colorScheme + (cachedPakki.contrast === 'high' ? '' : '-' + cachedPakki.contrast)
			: null;
		const pakkiFallbackPalettes = {
			dark: {
				high: { bg: '#000000', fg: '#f4f4f6', accent: '#f4f4f6', htmlThemeColor: '#000000' },
				medium: { bg: '#0c0c0e', fg: '#dcdce2', accent: '#d4d4dc', htmlThemeColor: '#0c0c0e' },
				low: { bg: '#16161a', fg: '#c2c2cc', accent: '#b8b8c4', htmlThemeColor: '#16161a' },
			},
			light: {
				high: { bg: '#ffffff', fg: '#111113', accent: '#111113', htmlThemeColor: '#ffffff' },
				medium: { bg: '#f8f8fa', fg: '#26262c', accent: '#2b2b33', htmlThemeColor: '#f8f8fa' },
				low: { bg: '#f0f0f4', fg: '#3b3b44', accent: '#454550', htmlThemeColor: '#f0f0f4' },
			},
		};
		const fallbackPalette = pakkiFallbackPalettes[expectedScheme][resolvedContrast];
		const bootPalette = (builtinId && cachedPakki && cachedPakki.id === builtinId && cachedPakki.bg && cachedPakki.fg && cachedPakki.accent && cachedPakki.htmlThemeColor)
			? cachedPakki
			: { ...fallbackPalette, colorScheme: expectedScheme, contrast: resolvedContrast };

		const prefFont = resolveStoredPrefValue(bootPrefProfile, 'pakkiFont', bootAccountId, 'rcmd');
		document.documentElement.dataset.ui = 'pakki';
		document.documentElement.dataset.colorScheme = bootPalette.colorScheme;
		document.documentElement.dataset.pakkiContrast = bootPalette.contrast;
		document.documentElement.dataset.pakkiFont = cachedPakki && (cachedPakki.font === 'serif' || cachedPakki.font === 'sans' || cachedPakki.font === 'system')
			? cachedPakki.font
			: (prefFont === 'serif' || prefFont === 'sans' || prefFont === 'system' ? prefFont : 'rcmd');
		document.documentElement.style.setProperty('color-scheme', bootPalette.colorScheme);
		document.documentElement.style.setProperty('--MI_THEME-bg', String(bootPalette.bg));
		document.documentElement.style.setProperty('--MI_THEME-fg', String(bootPalette.fg));
		document.documentElement.style.setProperty('--MI_THEME-accent', String(bootPalette.accent));
		document.documentElement.style.setProperty('--MI_THEME-htmlThemeColor', String(bootPalette.htmlThemeColor));
		setMetaThemeColor(bootPalette.htmlThemeColor);

		const fontSize = localStorage.getItem('fontSize') || '1';
		if (fontSize && fontSize !== 'custom') {
			document.documentElement.classList.add('f-' + fontSize);
		}
	} else {
		const themeProps = parseStorageJson('theme');
		const themeFontFaceName = 'sharkey-theme-font-face';
		if (themeProps) {
			let existingFontFace;
			document.fonts.forEach((v) => { if (v.family === themeFontFaceName) existingFontFace = v; });
			if (existingFontFace) document.fonts.delete(existingFontFace);

			const fontFaceSrc = themeProps.fontFaceSrc;
			const fontFaceOpts = themeProps.fontFaceOpts || {};
			if (fontFaceSrc) {
				const fontFace = new FontFace(themeFontFaceName, fontFaceSrc, fontFaceOpts);
				document.fonts.add(fontFace);
				fontFace.load().catch((failure) => {
					console.log(failure);
				});
			}
			for (const [k, v] of Object.entries(themeProps)) {
				if (v == null || k.startsWith('font')) continue;
				document.documentElement.style.setProperty(`--MI_THEME-${k}`, v.toString());
				if (k === 'htmlThemeColor') {
					setMetaThemeColor(v);
				}
			}
		}
		const colorScheme = localStorage.getItem('colorScheme');
		if (colorScheme) {
			document.documentElement.dataset.colorScheme = colorScheme;
			document.documentElement.style.setProperty('color-scheme', colorScheme);
		}

		const validChillVariants = new Set([
			'chillroundgothic_EL',
			'chillroundgothic_L',
			'chillroundgothic_N',
			'chillroundgothic_R',
			'chillroundgothic_M',
			'chillroundgothic_B',
		]);
		const validPixelVariants = new Set([
			'fusion-pixel_8',
			'fusion-pixel_10',
			'fusion-pixel_12',
		]);
		const rawDefaultFontFace = localStorage.getItem('defaultFontFace');
		const fontFace = rawDefaultFontFace && (rawDefaultFontFace === 'chillroundgothic' || rawDefaultFontFace.startsWith('chillroundgothic_'))
			? (validChillVariants.has(rawDefaultFontFace) ? rawDefaultFontFace : 'chillroundgothic_N')
			: rawDefaultFontFace && (rawDefaultFontFace === 'fusion-pixel' || rawDefaultFontFace.startsWith('fusion-pixel_'))
				? (validPixelVariants.has(rawDefaultFontFace) ? rawDefaultFontFace : 'fusion-pixel_12')
				: rawDefaultFontFace;
		if (fontFace && fontFace !== 'default' && /^[a-z0-9_-]+$/i.test(fontFace)) {
			document.documentElement.classList.add('default-font-' + fontFace);
		}

		const fontSize = localStorage.getItem('fontSize');
		if (fontSize) {
			if (fontSize === 'custom') {
				const customFontSize = localStorage.getItem('customFontSize');
				document.documentElement.style.setProperty('font-size', `${customFontSize}px`);
			} else {
				document.documentElement.classList.add('f-' + fontSize);
			}
		}

		const cornerRadius = localStorage.getItem('cornerRadius');
		if (cornerRadius) {
			document.documentElement.classList.add(`radius-${cornerRadius}`);
		}

		const useSystemFont = localStorage.getItem('useSystemFont');
		if (useSystemFont) {
			document.documentElement.classList.add('useSystemFont');
		}

		if (!isSafeMode) {
			const customCss = localStorage.getItem('customCss');
			if (customCss && customCss.length > 0) {
				const style = document.createElement('style');
				style.dataset.misskeyCustomCss = 'true';
				style.innerHTML = customCss;
				document.head.appendChild(style);
			}
		}
	}

	function attachBootStylesheets() {
		if (!document.head || bootCssUrls.length === 0) {
			window.__MISSKEY_BOOT_CSS_READY__ = Promise.resolve({ ok: true, timedOut: false, failedUrls: [] });
			return;
		}
		const customCssEl = document.head.querySelector('style[data-misskey-custom-css="true"]');
		window.__MISSKEY_BOOT_CSS_READY__ = new Promise((resolve) => {
			let settled = false;
			let loadedCount = 0;
			/** @type {string[]} */
			const failedUrls = [];
			const total = bootCssUrls.length;
			/** @type {number | null} */
			let timeoutId = null;

			/** @param {{ ok: boolean; timedOut: boolean; failedUrls: string[] }} result */
			const finish = (result) => {
				if (settled) return;
				settled = true;
				if (timeoutId != null) {
					window.clearTimeout(timeoutId);
					timeoutId = null;
				}
				resolve(result);
			};

			timeoutId = window.setTimeout(() => {
				timeoutId = null;
				if (settled) return;
				finish({ ok: true, timedOut: true, failedUrls: [] });
			}, 8000);

			for (const url of bootCssUrls) {
				const link = document.createElement('link');
				link.rel = 'stylesheet';
				link.href = url;
				let linkSettled = false;
				const onLoad = () => {
					if (linkSettled) return;
					linkSettled = true;
					loadedCount += 1;
					if (loadedCount >= total) {
						finish({ ok: true, timedOut: false, failedUrls: [] });
					}
				};
				const onError = () => {
					if (linkSettled) return;
					linkSettled = true;
					failedUrls.push(url);
					renderError('CSS_LOAD', failedUrls.join(', '));
					finish({ ok: false, timedOut: false, failedUrls: [...failedUrls] });
				};
				link.addEventListener('load', onLoad, { once: true });
				link.addEventListener('error', onError, { once: true });
				if (customCssEl && customCssEl.parentNode === document.head) {
					document.head.insertBefore(link, customCssEl);
				} else {
					document.head.appendChild(link);
				}
				if (link.sheet) onLoad();
			}
		});
	}

	attachBootStylesheets();

	if (!isPakkiBoot) {
		const localeVersion = localStorage.getItem('localeVersion');
		if (localeVersion !== langsVersion) {
			localStorage.removeItem('localeVersion');
			localStorage.removeItem('locale');
		}
		if (!localStorage.getItem('locale') && typeof window.fetch === 'function') {
			const localRes = await window.fetch(localeUrl);
			if (localRes.status === 200) {
				localStorage.setItem('lang', lang);
				localStorage.setItem('locale', await localRes.text());
				localStorage.setItem('localeVersion', langsVersion);
			} else {
				renderError('LOCALE_FETCH', localRes.status);
				return;
			}
		}
	}

	async function importAppScript() {
		await import(appEntryUrl)
			.catch(async e => {
				console.error(e);
				if (typeof navigator === 'undefined' || navigator.onLine !== false) {
					try {
						await new Promise(resolve => window.setTimeout(resolve, 400));
						const retrySep = appEntryUrl.includes('?') ? '&' : '?';
						await import(`${appEntryUrl}${retrySep}retry=${Date.now()}`);
						return;
					} catch (retryErr) {
						console.error(retryErr);
					}
				}
				renderError('APP_IMPORT', e);
			});
	}

	if (document.readyState !== 'loading') {
		importAppScript();
	} else {
		window.addEventListener('DOMContentLoaded', () => {
			importAppScript();
		});
	}

	/** @param {string} styleText */
	async function addStyle(styleText) {
		const css = document.createElement('style');
		css.appendChild(document.createTextNode(styleText));
		document.head.appendChild(css);
	}

	/**
	 * @param {string} code
	 * @param {unknown} details
	 */
	async function renderError(code, details) {
		if (document.readyState === 'loading') {
			await new Promise(resolve => window.addEventListener('DOMContentLoaded', resolve));
		}

		let messages = parseStorageJson('bootloaderLocales');
		if (!messages) {
			const locale = parseStorageJson('locale');
			if (locale) {
				messages = {
					...(locale._bootErrors || {}),
					reload: locale.reload,
				};
			}
		}
		messages = Object.assign({
			title: 'Failed to initialize Sharkey',
			solution: 'The following actions may solve the problem.',
			solution1: 'Update your os and browser',
			solution2: 'Disable an adblocker',
			solution3: 'Clear the browser cache',
			solution4: '(Tor Browser) Set dom.webaudio.enabled to true',
			otherOption: 'Other options',
			otherOption1: 'Clear preferences and cache',
			otherOption2: 'Start the simple client',
			otherOption3: 'Start the repair tool',
			otherOption4: 'Start in safe mode',
			reload: 'Reload',
		}, messages || {});

		const safeModeUrl = new URL(window.location.href);
		safeModeUrl.searchParams.set('safemode', 'true');

		let errorsElement = document.getElementById('errors');

		if (!errorsElement) {
			document.body.innerHTML = `
			<svg class="icon-warning" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
				<path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
				<path d="M12 9v2m0 4v.01"></path>
				<path d="M5 19h14a2 2 0 0 0 1.84 -2.75l-7.1 -12.25a2 2 0 0 0 -3.5 0l-7.1 12.25a2 2 0 0 0 1.75 2.75"></path>
			</svg>
			<h1>${messages.title}</h1>
			<button class="button-big" onclick="location.reload(true);">
				<span class="button-label-big">${messages.reload}</span>
			</button>
			<p><b>${messages.solution}</b></p>
			<p>${messages.solution1}</p>
			<p>${messages.solution2}</p>
			<p>${messages.solution3}</p>
			<p>${messages.solution4}</p>
			<details style="color: #86b300;">
				<summary>${messages.otherOption}</summary>
				<a href="${safeModeUrl}">
					<button class="button-small">
						<span class="button-label-small">${messages.otherOption4}</span>
					</button>
				</a>
				<br>
				<a href="/flush">
					<button class="button-small">
						<span class="button-label-small">${messages.otherOption1}</span>
					</button>
				</a>
				<br>
				<a href="/cli">
					<button class="button-small">
						<span class="button-label-small">${messages.otherOption2}</span>
					</button>
				</a>
				<br>
				<a href="/bios">
					<button class="button-small">
						<span class="button-label-small">${messages.otherOption3}</span>
					</button>
				</a>
			</details>
			<br>
			<div id="errors"></div>
			`;
			errorsElement = document.getElementById('errors');
		}
		const detailsElement = document.createElement('details');
		detailsElement.id = 'errorInfo';
		detailsElement.innerHTML = `
		<br>
		<summary>
			<code>ERROR CODE: ${code}</code>
		</summary>
		<code>${details != null ? details.toString() : ''} ${JSON.stringify(details)}</code>`;
		errorsElement?.appendChild(detailsElement);
		addStyle(`
		* {
			font-family: BIZ UDGothic, Roboto, HelveticaNeue, Arial, sans-serif;
		}

		#sharkey_app,
		#misskey_app,
		#splash {
			display: none !important;
		}

		body,
		html {
			background-color: #222;
			color: #dfddcc;
			justify-content: center;
			margin: auto;
			padding: 10px;
			text-align: center;
		}

		button {
			border-radius: 999px;
			padding: 0px 12px 0px 12px;
			border: none;
			cursor: pointer;
			margin-bottom: 12px;
		}

		.button-big {
			background: linear-gradient(90deg, rgb(134, 179, 0), rgb(74, 179, 0));
			line-height: 50px;
		}

		.button-big:hover {
			background: rgb(153, 204, 0);
		}

		.button-small {
			background: #444;
			line-height: 40px;
		}

		.button-small:hover {
			background: #555;
		}

		.button-label-big {
			color: #222;
			font-weight: bold;
			font-size: 1.2em;
			padding: 12px;
		}

		.button-label-small {
			color: rgb(153, 204, 0);
			font-size: 16px;
			padding: 12px;
		}

		a {
			color: rgb(134, 179, 0);
			text-decoration: none;
		}

		p,
		li {
			font-size: 16px;
		}

		.icon-warning {
			color: #dec340;
			height: 4rem;
			padding-top: 2rem;
		}

		h1 {
			font-size: 1.5em;
			margin: 1em;
		}

		code {
			font-family: Fira, FiraCode, monospace;
		}

		#errorInfo {
			background: #333;
			margin-bottom: 2rem;
			padding: 0.5rem 1rem;
			width: 40rem;
			border-radius: 10px;
			justify-content: center;
			margin: auto;
		}

		#errorInfo summary {
			cursor: pointer;
		}

		#errorInfo summary > * {
			display: inline;
		}

		@media screen and (max-width: 500px) {
			#errorInfo {
				width: 50%;
			}
		}`);
	}
})();
