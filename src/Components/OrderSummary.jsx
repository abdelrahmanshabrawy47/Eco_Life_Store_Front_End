import '../Styles/OrderSummary.css'
function OrderSummary() {
    return (
        <div className="summary-panel">
            <div className="summary-header">
                <h3>Order Summary</h3>
                <p>Prices include VAT where applicable</p>
            </div>

            <div className="summary-body">
                <div className="summary-row">
                    <span className="summary-label">Subtotal</span>
                    <span className="summary-val">EGP 0</span>
                </div>

                <div className="summary-row">
                    <span className="summary-label">Shipping</span>
                    <span className="summary-val">EGP 0</span>
                </div>

                <div className="summary-total-row">
                    <span className="summary-total-label">Total</span>
                    <span className="summary-total-val">EGP 0</span>
                </div>
            </div>

            <div className="summary-actions">
                <button className="checkout-btn" type="button">
                    Checkout
                </button>
            </div>
        </div>
    );
}
export default OrderSummary;