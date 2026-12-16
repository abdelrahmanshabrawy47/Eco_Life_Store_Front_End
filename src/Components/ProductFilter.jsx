// ProductFilters - the search box and the category pills above the grid.
import '../Styles/ProductFilter.css' // css
function ProductFilter(props) {
    const { query, category, onQueryChange, onCategoryChange, categories } = props;

    return (
        <section className="filters">
            <div className="container">
                <div className="search-wrap">
                    <i className="fas fa-search"></i>
                    <input
                        type="search"
                        value={query}
                        placeholder="Search products..."
                        aria-label="Search products"
                        onChange={(event) => onQueryChange(event.target.value)}
                    />
                </div>

                <div className="pills-row d-flex flex-wrap justify-content-center gap-2">
                    {categories.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={item.id === category ? 'filter-btn active' : 'filter-btn'}
                            onClick={() => onCategoryChange(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProductFilter;
