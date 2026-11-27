const SearchIcon = ({ className = "" }) => (
	<svg
		className={className}
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		viewBox="0 0 24 24"
		aria-hidden="true"
	>
		<circle cx="11" cy="11" r="6" />
		<path d="m16 16 4 4" strokeLinecap="round" />
	</svg>
);

const SearchBar = ({
	searchQuery,
	setSearchQuery,
	setShowSuggestions,
	showSuggestions,
	searchResults,
	handleSearch,
	handleProductClick,
	searchRef,
}) => {
	const clearSearch = () => {
		setSearchQuery("");
		setShowSuggestions(false);
	};

	return (
		<div className="hidden lg:block relative w-52 xl:w-80" ref={searchRef}>
			<form onSubmit={handleSearch} className="relative" role="search">
				<div className="group flex items-center rounded-full border border-[#f1c4d8] bg-[#fff9fc] p-1 shadow-sm transition-all duration-200 focus-within:border-[#be3f7a] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(190,63,122,0.12)]">
					<span className="ml-1.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#fce4ec] text-[#be3f7a] transition-colors group-focus-within:bg-[#be3f7a] group-focus-within:text-white">
						<SearchIcon className="h-4 w-4" />
					</span>

					<input
						type="search"
						placeholder="Find your favourite..."
						value={searchQuery}
						onChange={(event) => setSearchQuery(event.target.value)}
						onFocus={() => searchQuery && setShowSuggestions(true)}
						autoComplete="off"
						aria-label="Search products"
						className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 xl:px-3"
					/>

					{searchQuery && (
						<button
							type="button"
							onClick={clearSearch}
							aria-label="Clear search"
							className="mr-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
						>
							<svg
								className="h-3.5 w-3.5"
								fill="none"
								stroke="currentColor"
								strokeWidth={2.5}
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
							</svg>
						</button>
					)}

					<button
						type="submit"
						disabled={!searchQuery.trim()}
						aria-label="Search"
						className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#be3f7a] text-white shadow-sm transition-all hover:bg-[#9b2f62] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
					>
						<svg
							className="h-4 w-4"
							fill="none"
							stroke="currentColor"
							strokeWidth={2.25}
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path d="M5 12h13M14 7l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</button>
				</div>

				{showSuggestions && (
					<div
						className="absolute left-0 right-0 top-[calc(100%+0.6rem)] z-50 overflow-hidden rounded-2xl border border-[#f3d5e2] bg-white text-black shadow-[0_16px_40px_rgba(101,24,62,0.16)]"
						role="listbox"
						aria-label="Search results"
					>
						<div className="flex items-center justify-between border-b border-[#f8e7ef] px-4 py-2.5">
							<span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b2f62]">
								{searchResults.length ? "Matching products" : "Search"}
							</span>
							{searchResults.length > 0 && (
								<span className="rounded-full bg-[#fce4ec] px-2 py-0.5 text-[10px] font-bold text-[#be3f7a]">
									{searchResults.length}
								</span>
							)}
						</div>

						<div className="max-h-72 overflow-y-auto p-1.5">
							{searchResults.length > 0 ? (
								searchResults.map((product) => (
									<button
										key={product.id}
										type="button"
										role="option"
										aria-selected="false"
										onClick={() => handleProductClick(product.id)}
										className="group flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#fff3f8]"
									>
										<img
											src={product.image}
											alt=""
											className="h-10 w-10 flex-shrink-0 rounded-lg object-cover ring-1 ring-[#f5d6e4]"
										/>
										<div className="min-w-0 flex-1">
											<p className="truncate text-sm font-medium text-gray-800">
												{product.name}
											</p>
											<p className="mt-0.5 text-xs font-semibold text-[#be3f7a]">
												৳{product.offerPrice ?? product.price}
											</p>
										</div>
										<svg
											className="h-4 w-4 flex-shrink-0 text-[#d98ab0] transition-transform group-hover:translate-x-0.5"
											fill="none"
											stroke="currentColor"
											strokeWidth={2}
											viewBox="0 0 24 24"
											aria-hidden="true"
										>
											<path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
										</svg>
									</button>
								))
							) : (
								<div className="px-4 py-7 text-center">
									<span className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#fce4ec] text-[#be3f7a]">
										<SearchIcon className="h-4 w-4" />
									</span>
									<p className="text-sm font-medium text-gray-600">No products found</p>
									<p className="mt-1 text-xs text-gray-400">Try a different search term.</p>
								</div>
							)}
						</div>
					</div>
				)}
			</form>
		</div>
	);
};

export default SearchBar;
