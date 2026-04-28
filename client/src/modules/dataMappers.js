import { categories as fallbackCategories } from "../data/mockData.js";

const categoryAssetMap = new Map(
  fallbackCategories.map((cat) => [
    cat.name,
    { image: cat.image, icon: cat.icon }
  ])
);

export const roleNumberToLabel = (role) => {
  if (role === 0) return "admin";
  if (role === 1) return "staff";
  if (role === 2) return "staff";
  if (role === 3) return "staff";
  return "customer";
};

export const roleLabelToNumber = (role) => {
  if (role === "admin") return 0;
  if (role === "staff") return 1;
  return 4;
};

export const mapCategoryFromApi = (category) => {
  if (!category) return null;
  const assets = categoryAssetMap.get(category.cName) || {};
  return {
    id: category._id,
    name: category.cName,
    image: category.cImage || assets.image || "",
    icon: category.cIcon || assets.icon || "layers",
    status: category.cStatus
  };
};

const getCategoryName = (product) => {
  if (product?.pCategory?.cName) return product.pCategory.cName;
  if (typeof product?.pCategory === "string") return product.pCategory;
  return "Uncategorized";
};

const pickImage = (product) => {
  if (Array.isArray(product?.pImg) && product.pImg.length > 0) {
    return product.pImg[0];
  }
  return product?.pImg || "";
};

const computeRating = (product) => {
  const reviews = Array.isArray(product?.pReviewRating) ? product.pReviewRating : [];
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
  return Number((total / reviews.length).toFixed(1));
};

const computeReviewCount = (product) => {
  const reviews = Array.isArray(product?.pReviewRating) ? product.pReviewRating : [];
  return reviews.length;
};

const normalizePrice = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
};

export const mapProductFromApi = (product) => {
  if (!product) return null;
  return {
    id: product._id,
    name: product.pName || "",
    price: normalizePrice(product.pDisPrice || product.pSalePrice || product.pOrgPrice || 0),
    image: pickImage(product),
    category: getCategoryName(product),
    rating: computeRating(product),
    reviews: computeReviewCount(product),
    description: product.pDescription || "",
    specifications: product.pSpecs || {},
    stock: Number(product.pQuantity || 0),
    brand: product.pBrand || "AquaShop",
    createdAt: product.createdAt || null
  };
};

const formatAddress = (address) => {
  if (!address) return "";
  if (typeof address === "string") return address;
  const parts = [address.street, address.township, address.city, address.zipCode]
    .filter(Boolean)
    .map((item) => String(item).trim())
    .filter(Boolean);
  return parts.join(", ");
};

export const mapUserFromApi = (user) => {
  if (!user) return null;
  return {
    id: user._id,
    name: user.name || "",
    email: user.email || "",
    role: roleNumberToLabel(user.userRole),
    roleLevel: user.userRole,
    permissions: Array.isArray(user.permissions) ? user.permissions : [],
    phone: user.phoneNumber || "",
    address: formatAddress(user.address),
    createdAt: user.createdAt ? new Date(user.createdAt).toISOString().split("T")[0] : ""
  };
};

export const mapFeedbackFromApi = (feedback) => {
  if (!feedback) return null;
  return {
    id: feedback._id,
    type: feedback.productId ? "product" : "order",
    productId: feedback.productId?._id || feedback.productId || null,
    orderId: feedback.orderId || null,
    userId: feedback.customer_id?._id || feedback.customer_id || null,
    userName: feedback.customer_id?.name || "Customer",
    subject: feedback.title || "",
    message: feedback.description || "",
    category: feedback.category || "General",
    status: feedback.status || "pending",
    createdAt: feedback.createdAt,
    adminReply: feedback.adminReply
      ? {
          message: feedback.adminReply.message,
          repliedAt: feedback.adminReply.repliedAt,
          repliedBy: feedback.adminReply.repliedBy
        }
      : null
  };
};

export const mapCartItemFromApi = (item) => {
  const product = item.product_id || {};
  return {
    itemId: item._id,
    productId: product._id || item.product_id,
    name: product.pName || "",
    price: normalizePrice(product.pDisPrice || product.pSalePrice || product.pOrgPrice || item.price || 0),
    image: pickImage(product),
    category: getCategoryName(product),
    stock: Number(product.pQuantity || 0),
    quantity: Number(item.quantity || 0)
  };
};

export const mapWishlistItemFromApi = (item) => {
  const product = item.productId || {};
  return mapProductFromApi(product);
};
