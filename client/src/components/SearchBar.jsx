const SearchBar = () => {
  return (
    <div className="relative w-full max-w-sm">
      <input
        className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-600 focus:border-coral focus:outline-none"
        placeholder="Search products..."
      />
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
      </span>
    </div>
  );
};

export default SearchBar;
