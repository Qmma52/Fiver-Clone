import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<any>;

  return (
    <Link 
      to={`/category/${category.slug}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 group"
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
          {IconComponent && <IconComponent className="h-6 w-6 text-green-600" />}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">
            {category.name}
          </h3>
        </div>
      </div>
      <p className="text-gray-600 text-sm">{category.description}</p>
    </Link>
  );
}