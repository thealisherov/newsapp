import axios from "axios";
import React, { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import { useNavigate } from "react-router-dom";
import { IoSearchSharp } from "react-icons/io5";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const News = () => {
  const baseUrl =
    "https://newsapi.org/v2/everything?q=apple&from=2025-10-25&to=2025-10-25&sortBy=popularity&apiKey=8435b732c608452b94adf7250e9808d1";
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchItem, setSearchItem] = useState("");
  const fetchNews = async () => {
    try {
      const response = await axios.get(baseUrl);
      setNews(response.data.articles);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  
  const filteredNews =
  !searchItem || searchItem.trim() === ""
  ? news
  : news.filter((article) =>
    article.title.toLowerCase().includes(searchItem.toLowerCase())
);

  const [page, setPage] = useState(1);
  const itemsPerPage = 8;
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
const paginatedNews = filteredNews.slice(startIndex, endIndex);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  useEffect(() => {
    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <OrbitProgress color="#32cd32" size="large" text="" textColor="" />
      </div>
    );
  }
  return (
    <div>
      <div className="searchEngine w-full sm:w-[80%] md:w-[60%] mx-auto bg-white flex items-center gap-2 shadow-md hover:shadow-xl rounded-2xl px-4 py-2 transition-all duration-300">
        <input
          type="search"
          className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-base bg-transparent"
          placeholder="Search news..."
          value={searchItem}
          onChange={(e) => {
            setSearchItem(e.target.value);
            setPage(1);
          }}
        />
        <button className=" cursor-pointer text-white bg-blue-600 hover:bg-blue-700 p-2.5 rounded-xl transition-all duration-300">
          <IoSearchSharp size={22} />
        </button>
      </div>

      <div className="container-custom grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {/*  */}
        {paginatedNews.length > 0 ? (
          paginatedNews.map((article) => (
            <div
              key={article.url}
              className="bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="h-48 md:h-40 lg:h-48 w-full overflow-hidden relative">
                <div className="absolute top-2 left-2 bg-black/70 text-white text-xs md:text-sm px-2 py-1 rounded-lg">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </div>
                <img
                  className="w-full h-full object-cover cursor-pointer"
                  src={article.urlToImage || "/placeholder.jpg"}
                  alt={article.title}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-4">
                <h2 className="font-semibold text-gray-800 text-base md:text-lg line-clamp-2 mb-3">
                  {article.title}
                </h2>

                <button
                  onClick={() =>
                    navigate(`/news/${encodeURIComponent(article.title)}`, {
                      state: { article },
                    })
                  }
                  className="cursor-pointer bg-blue-700 hover:bg-blue-800 font-semibold text-white text-sm w-full py-2 rounded-xl transition-colors duration-300"
                >
                  Read more
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-600">
            ❌ Hech qanday yangilik topilmadi.
          </p>
        )}
        {/*  */}
      </div>

      {/* Pagination tollari */}
{filteredNews.length > itemsPerPage && (
  <Stack spacing={2} alignItems="center" className="py-4">
      <Pagination 
       color="primary" 
       count={Math.ceil(filteredNews.length/itemsPerPage)}
       page={page}
       onChange={handlePageChange}
       />
    </Stack>
)}
      {/* Pagination tollari */}

    </div>
  );
};

export default News;
