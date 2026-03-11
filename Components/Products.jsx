export default function Products() {
  return (
    <section className="py-20 px-8 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-10">
        Our Products
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="border p-6">
          <h3 className="text-xl font-bold">Base Game</h3>
          <p className="mt-3">The original party game.</p>
          <button className="mt-4 underline">
            View Product
          </button>
        </div>

        <div className="border p-6">
          <h3 className="text-xl font-bold">
            More Cards
          </h3>
          <p className="mt-3">
            Extra expansion packs.
          </p>
          <button className="mt-4 underline">
            View Product
          </button>
        </div>

        <div className="border p-6">
          <h3 className="text-xl font-bold">
            Expansion Packs
          </h3>
          <p className="mt-3">
            Even more ridiculous cards.
          </p>
          <button className="mt-4 underline">
            View Product
          </button>
        </div>
      </div>
    </section>
  )
}