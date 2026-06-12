import products from "../assets/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-5">

        <h1 className="text-4xl font-bold text-center mb-10">
          Our Products
        </h1>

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
  );
}

export default Products;