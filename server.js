const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

let locations = [
  { id: 1, city: "New York", spot: "Statue of Liberty — Liberty Island", reward: 0.75, lat: 40.6892, lng: -74.0445, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Lady_Liberty_under_a_blue_sky_%28cropped%29.jpg/1000px-Lady_Liberty_under_a_blue_sky_%28cropped%29.jpg", claimed: false },
  { id: 2, city: "New York", spot: "Times Square — Red Steps", reward: 0.75, lat: 40.7580, lng: -73.9855, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/1000px-New_york_times_square-terabass.jpg", claimed: false },
  { id: 3, city: "Los Angeles", spot: "Hollywood Sign — Mount Lee overlook", reward: 0.75, lat: 34.1341, lng: -118.3215, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Hollywood_Sign_%28Zuschnitt%29.jpg/1000px-Hollywood_Sign_%28Zuschnitt%29.jpg", claimed: false },
  { id: 4, city: "Paris", spot: "Eiffel Tower — Champ de Mars", reward: 0.75, lat: 48.8584, lng: 2.2945, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/1000px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg", claimed: false },
  { id: 5, city: "San Francisco", spot: "Golden Gate Bridge — Vista Point", reward: 0.5, lat: 37.8199, lng: -122.4783, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/1000px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg", claimed: false },
  { id: 6, city: "Arizona", spot: "Grand Canyon — Mather Point", reward: 0.5, lat: 36.1069, lng: -112.1129, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Canyon_River_Tree_%28165872763%29.jpeg/1000px-Canyon_River_Tree_%28165872763%29.jpeg", claimed: false },
  { id: 7, city: "Las Vegas", spot: "Welcome to Fabulous Las Vegas sign", reward: 0.5, lat: 36.0822, lng: -115.1728, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Welcome_to_Fabulous_Las_Vegas.jpg/1000px-Welcome_to_Fabulous_Las_Vegas.jpg", claimed: false },
  { id: 8, city: "Rome", spot: "Colosseum — Piazza del Colosseo", reward: 0.5, lat: 41.8902, lng: 12.4922, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/1000px-Colosseo_2020.jpg", claimed: false },
  { id: 9, city: "Sydney", spot: "Sydney Opera House — Bennelong Point", reward: 0.5, lat: -33.8568, lng: 151.2153, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Sydney_Australia._%2821339175489%29.jpg/1000px-Sydney_Australia._%2821339175489%29.jpg", claimed: false },
  { id: 10, city: "Rio de Janeiro", spot: "Christ the Redeemer — Corcovado summit", reward: 0.5, lat: -22.9519, lng: -43.2105, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Aerial_view_of_the_Statue_of_Christ_the_Redeemer.jpg/1000px-Aerial_view_of_the_Statue_of_Christ_the_Redeemer.jpg", claimed: false },
  { id: 11, city: "Dubai", spot: "Burj Khalifa — fountain plaza", reward: 0.5, lat: 25.1972, lng: 55.2744, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/1000px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg", claimed: false },
  { id: 12, city: "Agra", spot: "Taj Mahal — main gate", reward: 0.5, lat: 27.1751, lng: 78.0421, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1000px-Taj_Mahal_%28Edited%29.jpeg", claimed: false },
  { id: 13, city: "Seattle", spot: "Space Needle — base plaza", reward: 0.25, lat: 47.6205, lng: -122.3493, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Space_Needle_2011-07-04.jpg/1000px-Space_Needle_2011-07-04.jpg", claimed: false },
  { id: 14, city: "St. Louis", spot: "Gateway Arch — riverfront", reward: 0.25, lat: 38.6247, lng: -90.1848, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St_Louis_night_expblend_cropped.jpg/1000px-St_Louis_night_expblend_cropped.jpg", claimed: false },
  { id: 15, city: "Chicago", spot: "Cloud Gate (The Bean) — Millennium Park", reward: 0.25, lat: 41.8827, lng: -87.6233, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cloud_Gate_%28The_Bean%29_from_east%27.jpg/1000px-Cloud_Gate_%28The_Bean%29_from_east%27.jpg", claimed: false },
  { id: 16, city: "Washington", spot: "Lincoln Memorial — steps", reward: 0.25, lat: 38.8893, lng: -77.0502, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Aerial_view_of_Lincoln_Memorial_-_east_side_EDIT.jpeg/1000px-Aerial_view_of_Lincoln_Memorial_-_east_side_EDIT.jpeg", claimed: false },
  { id: 17, city: "Miami", spot: "South Beach — Ocean Drive", reward: 0.25, lat: 25.7907, lng: -80.1300, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Ocean_drive_day_2009j.JPG/1000px-Ocean_drive_day_2009j.JPG", claimed: false },
  { id: 18, city: "South Dakota", spot: "Mount Rushmore — Grand View Terrace", reward: 0.25, lat: 43.8791, lng: -103.4591, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Mount_Rushmore_detail_view_%28100MP%29.jpg/1000px-Mount_Rushmore_detail_view_%28100MP%29.jpg", claimed: false },
  { id: 19, city: "London", spot: "Big Ben — Westminster Bridge", reward: 0.25, lat: 51.5007, lng: -0.1246, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Elizabeth_Tower%2C_June_2022.jpg/1000px-Elizabeth_Tower%2C_June_2022.jpg", claimed: false },
  { id: 20, city: "Tokyo", spot: "Shibuya Scramble Crossing", reward: 0.25, lat: 35.6595, lng: 139.7004, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shibuya_Crossing%2C_Aerial.jpg/1000px-Shibuya_Crossing%2C_Aerial.jpg", claimed: false },
  { id: 21, city: "Berlin", spot: "Brandenburg Gate — Pariser Platz", reward: 0.25, lat: 52.5163, lng: 13.3777, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/1000px-Brandenburger_Tor_abends.jpg", claimed: false },
  { id: 22, city: "Barcelona", spot: "Sagrada Família — Plaça de Gaudí", reward: 0.25, lat: 41.4036, lng: 2.1744, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Sagrada_Familia_01.jpg/1000px-Sagrada_Familia_01.jpg", claimed: false },
  { id: 23, city: "Singapore", spot: "Marina Bay Sands — waterfront promenade", reward: 0.25, lat: 1.2834, lng: 103.8607, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Marina_Bay_Sands_%28I%29.jpg/1000px-Marina_Bay_Sands_%28I%29.jpg", claimed: false },
  { id: 24, city: "Cairo", spot: "Great Pyramid of Giza — plateau", reward: 0.25, lat: 29.9792, lng: 31.1342, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/1000px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg", claimed: false },
];

let claims = [];
let wallets = [];

app.get('/api/locations', (req, res) => res.json(locations));

app.get('/api/locations/:id', (req, res) => {
  const loc = locations.find(l => l.id == req.params.id);
  if (!loc) return res.status(404).json({ error: 'Not found' });
  res.json(loc);
});

app.post('/api/claims', (req, res) => {
  const { locationId, wallet, videoUrl } = req.body;
  const claim = { id: claims.length + 1, locationId, wallet, status: 'pending', videoUrl, createdAt: new Date() };
  claims.push(claim);
  res.json(claim);
});

app.get('/api/claims', (req, res) => res.json(claims));

app.post('/api/wallet', (req, res) => {
  const { address } = req.body;
  let w = wallets.find(x => x.address === address);
  if (!w) {
    w = { id: wallets.length + 1, address, balance: 0, createdAt: new Date() };
    wallets.push(w);
  }
  res.json(w);
});

app.get('/api/wallet/:address', (req, res) => {
  const w = wallets.find(x => x.address === req.params.address);
  if (!w) return res.status(404).json({ error: 'Not found' });
  res.json(w);
});

app.get('/api/reset', (req, res) => {
  claims = [];
  wallets = [];
  locations.forEach(l => { l.claimed = false; l.claimedBy = null; });
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
