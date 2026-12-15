import type { APIRoute } from 'astro';
import { blogFeedResponse } from '../../../utils/blogFeed';

export const GET: APIRoute = () => blogFeedResponse('de');
