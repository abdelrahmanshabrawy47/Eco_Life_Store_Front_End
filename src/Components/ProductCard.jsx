import '../Styles/ProductCard.css'
function ProductCard() {
    return (
        <div className="col-12 col-sm-6 col-lg-3">
            <div className="product-card">
                <div className="product-image">
                    <div className="image-placeholder">صورة المنتج</div>
                </div>

                <div className="product-info">
                    <h3 className="product-title">اسم المنتج</h3>

                    <div className="product-price">EGP 0</div>

                    <div className="product-rating">
                        <div className="stars">
                            <i className="far fa-star"></i>
                            <i className="far fa-star"></i>
                            <i className="far fa-star"></i>
                            <i className="far fa-star"></i>
                            <i className="far fa-star"></i>
                        </div>
                        <span className="rating-count">(0 reviews)</span>
                    </div>

                    <div className="product-tags">
                        <span className="product-tag">Tag</span>
                    </div>

                    <div className="product-actions">
                        <button className="btn-add-cart" type="button">
                            <i className="fas fa-cart-plus me-1"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;