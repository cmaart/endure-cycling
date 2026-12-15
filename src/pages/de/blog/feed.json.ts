import type { APIRoute } from 'astro';
import { blogAppFeedResponse } from '../../../utils/blogAppFeed';

export const GET: APIRoute = () => blogAppFeedResponse('de');
