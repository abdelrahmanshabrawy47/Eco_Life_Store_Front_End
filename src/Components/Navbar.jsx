// Navbar - the dark green bar: store logo, four links, wishlist, cart count and account button.
import { useState } from 'react';
// import '.Styles/Navbar';
import '../Styles/Navbar.css'

function Navbar(props) {
    const { cartCount, view, onViewChange } = props;
    const [menuOpen, setMenuOpen] = useState(false);

    // On a phone the links live behind the hamburger, so close it when one is used.
    function goTo(nextView) {
        setMenuOpen(false);
        onViewChange(nextView);
    }

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container">
                <a
                    className="navbar-brand"
                    href="#"
                    onClick={(event) => {
                        event.preventDefault();
                        goTo('products');
                    }}
                >
                    🌿 Eco<span className="gold-line">_Life</span> Store
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    aria-label="Toggle navigation"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className={menuOpen ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a
                                className="nav-link"
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    goTo('products');
                                }}
                            >
                                Home
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                className={view === 'products' ? 'nav-link active' : 'nav-link'}
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    goTo('products');
                                }}
                            >
                                Products
                            </a>
                        </li>
                        <li className="nav-item"><a className="nav-link" href="#">About</a></li>
                        <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
                    </ul>

                    <div className="d-flex align-items-center gap-3">
                        <button className="icon-btn" type="button" aria-label="Wishlist">
                            <i className="fas fa-heart"></i>
                        </button>

                        <a
                            href="#"
                            className="cart-btn"
                            aria-label="Cart"
                            onClick={(event) => {
                                event.preventDefault();
                                goTo('cart');
                            }}
                        >
                            <i className="fas fa-shopping-cart"></i>
                            <span className="cart-badge">{cartCount}</span>
                        </a>

                        <button className="account-btn" type="button">
                            <i className="fas fa-user-circle"></i>
                            Account
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
