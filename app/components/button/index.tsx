interface ButtonProperties {
  onClick: any;
  children: string;
}

export const Button = (p: ButtonProperties) => {
  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      type="button"
      onClick={p.onClick}
    >
      {p.children}
    </button>
  );
};
