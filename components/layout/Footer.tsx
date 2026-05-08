export default function Footer() {
    return (
        <footer>
            <div className="padded-v-xlarge background-2- background-dark-">
                <div className="row">
                    <div className="columns large-5">
                            &copy; 2026 Cobra Bird. All rights reserved.
                    </div>
                    <div className="columns medium-6 large-4">
                        <address>1300 Quam Vel Vehicula, Metus, Turpis</address>
                        <a href="tel:+11111111111">+1 111-111-1111</a><br />
                        <a href="mailto:info@blackbear.com">info@cobrabird.com</a>
                    </div>
                    <div className="columns medium-6 large-3 small-text-left medium-text-right footer__social-media">
                        <a href="https://www.facebook.com/" target="_blank"><i className="fa-brands fa-facebook-f"><span className="show-for-sr">facebook</span></i></a>
                        <a href="https://twitter.com/" target="_blank"><i className="fa-brands fa-x-twitter"><span className="show-for-sr">twitter</span></i></a>
                        <a href="https://www.linkedin.com/" target="_blank"><i className="fa-brands fa-linkedin"><span className="show-for-sr">linkedin</span></i></a>
                        <a href="https://www.youtube.com/" target="_blank"><i className="fa-brands fa-youtube"><span className="show-for-sr">youtube</span></i></a>
                    </div>
                </div>
            </div>
        </footer>
    )
}