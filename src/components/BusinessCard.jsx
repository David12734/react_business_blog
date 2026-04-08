import { MapPin, Users, DollarSign, Star } from 'lucide-react';

const BusinessCard = ({ business, featured = false }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full ${featured ? 'border-2 border-blue-100' : ''}`}>
      <div className="h-36 md:h-40 overflow-hidden">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between mb-2 gap-2">
          <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full truncate">
            {business.category}
          </span>
          {featured && (
            <span className="flex items-center gap-1 text-amber-500 text-xs font-medium flex-shrink-0">
              <Star className="w-3 h-3 fill-current" />
              <span className="hidden sm:inline">Featured</span>
            </span>
          )}
        </div>
        <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2 truncate">{business.name}</h3>
        <p className="text-gray-600 text-sm mb-3 md:mb-4 line-clamp-2">{business.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2 md:mb-3">
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <DollarSign className="w-3 h-3" />
            {business.revenue}
          </span>
          <span className="flex items-center gap-1 text-blue-600 font-medium">
            <Users className="w-3 h-3" />
            {business.employees}
          </span>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs truncate">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{business.location}</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
