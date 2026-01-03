import { Edit2, Trash2 } from 'lucide-react'
import React from 'react'
import { AnimatePresence } from "framer-motion";
import DeleteProductModal from '../DeleteProductModel/DeleteProductModel';
import { useState } from 'react';

const TableView = ({ product,handleDeleteProduct,handleUpdateProduct }) => {
      const [openDeleteModel, setOpenDeleteModel] = useState(false);
    return (
     <>
     
            <td className="px-6 py-4">
                <div className="font-medium text-gray-900">
                    {product.productName}
                </div>
            </td>

            <td className="px-6 py-4 text-gray-700">
                {product.productStock}
            </td>

            <td className="px-6 py-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {product.productCategory}
                </span>
            </td>

            <td className="px-6 py-4 font-semibold text-gray-900">
                ${product.productPrice}
            </td>

            <td className="px-6 py-4">
                <div className="flex justify-end gap-2">
                    <button
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg hover:cursor-pointer"
                        onClick={() => handleUpdateProduct(product)}
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>

                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg  hover:cursor-pointer" onClick={() => {setOpenDeleteModel(true) }}>
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </td>

              <div className='z-auto'>
    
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
       </>
    )
}

export default TableView
