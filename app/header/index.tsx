import { Link } from 'react-router';
import { Button } from '~/components/button/index.js';
import MockLogo from '../../assets/images/mock-logo.png';

const Header = () => {
  return (
    <div className="flex flex-row gap-4 m-4 pb-4 border-b-2 border-cyan-950">
      <img className="w-20 h-auto" src={MockLogo} />
      <Button>
        <Link to="/">Home</Link>
      </Button>
      <Button>
        <Link to="/draft-playlist">View draft playlist</Link>
      </Button>
    </div>
  );
};

export default Header;
