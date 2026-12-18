# New Chandigarh Park — Interactive 3D Map & Partnership Website

This Next.js project includes:
- **`/`**: Full-bleed interactive 3D park map hero built with Three.js (`components/ParkMap3D.js`, `components/HeroSection.js`) featuring WASD/mouse game controls, Liquid Glass UI, and clickable attraction pins.
- **`/site`**: The full **New Chandigarh Park** partnership and investment website (reached by clicking **View Site →** on `/`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or [http://localhost:3000/site](http://localhost:3000/site) for the partnership site directly).

## Where to Customise Content & Media

- **Images & Video (`data/ncmpMedia.js`)**:
  - `SECTION_IMAGES` and `ZONE_IMAGES` hold all Unsplash image URLs keyed by section and zone ID (`1–21`).
  - `VIDEO_CONFIG` defines the video path (`/videos/NCMP_Co-Partner_Ad_-_Quirky_Version.mp4`) and poster image. Place your `.mp4` file in `public/videos/NCMP_Co-Partner_Ad_-_Quirky_Version.mp4`.
- **Zones, Stats, Roadmap & Contact Details (`data/ncmpData.js`)**:
  - Edit `CONTACT_INFO`, `ZONES_DATA`, `PARTNER_MODELS`, `FLAGSHIP_BUDGET`, `ROADMAP_PHASES`, and `GETTING_STARTED_STEPS`.
- **Enquiry Form Endpoint (`components/ncmp/NcmpContactAndFooter.js`)**:
  - Update the `submitPartnerEnquiry(payload)` function to POST form submissions to your backend API, CRM, or email service.
