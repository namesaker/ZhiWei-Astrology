import cityTimezones from 'city-timezones';
import { DateTime } from 'luxon';

export type CityResult = {
    name: string;
    country: string;
    timezone: string;
};

export function searchCities(query: string): CityResult[] {
    if (!query || query.length < 2) return [];

    // Get all matches
    const rawResults = cityTimezones.findFromCityStateProvince(query);

    // Sort by population descending to prioritize major cities
    // @ts-ignore - 'pop' exists in city-timezones objects usually
    rawResults.sort((a, b) => (b.pop || 0) - (a.pop || 0));

    // Dedup and map to simpler format
    const seen = new Set<string>();
    const output: CityResult[] = [];

    for (const city of rawResults) {
        // Create a unique key. For major cities, we might have duplicates with same name/country.
        // We prioritize the one with higher population (already sorted).
        const key = `${city.city}, ${city.country}`;
        if (!seen.has(key)) {
            seen.add(key);
            output.push({
                name: city.city,
                country: city.country,
                timezone: city.timezone
            });
        }
    }

    return output.slice(0, 50); // Increased limit to ensure coverage
}

export function getDateFromInput(dateStr: string, timeStr: string, timezone: string): Date {
    // Parse inputs: dateStr "YYYY-MM-DD", timeStr "HH:mm"
    // Construct luxon DateTime in the specified timezone
    const dt = DateTime.fromISO(`${dateStr}T${timeStr}`, { zone: timezone });
    return dt.toJSDate();
}
