import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { experience, featured, skillGroups, education } from './data/featured.ts';
import { profile } from './data/profile.ts';

// Node 22+ and PyMuPDF are required. The PDF uses the same data as the website.
const renderer = fileURLToPath(new URL('./scripts/render_resume.py', import.meta.url));
const output = execFileSync('python3', [renderer], {
  input: JSON.stringify({ profile, experience, featured, skillGroups, education }),
  encoding: 'utf-8',
});
process.stdout.write(output);
