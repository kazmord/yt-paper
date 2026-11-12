import { type RouteConfig, index, route } from '@react-router/dev/routes';

export const pageRoutes = {
  home: '/',
  draftPlaylist: 'draft-playlist',
} as const;

export type PageRoutesType = (typeof pageRoutes)[keyof typeof pageRoutes];

export default [
  index('pages/home/index.tsx'),
  route(pageRoutes.draftPlaylist, 'pages/draft-playlist/index.tsx'),
] satisfies RouteConfig;
