/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import locales from 'locales';
import type { ILocale, Locale, Locales, ParameterizedString } from 'locales';
import { languages } from './const.js';

export type Language = typeof languages[number];

export declare function build(): Locales;
export declare const localesVersion: string;
export { locales, languages };
export type { Locale, Locales, ILocale, ParameterizedString };
export default locales;
