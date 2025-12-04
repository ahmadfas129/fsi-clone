import Link from 'next/link';
import { getAllNews } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { ArrowRight, Calendar } from 'lucide-react';

export default function LatestUpdatesPage() {
  const news = getAllNews(20);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Latest Updates
          </h1>
          <p className="text-xl text-gray-600">
            Stay informed about recent developments in financial secrecy research
          </p>
        </div>

        <div className="space-y-6">
          {news.map((item: any) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <Calendar className="h-4 w-4 mr-2" />
                {formatDate(item.published_at)}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {item.title}
              </h2>
              <p className="text-gray-600 mb-4">{item.excerpt}</p>
              <div className="prose prose-sm max-w-none mb-4">
                <p>{item.content}</p>
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:text-primary-light font-semibold"
                >
                  Read more on www.taxjustice.net
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              )}
            </div>
          ))}
        </div>

        {news.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No updates available at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
}
