import MockLogo from '../../assets/images/mock-logo.png';
import { LinkButton } from '~/components/link-button/index.tsx';
import { pageRoutes } from '~/routes.ts';

const Header = () => {
  return (
    <div className="flex flex-row gap-4 m-4 pb-4 border-b-2 border-cyan-950">
      <img className="w-20 h-auto" src={MockLogo} />
      <LinkButton to={pageRoutes.home}>Home</LinkButton>
      <LinkButton to={pageRoutes.draftPlaylist}>View draft playlist</LinkButton>
      <LinkButton to={pageRoutes.playlists}>View playlists</LinkButton>
    </div>
  );
};

export default Header;
