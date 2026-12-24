/**
 * fallback-snapshot.js
 * Developer utility — refreshes the static fallback data from the live API.
 *
 * Run when Admin Panel changes are significant enough to update the fallback:
 *   node scripts/fallback-snapshot.js
 *   OR: npm run fallback:snapshot
 *
 * What it does:
 *   1. Fetches /api/settings, /api/faqs, /api/gallery (published)
 *   2. Prints a summary of what was found
 *   3. Downloads public images and saves to frontend/public/fallback/
 *   4. Updates src/data/fallback/settings.json with current settings
 *
 * What it does NOT do:
 *   - Modify existing data/*.js files directly (manual step required)
 *   - Run when backend is offline (exits cleanly with an error)
 *   - Store private admin data, JWT tokens, or sensitive info
 *
 * After running: commit the updated fallback/ files and redeploy the frontend.
 */

import fs   from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname  = path.dirname(fileURLToPath(import.meta.url));
const ROOT       = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'frontend', 'public', 'fallback');
const DATA_DIR   = path.join(ROOT, 'frontend', 'src', 'data', 'fallback');

const API_BASE = process.env.API_URL
  || process.argv[2]
  || 'https://api.tilakglobalschool.com/api';

console.log(`\n📡 API base: ${API_BASE}`);
console.log(`📁 Output:   ${PUBLIC_DIR}\n`);

// ── Helpers ───────────────────────────────────────────────────────────────────

async function apiFetch(endpoint) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  const json = await res.json();
  return json.data ?? json;
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    ensureDir(path.dirname(destPath));
    const file = fs.createWriteStream(destPath);
    https.get(url, res => {
      if (res.statusCode !== 200) {
        file.close();
        reject(new Error(`HTTP ${res.statusCode} — ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', reject);
  });
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  // 1. Verify backend is reachable
  console.log('🔍 Checking backend connectivity...');
  let settings;
  try {
    const r = await apiFetch('/settings');
    settings = r.settings ?? r;
    console.log('✅ Backend reachable. School:', settings?.schoolName || 'Tilak Global School');
  } catch (err) {
    console.error('❌ Cannot reach backend:', err.message);
    console.error('   Run the backend first, or pass the API URL as an argument:');
    console.error('   node scripts/fallback-snapshot.js https://api.tilakglobalschool.com/api');
    process.exit(1);
  }

  // 2. Save settings snapshot
  ensureDir(DATA_DIR);
  const safeSettings = {
    schoolName:          settings.schoolName         || '',
    schoolSubtitle:      settings.schoolSubtitle     || '',
    topBarTagline:       settings.topBarTagline      || '',
    phone:               settings.phone              || '',
    email:               settings.email              || '',
    address:             settings.address            || '',
    whatsappNumber:      settings.whatsappNumber     || '',
    officeTimings:       settings.officeTimings      || '',
    admissionSession:    settings.admissionSession   || '',
    admissionBannerText: settings.admissionBannerText|| '',
    directorName:        settings.directorName       || '',
    directorDesignation: settings.directorDesignation|| '',
    logoUrl:             settings.logoUrl            || '',
    cbseAffiliationNo:   settings.cbseAffiliationNo  || '',
    cbseSchoolCode:      settings.cbseSchoolCode      || '',
    socialLinks:         settings.socialLinks         || {},
  };
  fs.writeFileSync(
    path.join(DATA_DIR, 'settings.json'),
    JSON.stringify(safeSettings, null, 2)
  );
  console.log('✅ Saved: data/fallback/settings.json');

  // 3. Download logo
  if (safeSettings.logoUrl) {
    const logoDir = path.join(PUBLIC_DIR, 'logo');
    try {
      await downloadFile(safeSettings.logoUrl, path.join(logoDir, 'school-logo.webp'));
      console.log('✅ Downloaded: fallback/logo/school-logo.webp');
    } catch (err) {
      console.warn('⚠️  Logo download failed:', err.message);
    }
  }

  // 4. Fetch published gallery images and download thumbnails
  let galleryCount = 0;
  try {
    const r = await apiFetch('/gallery?limit=50&status=published');
    const images = r.images ?? [];
    const galleryDir = path.join(PUBLIC_DIR, 'gallery');
    ensureDir(galleryDir);

    // Save manifest
    const manifest = images.map(img => ({
      id:       img._id,
      caption:  img.caption || '',
      altText:  img.altText || '',
      category: img.category || '',
      imageUrl: img.imageUrl || '',
      order:    img.order ?? 0,
    }));
    fs.writeFileSync(
      path.join(DATA_DIR, 'gallery.json'),
      JSON.stringify(manifest, null, 2)
    );

    // Download first 20 images
    for (const img of images.slice(0, 20)) {
      if (!img.imageUrl?.startsWith('http')) continue;
      const fname = `${slugify(img.caption || img._id)}.webp`;
      try {
        await downloadFile(img.imageUrl, path.join(galleryDir, fname));
        galleryCount++;
      } catch { /* skip failed downloads */ }
    }
    console.log(`✅ Gallery: saved manifest (${images.length} items), downloaded ${galleryCount} images`);
  } catch (err) {
    console.warn('⚠️  Gallery fetch failed:', err.message);
  }

  // 5. Summary
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ Fallback snapshot complete!');
  console.log('');
  console.log('📋 Next steps:');
  console.log('   1. Review frontend/public/fallback/ for downloaded images');
  console.log('   2. Review frontend/src/data/fallback/ for JSON snapshots');
  console.log('   3. If content changed significantly, manually update data/*.js');
  console.log('   4. git add -A && git commit -m "chore: refresh fallback snapshot"');
  console.log('   5. Push and redeploy the frontend');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

main().catch(err => {
  console.error('❌ Snapshot failed:', err.message);
  process.exit(1);
});
