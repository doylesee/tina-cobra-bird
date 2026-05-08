export default function Header() {
    return (
        <header className="top-wrapper">
            <div className="header-anchor js"></div>
            <div className="header-outer">
                <header>
                    <div className="padded-v-medium">
                        <div className="row">
                            <div className="columns header__logo">
                                <a href="#"><img src="/assets/cobra-bird__logo.png" alt="Cobra Bird" loading="lazy" /></a>
                            </div>
                            <div className="columns header__menu-mobile">
                                <span className="header__menu-mobile-button">
                                    <a href="javascript:void(0);" aria-expanded="false" rel="nofollow"><i className="fa fa-bars" aria-hidden="true"></i><span className="show-for-sr">Menu</span></a>
                                </span>
                            </div>
                            <div className="columns header__menu" aria-hidden="true">
                                <nav>
                                    <ul className="clearfix">
                                        <li><a href="/">Home</a></li>
                                        <li><a href="/shop">Shop</a></li>
                                        <li><a href="/about">About Us</a></li>
                                        {/* <li><a href="/saved" className="saved_jobs_link" rel="nofollow">Favourites</a></li> */}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </header>
    )
}