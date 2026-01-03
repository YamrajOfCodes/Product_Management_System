import { Edit2, Trash2 } from 'lucide-react'
import React from 'react'
import DeleteProductModal from '../DeleteProductModel/DeleteProductModel'
import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const CardView = ({product,handleDeleteProduct,handleUpdateProduct}) => {
        const [openDeleteModel, setOpenDeleteModel] = useState(false);
  return (
    <div>
       {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-4">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">
                {product?.productName}
              </h3>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                {product?.productCategory}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Stock</span>
              <span className="font-medium text-gray-900">
                {product?.productStock}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Price</span>
              <span className="font-semibold text-gray-900 text-lg">
                ${product?.productPrice}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-gray-100">
            <button
              onClick={() => handleUpdateProduct(product)}
              className="flex-1 flex items-center justify-center  hover:cursor-pointer gap-2 px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors font-medium text-sm"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>

            <button className="flex-1 flex items-center justify-center hover:cursor-pointer  gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium text-sm" onClick={()=>{setOpenDeleteModel(true)}}>
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>

           <AnimatePresence>
                  {openDeleteModel && (
                   <DeleteProductModal 
                   deleteModel={setOpenDeleteModel}
                   onDelete={handleDeleteProduct}
                   productId={product?.productId} 
                    />
                  )}
                </AnimatePresence>
    </div>
  )
}

export default CardView
