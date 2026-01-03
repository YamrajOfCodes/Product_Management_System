import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct, deleteProduct } from "../../Redux/Slices/ProductSlice";
import * as yup from "yup";
import { toast } from "react-toastify";

const productSchema = yup.object({
  productName: yup.string().required("Product name is required"),
  productPrice: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  productStock: yup
    .number()
    .typeError("Stock must be a number")
    .min(0, "Stock cannot be negative")
    .required("Stock is required"),
  productCategory: yup.string().required("Category is required"),
  productDesc: yup.string(),
});


const emptyProduct = {
  productName: "",
  productPrice: "",
  productStock: "",
  productCategory: "",
  productDesc: "",
};

const ProductForm = ({ onClose, initialData }) => {
  const dispatch = useDispatch();

  const [productData, setProductData] = useState(emptyProduct);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(initialData);

  useEffect(() => {
    if (isEdit) {
      setProductData(initialData);
    } else {
      setProductData(emptyProduct);
    }
  }, [initialData, isEdit]);

  const handleProductData = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitProductData = async () => {
    try {
      await productSchema.validate(productData, { abortEarly: false });

      setErrors({});

      if (isEdit) {
        dispatch(updateProduct(productData));
        setTimeout(() => {
          toast.success("product updated successfully");
        }, 1000);
      } else {
        dispatch(addProduct(productData));
        setTimeout(() => {
          toast.success("product Added successfully");
        }, 1000);
      }

      onClose();
    } catch (err) {
      if (err.name !== "ValidationError") {
        console.error("Unexpected error:", err);
        return;
      }

      const validationErrors = {};

      if (err.inner && err.inner.length > 0) {
        err.inner.forEach((e) => {
          validationErrors[e.path] = e.message;
        });
      } else {
        validationErrors[err.path] = err.message;
      }

      setErrors(validationErrors);
    }
  };

  return (

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl border border-slate-200">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h3>
          <p className="text-slate-500 text-sm">
            {isEdit ? "Update product information below" : "Fill in the details to add a new product to your inventory"}
          </p>
        </div>

        <div className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              name="productName"
              value={productData.productName}
              onChange={handleProductData}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {errors.productName && (
              <p className="text-red-500 text-sm mt-1.5">{errors.productName}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Stock
              </label>
              <input
                type="number"
                name="productStock"
                value={productData.productStock}
                onChange={handleProductData}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.productStock && (
                <p className="text-red-500 text-sm mt-1.5">{errors.productStock}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>
              <input
                type="text"
                name="productCategory"
                value={productData.productCategory}
                onChange={handleProductData}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.productStock && (
                <p className="text-red-500 text-sm mt-1.5">{errors.productCategory}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Price
            </label>
            <input
              type="number"
              name="productPrice"
              value={productData.productPrice}
              onChange={handleProductData}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {errors.productPrice && (
              <p className="text-red-500 text-sm mt-1.5">{errors.productPrice}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description
            </label>
            <textarea
              name="productDesc"
              value={productData.productDesc}
              onChange={handleProductData}
              rows={3}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
          </div>

          <div className="flex gap-4 pt-6 border-t border-slate-200">
            <button
              type="submit"
              onClick={submitProductData}
              className="flex-1 bg-blue-600 text-white font-semibold py-3.5 rounded-lg hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-sm"
            >
              {isEdit ? "Update Product" : "Add Product"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-100 text-slate-700 font-semibold py-3.5 rounded-lg hover:bg-slate-200 active:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

  );
};

export default ProductForm;
