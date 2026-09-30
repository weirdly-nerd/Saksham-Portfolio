import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';
import { isSupabaseEnabled, publishFile, storageBucket } from './supabase';
import { deleteProject, ensureSeeded, getAllProjects, insertProject, updateProject } from './db';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const isProd = process.env.NODE_ENV === 'production';

// CORS for the Vercel-hosted frontend (same-origin needs nothing)
const FRONTEND_URL = process.env.FRONTEND_URL || '*';
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', FRONTEND_URL);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Ensure uploads directory exists (local fallback + temp staging for Supabase)
const uploadsDir = path.resolve(process.cwd(), 'public/uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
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

// -------------------------------------------------------------
// BACKEND API ROUTES
// -------------------------------------------------------------

// 1. Get all projects
app.get('/api/projects', async (_req, res) => {
  const projects = await getAllProjects();
  res.json({ success: true, projects });
});

// 2. Add / Post new project or reel
app.post('/api/projects', async (req, res) => {
  const newProject = req.body;
  if (!newProject || !newProject.title) {
    return res.status(400).json({ success: false, error: 'Project title is required' });
  }

  const projectWithId = {
    ...newProject,
    id: newProject.id || `proj-${Date.now()}`,
    year: newProject.year || new Date().getFullYear().toString(),
    duration: newProject.duration || '00:30',
    tags: Array.isArray(newProject.tags) ? newProject.tags : ['Reel', 'New Edit']
  };

  // Add to beginning of archive so the newest work is prominently displayed
  const project = await insertProject(projectWithId);

  res.status(201).json({ success: true, project });
});

// 3. Update existing project
app.put('/api/projects/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const project = await updateProject(id, updates);

  if (!project) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }

  res.json({ success: true, project });
});

// 4. Delete project
app.delete('/api/projects/:id', async (req, res) => {
  const { id } = req.params;
  await deleteProject(id);
  res.json({ success: true, message: 'Project deleted' });
});

// Seed data for first boot (used when the store is empty)
const initialData = [
    {
      id: 'proj-07',
      title: 'PROJECT 07 — WIDESCREEN EDIT',
      category: 'CINEMATIC',
      year: '2026',
      duration: '00:39',
      client: 'Direct Upload',
      aspectRatio: '16:9',
      thumbnail: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/thumb-01.jpg',
      videoUrl: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/reel-01-web.mp4',
      description: 'Widescreen cut, 39 seconds. Framed wide, paced tight.',
      tags: ['Widescreen', 'Direct Upload']
    },
    {
      id: 'proj-08',
      title: 'PROJECT 08 — VERTICAL REEL',
      category: 'REELS',
      year: '2026',
      duration: '00:43',
      client: 'Direct Upload',
      aspectRatio: '9:16',
      thumbnail: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/thumb-02.jpg',
      videoUrl: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/reel-02-web.mp4',
      description: 'Vertical reel, 43 seconds. Hook first, hold till the loop.',
      tags: ['Reel', 'Vertical']
    },
    {
      id: 'proj-09',
      title: 'PROJECT 09 — VERTICAL REEL',
      category: 'REELS',
      year: '2026',
      duration: '01:45',
      client: 'Direct Upload',
      aspectRatio: '9:16',
      thumbnail: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/thumb-03.jpg',
      videoUrl: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/reel-03-web.mp4',
      description: 'Vertical reel, 1 min 45. Built to hold past the first seconds.',
      tags: ['Reel', 'Vertical']
    },
    {
      id: 'proj-10',
      title: 'PROJECT 10 — VERTICAL REEL',
      category: 'REELS',
      year: '2026',
      duration: '01:32',
      client: 'Direct Upload',
      aspectRatio: '9:16',
      thumbnail: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/thumb-04.jpg',
      videoUrl: 'https://plcvkqbybqfvljdittxb.supabase.co/storage/v1/object/public/works/Reels/reel-04-web.mp4',
      description: 'Vertical reel, 1 min 32. Cut for the feed, graded warm.',
      tags: ['Reel', 'Vertical']
    }
];

// 5. Direct File Upload (Video or Thumbnail) -> Supabase bucket, local fallback
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file received' });
  }

  const fileUrl = await publishFile(req.file.path, req.file.filename, req.file.mimetype);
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
app.post('/api/upload-base64', async (req, res) => {
  const { dataUrl, filename } = req.body;
  if (!dataUrl || typeof dataUrl !== 'string') {
    return res.status(400).json({ success: false, error: 'dataUrl is required' });
  }

  const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    return res.status(400).json({ success: false, error: 'Invalid base64 string' });
  }

  const extension = matches[1].includes('png') ? 'png' : 'jpg';
  const mimetype = matches[1].includes('png') ? 'image/png' : 'image/jpeg';
  const buffer = Buffer.from(matches[2], 'base64');
  const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e6)}-poster.${extension}`;
  const targetPath = path.resolve(uploadsDir, uniqueName);

  try {
    fs.writeFileSync(targetPath, buffer);
    res.json({
      success: true,
      url: await publishFile(targetPath, uniqueName, mimetype)
    });
  } catch (err) {
    console.error('Base64 upload failed:', err);
    return res.status(500).json({ success: false, error: 'Failed to write file' });
  }
});

// 7. Dual upload (video + thumbnail together)
app.post('/api/upload-media', upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), async (req, res) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;

  const videoFile = files?.video?.[0];
  const thumbFile = files?.thumbnail?.[0];

  res.json({
    success: true,
    videoUrl: videoFile ? await publishFile(videoFile.path, videoFile.filename, videoFile.mimetype) : undefined,
    thumbnailUrl: thumbFile ? await publishFile(thumbFile.path, thumbFile.filename, thumbFile.mimetype) : undefined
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
  await ensureSeeded(initialData);

  if (isSupabaseEnabled()) {
    console.log(`Supabase backend enabled (Postgres + bucket "${storageBucket}").`);
  } else {
    console.log('Supabase not configured — using local JSON file + public/uploads.');
  }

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
