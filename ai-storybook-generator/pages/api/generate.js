
import { generateStory } from '@/lib/generator';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { child_name, father_name, mother_name, theme, characters } = req.body || {};
  if (!child_name || !father_name || !mother_name) {
    return res.status(400).json({ error: 'Field nama anak, ayah, dan ibu wajib diisi.' });
  }
  const pages = await generateStory({ child_name, father_name, mother_name, theme, characters });
  return res.status(200).json({ pages });
}
