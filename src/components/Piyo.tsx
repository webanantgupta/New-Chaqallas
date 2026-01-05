// import piyoImage from "../assets/Piyo-par-pyaar-naal.png"

const Piyo = () => {

  return <div>
    <section className=" overflow-hidden">
      <div className="container grid text-center">

        {/* <div className=" center_content col-span-10 col-start-2 md:col-span-6 md:col-start-4 xl:col-span-6 xl:col-start-4 ">
          <img src={piyoImage} alt="Piyo image" style={{ height: "160px" }} />
        </div>
 */}

        <h2 className="text-clip-reveal display-4 mt-12 col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3" style={{ color: 'rgb(22 81 94)' }}>
          WELCOME TO <span style={{ color: '#FBC21E' }}> CHAQALLAS </span> <br />
          where every cup tells a story!</h2>

        <div className="h5 col-span-12 mt-6 text-red md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3 xl:col-span-6 xl:col-start-4 xl:mt-12">
          <h5>Chaqallas is more than a café.
            It’s a community — built for friends, thinkers, dreamers, and chai lovers across the city.</h5>
        </div>

      </div>
    </section>
  </div>
}

export default Piyo