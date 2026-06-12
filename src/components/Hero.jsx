import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-green-50 py-20">
      <div className="max-w-7xl mx-auto px-5 text-center">

        <h1 className="text-5xl font-bold text-green-700 mb-6">
          Fresh Groceries Delivered Daily
        </h1>

        <p className="text-lg text-gray-600">
          GreenLeaf Mart provides fresh groceries.
        </p>

        <Link
          to="/products"
          className="inline-block mt-8 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700"
        >
          Shop Now
        </Link>

      </div>
    </section>
  );
}

export default Hero;