import { products } from "@/data/products";

export default function ProductsTable() {
  return (
    <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Products
        </h2>

        <button className="rounded-full bg-white px-5 py-2 text-black">
          Add Product
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between rounded-2xl border border-white/10 p-4"
          >
            <div>
              <h3>{product.name}</h3>
              <p className="text-sm text-white/50">
                {product.category}
              </p>
            </div>

            <div className="flex gap-3">
              <button className="rounded-full border border-white/10 px-4 py-2">
                Edit
              </button>

              <button className="rounded-full border border-red-500/20 px-4 py-2 text-red-400">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}