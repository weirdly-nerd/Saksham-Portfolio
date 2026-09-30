import fs from 'fs';
import path from 'path';
import { getSupabase, isSupabaseEnabled } from './supabase';

// Local JSON fallback (used when Supabase is off or unreachable)
const dataDir = path.resolve(process.cwd(), 'src/data');
const dbFilePath = path.resolve(dataDir, 'projects-db.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function readLocal(): any[] {
  try {
    if (fs.existsSync(dbFilePath)) {
      return JSON.parse(fs.readFileSync(dbFilePath, 'utf-8'));
    }
  } catch (err) {
    console.error('Error reading projects-db.json:', err);
  }
  return [];
}

function writeLocal(projects: any[]) {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(projects, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing projects-db.json:', err);
  }
}

/** Seed the store on boot: Supabase table first, local file as fallback. */
export async function ensureSeeded(initial: any[]): Promise<void> {
  if (!isSupabaseEnabled()) {
    if (readLocal().length === 0 && initial.length > 0) writeLocal(initial);
    return;
  }

  try {
    const sb = getSupabase()!;
    const { count, error } = await sb.from('projects').select('id', { count: 'exact', head: true });
    if (error) throw error;
    if ((count ?? 0) > 0) return;

    const local = readLocal();
    const seed = local.length > 0 ? local : initial;
    if (seed.length === 0) return;

    const { error: upsertError } = await sb
      .from('projects')
      .upsert(
        seed.map((p, i) => ({ id: p.id, data: p, sort: i })),
        { onConflict: 'id' }
      );
    if (upsertError) throw upsertError;
    console.log(`Seeded ${seed.length} projects into Supabase.`);
  } catch (err) {
    console.error('Supabase seed failed, using local file:', (err as Error).message);
    if (readLocal().length === 0 && initial.length > 0) writeLocal(initial);
  }
}

export async function getAllProjects(): Promise<any[]> {
  if (!isSupabaseEnabled()) return readLocal();
  try {
    const { data, error } = await getSupabase()!
      .from('projects')
      .select('data')
      .order('sort', { ascending: true });
    if (error) throw error;
    return (data ?? []).map((row) => row.data);
  } catch (err) {
    console.error('Supabase read failed, using local file:', (err as Error).message);
    return readLocal();
  }
}

export async function insertProject(project: any): Promise<any> {
  if (!isSupabaseEnabled()) {
    const projects = readLocal();
    projects.unshift(project);
    writeLocal(projects);
    return project;
  }
  try {
    // Newest first: slot above the current minimum sort value
    const sb = getSupabase()!;
    const { data: first } = await sb.from('projects').select('sort').order('sort').limit(1).single();
    const sort = (first?.sort ?? 0) - 1;
    const { error } = await sb
      .from('projects')
      .upsert({ id: project.id, data: project, sort }, { onConflict: 'id' });
    if (error) throw error;
    return project;
  } catch (err) {
    console.error('Supabase insert failed, using local file:', (err as Error).message);
    const projects = readLocal();
    projects.unshift(project);
    writeLocal(projects);
    return project;
  }
}

export async function updateProject(id: string, updates: any): Promise<any | null> {
  if (!isSupabaseEnabled()) {
    const projects = readLocal();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    projects[index] = { ...projects[index], ...updates };
    writeLocal(projects);
    return projects[index];
  }
  try {
    const sb = getSupabase()!;
    const { data, error } = await sb.from('projects').select('data').eq('id', id).single();
    if (error || !data) return null;
    const merged = { ...data.data, ...updates };
    const { error: upsertError } = await sb
      .from('projects')
      .upsert({ id, data: merged }, { onConflict: 'id' });
    if (upsertError) throw upsertError;
    return merged;
  } catch (err) {
    console.error('Supabase update failed, using local file:', (err as Error).message);
    const projects = readLocal();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    projects[index] = { ...projects[index], ...updates };
    writeLocal(projects);
    return projects[index];
  }
}

export async function deleteProject(id: string): Promise<void> {
  if (!isSupabaseEnabled()) {
    writeLocal(readLocal().filter((p) => p.id !== id));
    return;
  }
  try {
    const { error } = await getSupabase()!.from('projects').delete().eq('id', id);
    if (error) throw error;
  } catch (err) {
    console.error('Supabase delete failed, using local file:', (err as Error).message);
    writeLocal(readLocal().filter((p) => p.id !== id));
  }
}
