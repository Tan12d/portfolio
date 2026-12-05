/**
 * Current weather in Jamshedpur for the footer, from Open-Meteo (free, no key).
 * Fetched on the server and cached for 15 minutes (Open-Meteo updates every 15), so visitors'
 * browsers never contact the weather service and it sees one request per quarter hour at most.
 */
const LAT = 22.8046, LNG = 86.2029; // central Jamshedpur, same as the map pin

/** WMO weather codes -> a short label and an icon key. */
function describe(code: number): { label: string; icon: string } {
  if (code === 0) return { label: "Clear", icon: "clear" };
  if (code <= 2) return { label: "Partly cloudy", icon: "partly" };
  if (code === 3) return { label: "Overcast", icon: "cloud" };
  if (code === 45 || code === 48) return { label: "Foggy", icon: "fog" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "drizzle" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rain", icon: "rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Snow", icon: "snow" };
  if (code >= 95) return { label: "Thunderstorm", icon: "storm" };
  return { label: "Cloudy", icon: "cloud" };
}

export async function GET() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LNG}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m&timezone=Asia%2FKolkata`;
  const r = await fetch(url, { next: { revalidate: 900 }, signal: AbortSignal.timeout(6_000) }).catch(() => null);
  if (!r?.ok) return Response.json({ error: "Weather unavailable." }, { status: 502 });
  const c = (await r.json()).current;
  if (!c) return Response.json({ error: "Weather unavailable." }, { status: 502 });
  const { label, icon } = describe(c.weather_code);
  return Response.json({
    temp: Math.round(c.temperature_2m),
    feels: Math.round(c.apparent_temperature),
    humidity: Math.round(c.relative_humidity_2m),
    wind: Math.round(c.wind_speed_10m),
    label,
    icon,
    day: c.is_day === 1,
  });
}
