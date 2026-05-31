import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home">
        <h1>Welcome to ShopEasy</h1>

        <p>
          Discover amazing products at unbeatable prices.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default Home;