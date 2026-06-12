function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-xl">
          {product.name}
        </h3>

        <p className="text-green-600 font-bold mt-2">
          {product.price}
        </p>

        <button
  onClick={() =>
    alert(
      `Product: ${product.name}\nPrice: ${product.price}`
    )
  }
  className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
>
  View Product
</button>
      </div>
    </div>
  );
}

export default ProductCard;