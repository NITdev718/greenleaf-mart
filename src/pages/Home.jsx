import Hero from "../components/Hero";
import products from "../assets/products";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <>
      <Hero />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5">

          <h2 className="text-4xl font-bold text-center mb-10">
            Featured Products
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;