import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, DollarSign, Users, MapPin } from "lucide-react";
import { CircleLoader } from "react-spinners";
import { blogs, businesses } from "../data/blogs";

const featuredBlogs = blogs.filter((b) => b.featured);
const featuredBusinesses = businesses.filter((b) => b.featured);
const topPerformers = businesses.filter((b) => !b.featured);

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center">
          <CircleLoader color="#2563eb" loading={loading} size={58} />
          <p className="mt-4 text-sm font-medium text-gray-500">Loading home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-200 text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2">
            <span>↗</span> Top Business Insights
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5 max-w-2xl">
            Discover Industry Leaders
            <br />
            & Market Trends
          </h1>
          <p className="text-blue-100 mb-8 max-w-lg text-sm leading-relaxed">
            Explore in-depth analysis of Fortune 500 companies, emerging startups, and the
            strategies driving global business success.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/blog"
              className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-blue-50 transition-colors"
            >
              Read Articles <ArrowRight size={15} />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 border border-white/40 text-white px-5 py-2.5 rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Star size={20} className="text-yellow-400 fill-yellow-400" />
            Featured Stories
          </h2>
          <div className="space-y-4">
            {featuredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="flex gap-5 bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-56 h-36 shrink-0 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="py-4 pr-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
                        {blog.category}
                      </span>
                      <span className="text-xs text-gray-400">⏱ {blog.readTime}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 leading-snug">{blog.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{blog.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                        {blog.author[0]}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-800">{blog.author}</p>
                        <p className="text-xs text-gray-400">{blog.authorRole}</p>
                      </div>
                    </div>
                    <Link
                      to="/blog"
                      className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Businesses</h2>
            <p className="text-gray-500 text-sm mt-1">
              Leading companies shaping industries and driving innovation across sectors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {featuredBusinesses.map((biz) => (
              <BusinessCard key={biz.id} biz={biz} featured />
            ))}
          </div>
          <div className="text-center">
            <button className="text-blue-600 text-sm font-medium flex items-center gap-1 mx-auto hover:gap-2 transition-all">
              View All Businesses <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* More Top Performers */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Top Performers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topPerformers.map((biz) => (
              <BusinessCard key={biz.id} biz={biz} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-purple-700 text-white text-center">
        <h2 className="text-3xl font-extrabold mb-3">Stay Ahead of the Curve</h2>
        <p className="text-indigo-200 mb-7 text-sm max-w-md mx-auto">
          Get weekly insights on market trends, business strategies, and industry analysis
          delivered to your inbox.
        </p>
        <button className="bg-white text-indigo-700 font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2 mx-auto">
          Subscribe Now <ArrowRight size={14} />
        </button>
      </section>
    </div>
  );
}

function BusinessCard({ biz, featured }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group border border-gray-100">
      <div className="h-36 overflow-hidden">
        <img
          src={biz.image}
          alt={biz.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
            {biz.category}
          </span>
          {featured && (
            <span className="text-xs text-yellow-600 flex items-center gap-1">
              <Star size={11} className="fill-yellow-400 text-yellow-400" /> Featured
            </span>
          )}
        </div>
        <h3 className="font-bold text-gray-900 text-sm mb-1">{biz.name}</h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{biz.description}</p>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <DollarSign size={11} className="text-green-500" />
            {biz.revenue}
          </span>
          <span className="flex items-center gap-1">
            <Users size={11} className="text-blue-500" />
            {biz.employees}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
          <MapPin size={11} className="text-red-400" />
          {biz.location}
        </div>
      </div>
    </div>
  );
}
