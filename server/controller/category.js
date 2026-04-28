import { categoryModel } from "../modals/Category.js";

export const postCategory = async (req, res, next) => {
  try {
    const { cName, cImage, cIcon } = req.body;
    const createdBy = req.user?.id;
    let error = {};
    if (!cName) {
      error.cName = "Category Name Required!";
    }

    if (Object.keys(error).length > 0) {
      const err = new Error("Required Field!");
      err.statusCode = 400;
      err.errors = error;
      throw err;
    }
    await categoryModel.create({
      cName,
      cImage: cImage || "",
      cIcon: cIcon || "",
      createdBy,
    });
    res.status(201).json({ message: "New Category Created" });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const catId = req.params.id;
    const userId = req.user?.id;
    const { cName, cStatus, cImage, cIcon } = req.body;
    const error = {};
    if (!cName || cName.trim() == "")
      error.cName = "Category Update Name Required!";

    if (Object.keys(error).length > 0) {
      const err = new Error("Update Field!");
      err.statusCode = 400;
      err.errors = error;
      throw err;
    }

    const updateCat = await categoryModel
      .findByIdAndUpdate(
        catId,
        {
          $set: {
            ...(cName?.trim() && { cName: cName.trim() }),
            ...(cStatus && { cStatus }),
            ...(cImage !== undefined && { cImage }),
            ...(cIcon !== undefined && { cIcon }),
          },
          $push: { updatedBy: { user: userId } },
        },
        { new: true, runValidators: true }
      )
      .populate("updatedBy.user", "name userRole")
      .populate("createdBy", "name userRole");
    if (!updateCat) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({
      message: "Category updated successfully",
      data: updateCat,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllCategory = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit || "20", 10), 1),
      100
    );
    const sort = req.query.sort || "-createdAt";

    const match = {};
    if (status) match.cStatus = status;
    if (search) {
      match.cName = { $regex: String(search), $options: "i" };
    }

    const [items, total] = await Promise.all([
      categoryModel
        .find(match)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("createdBy", "name userRole")
        .populate("updatedBy.user", "name userRole"),
      categoryModel.countDocuments(match),
    ]);

    return res.status(200).json({
      message: "Categories retrieved",
      categories: items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};
