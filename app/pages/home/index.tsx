import type { Route } from '../../+types/root';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Home' }, { name: 'description', content: 'Welcome!' }];
}

const Home = () => {
  return <h1>Hi</h1>;
};

export default Home;
