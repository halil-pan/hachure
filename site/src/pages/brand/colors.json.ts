import type { APIRoute } from 'astro';
import colors from '../../../../tokens/colors.json?raw';

export const GET: APIRoute = () =>
  new Response(colors, { headers: { 'Content-Type': 'application/json' } });
