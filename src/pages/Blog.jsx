import { useEffect, useState } from "react";
import { Search, X, FileX, BookOpen } from "lucide-react";
import { CircleLoader } from "react-spinners";
import { blogs, categories } from "../data/blogs";
import BlogCard from "../components/BlogCard";

export default function Blog() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const filtered = blogs.filter((blog) => {
    const matchesCategory = activeCategory === "All" || blog.category === activeCategory;
    const matchesSearch =
      search === "" ||
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.author.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center">
          <CircleLoader color="#2563eb" loading={loading} size={58} />
          <p className="mt-4 text-sm font-medium text-gray-500">Loading articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-10 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase flex items-center gap-2 mb-2">
            <BookOpen size={14} /> Business Insights
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
            Latest Articles & Analysis
          </h1>
          <p className="text-gray-500 max-w-xl">
            Explore our collection of in-depth business articles, market analysis, and industry
            trends from leading experts.
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            {/* Search bar */}
            <div className="relative mb-5">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, or keywords..."
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-sm text-gray-500 text-center">
              Showing {filtered.length} of {blogs.length} articles
            </p>
          </div>

          {/* Blog Grid or Empty State */}
          {filtered.length > 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {filtered.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
              <FileX size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No blogs found</h3>
              <p className="text-gray-500 text-sm mb-6">
                We couldn't find any articles matching "{search}"
              </p>
              <button
                onClick={clearFilters}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
