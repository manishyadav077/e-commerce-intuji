import SearchBox from "./SearchBox";
import TopCartIcon from "./TopCartIcon";
import { useTheme } from "../context/ThemeContext";
import { CiDark } from "react-icons/ci";
import { MdOutlineLightMode } from "react-icons/md";
import { Link } from "react-router-dom";

const Navbar = ({ searchQuery, setSearchQuery }) => {
  const { theme, toggleTheme } = useTheme();
 

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(e.target.value);
  };

  return (
    <div className="flex items-center justify-between max-w-6xl mx-auto mt-2 mb-5">
      <div className="text-2xl font-bold font-serif"><Link to="/">MyStore</Link></div>
      <div className="w-full flex items-center justify-center">
        <SearchBox
          type="text"
          placeholder="Search products..."
          handleChange={handleSearch}
          value={searchQuery}
          className=""
        />
      </div>
      <div className="flex items-center gap-3">
        <div>
          <TopCartIcon />
        </div>
        <div>
          <button className="cursor-pointer" onClick={() => toggleTheme()}>
            {theme === "light" ? (
              <CiDark size={25} />
            ) : (
              <MdOutlineLightMode size={25} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
