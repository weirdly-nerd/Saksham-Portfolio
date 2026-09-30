import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const isProd = process.env.NODE_ENV === 'production';

// Ensure uploads and data directories exist
const uploadsDir = path.resolve(process.cwd(), 'public/uploads');
const dataDir = path.resolve(process.cwd(), 'src/data');
const dbFilePath = path.resolve(dataDir, 'projects-db.json');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Multer storage setup for direct video and thumbnail uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${uniqueSuffix}-${cleanName}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024 // 500MB limit for ultra-high-bitrate 4K reels & video
  }
});

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// High-performance static serving with aggressive browser caching and range requests for instant video streaming
app.use('/uploads', express.static(uploadsDir, {
  maxAge: '30d',
  etag: true,
  lastModified: true,
  fallthrough: false,
  setHeaders: (res, filePath) => {
    res.setHeader('Accept-Ranges', 'bytes');
    if (filePath.endsWith('.mp4')) {
      res.setHeader('Content-Type', 'video/mp4');
    } else if (filePath.endsWith('.mov')) {
      res.setHeader('Content-Type', 'video/quicktime');
    } else if (filePath.endsWith('.webm')) {
      res.setHeader('Content-Type', 'video/webm');
    }
  }
}));

// Helper to read database
function readProjectsDb(): any[] {
  try {
    if (fs.existsSync(dbFilePath)) {
      const data = fs.readFileSync(dbFilePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading projects-db.json:', err);
  }
  return [];
}

// Helper to write database
function writeProjectsDb(projects: any[]) {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(projects, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing projects-db.json:', err);
  }
}

// Ensure database file has initial data if empty
if (!fs.existsSync(dbFilePath) || readProjectsDb().length === 0) {
  const initialData = [
    {
      id: 'proj-01',
      title: 'PROJECT 01 — CINEMATIC GOLDEN HOUR REEL',
      category: 'REELS',
      year: '2026',
      duration: '00:30',
      client: 'Creative Spec / Reel',
      aspectRatio: '9:16',
      thumbnail: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=900&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-man-in-front-of-a-sunset-42867-large.mp4',
      description: 'High-retention cinematic short-form edit featuring dynamic speed-ramping, warm golden-hour color grading, and tight rhythmic sound design synced to acoustic beats.',
      tags: ['Reel', 'Speed Ramping', 'Sound Sync', 'Color Grade'],
      colorGradingNote: 'Kodak 2383 film LUT base with warm amber highlight lift',
      soundDesignNote: 'Subtle ambient wind, riser build-up, and tactile bass drop impact'
    },
    {
      id: 'proj-02',
      title: 'PROJECT 02 — URBAN NIGHT ARCHITECTURE',
      category: 'CINEMATIC',
      year: '2026',
      duration: '01:15',
      client: 'Visual Exploration',
      aspectRatio: '16:9',
      thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-night-skyline-of-a-city-with-traffic-lights-42938-large.mp4',
      description: 'Moody, slow-burn atmospheric film piece capturing nocturnal city rhythms, car light trails, and illuminated high-rises in deep scarlet and charcoal tones.',
      tags: ['Cinematic', 'Atmospheric', 'Slow Burn', 'Color Correction'],
      colorGradingNote: 'Split toning: cool cyan shadows with glowing crimson architectural mids',
      soundDesignNote: 'Distant urban sirens, subterranean rumble, and warm vinyl crackle',
      highlight: true
    },
    {
      id: 'proj-03',
      title: 'PROJECT 03 — FASHION & LIFESTYLE NARRATIVE',
      category: 'SOCIAL MEDIA',
      year: '2025',
      duration: '00:25',
      client: 'Creator Collab',
      aspectRatio: '9:16',
      thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modeling-a-stylish-beige-coat-42777-large.mp4',
      description: 'Fast-paced editorial reel for lifestyle creator. Engineered with attention-grabbing 1.5-second opening hook, kinetic typography overlays, and seamless whip transitions.',
      tags: ['Social Hook', 'Kinetic Text', 'Lifestyle', 'Whip Pan'],
      colorGradingNote: 'Clean desaturated earthy tones with skin tone isolation',
      soundDesignNote: 'Crisp shutter clicks, paper tear textures, punchy 808 transient sync'
    },
    {
      id: 'proj-04',
      title: 'PROJECT 04 — SHORT FILM / CONCEPTUAL TEASER',
      category: 'FILMMAKING',
      year: '2025',
      duration: '02:10',
      client: 'Independent Short',
      aspectRatio: '16:9',
      thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-sky-in-a-sunset-26070-large.mp4',
      description: 'Narrative storytelling exercise combining wide-angle framing, silence tension builds, and visual motif repetitions to evoke deep emotional resonance.',
      tags: ['Filmmaking', 'Narrative', 'Aspect Ratio 2.39:1', 'Soundscape'],
      colorGradingNote: 'Low contrast cinematic film look with intentional soft highlights',
      soundDesignNote: 'Minimalist cello drone, heartbeat pulse, and room reverb design'
    },
    {
      id: 'proj-05',
      title: 'PROJECT 05 — RHYTHMIC MUSIC EDIT',
      category: 'EDITING',
      year: '2026',
      duration: '00:45',
      client: 'Personal Project',
      aspectRatio: '9:16',
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=900&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-playing-the-acoustic-guitar-42547-large.mp4',
      description: 'Precision cut-on-action sequence demonstrating micro-cuts, frame-accurate drum hit matches, subtle zoom pulses, and seamless loop design.',
      tags: ['Beat Sync', 'Micro-Cuts', 'Sound Design', 'Loop'],
      colorGradingNote: 'High contrast warm amber studio warmth',
      soundDesignNote: 'Acoustic pluck accents layered with stereo risers'
    },
    {
      id: 'proj-06',
      title: 'PROJECT 06 — TRAVEL CINEMATIC DIARY',
      category: 'CINEMATIC',
      year: '2025',
      duration: '00:50',
      client: 'Travel / Creator',
      aspectRatio: '9:16',
      thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=900&auto=format&fit=crop',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-runs-past-ground-level-shot-of-the-city-at-night-42939-large.mp4',
      description: 'Immersive visual journey with motion blur transitions, 3D camera tracker titles, natural Foley environment layering, and golden sunlight flares.',
      tags: ['Travel', 'Natural Light', 'Sound Foley', 'Transitions'],
      colorGradingNote: 'Rich sun-kissed golden hour tone with preserved natural greens',
      soundDesignNote: 'Wind rustle, gravel footsteps, atmospheric bird calls in spatial stereo'
    }
  ];
  writeProjectsDb(initialData);
}

// -------------------------------------------------------------
// BACKEND API ROUTES
// -------------------------------------------------------------

// 1. Get all projects
app.get('/api/projects', (_req, res) => {
  const projects = readProjectsDb();
  res.json({ success: true, projects });
});

// 2. Add / Post new project or reel
app.post('/api/projects', (req, res) => {
  const newProject = req.body;
  if (!newProject || !newProject.title) {
    return res.status(400).json({ success: false, error: 'Project title is required' });
  }

  const projects = readProjectsDb();
  const projectWithId = {
    ...newProject,
    id: newProject.id || `proj-${Date.now()}`,
    year: newProject.year || new Date().getFullYear().toString(),
    duration: newProject.duration || '00:30',
    tags: Array.isArray(newProject.tags) ? newProject.tags : ['Reel', 'New Edit']
  };

  // Add to beginning of archive so the newest work is prominently displayed
  projects.unshift(projectWithId);
  writeProjectsDb(projects);

  res.status(201).json({ success: true, project: projectWithId });
});

// 3. Update existing project
app.put('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const projects = readProjectsDb();
  const index = projects.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }

  projects[index] = { ...projects[index], ...updates };
  writeProjectsDb(projects);

  res.json({ success: true, project: projects[index] });
});

