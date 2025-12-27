import { ChevronDown, ImageIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditing = !!searchParams.get("edit");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    tags: "",
    price: "",
    discount: "",
    discountCategory: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert(
        isEditing
          ? "Product updated successfully!"
          : "Product added successfully!"
      );
      setLoading(false);
      navigate("/products");
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-8 space-y-8 animate-in fade-in duration-500"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold dark:text-white">
          {isEditing ? "Edit Product" : "Add Product"}
        </h1>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 rounded-xl border border-red-500 text-red-500 font-medium hover:bg-red-500/10 transition-colors"
          >
            Discard Change
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all flex items-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isEditing ? "Update" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-card p-8 rounded-3xl border border-border space-y-6">
            <h2 className="text-xl font-bold text-foreground">
              General Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="Product Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Product Category
                </label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground appearance-none focus:ring-2 focus:ring-[#7c3aed] transition-all"
                  >
                    <option value="">Product Category</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Descriptions
                </label>
                <textarea
                  placeholder="Description"
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all resize-none placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Tag Keywords
                </label>
                <textarea
                  placeholder="Tag Keywords"
                  rows={4}
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all resize-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </section>

          <section className="bg-card p-8 rounded-3xl border border-border space-y-6">
            <h2 className="text-xl font-bold text-foreground">Pricing</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Price
                </label>
                <input
                  type="text"
                  placeholder="Pricing"
                  required
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all placeholder:text-muted-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Discount
                  </label>
                  <input
                    type="text"
                    placeholder="Discount"
                    value={formData.discount}
                    onChange={(e) =>
                      setFormData({ ...formData, discount: e.target.value })
                    }
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Discount Category
                  </label>
                  <div className="relative">
                    <select
                      value={formData.discountCategory}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          discountCategory: e.target.value,
                        })
                      }
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground appearance-none focus:ring-2 focus:ring-[#7c3aed] transition-all"
                    >
                      <option value="">Discount Category</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-card p-8 rounded-3xl border border-border space-y-4">
            <h2 className="text-lg font-bold text-foreground">
              Previews Product
            </h2>
            <p className="text-xs text-muted-foreground">
              Drag And Your Image Here
            </p>
            <div className="border-2 border-dashed border-border rounded-3xl h-64 flex flex-col items-center justify-center gap-3 bg-muted/50">
              <ImageIcon className="w-10 h-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Drag and drop here
              </p>
            </div>
          </section>

          <section className="bg-card p-8 rounded-3xl border border-border space-y-4">
            <h2 className="text-lg font-bold text-foreground">
              Thumbnail Product
            </h2>
            <p className="text-xs text-muted-foreground">
              Drag And Your Image Here
            </p>
            <div className="border-2 border-dashed border-border rounded-3xl h-64 flex flex-col items-center justify-center gap-3 bg-muted/50">
              <ImageIcon className="w-10 h-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Drag and drop here
              </p>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
};

export default AddProduct;
