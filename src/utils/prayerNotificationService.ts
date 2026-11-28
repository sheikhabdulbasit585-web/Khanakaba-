import { getPrayerSchedule, PrayerTimeSchedule } from '../data/prayerTimes2026_2027';

interface PrayerTimeParsed {
  name: string;
  timeStr: string;
  totalMinutes: number;
}

// Helper to convert "05:12 AM" or "12:30 PM" to minutes from midnight
function parseTimeToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const parts = timeStr.trim().split(' ');
  if (parts.length < 2) return 0;
  const [time, modifier] = parts;
  let [hours, minutes] = time.split(':').map(Number);
  
  if (modifier.toUpperCase() === 'PM' && hours < 12) {
    hours += 12;
  }
  if (modifier.toUpperCase() === 'AM' && hours === 12) {
    hours = 0;
  }
  return hours * 60 + minutes;
}

export function startPrayerNotificationChecker(cityName: string = 'Makkah'): () => void {
  let intervalId: any = null;

  const checkPrayers = () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    const currentDay = now.getDate();

    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentTotalMinutes = currentHours * 60 + currentMinutes;

    const schedule: PrayerTimeSchedule = getPrayerSchedule(cityName, currentYear, currentMonth);

    const prayers: PrayerTimeParsed[] = [
      { name: 'Fajr', timeStr: schedule.fajr, totalMinutes: parseTimeToMinutes(schedule.fajr) },
      { name: 'Sunrise', timeStr: schedule.sunrise, totalMinutes: parseTimeToMinutes(schedule.sunrise) },
      { name: 'Dhuhr', timeStr: schedule.dhuhr, totalMinutes: parseTimeToMinutes(schedule.dhuhr) },
      { name: 'Asr', timeStr: schedule.asr, totalMinutes: parseTimeToMinutes(schedule.asr) },
      { name: 'Maghrib', timeStr: schedule.maghrib, totalMinutes: parseTimeToMinutes(schedule.maghrib) },
      { name: 'Isha', timeStr: schedule.isha, totalMinutes: parseTimeToMinutes(schedule.isha) }
    ];

    const notifiedKey = `khana_kaba_notified_${currentYear}_${currentMonth}_${currentDay}`;
    let notifiedMap: Record<string, boolean> = {};
    try {
      const saved = localStorage.getItem(notifiedKey);
      if (saved) notifiedMap = JSON.parse(saved);
    } catch (e) {
      notifiedMap = {};
    }

    prayers.forEach(prayer => {
      const diffMinutes = prayer.totalMinutes - currentTotalMinutes;

      // Alert 15 minutes before approach
      const alert15Key = `${prayer.name}_15min`;
      if (diffMinutes === 15 && !notifiedMap[alert15Key]) {
        try {
          new Notification(`⏳ Prayer Approaching: ${prayer.name} in 15 mins`, {
            body: `${prayer.name} prayer time for ${cityName} is at ${prayer.timeStr}. Prepare for Wudu!`,
            icon: '/icon.svg'
          });
          notifiedMap[alert15Key] = true;
          localStorage.setItem(notifiedKey, JSON.stringify(notifiedMap));
        } catch (err) {
          console.error('Notification error:', err);
        }
      }

      // Alert exact time arrival (diffMinutes === 0)
      const alert0Key = `${prayer.name}_exact`;
      if (diffMinutes === 0 && !notifiedMap[alert0Key]) {
        try {
          new Notification(`🕌 Blessed Prayer Time: ${prayer.name}`, {
            body: `${prayer.name} prayer has now begun in ${cityName} (${prayer.timeStr}). Hayya 'alas-salah!`,
            icon: '/icon.svg'
          });
          notifiedMap[alert0Key] = true;
          localStorage.setItem(notifiedKey, JSON.stringify(notifiedMap));
        } catch (err) {
          console.error('Notification error:', err);
        }
      }
    });
  };

  // Run immediately and then every 30 seconds
  checkPrayers();
  intervalId = setInterval(checkPrayers, 30000);

  return () => {
    if (intervalId) clearInterval(intervalId);
  };
}
