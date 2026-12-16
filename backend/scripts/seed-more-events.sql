-- More demonstration events with their own photos, added after seed-demo.sql.
-- Run as the database owner. Idempotent: an event is added only when its title is not there yet.
WITH organizer AS (
  SELECT p.id FROM app.profiles p JOIN auth.users u ON u.id = p.id WHERE u.email = 'team@natureguard.demo'
),
new_events (type, title, description, location, meeting_point, distance, difficulty, starts_at, ends_at, capacity, fee, shared, photo) AS (
  VALUES
    ('hiking', 'Uludağ Snow Hike',
     E'A day in the snow on Uludağ, walking through fir forest to open slopes above the tree line.\n\nWe leave early from Istanbul and drive back the same evening. Snowshoes are provided. You need waterproof boots and warm layers.',
     'Uludağ National Park, Bursa', 'Kadıköy Pier main entrance', '190 km (~3 hr drive)', 'moderate',
     timestamptz '2026-12-26 07:00+03', timestamptz '2026-12-26 19:00+03', 20, 45000, NULL::int, 'uludag'),
    ('camping', 'Abant Lake Winter Camp',
     E'Start the new year by the lake: a walk around Abant, a shared dinner by the fire, and one night in the forest.\n\nNights are below zero, so bring a sleeping bag rated for winter.',
     'Abant Lake Nature Park, Bolu', 'Kadıköy Pier main entrance', '270 km (~3 hr 15 min drive)', 'moderate',
     '2027-01-02 09:00+03', '2027-01-03 16:00+03', 10, 55000, 100000, 'abant'),
    ('hiking', 'Büyükada Island Walk',
     E'An easy loop around the largest of the Princes'' Islands, through pine woods and past old wooden houses, with sea views most of the way.\n\nFree to join. You only pay for your own ferry ticket.',
     'Büyükada, Adalar', 'Bostancı ferry pier', '30 min by ferry from Bostancı', 'easy',
     '2027-01-03 10:00+03', '2027-01-03 15:00+03', 30, 0, NULL, 'buyukada'),
    ('hiking', 'Polonezköy Trail & Village Breakfast',
     E'A gentle forest walk that starts with a long village breakfast in Polonezköy.\n\nA good choice for families and first-time hikers.',
     'Polonezköy Nature Park, Beykoz', 'Taksim Square (Atatürk Cultural Center front)', '32 km (~45 min drive)', 'easy',
     '2027-01-16 09:00+03', '2027-01-16 14:00+03', 25, 20000, NULL, 'polonezkoy'),
    ('hiking', 'Ballıkayalar Canyon Hike',
     E'We follow the stream through the rock walls of Ballıkayalar, with short scrambles and several water crossings.\n\nThe rocks can be wet. Wear boots with good grip.',
     'Ballıkayalar Nature Park, Gebze', 'Kartal metro station', '60 km (~1 hr drive)', 'hard',
     '2027-01-24 08:30+03', '2027-01-24 15:30+03', 15, 25000, NULL, 'ballikayalar'),
    ('camping', 'Ağva River Camp',
     E'A quiet weekend between two rivers and the Black Sea. We camp near the Göksu, walk to the beach, and cook together.\n\nFirst-time campers are welcome. We help you pitch your tent.',
     'Ağva, Şile', 'Üsküdar Square', '100 km (~1 hr 45 min drive)', 'easy',
     '2027-01-30 10:00+03', '2027-01-31 15:00+03', 10, 50000, 70000, 'agva'),
    ('hiking', 'Belgrad Forest Lake Walk',
     E'An easy Sunday walk to the old reservoirs of Belgrad Forest, with a tea break by the water.\n\nMostly flat, about 8 km on wide paths.',
     'Belgrad Forest, Sarıyer', 'Bahçeköy entrance car park', '25 km (~40 min drive)', 'easy',
     '2027-02-14 10:00+03', '2027-02-14 14:00+03', 30, 0, NULL, 'belgrad-lake'),
    ('camping', 'Cappadocia Valleys Weekend',
     E'Two days on foot between the rock valleys of Cappadocia, with one night in camp and a sunrise walk.\n\nA small group with one car, so places are limited.',
     'Göreme, Nevşehir', 'Kadıköy Pier main entrance', '730 km (~8 hr drive)', 'moderate',
     '2027-02-20 06:00+03', '2027-02-21 22:00+03', 5, 120000, 250000, 'cappadocia'),
    ('camping', 'Lycian Way Coast Camp',
     E'The first stage of the Lycian Way, from the hills above Ölüdeniz, with the lagoon below and one night in camp.\n\nThe path is rocky with long climbs. You carry your own pack.',
     'Ölüdeniz, Fethiye', 'Kadıköy Pier main entrance', '800 km (~9 hr drive)', 'hard',
     '2027-03-06 08:00+03', '2027-03-07 17:00+03', 8, 150000, 300000, 'lycian-way')
),
inserted AS (
  INSERT INTO app.events (organizer_id, type, title, description, location, meeting_point, distance_from_center, difficulty,
    starts_at, ends_at, capacity, fee_kurus, estimated_shared_cost_kurus, cover_image_url, whatsapp_link, status, published_at)
  SELECT organizer.id, n.type, n.title, n.description, n.location, n.meeting_point, n.distance, n.difficulty,
    n.starts_at, n.ends_at, n.capacity, n.fee, n.shared,
    'https://natureguard-web.vercel.app/Assets/images/places/' || n.photo || '.jpg',
    'https://chat.whatsapp.com/natureguard-demo', 'published', now()
  FROM new_events n CROSS JOIN organizer
  WHERE NOT EXISTS (SELECT 1 FROM app.events e WHERE e.title = n.title AND e.organizer_id = organizer.id)
  RETURNING id, type
)
INSERT INTO app.event_tools (event_id, name)
SELECT inserted.id, tool
FROM inserted
CROSS JOIN LATERAL unnest(CASE inserted.type
  WHEN 'camping' THEN ARRAY['Tent', 'Sleeping bag', 'Head torch', 'Warm layers']
  ELSE ARRAY['Hiking boots', 'Water bottle', 'Rain jacket']
END) AS tool;

-- Photos for the first set of events.
UPDATE app.events e
SET cover_image_url = 'https://natureguard-web.vercel.app/Assets/images/places/' || photos.file || '.jpg'
FROM (VALUES
  ('Sunrise Hike at Polonezköy', 'polonezkoy'),
  ('Belgrad Forest Loop', 'belgrad-trail'),
  ('Pine Forest Camping & Stargazing', 'yedigoller'),
  ('Kilyos Coastal Walk', 'kilyos'),
  ('Şile Winter Beach Camp', 'sile')
) AS photos (title, file)
WHERE e.title = photos.title
  AND e.cover_image_url IS NULL
  AND e.organizer_id = (SELECT p.id FROM app.profiles p JOIN auth.users u ON u.id = p.id WHERE u.email = 'team@natureguard.demo');
