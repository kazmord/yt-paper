import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('pages/home/index.tsx'),
  route('algo-pick', 'pages/algo-pick/index.tsx'),
  route('draft-playlist', 'pages/draft-playlist/index.tsx'),
] satisfies RouteConfig;
