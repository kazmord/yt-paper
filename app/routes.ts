import { type RouteConfig, index, route } from '@react-router/dev/routes';

export const pageRoutes = {
  home: '/',
  draftPlaylist: '/draft-playlist',
  playlists: '/playlists',
} as const;

export type PageRoutesType = (typeof pageRoutes)[keyof typeof pageRoutes];

export default [
  index('pages/home/index.tsx'),
  route(pageRoutes.draftPlaylist, 'pages/draft-playlist/index.tsx'),
  route(pageRoutes.playlists, 'pages/playlists/index.tsx'),
] satisfies RouteConfig;
