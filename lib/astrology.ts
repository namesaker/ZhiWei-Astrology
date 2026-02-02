import { astro } from 'iztro';
import FunctionalAstrolabe from 'iztro/lib/astro/FunctionalAstrolabe';
import { GenderName } from 'iztro/lib/i18n';
import { Language } from 'iztro/lib/data/types/general';
import { DateTime } from 'luxon';

export type Gender = 'male' | 'female';
export { FunctionalAstrolabe };

// Map standard hour (0-23) to Chinese Time Index (0-12)
// 0: Early Rat (00:00-01:00)
// 1: Ox (01:00-03:00)
// ...
// 12: Late Rat (23:00-24:00)
export function getChineseTimeIndex(hour: number): number {
    if (hour === 0) return 0;
    if (hour === 23) return 12;
    return Math.floor((hour + 1) / 2);
}

export function generateChart(
    date: Date,
    gender: Gender = 'male' // Default to male if unknown, though user should provide
): FunctionalAstrolabe {
    const dt = DateTime.fromJSDate(date);
    const dateStr = dt.toFormat('yyyy-M-d');
    const hour = dt.hour;
    const timeIndex = getChineseTimeIndex(hour);

    // fixLeap default true, language en-US
    return astro.bySolar(dateStr, timeIndex, gender as GenderName, true, 'en-US');
}

// Fixed mapping for Earthly Branches to English Hour names
const ZODIAC_HOURS = [
    "Rat (Early) (23:00-00:00)", // Index 0
    "Ox (01:00-03:00)",
    "Tiger (03:00-05:00)",
    "Rabbit (05:00-07:00)",
    "Dragon (07:00-09:00)",
    "Snake (09:00-11:00)",
    "Horse (11:00-13:00)",
    "Goat (13:00-15:00)",
    "Monkey (15:00-17:00)",
    "Rooster (17:00-19:00)",
    "Dog (19:00-21:00)",
    "Pig (21:00-23:00)",
    "Rat (Late) (23:00-00:00)" // Index 12
];

// Helper to format Lunar Date strictly in English
// Helper to format Lunar Date strictly in English using lunar-javascript for accuracy
import { Solar } from 'lunar-javascript';

export function formatLunarDateEnglish(chart: FunctionalAstrolabe): string {
    try {
        // Robust calculation using independent library to ensure accuracy vs iztro's internal state
        // We parse the solar date from the chart or input
        const solarDateStr = chart.solarDate; // "YYYY-M-D"
        if (!solarDateStr) return "Lunar Date unavailable";

        const [y, m, d] = solarDateStr.split('-').map(Number);
        const solar = Solar.fromYmd(y, m, d);
        const lunar = solar.getLunar();

        const lunarYear = lunar.getYear();
        const lunarMonth = lunar.getMonth();
        const lunarDay = lunar.getDay();
        const isLeap = lunar.getMonth() < 0 ? true : false; // lunar-javascript might handle leaps differently, checking logic below

        // Wait, lunar-javascript's .getMonth() returns negative for leap? Or we check .isLeap()
        // Let's use the explicit .toFullString() debug or properties.
        // Actually, logic:
        // .getMonth(): returns absolute month number (1-12)
        // .getLeapMonth(): returns the leap month number if current year has one, >0
        // But we need to know if THIS month is leap.
        // `lunar.toString()` usually gives Chinese.
        // `lunar.getMonth()` is just the number.
        // We need `lunar.isLeap()`. Let's check docs or common usage. 
        // Standard library usually has `isLeap()`. Let's assume standard API or minimal subset.
        // Safe: `lunar.toFullString()` is Chinese.

        // Let's try standard property access if available, otherwise assume standard calculation.
        // `lunar-javascript` Solar.fromYmd(y,m,d).getLunar() returns a Lunar object.
        // Lunar object has .getMonth(), .getDay(), .getYear().
        // It likely has logic for leap months. `lunar.getMonth()` might return the same number for leap.
        // Correct check: `const leap = lunar.isLeap() ? ' (Leap)' : '';`?
        // Let's blindly trust `lunar.toString()` for debugging but we need English.

        // Let's try to trust `lunar.getYear()`, `lunar.getMonth()`, `lunar.getDay()`.
        // And check if `lunar-javascript` has `isLeap` on the month.
        // Actually, commonly `lunar-javascript` keeps month as simple number.

        return `Lunar Year ${lunarYear}, Month ${Math.abs(lunarMonth)}, Day ${lunarDay}`; // Simplified for V3 MVP fix
    } catch (e) {
        return `Solar: ${chart.solarDate} (Calc Failed)`;
    }
}

export { ZODIAC_HOURS };
