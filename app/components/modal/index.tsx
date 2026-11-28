import type { Dispatch, ReactNode, SetStateAction } from 'react';

export const Modal = ({
  isOpen,
  setIsOpen,
  children,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}) => {
  if (!isOpen) return null;

  return (
    <div className="flex fixed top-0 left-0 w-full h-full bg-black/50 justify-center items-center">
      <div className="flex fixed h-auto w-1/4 bg-teal-700 m-auto p-4 pt-8 border-2 border-solid border-black rounded-lg shadow-sm">
        <button
          className="absolute top-2 right-4 hover:cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          x
        </button>
        {children}
      </div>
    </div>
  );
};
