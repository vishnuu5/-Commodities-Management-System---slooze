import {
  Filter,
  Download,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Search,
  MoreHorizontal,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ProductList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("published");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const allProducts = Array(24)
    .fill()
    .map((_, i) => {
      const productId = i + 1;
      const imageId = (productId % 10) + 1;
      return {
        id: productId,
        name: `Product ${String(productId).padStart(2, "0")}`,
        status: i % 3 === 0 ? "draft" : "published",
        views: Math.floor(Math.random() * 10000).toLocaleString(),
        pricing: `$${(Math.random() * 1000).toFixed(3)}`,
        revenue: `$${(Math.random() * 10000).toFixed(3)}`,
        date: new Date(
          Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000
        )
          .toISOString()
          .split("T")[0],
        imageUrl: `https://picsum.photos/seed/product-${imageId}/200/200`,
        category: ["Electronics", "Clothing", "Home", "Books", "Toys"][i % 5],
        inStock: Math.random() > 0.2,
      };
    });

  const filteredProducts = allProducts.filter((product) =>
    activeTab === "published"
      ? product.status === "published"
      : product.status === "draft"
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      console.log("Delete product:", id);
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-product/${id}`);
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Product</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your products and view their sales performance.
          </p>
        </div>
        <button
          onClick={() => navigate("/add-product")}
          className="bg-purple-500 hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors w-full md:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      <div className="bg-card rounded-3xl border border-border overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border">
          <div className="flex gap-6 border-b border-border md:border-b-0 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setActiveTab("published")}
              className={`text-sm font-medium px-2 py-1.5 whitespace-nowrap ${
                activeTab === "published"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Published (
              {allProducts.filter((p) => p.status === "published").length})
            </button>
            <button
              onClick={() => setActiveTab("draft")}
              className={`text-sm font-medium px-2 py-1.5 whitespace-nowrap ${
                activeTab === "draft"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Draft ({allProducts.filter((p) => p.status === "draft").length})
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/50 text-muted-foreground text-xs font-semibold">
                <th className="px-6 py-4 w-12">
                  <input
                    type="checkbox"
                    className="rounded border-border bg-background w-4 h-4"
                  />
                </th>
                <th className="px-4 py-4 text-sm font-medium">Product Name</th>
                <th className="px-4 py-4 text-sm font-medium text-right">
                  Views
                </th>
                <th className="px-4 py-4 text-sm font-medium text-right">
                  Pricing
                </th>
                <th className="px-4 py-4 text-sm font-medium text-right">
                  Revenue
                </th>
                <th className="px-6 py-4 text-sm font-medium text-right">
                  Manage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {currentItems.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-muted/10 transition-colors"
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      className="rounded border-border bg-background w-4 h-4"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              product.name
                            )}&background=2563eb&color=fff`;
                          }}
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="text-white text-xs font-medium bg-red-500 px-1.5 py-0.5 rounded">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-gray-900 truncate max-w-45">
                            {product.name}
                          </p>
                          {product.status === "draft" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                              Draft
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">
                            {product.category}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="text-xs text-gray-500">
                            Added{" "}
                            {new Date(product.date).toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric" }
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 text-right">
                    <div className="flex items-center justify-end">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                        {product.views} views
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-gray-900 text-right">
                    <span className="font-semibold">{product.pricing}</span>
                    <span className="text-xs text-gray-500 block">
                      per unit
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-gray-900 text-right">
                    <span className="font-semibold">{product.revenue}</span>
                    <span className="text-xs text-gray-500 block">total</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => handleEdit(product.id)}
                        className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(currentPage * itemsPerPage, filteredProducts.length)}
            </span>{" "}
            of <span className="font-medium">{filteredProducts.length}</span>{" "}
            results
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              // Show first, last, and pages around current page
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium ${
                    currentPage === pageNum
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {totalPages > 5 && currentPage < totalPages - 2 && (
              <span className="px-2 text-muted-foreground">...</span>
            )}

            {totalPages > 5 && currentPage < totalPages - 1 && (
              <button
                onClick={() => setCurrentPage(totalPages)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium ${
                  currentPage === totalPages
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {totalPages}
              </button>
            )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
