import { productModel } from "../modals/Product.js";
import { categoryModel } from "../modals/Category.js";

const normalizePrice = (value) => {
  if (value === undefined || value === null) return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? String(num) : undefined;
};

export const createProduct = async (req, res, next) => {
  try {
    const {
      pName,
      pQuantity,
    pSalePrice,
    pCategory,
    pDescription,
    pBrand,
    pSpecs,
    pOrgPrice,
    pDisPrice,
    pImg
    } = req.body;

    const errors = {};
    if (!pName || String(pName).trim() === "") {
      errors.pName = "Product name required";
    }
    if (!pCategory) {
      errors.pCategory = "Category required";
    }

    if (Object.keys(errors).length > 0) {
      const err = new Error("Validation errors");
      err.statusCode = 400;
      err.errors = errors;
      throw err;
    }

    const category = await categoryModel.findById(pCategory);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    const product = await productModel.create({
      pName: String(pName).trim(),
      pQuantity: pQuantity ?? 1,
      pSalePrice: normalizePrice(pSalePrice) ?? "0",
      pCategory,
      pDescription,
      pBrand: pBrand || "",
      pSpecs: pSpecs || {},
      pOrgPrice: normalizePrice(pOrgPrice) ?? "0",
      pDisPrice: normalizePrice(pDisPrice) ?? "0",
      ...(Array.isArray(pImg) && { pImg })
    });

    return res.status(201).json({ message: "Product created", product });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      pName,
      pQuantity,
    pSalePrice,
    pCategory,
    pDescription,
    pBrand,
    pSpecs,
    pOrgPrice,
    pDisPrice,
    pImg,
      pStatus
    } = req.body;

    const update = {
      ...(pName !== undefined && { pName: String(pName).trim() }),
      ...(pQuantity !== undefined && { pQuantity }),
      ...(pSalePrice !== undefined && {
        pSalePrice: normalizePrice(pSalePrice) ?? "0"
      }),
      ...(pDescription !== undefined && { pDescription }),
      ...(pBrand !== undefined && { pBrand }),
      ...(pSpecs !== undefined && { pSpecs }),
      ...(pOrgPrice !== undefined && {
        pOrgPrice: normalizePrice(pOrgPrice) ?? "0"
      }),
      ...(pDisPrice !== undefined && {
        pDisPrice: normalizePrice(pDisPrice) ?? "0"
      }),
      ...(Array.isArray(pImg) && { pImg }),
      ...(pStatus !== undefined && { pStatus })
    };

    if (pCategory !== undefined) {
      const category = await categoryModel.findById(pCategory);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      update.pCategory = pCategory;
    }

    const product = await productModel.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product updated", product });
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const { categoryId, status, search } = req.query;
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit || "12", 10), 1),
      100
    );
    const sort = req.query.sort || "-createdAt";

    const match = {};
    if (categoryId) match.pCategory = categoryId;
    if (status !== undefined) match.pStatus = status === "true" || status === true;
    if (search) {
      match.pName = { $regex: String(search), $options: "i" };
    }

    const [items, total] = await Promise.all([
      productModel
        .find(match)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("pCategory", "cName cStatus"),
      productModel.countDocuments(match)
    ]);

    return res.status(200).json({
      message: "Products retrieved",
      products: items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await productModel
      .findById(id)
      .populate("pCategory", "cName cStatus");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product retrieved", product });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await productModel.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};
