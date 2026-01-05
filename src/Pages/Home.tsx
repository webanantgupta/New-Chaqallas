import BottlesImage from "../components/BottlesImage.tsx"
import Brew from "../components/Brew.tsx"
import CoffeeBrand from "../components/CoffeeBrand.tsx"
import CoffeeRevolution from "../components/CoffeeRevolution.tsx"
import ExploreProducts from "../components/ExploreProducts.tsx"
import HeroSection from "../components/HeroSection.tsx"
import Piyo from "../components/Piyo.tsx"

const Home = () => {
  return (
    <>
      <HeroSection />
      <Piyo />
      <BottlesImage />
      <CoffeeBrand />
      <section className=" overflow-hidden" style={{ paddingBottom: "90px", paddingTop: "30px" }}>
        <div className="container grid text-center">
          <h2 className="text-clip-reveal display-4 mt-12 col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3" style={{ color: '#16515E' }}>
            Garam Chai. Naram Baatien<br /> <span style={{ color: '#FBC21E' }}>That’s not just our tagline</span> <br />It’s our way of life</h2>
        </div>
      </section>

      <CoffeeRevolution />
      <ExploreProducts />
      <Brew />
    </>
  )
}

export default Home
