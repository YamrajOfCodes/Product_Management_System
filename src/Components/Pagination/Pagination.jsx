import React from 'react'

const Pagination = ({ prevPage, currentPage, totalPages, goToPage, nextPage }) => {
    return (
        <div className='w-full pagination py-2 mt-5'>
            <nav class="flex items-center justify-end px-4 space-x-2">
                <button
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-md border text-sm hover:bg-gray-100 hover:text-black cursor-pointer disabled:opacity-40"
                >
                    Prev
                </button>

                {totalPages && [...Array(totalPages)]?.map((_, i) => {
                    const pageNum = i + 1;

                    return (
                        <button
                            key={i}
                            onClick={() => goToPage(pageNum)}
                            className={`px-3 py-1 rounded-md border text-sm cursor-pointer ${currentPage === pageNum
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-300 hover:text-black"
                                }`}
                        >
                            {pageNum}
                        </button>
                    );
                })}

                <button
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-md border text-sm hover:bg-gray-100 hover:text-black cursor-pointer disabled:opacity-40"
                >
                    Next
                </button>

            </nav>

        </div>
    )
}

export default Pagination
