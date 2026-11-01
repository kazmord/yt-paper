import { Link } from 'react-router';
import { Button } from '~/components/button';

const Header = () => {
  return (
    <div className="flex flex-row gap-4 m-4">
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
