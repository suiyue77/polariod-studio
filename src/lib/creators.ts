import { getCollection } from 'astro:content';
import directory from '../content/creators.json';

// Use the editor's sequence even when the collection store yields entries by ID.
export async function approvedCreators() {
  const entries = new Map((await getCollection('creators')).map(entry => [entry.id, entry]));
  return directory.map(({ id }) => {
    const entry = entries.get(id);
    if (!entry) throw new Error(`Missing creator: ${id}`);
    return entry;
  }).filter(entry => entry.data.approved);
}
