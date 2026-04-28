const IconButton = ({ children }) => {
  return (
    <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-coral hover:text-coral">
      {children}
    </button>
  );
};

export default IconButton;
