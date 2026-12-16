import '../Styles/CartItemRow.css'
function CartItemRow() {
    return (
        <div className="cart-item">
            <div className="cart-item-inner">
                <div className="item-img">
                    <div className="image-placeholder">صورة</div>
                </div>

                <div className="item-body">
                    <div className="item-name">اسم المنتج</div>

                    <div className="item-price-row">
                        <span className="item-price">EGP 0</span>
                    </div>

                    <div className="qty-row">
                        <button className="qty-btn" type="button" disabled>-</button>
                        <input className="qty-input" type="text" value="1" readOnly />
                        <button className="qty-btn" type="button">+</button>
                        <span className="item-subtotal">= EGP 0</span>
                    </div>
                </div>

                <div className="item-actions">
                    <div className="item-total">EGP 0</div>
                    <div className="action-btns">
                        <button className="remove-btn" type="button" aria-label="Remove">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default CartItemRow;