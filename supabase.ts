import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fs from 'fs';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

export const storageBucket = process.env.SUPABASE_STORAGE_BUCKET || 'works';

let client: SupabaseClient | null = null;
if (url && key) {
  client = createClient(url, key);
}

export function isSupabaseEnabled(): boolean {
  return client !== null;
}

export function getSupabase(): SupabaseClient | null {
  return client;
}

function getClient(): SupabaseClient {
  if (!client) throw new Error('Supabase is not configured (missing SUPABASE_URL / key)');
  return client;
}

/**
 * Publish a multer-saved local file to the Supabase Storage bucket.
 * Returns the public URL on success and deletes the local temp file.
 * Falls back to the local /uploads URL if Supabase is off or the upload fails,
 * so the site keeps working in local dev without credentials.
 */
export async function publishFile(localPath: string, filename: string, mimetype: string): Promise<string> {
  const localUrl = `/uploads/${filename}`;
  if (!client) return localUrl;

  try {
    const buffer = fs.readFileSync(localPath);
    const { error } = await getClient()
      .storage.from(storageBucket)
      .upload(filename, buffer, { contentType: mimetype, upsert: true });
    if (error) throw error;

    fs.unlink(localPath, () => {});
    const { data } = getClient().storage.from(storageBucket).getPublicUrl(filename);
    return data.publicUrl;
  } catch (err) {
    console.error('Supabase storage upload failed, keeping local file:', (err as Error).message);
    return localUrl;
  }
}
