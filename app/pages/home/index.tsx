import { Button } from '~/components/button';
import type { Route } from '../../+types/root';
import MockLogo from '../../../assets/images/mock-logo.png';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Home' }, { name: 'description', content: 'Welcome!' }];
}

const Home = () => {
  return (
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="flex justify-center">
        <img className="w-50 h-auto" src={MockLogo} />
      </div>
      <div className="h-full"></div>
      <div className="flex justify-center self-center text-3xl align-middle">
        <Button onClick={() => {}}>Start Playlist</Button>
      </div>
      <div className="h-full"></div>
      <div className="flex text-3xl align-bottom justify-between">
        <Button onClick={() => {}}>Past Playlists</Button>
        <Button onClick={() => {}}>Manual Search</Button>
      </div>
    </div>
  );
};

export default Home;
