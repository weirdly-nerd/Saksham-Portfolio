import { Project } from '../types';
import { INITIAL_PROJECTS } from '../data/projects';

const LOCAL_STORAGE_KEY = 'saksham_custom_projects';

// Production backend host (set VITE_API_URL on Vercel). Empty = same origin.
const API_BASE = ((import.meta.env.VITE_API_URL as string | undefined) || '').replace(/\/$/, '');
const apiUrl = (p: string) => `${API_BASE}${p}`;

// Helper to get local fallback
function getLocalProjects(): Project[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Could not read local projects', e);
  }
  return INITIAL_PROJECTS;
}

function saveLocalProjects(projects: Project[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.warn('Could not save local projects', e);
  }
}

/**
 * Fetch all projects from the backend API, with automatic fallback
 */
export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(apiUrl('/api/projects'));
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.projects) && data.projects.length > 0) {
        saveLocalProjects(data.projects);
        return data.projects;
      }
    }
  } catch (err) {
    console.warn('Backend /api/projects unavailable, using local cache', err);
  }
  return getLocalProjects();
}

/**
 * Create a new project / post work through backend API
 */
export async function createProject(project: Omit<Project, 'id'> & { id?: string }): Promise<Project> {
  const newProject: Project = {
    ...project,
    id: project.id || `proj-${Date.now()}`
  };

  try {
    const res = await fetch(apiUrl('/api/projects'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProject)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.project) {
        const local = getLocalProjects();
        saveLocalProjects([data.project, ...local]);
        return data.project;
      }
    }
  } catch (err) {
    console.warn('Backend POST /api/projects failed, saving locally', err);
  }

  // Fallback save
  const current = getLocalProjects();
  const updated = [newProject, ...current];
  saveLocalProjects(updated);
  return newProject;
}

/**
 * Update an existing project
 */
export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  try {
    const res = await fetch(apiUrl(`/api/projects/${id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.project) {
        const local = getLocalProjects().map((p) => (p.id === id ? data.project : p));
        saveLocalProjects(local);
        return data.project;
      }
    }
  } catch (err) {
    console.warn('Backend PUT /api/projects failed, updating locally', err);
  }

  // Fallback update
  const local = getLocalProjects();
  let updatedProj: Project | null = null;
  const updated = local.map((p) => {
    if (p.id === id) {
      updatedProj = { ...p, ...updates };
      return updatedProj;
    }
    return p;
  });
  saveLocalProjects(updated);
  return updatedProj;
}

/**
 * Delete a project
 */
export async function deleteProject(id: string): Promise<boolean> {
  try {
    const res = await fetch(apiUrl(`/api/projects/${id}`), {
      method: 'DELETE'
    });
    if (res.ok) {
      const local = getLocalProjects().filter((p) => p.id !== id);
      saveLocalProjects(local);
      return true;
    }
  } catch (err) {
    console.warn('Backend DELETE /api/projects failed', err);
  }

  const local = getLocalProjects().filter((p) => p.id !== id);
  saveLocalProjects(local);
  return true;
}

/**
 * Fast direct upload of video or image file to backend server with progress tracking
 */
export function uploadMediaFile(
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ url: string; filename: string } | null> {
  return new Promise((resolve) => {
    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', apiUrl('/api/upload'));

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          const percent = Math.min(99, Math.round((event.loaded / event.total) * 100));
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          if (data.success && data.url) {
            if (onProgress) onProgress(100);
            return resolve({ url: data.url, filename: data.filename });
          }
        } catch (e) {
          console.error('Failed to parse JSON upload response', e);
        }
      }

      // Fallback to local DataURL for instant working preview if network/server issue
      const reader = new FileReader();
      reader.onload = (e) => {
        if (onProgress) onProgress(100);
        resolve({
          url: e.target?.result as string,
          filename: file.name
        });
      };
      reader.readAsDataURL(file);
    };

    xhr.onerror = () => {
      console.warn('XHR upload failed, falling back to local data URL');
      const reader = new FileReader();
      reader.onload = (e) => {
        if (onProgress) onProgress(100);
        resolve({
          url: e.target?.result as string,
          filename: file.name
        });
      };
      reader.readAsDataURL(file);
    };

    xhr.send(formData);
  });
}

/**
 * Auto-resolve complex video link (Instagram Reels, YouTube Shorts, YouTube, Vimeo)
 */
export async function resolveVideoLink(url: string): Promise<{
  isEmbed: boolean;
  embedUrl: string;
  thumbnail?: string;
  aspectRatio?: '9:16' | '16:9';
  platform?: 'instagram' | 'youtube' | 'vimeo' | 'direct' | 'unknown';
  suggestedCategory?: string;
}> {
  try {
    const res = await fetch(apiUrl('/api/resolve-link'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) {
        return data;
      }
    }
  } catch (err) {
    console.warn('Backend /api/resolve-link unavailable, using client parser', err);
  }

  // Client-side parser fallback
  const trimmed = url.trim();

  // Instagram Reel
  const igMatch = trimmed.match(/instagram\.com\/(?:reel|p)\/([a-zA-Z0-9_-]+)/);
  if (igMatch) {
    return {
      isEmbed: true,
      embedUrl: `https://www.instagram.com/reel/${igMatch[1]}/embed`,
      aspectRatio: '9:16',
      platform: 'instagram',
      suggestedCategory: 'REELS'
    };
  }

  // YouTube Shorts
  const ytShortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (ytShortsMatch) {
    const id = ytShortsMatch[1];
    return {
      isEmbed: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`,
      thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      aspectRatio: '9:16',
      platform: 'youtube',
      suggestedCategory: 'REELS'
    };
  }

  // YouTube Standard
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    const id = ytMatch[1];
    return {
      isEmbed: true,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`,
      thumbnail: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
      aspectRatio: '16:9',
      platform: 'youtube',
      suggestedCategory: 'CINEMATIC'
    };
  }

  return {
    isEmbed: false,
    embedUrl: trimmed,
    aspectRatio: '9:16',
    platform: 'unknown'
  };
}
