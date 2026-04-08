import { Clock, User } from "lucide-react";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      <div className="overflow-hidden h-44">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
            {blog.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock size={11} />
            {blog.readTime}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{blog.excerpt}</p>
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <User size={12} />
          <span>{blog.author}</span>
          <span className="text-gray-300">•</span>
          <span>{blog.date}</span>
        </div>
      </div>
    </div>
  );
}
