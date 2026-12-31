export const parseDate = (value) => {
    if (typeof value !== 'string' || value.trim() === '') return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
};

export const daysBetween = (start, end) => {
    const startDate = parseDate(start);
    const endDate = parseDate(end);
    if (!startDate || !endDate) return undefined;
    return Math.round((endDate.getTime() - startDate.getTime()) / 86400000);
};

const calendarInput = /^(\d{4}-\d{2}-\d{2})(?:[T ](.+))?$/;
const clockWithOptionalOffset = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/;

const calendarDay = (value) => {
    if (typeof value !== 'string') return undefined;
    const match = calendarInput.exec(value.trim());
    if (!match || (match[2] && !clockWithOptionalOffset.test(match[2]))) return undefined;
    // Date-only ISO strings use UTC. Check for rollover such as February 30.
    const date = parseDate(match[1]);
    if (!date || date.getUTCFullYear() === 0 || date.toISOString().slice(0, 10) !== match[1]) return undefined;
    return date.getTime() / 86400000;
};

/** Signed distance between the written dates, before any offset conversion. */
export const calendarDaysBetween = (start, end) => {
    const first = calendarDay(start);
    const last = calendarDay(end);
    if (first === undefined || last === undefined) return undefined;
    return last - first;
};

export const isLeapYear = (year) =>
    Number.isSafeInteger(year) && year >= 1 && year <= 9999 &&
    (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0));
