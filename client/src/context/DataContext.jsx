import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "../modules/apiClient.js";
import { mapCategoryFromApi, mapProductFromApi } from "../modules/dataMappers.js";

const DataContext = createContext(undefined);

export function DataProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [categoryRes, productRes] = await Promise.all([
        apiClient("/api/v1/category/all?limit=100"),
        apiClient("/api/v1/product?limit=100")
      ]);

      const mappedCategories = Array.isArray(categoryRes.categories)
        ? categoryRes.categories.map(mapCategoryFromApi)
        : [];

      const mappedProducts = Array.isArray(productRes.products)
        ? productRes.products.map(mapProductFromApi)
        : [];

      setCategories(mappedCategories);
      setProducts(mappedProducts);
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addProduct = async (product) => {
    const payload = {
      pName: product.name,
      pQuantity: product.stock,
      pSalePrice: product.price,
      pDisPrice: product.price,
      pCategory: product.categoryId,
      pDescription: product.description,
      pBrand: product.brand,
      pSpecs: product.specifications,
      pImg: product.image ? [product.image] : []
    };
    const data = await apiClient("/api/v1/product", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const created = mapProductFromApi(data.product);
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const updateProduct = async (id, updatedProduct) => {
    const payload = {
      pName: updatedProduct.name,
      pQuantity: updatedProduct.stock,
      pSalePrice: updatedProduct.price,
      pDisPrice: updatedProduct.price,
      pCategory: updatedProduct.categoryId,
      pDescription: updatedProduct.description,
      pBrand: updatedProduct.brand,
      pSpecs: updatedProduct.specifications,
      pImg: updatedProduct.image ? [updatedProduct.image] : undefined
    };
    const data = await apiClient(`/api/v1/product/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    const updated = mapProductFromApi(data.product);
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    return updated;
  };

  const deleteProduct = async (id) => {
    await apiClient(`/api/v1/product/${id}`, { method: "DELETE" });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addCategory = async (category) => {
    const payload = {
      cName: category.name,
      cImage: category.image,
      cIcon: category.icon
    };
    await apiClient("/api/v1/category/create/category", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    await loadData();
  };

  const updateCategory = async (id, updatedCategory) => {
    const payload = {
      cName: updatedCategory.name,
      cImage: updatedCategory.image,
      cIcon: updatedCategory.icon
    };
    await apiClient(`/api/v1/category/update/category/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    await loadData();
  };

  const deleteCategory = async (id) => {
    await apiClient(`/api/v1/category/update/category/${id}`, {
      method: "PUT",
      body: JSON.stringify({ cStatus: "archive", cName: categories.find((c) => c.id === id)?.name || "" })
    });
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const getProductById = (id) => {
    return products.find((p) => p.id === id);
  };

  const getCategoryById = (id) => {
    return categories.find((c) => c.id === id);
  };

  return (
    <DataContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        getProductById,
        getCategoryById,
        loading,
        error,
        reload: loadData
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
