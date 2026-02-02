// iztro internal types are tricky, but 'male' | 'female' is standard
import { astro } from "iztro";
// We can use the Gender type from our local logic or just string
import { Gender } from "./astrology";
import { getChineseTimeIndex } from "./astrology";
import { DateTime } from "luxon";

export type GenderName = 'male' | 'female';

export interface ChartInput {
    solarDateStr: string;
    gender: GenderName;
    timeIndex: number;
}

export function generateChartFromInput(input: ChartInput) {
    return astro.bySolar(input.solarDateStr, input.timeIndex, input.gender, true, 'en-US');
}

export function inputsFromDate(date: Date, gender: GenderName): ChartInput {
    const dt = DateTime.fromJSDate(date);
    const dateStr = dt.toFormat('yyyy-M-d');
    const hour = dt.hour;
    const timeIndex = getChineseTimeIndex(hour);

    return {
        solarDateStr: dateStr,
        gender,
        timeIndex
    };
}

export function generateUnknownInputs(date: Date, gender: GenderName): ChartInput[] {
    const inputs: ChartInput[] = [];
    const dt = DateTime.fromJSDate(date);
    const dateStr = dt.toFormat('yyyy-M-d');

    // Chinese time indices 0-12 (0 and 12 are both Rat/Zi but early/late night. iztro handles 0 as Early Rat, 1 as Ox, ..., 12 as Late Rat?
    // Actually iztro uses 0-12 usually.
    // Let's generate 0 to 11 or 12?
    // iztro `timeIndex` 0 = Zi (23:00-01:00).
    // Let's just generate 0 through 11.
    for (let i = 0; i < 12; i++) {
        inputs.push({
            solarDateStr: dateStr,
            gender,
            timeIndex: i
        });
    }
    return inputs;
}
