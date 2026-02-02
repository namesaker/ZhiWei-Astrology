'use server';

import { searchCities, CityResult } from '@/lib/time';

export async function searchCitiesAction(query: string): Promise<CityResult[]> {
    if (!query) return [];
    // Delay slightly to simulate network if needed, but not necessary.
    return searchCities(query);
}
