import React from "react";

function Products({ products = [], clearProducts }) {
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Mahsulotlar ro‘yxati</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">Hech qanday mahsulot mavjud emas</p>
      ) : (
        <>
          {/* Grid dizayn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-purple-50 border border-purple-700 rounded-lg p-4 shadow hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <h3 className="font-bold text-lg mb-2">{product.title}</h3>
                <p className="text-gray-700 mb-2">
                  {product.description || "Ta'rif mavjud emas"}
                </p>
                <p className="font-semibold text-blue-600">${product.price}</p>
              </div>
            ))}
          </div>

          {/* Clear button */}
          <div className="text-center mt-6">
            <button
              onClick={clearProducts}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded transition"
            >
              Barcha mahsulotlarni o‘chirish
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Products;
