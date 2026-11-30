// Construit le site une fois avant les tests : ils lisent dist/, comme un visiteur.
import { execSync } from 'node:child_process';
export default function () { execSync('npx astro build', { stdio: 'ignore' }); }
