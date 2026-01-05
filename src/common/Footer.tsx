import instalogo from "../assets/insta.svg";
import facelogo from "../assets/facebook.svg";
import zomatoFooter from "../assets/zomato_white.png";
import swiggyFooter from "../assets/swiggy_white.png";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="bg-red text-white">
        {/* __________________Mobile___________________________ */}
        <div className="container pt-16 md:pt-24 xl:pt-28 footer_container mobile_container">
          <div className="relative logo_container">
            <div className=" col-span-12 h-auto justify-self-left md:justify-self-start xl:col-span-2 xl:col-start-2 text-center">
              <Link to="/" className="footer_logo">
                <img
                  src={"logo.png"}
                  alt="logo"
                  className=" h-auto w-48 xl:w-56"
                />
              </Link>
            </div>

            <div className="quick_links col-span-12 mt-20 grid md:col-span-12 md:mt-16 md:mb-0 md:items-start xl:col-span-5 xl:col-start-5 xl:row-start-1 xl:mt-0">
              <div className="row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
                <h3
                  className="h5 pb-2 md:pb-4"
                  style={{
                    position: "relative",
                    left: "60%",
                    marginBottom: "20px",
                  }}
                >
                  QUICK LINKS
                </h3>

                <ul className="flex flex-col gap-3 md:gap-4">
                  <li className="leading-none md:text-md">
                    <Link
                      className="duration-200 hover:text-pink transition"
                      to="/about"
                      target=""
                    >
                      About Us
                    </Link>
                  </li>
                  <li className="leading-none md:text-md">
                    <Link
                      className="duration-200 hover:text-pink transition"
                      to="/products"
                      target=""
                    >
                      Products
                    </Link>
                  </li>
                  <li className="leading-none md:text-md">
                    <Link
                      className="duration-200 hover:text-pink transition"
                      to="/locations"
                      target=""
                    >
                      Outlets
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
                <h3
                  className="h5 pb-2 md:pb-4 "
                  style={{
                    visibility: "hidden",
                    position: "relative",
                    left: "60%",
                    marginBottom: "20px",
                  }}
                >
                  QUICK LINKS
                </h3>

                <ul className="flex flex-col gap-3 md:gap-4">
                  <li className="leading-none md:text-md">
                    <Link
                      className="duration-200 hover:text-pink transition"
                      to="/franchise"
                      target=""
                    >
                      Franchise
                    </Link>
                  </li>
                  <li className="leading-none md:text-md">
                    <Link
                      className="duration-200 hover:text-pink transition"
                      to="contact"
                      target=""
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="follow_container flex-col col-span-12 xl:col-span-2 xl:col-start-9 xl:flex xl:justify-between mt-20 md:mt-16 md:mb-0 xl:mt-0">
            {/* <div className="partial-socials">
                            <p className="h5 mb-5 text-white">
                                {/* We use locally and ethically
                                sourced 100% Arabica
                                coffee beans. */}
            {/* </p>
                        </div> */}
            <div className="followus_content row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
              <h3 className="h5 md:pb-4">FOLLOW US</h3>

              <ul className="justify-start gap-4 items-center relative flex w-1/2 md:w-1/2 lg:w-1/3">
                <li className="h-8 w-8" style={{ filter: "brightness(100)" }}>
                  <Link
                    className="relative block h-8 w-8"
                    to="https://whatsapp.com/channel/0029VbC66xX4yltVYKoUEn3P"
                    target="_blank"
                    style={{ filter: "brightness(100)" }}
                  >
                    {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/insta.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                    <picture className="img-wrapper ">
                      <FaWhatsapp
                        size={30}
                        style={{ color: "#fff", marginTop: "-2px" }}
                      />
                    </picture>
                  </Link>
                </li>
                <li className="h-8 w-8" style={{ filter: "brightness(100)" }}>
                  <Link
                    className="relative block h-8 w-8"
                    to="https://www.instagram.com/cafechaqallas"
                    target="_blank"
                    style={{ filter: "brightness(100)" }}
                  >
                    {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/insta.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                    <picture className="img-wrapper ">
                      <img src={instalogo} alt="insta" height="24" width="24" />
                    </picture>
                  </Link>
                </li>
                <li className="h-8 w-8" style={{ filter: "brightness(100)" }}>
                  <Link
                    className="relative block h-8 w-8"
                    to="https://www.facebook.com/share/1X7id82YM8/?mibextid=wwXIfr"
                    target="_blank"
                    style={{ filter: "brightness(100)" }}
                  >
                    {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/facebook.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                    <picture className="img-wrapper ">
                      <img
                        src={facelogo}
                        alt="facebook"
                        height="24"
                        width="24"
                      />
                    </picture>
                  </Link>
                </li>
              </ul>
            </div>
            <br />
            <div className="order_container mobile-lang">
              <p className="h5 text-white">ORDER NOW</p>

              <div className="wpml-ls-statics-footer">
                <ul className="justify-start gap-8 items-center relative flex">
                  <li className="">
                    <Link className="relative block" to="/" target="_blank">
                      <picture className="img-wrapper ">
                        <img
                          src={zomatoFooter}
                          alt="zomato"
                          height="24"
                          width="120"
                        />
                      </picture>
                    </Link>
                  </li>
                  <li className="">
                    <Link className="relative block" to="/" target="_blank">
                      <picture className="img-wrapper ">
                        <img
                          src={swiggyFooter}
                          alt="swiggy"
                          height="24"
                          width="120"
                        />
                      </picture>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="copyright_container mt:mb-16 xl:mt-18 mt-12 flex flex-col-reverse gap-3 pt-10 pb-8 md:py-6 lg:gap-0">
            <div className="order-2 col-span-12 text-base text-white text-center">
              <p>
                ©2025{" "}
                <span style={{ color: "rgb(251, 194, 30)" }}> Chaqallas</span>.
                All Rights Reserved &nbsp; | &nbsp; Powered By -{" "}
                <Link to="https://onebigbit.com/" target="_blank">
                  Onebigbit Technologies Pvt. Ltd.
                </Link>
              </p>
            </div>
          </div>
        </div>

{/* desktop */}

<div className="container pt-16 md:pt-24 xl:pt-28 desktop_container">
                <div className="relative grid">
                    <div className="col-span-12 h-auto justify-self-left md:justify-self-start xl:col-span-2 xl:col-start-2 text-center">
                        <Link to="/">
                            <img src={'logo.png'} alt="logo" className="h-auto w-48 xl:w-56" />
                        </Link>
                    </div>

                    <div className="col-span-12 mt-20 grid md:col-span-12 md:mt-16 md:mb-0 md:items-start xl:col-span-5 xl:col-start-5 xl:row-start-1 xl:mt-0">
                        <div className="row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
                            <h3 className="h5 pb-2 md:pb-4">
                                QUICK LINKS
                            </h3>

                            <ul className="flex flex-col gap-3 md:gap-4">
                                <li className="leading-none md:text-md">
                                    <Link className="duration-200 hover:text-pink transition" to="/about" target="">
                                        About Us
                                    </Link>
                                </li>
                                <li className="leading-none md:text-md">
                                    <Link className="duration-200 hover:text-pink transition" to="/products" target="">
                                        Products
                                    </Link>
                                </li>
                                <li className="leading-none md:text-md">
                                    <Link className="duration-200 hover:text-pink transition" to="/locations" target="">
                                        Outlets
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
                            <h3 className="h5 pb-2 md:pb-4 " style={{ visibility: 'hidden' }}>
                                QUICK LINKS
                            </h3>

                            <ul className="flex flex-col gap-3 md:gap-4">
                                <li className="leading-none md:text-md">
                                    <Link className="duration-200 hover:text-pink transition" to="/franchise" target="">
                                        Franchise
                                    </Link>
                                </li>
                                <li className="leading-none md:text-md">
                                    <Link className="duration-200 hover:text-pink transition" to="contact" target="">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex-col col-span-12 xl:col-span-2 xl:col-start-9 xl:flex xl:justify-between mt-20 md:mt-16 md:mb-0 xl:mt-0">
                        <div className="partial-socials">
                            <p className="h5 mb-5 text-white">
                                {/* We use locally and ethically
                                sourced 100% Arabica
                                coffee beans. */}
                            </p>
                        </div>
                        <div className="row-start-2 md:row-start-auto col-span-6 md:col-span-5 md:mt-0">
                            <h3 className="h5 pb-2 md:pb-4">
                                FOLLOW US
                            </h3>

                            <ul className="justify-start gap-4 items-center relative flex w-1/2 md:w-1/2 lg:w-1/3">
                             <li className="h-8 w-8" style={{ filter: "brightness(100)" }}>
                  <Link
                    className="relative block h-8 w-8"
                    to="https://whatsapp.com/channel/0029VbC66xX4yltVYKoUEn3P"
                    target="_blank"
                    style={{ filter: "brightness(100)" }}
                  >
                    {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/insta.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                    <picture className="img-wrapper ">
                      <FaWhatsapp
                        size={30}
                        style={{ color: "#fff", marginTop: "-2px" }}
                      />
                    </picture>
                  </Link>
                </li>
                                <li className="h-8 w-8" style={{ filter: 'brightness(100)' }}>
                                    <Link className="relative block h-8 w-8"
                    to="https://www.instagram.com/cafechaqallas"
                                     
                                      target="_blank" style={{ filter: 'brightness(100)' }}>
                                        {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/insta.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                                        <picture className="img-wrapper ">
                                            <img src={instalogo} alt="insta" height="24" width="24" />
                                        </picture>
                                    </Link>
                                </li>
                                <li className="h-8 w-8" style={{ filter: 'brightness(100)' }}>
                                    <Link className="relative block h-8 w-8" 
                    to="https://www.facebook.com/share/1X7id82YM8/?mibextid=wwXIfr"
                                    
                                    target="_blank" style={{ filter: 'brightness(100)' }}>
                                        {/* <picture className="img-wrapper ">
                                            <img loading="lazy" height="24" width="24" alt="" src="images/facebook.svg" className="w-full h-full object-cover object-cover">
                                        </picture> */}
                                        <picture className="img-wrapper ">
                                            <img src={facelogo} alt="facebook" height="24" width="24" />
                                        </picture>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="mobile-lang lg:mt-16">
                            <p className="h5 mb-4 text-white">
                                ORDER NOW
                            </p>

                            <div className="wpml-ls-statics-footer">
                                <ul className="justify-start gap-8 items-center relative flex">
                                    <li className="">
                                        <Link className="relative block" to="/" target="_blank">
                                            <picture className="img-wrapper ">
                                                <img src={zomatoFooter} alt="zomato" height="24" width="120" />
                                            </picture>

                                        </Link>
                                    </li>
                                    <li className="">
                                        <Link className="relative block" to="/" target="_blank">
                                            <picture className="img-wrapper ">
                                                <img src={swiggyFooter} alt="swiggy" height="24" width="120" />
                                            </picture>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className=" mt:mb-16 xl:mt-18 mt-12 flex flex-col-reverse gap-3 pt-10 pb-8 md:py-6 lg:gap-0  copyright_container">
                    <div className="order-2 col-span-12 text-base text-white text-center">
                        <p>
                            ©2025 <span style={{ color: "rgb(251, 194, 30)" }}> Chaqallas</span>. All Rights Reserved &nbsp; |  &nbsp; Powered By - <Link to="https://onebigbit.com/" target="_blank">
                                Onebigbit Technologies Pvt. Ltd.</Link>
                        </p>
                    </div>
                </div>
            </div>

      </footer>
    </div>
  );
};

export default Footer;
