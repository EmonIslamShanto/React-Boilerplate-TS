import { DateTime, Settings } from 'luxon';

// Configure Luxon default timezone
Settings.defaultZone = 'local';

export const dateUtils = {
    // Format date to different formats
    formatDate: (date: string | Date, format: string = 'yyyy-MM-dd'): string => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.toFormat(format);
    },

    // Format date to relative time (e.g., "2 hours ago")
    formatRelative: (date: string | Date): string => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.toRelative() || '';
    },

    // Format date to localized string
    formatLocalized: (date: string | Date, options?: Intl.DateTimeFormatOptions): string => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.toLocaleString(options || DateTime.DATETIME_MED);
    },

    // Get start of day
    startOfDay: (date: string | Date): DateTime => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.startOf('day');
    },

    // Get end of day
    endOfDay: (date: string | Date): DateTime => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.endOf('day');
    },

    // Add/subtract time
    addTime: (date: string | Date, duration: { years?: number; months?: number; days?: number; hours?: number; minutes?: number; seconds?: number }): DateTime => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.plus(duration);
    },

    // Check if date is valid
    isValid: (date: string | Date): boolean => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.isValid;
    },

    // Convert timezone
    convertTimezone: (date: string | Date, timezone: string): DateTime => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt.setZone(timezone);
    },

    // Get current timestamp
    now: (): DateTime => DateTime.now(),

    // Get current timestamp in UTC
    utcNow: (): DateTime => DateTime.utc(),

    // Format duration (e.g., "2 hours 30 minutes")
    formatDuration: (milliseconds: number): string => {
        const duration = DateTime.fromMillis(milliseconds);
        const diff = duration.diff(DateTime.fromMillis(0));
        return diff.toHuman() || '';
    },

    // Check if date is in past
    isPast: (date: string | Date): boolean => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt < DateTime.now();
    },

    // Check if date is in future
    isFuture: (date: string | Date): boolean => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        return dt > DateTime.now();
    },

    // Check if date is today
    isToday: (date: string | Date): boolean => {
        const dt = typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date);
        const today = DateTime.now();
        return dt.hasSame(today, 'day');
    },

    // Get time zone list
    getTimezones: (): string[] => {
        return Intl.supportedValuesOf('timeZone');
    },

    // Get current timezone
    getCurrentTimezone: (): string => {
        return DateTime.now().zoneName || 'UTC';
    },
};
