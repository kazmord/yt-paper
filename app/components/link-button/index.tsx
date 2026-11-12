import { Link } from 'react-router';
import type { PageRoutesType } from '~/routes.ts';

export const LinkButton = ({
  to,
  ...props
}: {
  to: PageRoutesType;
  [prop: string]: any;
}) => {
  return (
    <Link
      to={to}
      {...props}
      className="self-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded align-middle"
    ></Link>
  );
};
