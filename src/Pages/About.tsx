import { motion } from "framer-motion"




const About = () => {
  return (
    <>
      <main id="main">
        <section className="section-mobile-app">
          <div className="apply-py hello_container">
            <div className="container relative grid lg:static lg:items-center">
              <article className="col-span-12 mt-24 lg:col-span-10 lg:col-start-2 lg:mt-0 text-center">
                <h3 className="text-clip-reveal display-3 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  About Us
                </h3>
              </article>
            </div>
          </div>
        </section>
        <section className="section-mobile-app relative">
          <div
            className="absolute left-0 top-0 m-4 md:m-6 fac_bottle fab_1"
            style={{
              width: "18%",
              transform: "rotate(3deg)",
              left: "-90px",
              top: "-100px"
            }}
          >
            <picture className="img-wrapper">
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="/tea1.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
          <div
            className="gabru_container apply-py gabru_bg"
            style={{ backgroundImage: "url(images/gabru_back.png)" }}
          >
            <div className="container relative grid lg:static lg:items-center">
              <article className="about_welcome_container col-span-12 mt-24 lg:col-span-5 lg:col-start-2 lg:mt-0">
                <h3 className="display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  Welcome to Chaqallas
                  <span className="text-outline-red text-transparent">
                    <br />
                    where every cup tells a story.
                  </span>
                </h3>
                <div className="grid">
                  <div className="col-span-12 xl:col-span-12">
                    <p className="mt-6 text-red h4">
                      <a href="mailto:connect@cafechaqallas.com">connect@cafechaqallas.com</a>
                      {/*· <a href="tel:+919699999985">+91 96999 99985</a>*/}
                    </p>
                  </div>
                </div>
              </article>
              <div className="about_welcome_content col-span-12 mt-24 lg:col-span-5 lg:col-start-6 lg:mt-0">
                <h3 className="display-5 mr-auto text-red md:mr-[initial] md:w-[initial] mb-4">
                  About Us
                </h3>
                <p>Chaqallas isn’t just a chai café — it’s a slice of Lucknow’s tehzeeb, andaaz, and warmth.
                  Started by two tea-addicted friends, Chaqallas was born from one simple belief: the best conversations, ideas, and friendships begin over a good cup of chai.</p>

                <p>Here, every sip carries nostalgia.<br />
                  Every flavour blends tradition with youth energy.<br />
                  And every visit feels like coming home.</p><br />
                <p>Our menu brings together India’s beloved chai, signature blends, fresh shawarmas, and snacks inspired by childhood cravings — all served with old-school hospitality and new-age vibe.</p>
                <br />
                <p>Chaqallas is more than a café.<br />
                  It’s a community — built for friends, thinkers, dreamers, and chai lovers across the city.</p>
                <br />
              </div>
            </div>
          </div>
          <div
            className="absolute right-0 bottom-0 m-4 md:m-6 fac_bottle fab_2"
            style={{
              width: "18%",
              // transform: "rotate(316deg)",
              right: "-20px",
              bottom: "-150px"
            }}
          >
            <picture className="img-wrapper">
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="/tea4.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
        </section>
        <section className=" overflow-hidden" style={{ paddingBottom: "90px", paddingTop: "30px" }}>
          <div className="container grid text-center">
            <h2 className="text-clip-reveal display-4 mt-12 col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3" style={{ color: '#16515E' }}>
              Garam Chai. Naram Baatien<br /> <span style={{ color: '#FBC21E' }}>That’s not just our tagline</span> <br />It’s our way of life</h2>
          </div>
        </section>
        <section className="section-mobile-app">
          <div className="bg-red" style={{ backgroundColor: '#FBC21F' }}>

            <div className="container relative grid lg:static lg:items-center">
              <div className="col-span-12 justify-self-center lg:relative lg:col-span-6 lg:col-start-1 lg:self-auto">
                {/* <picture className="img-wrapper xl:mx-5">
                                <img loading="lazy" height="1196" width="662" alt="" src="images/Franchise_image.png" className="w-full h-full relative z-10 object-cover">
                            </picture> */}
                <picture className="img-wrapper xl:mx-5">
                  <img src='https://img.fruugo.com/product/4/63/224106634_max.jpg' style={{ width: '100%', borderRadius: "40px" }} alt="coffee" height="1196" width="662" className="about_cup_image w-full h-full relative z-10 object-cover" />
                </picture>
              </div>

              <article className="franchise_container_about col-span-12 mt-24 lg:col-span-6 lg:col-start-6 lg:mt-0 mb-8">
                <h3 className="text-clip-reveal display-3 mr-auto text-red md:mr-[initial] md:w-[initial]">Start Your Chaqallas
                  <br /><span className="text-outline-red text-transparent">Journey</span>
                </h3>

                <div className="grid">
                  <div className="col-span-12 xl:col-span-12">
                    <p className="mt-6 text-red">Every great story begins with a cup of chai — and yours could start here.
                      Chaqallas invites passionate entrepreneurs to build cafés that feel like home, carry the charm of Lucknowi tehzeeb, and serve chai that brings people together.
                    </p> <br />
                    <p className="mt-6 text-red">Apply for a franchise and create a space where conversations, community, and culture thrive.</p>
                  </div>
                </div>
                <a className="btn btn-light btn-icon mt-4 w-full md:block md:w-fit lg:w-fit xl:mt-12" href="franchise.html" target="" title="Explore our saucial club">Apply for Franchise</a>
              </article>
            </div>
          </div>
        </section>
        <section className="block-red-record overflow-hidden relative">
          <div className="industry_container container grid relative z-10 mt-48 mb-8 lg:my-20">
            <div className="col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3">
              <h2
                className="text-clip-reveal display-4 text-center text-red"
                style={{ color: "rgb(22 81 94)" }}
              >
                WE STARTED IN 2017 TO REVOLUTIONISE
                <br />
                THE TEA INDUSTRY
              </h2>
              <div className="grid">
                <div className="col-span-12 md:col-span-10 md:col-start-2 xl:col-span-8 xl:col-start-3">
                  <div className="h5 mt-4 text-center text-red md:mt-8 xl:mt-12">
                    <p>AS SEEN ON</p>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap justify-center align-item-center gap-x-8 gap-y-2">
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
             whileTap={{ scale: 0.8 }}
                  
                  >

                  <img
                    className="m-auto table w-full object-center"
                    style={{ width: "100%" }}
                    src="images/Aj-Tak.png"
                    alt=""
                  />
                  </motion.div>

                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                    <motion.div
                    whileHover={{ scale: 1.2 }}
             whileTap={{ scale: 0.8 }}
                  
                  >
                  <img
                    className="m-auto table w-full object-center"
                    style={{ width: "100%" }}
                    src="images/Shark-Tank.png"
                    alt=""
                  />
                  </motion.div>
                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                     <motion.div
                    whileHover={{ scale: 1.2 }}
             whileTap={{ scale: 0.8 }}
                  
                  >
                  <img
                    className="m-auto table w-full object-center"
                    style={{ width: "100%" }}
                    src="images/Indian-Epress.png"
                    alt=""
                  />
                  </motion.div>
                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                      <motion.div
                    whileHover={{ scale: 1.2 }}
             whileTap={{ scale: 0.8 }}
                  
                  >
                  <img
                    className="m-auto table w-full object-center"
                    style={{ width: "100%" }}
                    src="images/Your-Story.png"
                    alt=""
                  />
                  </motion.div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section-mobile-app relative">
          <div
            className="absolute left-0 top-0 m-4 md:m-6 fac_bottle fab_3"
            style={{
              width: "18%",
              transform: "rotate(3deg)",
              left: "0px",
              top: "-120px"
            }}
          >
            <picture className="img-wrapper">
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="/tea5.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
          <div className="apply-py" style={{ backgroundColor: "#FBC21E" }}>
            <div className="container relative grid lg:static lg:items-center">
              <div className="col-span-12 justify-self-left lg:relative lg:col-span-3 lg:col-start-2 lg:self-auto">
                <h4 className="text-clip-reveal display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  We Make It Fresh

                </h4>
                <h3 className="text-clip-reveal display-2 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  Always
                </h3>
              </div>
              <article className="col-span-12  lg:col-span-7 lg:col-start-5 lg:mt-1">
                <div className="grid">
                  <div className="col-span-12 xl:col-span-12">
                    <p className="mt-6 text-red">
                      At Chaqallas, every cup, every shawarma, every bite is crafted fresh — right when you order it.
                    </p>
                    <p className="mt-6 text-red">
                      No shortcuts. No reheats. No compromises.

                    </p>
                    <p className="mt-6 text-red">
                      Just honest flavours, real ingredients, and that warm, homely touch you can taste in every sip.
                    </p>
                    <p className="mt-6 text-red">
                      Because freshness isn’t a claim for us —
                      it’s a promise.
                    </p>
                    <p className="mt-6 text-red">
                      Not carts. Cafés.

                    </p>
                    <p className="mt-6 text-red">
                      A scalable model with mobility, visibility, and a future-ready chai ecosystem.

                    </p>
                  </div>
                </div>
              </article>

            </div>
          </div>
        </section>
      </main>

    </>
  )
}

export default About
