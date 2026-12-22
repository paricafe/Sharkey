declare const VERSION: string;
declare const CLIENT_MANIFEST_EXISTS: boolean;
declare const CLIENT_ENTRY: string;
declare const CLIENT_PRELOADS: string[];
declare const CLIENT_CSS: string[];
declare const PAKKI_MANIFEST_EXISTS: boolean;
declare const PAKKI_ENTRY: string | null;
declare const PAKKI_PRELOADS: string[];
declare const PAKKI_CSS: string[];
declare const LANGS_VERSION: string;
declare const LANGS: string[];

interface Window {
	__PAKKI_LOCALE_PREFETCH__?: {
		url: string;
		promise: Promise<Response | null>;
	};
	__MISSKEY_BOOT_CSS_READY__?: Promise<{
		ok: boolean;
		timedOut: boolean;
		failedUrls: string[];
	}>;
}
