# SportVerse Realtime Data Setup

This guide explains how to set up and use realtime data in your SportVerse app.

## Quick Start

### 1. Generate Sports Data from OpenStreetMap

The app includes a seeder script that fetches real sports locations from OpenStreetMap via the Overpass API.

**Run the seeder:**
```bash
cd /Users/sharifahshaista/apps
node seedSports.js
```

This will:
- Fetch climbing gyms, skateboard parks, hiking trails, water sports facilities, etc. from the Overpass API
- Map complex OSM difficulty tags (like `mtb:scale`, `sac_scale`) to your app's 5-level scale
- Save results to `web/src/data/sports_locations.json`
- Fall back to sample data if the API is unreachable

### 2. Data Structure

#### Sports Data (`src/data/sports_locations.json`)
```json
{
  "id": "sport_1",
  "name": "Marina Bay Rock Climbing",
  "description": "Indoor climbing gym with routes for all levels",
  "category": "urban|water|outdoor",
  "difficulty": "beginner|intermediate|advanced",
  "coordinates": "1.2867,103.8629",
  "equipment": "climbing shoes, harness, rope"
}
```

#### Facilities Data (`src/data/facilities_locations.json`)
```json
{
  "id": "facility_1",
  "name": "Marina Bay Climbing Gym",
  "type": "gym|park|water_center|climbing_wall|adventure_center",
  "location": "1 Marina Boulevard, Singapore",
  "coordinates": "1.2867,103.8629",
  "amenities": "Locker rooms, Shower, Equipment rental",
  "sports_available": "Rock climbing, Bouldering"
}
```

## Realtime Features

### Weather-Based Filtering

The app automatically filters sports based on current weather conditions.

**Setup (Optional):**
1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Add to `.env`:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

**How it works:**
- **Rain:** Hides outdoor activities, climbing, water sports
- **High Wind (>25 km/h):** Hides water sports, recommends skateboarding
- **Extreme Heat (>35°C):** Hides intensive outdoor activities
- **Extreme Cold (<10°C):** Hides water sports

### Usage in Components

Import and use the weather filtering utilities:

```javascript
import { filterSportsByWeather, fetchWeather } from '@/lib/weatherService';
import { useSportsData } from '@/hooks/useSportsData';

// In your component:
const { sports } = useSportsData();
const weather = await fetchWeather(lat, lon, apiKey);
const recommendedSports = filterSportsByWeather(sports, weather);
```

## Difficulty Mapping

The seeder script maps complex OSM tags to a simple scale:

| Sport | OSM Tag | Mapping |
|-------|---------|---------|
| **Mountain Biking** | `mtb:scale` | 0-1 → Beginner, 2-3 → Intermediate, 4-6 → Advanced |
| **Hiking** | `sac_scale` | T1-T2 → Beginner, T3 → Intermediate, T4+ → Advanced |
| **Rock Climbing** | `climbing:grade:french` | ≤3+ → Beginner, 4-5c → Intermediate, 6b+ → Advanced |
| **Whitewater** | `whitewater_grade` | I-II → Beginner, III-IV → Intermediate, V+ → Advanced |

## Project Structure

```
apps/
├── seedSports.js                    # Seeder script
├── web/
│   ├── src/
│   │   ├── data/
│   │   │   ├── sports_locations.json      # Generated sports data
│   │   │   └── facilities_locations.json  # Facilities data
│   │   ├── hooks/
│   │   │   └── useSportsData.js          # Hook to load local data
│   │   ├── lib/
│   │   │   └── weatherService.js         # Weather filtering logic
│   │   └── pages/
│   │       ├── HomePage.jsx              # Updated to use local data
│   │       ├── SportsCatalogPage.jsx     # Updated to use local data
│   │       └── FacilitiesPage.jsx        # Updated to use local data
```

## Deployment

### Production Build
```bash
npm run build
```

This creates optimized files in `dist/apps/web/`. The sports and facilities data are bundled with your app.

### Environment Variables
Create `.env.production`:
```
VITE_API_URL=https://your-api.com
VITE_WEATHER_API_KEY=your_production_key
```

## Troubleshooting

### "No data found from OSM"
- The Overpass API may be rate-limited or down
- The script falls back to sample data automatically
- Try again in a few minutes

### Sports not appearing
- Run `node seedSports.js` to regenerate data
- Check `src/data/sports_locations.json` exists
- Verify browser cache is cleared

### Weather filtering not working
- Weather API key not set or invalid
- Location coordinates missing from sports data
- Browser blocking geolocation requests

## Future Enhancements

1. **Real Facility Data:** Integrate Google Places API for live facility hours/reviews
2. **User Reviews:** Store in PocketBase alongside local data
3. **Advanced Scheduling:** Show peak hours using historical OSM traffic data
4. **Custom Difficulty:** Let users rate difficulty based on their experience

## Resources

- [OpenStreetMap Wiki](https://wiki.openstreetmap.org)
- [Overpass API Documentation](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [OSM Sport Tags](https://wiki.openstreetmap.org/wiki/Key:sport)
