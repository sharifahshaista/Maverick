import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Singapore Bounding Box
const BOUNDS = '1.1304753,103.6920359,1.4504753,104.0120359';

// Map complex OSM tags to simple difficulty scale (1-5)
const calculateDifficulty = (tags) => {
  // Mountain Biking (scale 0-6)
  if (tags['mtb:scale']) {
    const scale = parseInt(tags['mtb:scale']);
    if (scale <= 1) return 'beginner';
    if (scale <= 3) return 'intermediate';
    return 'advanced';
  }

  // Hiking (SAC Scale)
  if (tags['sac_scale']) {
    const scale = tags['sac_scale'];
    if (scale.includes('T1') || scale.includes('T2')) return 'beginner';
    if (scale.includes('T3')) return 'intermediate';
    return 'advanced';
  }

  // Rock Climbing (French Grade)
  if (tags['climbing:grade:french']) {
    const grade = tags['climbing:grade:french'];
    if (grade <= '3+') return 'beginner';
    if (grade <= '5c') return 'intermediate';
    return 'advanced';
  }

  // Whitewater
  if (tags['whitewater_grade']) {
    const grade = tags['whitewater_grade'];
    if (grade === 'I' || grade === 'II') return 'beginner';
    if (grade === 'III' || grade === 'IV') return 'intermediate';
    return 'advanced';
  }

  // Default
  return 'intermediate';
};

const mapSportCategory = (sport) => {
  if (sport.includes('climbing') || sport.includes('via_ferrata')) return 'outdoor';
  if (sport.includes('swim') || sport.includes('kayak') || sport.includes('water')) return 'water';
  if (sport.includes('skate') || sport.includes('parkour')) return 'urban';
  return 'outdoor';
};

const fetchSports = async () => {
  try {
    console.log('🌍 Fetching data from OpenStreetMap (Overpass API)...');
    console.log('This may take a moment...\n');

    const query = `
      [bbox:${BOUNDS}];
      (
        node["sport"~"climbing|skateboard|parkour|bmx|mtb|hiking|kayaking|swimming"];
        way["sport"~"climbing|skateboard|parkour|bmx|mtb|hiking|kayaking|swimming"];
        relation["sport"~"climbing|skateboard|parkour|bmx|mtb|hiking|kayaking|swimming"];
      );
      out center 20;
    `;

    const response = await axios.post(
      'https://overpass-api.de/api/interpreter',
      `data=${encodeURIComponent(query)}`,
      { timeout: 30000 }
    );

    if (!response.data.elements || response.data.elements.length === 0) {
      console.log('⚠️  No data found from OSM, generating sample data...');
      generateSampleData();
      return;
    }

    const sportsData = response.data.elements
      .filter(item => item.tags?.name)
      .map((item, idx) => ({
        id: `sport_${idx}`,
        name: item.tags.name,
        description: item.tags.description || `Discover ${item.tags.name}`,
        category: mapSportCategory(item.tags.sport || ''),
        difficulty: calculateDifficulty(item.tags),
        coordinates: item.lat
          ? `${item.lat},${item.lon}`
          : item.center
          ? `${item.center.lat},${item.center.lon}`
          : null,
        equipment: item.tags.equipment || '',
      }))
      .filter(item => item.coordinates);

    // Create data directory if it doesn't exist
    const dataDir = path.join(__dirname, 'src/data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(
      path.join(dataDir, 'sports_locations.json'),
      JSON.stringify(sportsData, null, 2)
    );

    console.log(`✅ Success! Saved ${sportsData.length} sports locations`);
    console.log(`📁 File: src/data/sports_locations.json\n`);
  } catch (error) {
    console.error('❌ Error fetching from OSM:', error.message);
    console.log('📝 Generating sample data instead...\n');
    generateSampleData();
  }
};

const generateSampleData = () => {
  const sampleData = [
    {
      id: 'sport_1',
      name: 'Marina Bay Rock Climbing',
      description: 'Indoor climbing gym with routes for all levels',
      category: 'urban',
      difficulty: 'beginner',
      coordinates: '1.2867,103.8629',
      equipment: 'climbing shoes, harness, rope',
    },
    {
      id: 'sport_2',
      name: 'Sentosa Skateboard Park',
      description: 'Popular skateboarding destination with various ramps',
      category: 'urban',
      difficulty: 'intermediate',
      coordinates: '1.2490,103.8303',
      equipment: 'skateboard, protective gear',
    },
    {
      id: 'sport_3',
      name: 'East Coast Kayaking',
      description: 'Beginner-friendly kayaking spot',
      category: 'water',
      difficulty: 'beginner',
      coordinates: '1.3038,103.9065',
      equipment: 'kayak, life jacket, paddle',
    },
    {
      id: 'sport_4',
      name: 'Macritchie Mountain Biking Trail',
      description: 'Challenging mountain biking trails',
      category: 'outdoor',
      difficulty: 'advanced',
      coordinates: '1.3441,103.8377',
      equipment: 'mountain bike, helmet, gloves',
    },
    {
      id: 'sport_5',
      name: 'Changi Beach Swimming',
      description: 'Safe swimming area with facilities',
      category: 'water',
      difficulty: 'beginner',
      coordinates: '1.3710,103.9867',
      equipment: 'swimsuit, goggles',
    },
    {
      id: 'sport_6',
      name: 'Bishan Park Parkour Zone',
      description: 'Urban parkour training area',
      category: 'urban',
      difficulty: 'intermediate',
      coordinates: '1.3526,103.8398',
      equipment: 'athletic shoes, comfortable clothing',
    },
    {
      id: 'sport_7',
      name: 'Bukit Timah Hiking Trail',
      description: 'Scenic hiking with panoramic views',
      category: 'outdoor',
      difficulty: 'intermediate',
      coordinates: '1.3521,103.8181',
      equipment: 'hiking shoes, water bottle, backpack',
    },
    {
      id: 'sport_8',
      name: 'Kranji Equestrian Centre',
      description: 'Horse riding lessons and trails',
      category: 'outdoor',
      difficulty: 'beginner',
      coordinates: '1.3825,103.7467',
      equipment: 'riding boots, helmet, riding attire',
    },
  ];

  const dataDir = path.join(__dirname, 'src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(dataDir, 'sports_locations.json'),
    JSON.stringify(sampleData, null, 2)
  );

  console.log(`✅ Generated ${sampleData.length} sample sports locations`);
  console.log(`📁 File: src/data/sports_locations.json\n`);
};

fetchSports();