// 4. Delete project
app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const projects = readProjectsDb();
  const filtered = projects.filter((p) => p.id !== id);

  writeProjectsDb(filtered);
  res.json({ success: true, message: 'Project deleted' });
});

// 5. Direct File Upload (Video or Thumbnail)
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file received' });
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({
    success: true,
    url: fileUrl,
    filename: req.file.filename,
    originalName: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size
  });
});

// 6. Fast Base64 Image/Poster Upload (for immediate frame captures)
app.post('/api/upload-base64', (req, res) => {
  const { dataUrl, filename } = req.body;
  if (!dataUrl || typeof dataUrl !== 'string') {
    return res.status(400).json({ success: false, error: 'dataUrl is required' });
  }

  const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    return res.status(400).json({ success: false, error: 'Invalid base64 string' });
  }

  const extension = matches[1].includes('png') ? 'png' : 'jpg';
  const buffer = Buffer.from(matches[2], 'base64');
  const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e6)}-poster.${extension}`;
  const targetPath = path.resolve(uploadsDir, uniqueName);

  fs.writeFile(targetPath, buffer, (err) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Failed to write file' });
    }
    res.json({
      success: true,
      url: `/uploads/${uniqueName}`
    });
  });
});

// 7. Dual upload (video + thumbnail together)
app.post('/api/upload-media', upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), (req, res) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
  
  const videoFile = files?.video?.[0];
  const thumbFile = files?.thumbnail?.[0];

  res.json({
    success: true,
    videoUrl: videoFile ? `/uploads/${videoFile.filename}` : undefined,
    thumbnailUrl: thumbFile ? `/uploads/${thumbFile.filename}` : undefined
  });
});

// 7. Auto-resolve complicated links (Instagram Reels, YouTube, Vimeo)
// Converts any pasted URL into a direct working embed so user has zero headache
app.post('/api/resolve-link', (req, res) => {
  const { url } = req.body;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ success: false, error: 'Valid URL is required' });
  }

  const trimmed = url.trim();

  // Instagram Reel or Post
  // e.g. https://www.instagram.com/reel/DC5Vabc123/ or https://instagram.com/p/ABC123/
  const igMatch = trimmed.match(/instagram\.com\/(?:reel|p)\/([a-zA-Z0-9_-]+)/);
  if (igMatch) {
    const code = igMatch[1];
    return res.json({
      success: true,
      platform: 'instagram',
      isEmbed: true,
      embedUrl: `https://www.instagram.com/reel/${code}/embed`,
      aspectRatio: '9:16',
      suggestedCategory: 'REELS'
    });
  }

  // YouTube Shorts
  // e.g. https://www.youtube.com/shorts/3i_pXWp3u_g
  const ytShortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (ytShortsMatch) {
    const videoId = ytShortsMatch[1];
    return res.json({
      success: true,
      platform: 'youtube',
      isEmbed: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      aspectRatio: '9:16',
      suggestedCategory: 'REELS'
    });
  }

  // YouTube Standard Video / youtu.be
  // e.g. https://www.youtube.com/watch?v=xyz or https://youtu.be/xyz
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    const videoId = ytMatch[1];
    return res.json({
      success: true,
      platform: 'youtube',
      isEmbed: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      aspectRatio: '16:9',
      suggestedCategory: 'CINEMATIC'
    });
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?([0-9]+)/);
  if (vimeoMatch) {
    const videoId = vimeoMatch[1];
    return res.json({
      success: true,
      platform: 'vimeo',
      isEmbed: true,
      embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1&loop=1`,
      aspectRatio: '16:9',
      suggestedCategory: 'FILMMAKING'
    });
  }

  // Direct MP4 / WebM link
  if (trimmed.match(/\.(mp4|webm|mov)(\?.*)?$/i)) {
    return res.json({
      success: true,
      platform: 'direct',
      isEmbed: false,
      embedUrl: trimmed,
      aspectRatio: '9:16',
      suggestedCategory: 'REELS'
    });
  }

  // Fallback
  return res.json({
    success: true,
    platform: 'unknown',
    isEmbed: false,
    embedUrl: trimmed,
    aspectRatio: '9:16',
    suggestedCategory: 'REELS'
  });
});

// -------------------------------------------------------------
// VITE DEV SERVER OR STATIC PRODUCTION SERVING
// -------------------------------------------------------------
async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
