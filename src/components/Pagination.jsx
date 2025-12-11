import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const Pagination = ({ noOfPages, setCurrentPage, currentPage }) => {
  const handlePageChange = (n) => {
    setCurrentPage(n);
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="flex items-center justify-center gap-1">
      <div>
        <button onClick={() => goToPrevPage()} className="cursor-pointer">
          <FaAngleLeft size={30} />
        </button>
      </div>
      {[...Array(noOfPages).keys()].map((n) => (
        <button
          key={n}
          className={`border border-gray-300 rounded-lg p-2 hover:bg-amber-400 cursor-pointer ${
            n == currentPage ? "bg-amber-400 text-white" : ""
          }`}
          onClick={() => {
            handlePageChange(n);
          }}
        >
          {n}
        </button>
      ))}
      <div>
        <button onClick={() => goToNextPage()} className="cursor-pointer">
          <FaAngleRight size={30} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
