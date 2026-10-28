import type { Route } from '../../+types/root';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'AlgoPick' }, { name: 'description', content: 'Welcome!' }];
}

const Home = () => {
  return <h1>Algo Pick</h1>;
};

export default Home;
