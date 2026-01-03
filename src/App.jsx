import React, { useEffect, useState } from 'react'
import ProductForm from './Components/ProductForm/ProductForm';
import { Search, Plus, Edit2, Trash2, Package, DollarSign, Tag, Filter } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import DataLoader from './Components/Loading/DataLoader';
import { deleteProduct } from "./Redux/Slices/ProductSlice";
import TableView from './Components/Views/TableView';
import CardView from './Components/Views/CardView';
import Pagination from './Components/Pagination/Pagination';
import { toast } from 'react-toastify';



const App = () => {

  const [showProductForm, setShowProductForm] = useState(false);
  const [productsData, setProductsData] = useState([]);
  const dispatch = useDispatch();
  const [EditProductData, setProductData] = useState(null);
  const [editFormFlag, setEditFormFlag] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const productFromAPI = useSelector((state) => state.product.productData);

  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("table");
  const productsPerPage = 4;
  const totalPages = Math.ceil(productFromAPI?.length / productsPerPage);


  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };


  const handleData = () => {
    setProductsData(productFromAPI);
  }

  const handleproductDelete = (productId) => {
    dispatch(deleteProduct(productId))
    setTimeout(() => {
      toast.success("product deleted successfully");
    }, 1000);
  }


  const handleProductForm = () => {
    setEditFormFlag(false);
    setShowProductForm(!showProductForm);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!searchTerm.trim()) {
        setProductsData(productFromAPI);
        return;
      }

      const filteredData = productFromAPI.filter((product) =>
        product.productName
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

      setProductsData(filteredData);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, productFromAPI]);


  const editProductData = (product) => {
    setEditFormFlag(true);
    setProductData(product);
    setShowProductForm(true);
  }

  useEffect(() => {
    handleData()
  }, [productFromAPI, deleteProduct])

  const handleViews = (inputView) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);

    setView(inputView);

  }


  useEffect(() => {

  }, [editFormFlag])


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Package className="w-8 h-8 text-blue-600 hidden sm:block" />
                Product Listing
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-lg lg:text-xl sm:ml-8">Manage your inventory</p>
            </div>

            {/* toggle between state */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-gray-100 mb-4">
              <button
                onClick={() => handleViews("table")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:cursor-pointer
                 ${view === "table"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                  }`}
              >
                Table View
              </button>

              <button
                onClick={() => handleViews("card")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:cursor-pointer
                 ${view === "card"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                  }`}
              >
                Card View
              </button>
            </div>

          </div>
        </div>
      </div>


      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Products</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{productsData?.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Value</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  ${productsData.reduce((sum, p) => sum + p.productPrice, 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onChange={handleSearch}
              />
            </div>
            <button
              onClick={handleProductForm}
              className="flex items-center gap-2 bg-blue-600 cursor-pointer text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          </div>
        </div>

        {/* Product Table */}
        {
          loading ? <div className='h-40 w-full flex justify-center items-center'><DataLoader /></div> :
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {

                view === "table" ? <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Product Name
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Stock
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {productsData.length > 0 ? (
                        productsData?.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage).map((product) => (
                          <tr
                            key={product.productId}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <TableView
                              product={product}
                              handleDeleteProduct={handleproductDelete}
                              handleUpdateProduct={editProductData}
                            />
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="5"
                            className="px-6 py-10 text-center text-gray-500"
                          >
                            No products available
                          </td>
                        </tr>
                      )}
                    </tbody>

                  </table>

                </div> : <div>
                  {productsData.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {productsData
                        ?.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage)
                        .map((product) => (
                          <div
                            key={product.productId}
                            className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg transition-shadow duration-200"
                          >
                            <CardView
                              product={product}
                              handleDeleteProduct={handleproductDelete}
                              handleUpdateProduct={editProductData}
                            />
                          </div>
                        ))}
                    </div>
                  ) : null}
                </div>
              }
              {
                productFromAPI?.length > 0 &&
                <Pagination
                  currentPage={currentPage}
                  goToPage={goToPage}
                  nextPage={nextPage}
                  prevPage={prevPage}
                  totalPages={totalPages}
                />
              }
            </div>
        }
      </div>

      {/* Modal */}
      {showProductForm && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          onClick={handleProductForm}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <ProductForm
              onClose={handleProductForm}
              initialData={editFormFlag ? EditProductData : null}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App
