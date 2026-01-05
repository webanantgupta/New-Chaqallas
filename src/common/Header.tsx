import { useState } from "react"
import { Link } from "react-router-dom"
// import thekaLogo from "../assets/thekaLogo.png"
import { IoMdClose } from "react-icons/io";

const Header = () => {
    const [open, setOpen] = useState(false);

    return <>



        <header className="menu dark stuck absolute top-0 left-0 z-50 w-full max-w-[100vw] bg-beige py-4transition-colors md:py-8 xl:py-0" style={{ position: 'sticky', top: "0" }}>
            <div className="mobile-background absolute top-0 left-0 z-10 min-h-0 w-full bg-red"></div>
            <div className="container relative z-20 grid md:h-full xl:items-center">
                <div className="col-span-12 xl:col-span-2">
                    <div className="menu-header grid grid-cols-12 items-center xl:hidden">
                        <div className="col-span-6 col-start-4">
                            <Link to="/" className="m-auto table w-40" style={{ paddingBottom: "10px", paddingTop: "10px" }}>
                                <img src={'Chaqallas.png'} alt="logo" className="" />
                            </Link>
                        </div>

                        <div className="col-span-3">
                            <div
                                style={{ cursor: "pointer" }}
                                className="toggle-wrap float-right" >
                                {!open && (
                                    <div className="toggle relative float-right flex h-12 w-12 flex-col items-end justify-center rounded-xl bg-white px-[.85rem]"
                                        onClick={() => setOpen(true)}
                                    >
                                        <div className="top h-[2px] w-5 rounded-full bg-red transition">
                                        </div>

                                        <div className="bottom mt-1.5 h-[2px] w-5 rounded-full bg-red transition">

                                        </div>

                                        <div className="extra mt-1.5 ml-1 h-[2px] w-3 rounded-full bg-red opacity-100 transition-[opacity,transform]">
                                        </div>
                                    </div>
                                )}






                            </div>
                        </div>
                        {open && (
                            <div
                                className={`mobile_header ${open ? 'show' : "hide"}`}
                                style={{ overflow: "hidden", backgroundColor: " rgb(251, 194, 30)", }}
                                onClick={() => setOpen(false)}
                            >
                                {open && (
                                    <div className="closebtn" style={{ cursor: "pointer" }}
                                        onClick={() => setOpen(false)}
                                    ><IoMdClose size={30} /></div>
                                )}
                                <div className="links_element">
                                    <Link to="/" className="m-auto table w-40" style={{ paddingBottom: "10px", paddingTop: "10px" }}>
                                        <img src={'Chaqallas.png'} alt="logo" className="" />
                                    </Link>
                                    <Link to={"/about"} className="link_li">About Us</Link>
                                    <Link to={"/products"} className="link_li">Products</Link>
                                    <Link to={"/locations"} className="link_li">Outlets</Link>
                                    <Link to={"/franchise"} className="link_li">Frenchise</Link>
                                    <Link to={"/contact"} className="link_li">Contact</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="menu-items col-span-12 translate-y-10 pb-20 md:self-end xl:col-span-10 xl:col-start-2 xl:translate-y-0 xl:self-start xl:pb-0"
            >
                <nav style={{ position: "sticky", top: "0", zIndex: "10" }}>
                    <div className="xl:float-right xl:mt-0 xl:flex xl:w-full xl:items-center xl:justify-center " style={{ background: "#fff" }}>
                        <div className="column-left xl:w-[calc(50%-3rem)]">
                            <div className="menu-item read-more read-more-mobile xl:float-right xl:pr-12    group relative flex-col xl:before:absolute xl:before:h-[5.5rem] xl:before:w-full xl:before:content-['']">
                                <Link className="inline-block w-[calc(100%-3rem)] py-4 transition-colors hover:text-red xl:my-4 xl:block xl:w-auto" to="/products">
                                    <div className="label relative font-heading text-3xl uppercase leading-[0.9] xl:mt-1 xl:text-2xl">
                                        PRODUCTS
                                    </div>
                                </Link>
                            </div>
                            <div className="menu-item read-more read-more-mobile xl:float-right xl:pr-12    group relative flex-col xl:before:absolute xl:before:h-[5.5rem] xl:before:w-full xl:before:content-['']">
                                <Link className="inline-block w-[calc(100%-3rem)] py-4 transition-colors hover:text-red xl:my-4 xl:block xl:w-auto" to="/about">
                                    <div className="label relative font-heading text-3xl uppercase leading-[0.9] xl:mt-1 xl:text-2xl">
                                        ABOUT US
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <div className="column-middle hidden w-36 xl:block  desktop_logo">
                            <Link to="/" className="hidden origin-center items-center justify-center text-red xl:flex">
                                {/* <logo className="w-full px-2">
                                </logo> */}
                                <img src={'Chaqallas.png'} alt="logo" className="" />
                            </Link>
                        </div>
                        <div className="column-middle hidden w-36 xl:block mobile_logo">
                            <Link to="/" className="hidden origin-center items-center justify-center text-red xl:flex">
                                {/* <logo className="w-full px-2">
                                </logo> */}
                                <img src={'Chaqallas.png'} alt="logo" className="" />
                            </Link>
                        </div>

                        <div className="column-right xl:w-[calc(50%-3rem)]">
                            <div className="menu-item read-more read-more-mobile xl:float-left xl:pl-12    group relative flex-col xl:before:absolute xl:before:h-[5.5rem] xl:before:w-full xl:before:content-['']">
                                <Link className="inline-block w-[calc(100%-3rem)] py-4 transition-colors hover:text-red xl:my-4 xl:block xl:w-auto" to="/locations">
                                    <div className="label relative font-heading text-3xl uppercase leading-[0.9] xl:mt-1 xl:text-2xl">

                                        OUTLETS
                                    </div>
                                </Link>

                            </div>
                            <div className="menu-item read-more read-more-mobile xl:float-left xl:pl-12    group relative flex-col xl:before:absolute xl:before:h-[5.5rem] xl:before:w-full xl:before:content-['']">
                                <Link className="inline-block w-[calc(100%-3rem)] py-4 transition-colors hover:text-red xl:my-4 xl:block xl:w-auto" to="/franchise">
                                    <div className="label relative font-heading text-3xl uppercase leading-[0.9] xl:mt-1 xl:text-2xl">
                                        FRANCHISE
                                    </div>
                                </Link>

                            </div>
                            <div className="menu-item read-more read-more-mobile xl:float-left xl:pl-12    group relative flex-col xl:before:absolute xl:before:h-[5.5rem] xl:before:w-full xl:before:content-['']">
                                <Link className="inline-block w-[calc(100%-3rem)] py-4 transition-colors hover:text-red xl:my-4 xl:block xl:w-auto" to="/contact">
                                    <div className="label relative font-heading text-3xl uppercase leading-[0.9] xl:mt-1 xl:text-2xl">
                                        CONTACT
                                    </div>
                                </Link>

                            </div>
                        </div>
                    </div>
                </nav>
            </div>


        </header >
    </>
}

export default Header