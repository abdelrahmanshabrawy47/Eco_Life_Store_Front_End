import ProductCard from "./ProductCard";
import '../Styles/ProductGrid.css'
function ProductGrid() {
    return (
        <div className="row g-3">
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    );
}
export default ProductGrid;