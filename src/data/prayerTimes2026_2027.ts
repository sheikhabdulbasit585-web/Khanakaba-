export interface PrayerTimeSchedule {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

// City base prayer times (approximate seasonal variations for 2026 & 2027)
export const CITIES_PRAYER_DATABASE: Record<string, { country: string; base: PrayerTimeSchedule }> = {
  'Makkah': { country: 'Saudi Arabia', base: { fajr: '04:45 AM', sunrise: '06:05 AM', dhuhr: '12:12 PM', asr: '03:25 PM', maghrib: '05:55 PM', isha: '07:25 PM' } },
  'Madinah': { country: 'Saudi Arabia', base: { fajr: '04:48 AM', sunrise: '06:08 AM', dhuhr: '12:14 PM', asr: '03:28 PM', maghrib: '05:58 PM', isha: '07:28 PM' } },
  'Riyadh': { country: 'Saudi Arabia', base: { fajr: '04:30 AM', sunrise: '05:50 AM', dhuhr: '12:02 PM', asr: '03:15 PM', maghrib: '05:42 PM', isha: '07:12 PM' } },
  'Dubai': { country: 'UAE', base: { fajr: '05:00 AM', sunrise: '06:15 AM', dhuhr: '12:20 PM', asr: '03:35 PM', maghrib: '06:02 PM', isha: '07:32 PM' } },
  'London': { country: 'UK', base: { fajr: '03:45 AM', sunrise: '05:30 AM', dhuhr: '01:15 PM', asr: '05:10 PM', maghrib: '08:55 PM', isha: '10:30 PM' } },
  'New York': { country: 'USA', base: { fajr: '05:15 AM', sunrise: '06:30 AM', dhuhr: '01:02 PM', asr: '04:30 PM', maghrib: '07:35 PM', isha: '09:00 PM' } },
  'Istanbul': { country: 'Turkey', base: { fajr: '04:15 AM', sunrise: '05:55 AM', dhuhr: '01:08 PM', asr: '04:50 PM', maghrib: '08:15 PM', isha: '09:45 PM' } },
  'Karachi': { country: 'Pakistan', base: { fajr: '05:10 AM', sunrise: '06:25 AM', dhuhr: '12:30 PM', asr: '03:45 PM', maghrib: '06:35 PM', isha: '08:00 PM' } },
  'Cairo': { country: 'Egypt', base: { fajr: '04:20 AM', sunrise: '05:45 AM', dhuhr: '11:58 AM', asr: '03:10 PM', maghrib: '06:10 PM', isha: '07:35 PM' } },
  'Jakarta': { country: 'Indonesia', base: { fajr: '04:35 AM', sunrise: '05:50 AM', dhuhr: '12:05 PM', asr: '03:20 PM', maghrib: '06:10 PM', isha: '07:25 PM' } }
};

// Function to get prayer schedule for a specific city and year (2026 or 2027)
export function getPrayerSchedule(city: string, year: number, month: number): PrayerTimeSchedule {
  const cityData = CITIES_PRAYER_DATABASE[city] || CITIES_PRAYER_DATABASE['Makkah'];
  const base = { ...cityData.base };

  // Adjust slightly for 2027 vs 2026 or winter/summer months
  const seasonalOffsetMinutes = (month >= 5 && month <= 8) ? 15 : (month >= 11 || month <= 2) ? -15 : 0;
  const yearOffset = year === 2027 ? 1 : 0;

  // Simple adjustment simulation for realistic variations across months/years
  return {
    fajr: adjustTimeMinutes(base.fajr, seasonalOffsetMinutes + yearOffset),
    sunrise: adjustTimeMinutes(base.sunrise, seasonalOffsetMinutes),
    dhuhr: adjustTimeMinutes(base.dhuhr, yearOffset),
    asr: adjustTimeMinutes(base.asr, -seasonalOffsetMinutes),
    maghrib: adjustTimeMinutes(base.maghrib, -seasonalOffsetMinutes),
    isha: adjustTimeMinutes(base.isha, seasonalOffsetMinutes)
  };
}

function adjustTimeMinutes(timeStr: string, minutesDelta: number): string {
  const [time, period] = timeStr.split(' ');
  const [hStr, mStr] = time.split(':');
  let h = parseInt(hStr, 10);
  let m = parseInt(mStr, 10) + minutesDelta;

  if (m >= 60) {
    m -= 60;
    h += 1;
  } else if (m < 0) {
    m += 60;
    h -= 1;
  }

  if (h > 12) h -= 12;
  if (h === 0) h = 12;

  const mFormatted = m < 10 ? `0${m}` : `${m}`;
  return `${h}:${mFormatted} ${period}`;
}
