import type { APIRoute } from 'astro';
import { HUILES } from '../../donnees';
import { ficheTechnique } from '../../lib/fiche';

export const getStaticPaths = () => HUILES.flatMap((h) => (['fr', 'en'] as const).map((l) => ({ params: { fiche: `${h.id}-${l}` }, props: { h, l } })));

export const GET: APIRoute = async ({ props }) => {
  const octets = await ficheTechnique(props.h, props.l);
  return new Response(octets as BodyInit, { headers: { 'Content-Type': 'application/pdf' } });
};
