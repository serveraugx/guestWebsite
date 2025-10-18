import { Package, Target, Users, Award } from 'lucide-react';

type AboutPageProps = {
  onNavigate: (page: string) => void;
};

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About ZanPaper</h1>
          <p className="text-xl text-emerald-50 max-w-3xl">
            Your trusted partner for quality stationery products across Zanzibar
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          <div className="prose max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              ZanPaper is a proud initiative by Zenjitech, dedicated to providing high-quality stationery products
              to schools, offices, and creative professionals across Zanzibar. We understand the importance of
              reliable supplies for education and business success.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our mission is to make quality stationery accessible to everyone in Zanzibar, from students preparing
              for exams to businesses managing their daily operations. We carefully curate our product selection to
              ensure you get the best value for your money.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With partnerships with trusted suppliers and a commitment to customer satisfaction, ZanPaper has become
              a go-to destination for all your stationery needs. We offer fast delivery, competitive prices, and
              exceptional customer service.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Quality Products</h3>
            <p className="text-sm text-gray-600">
              Carefully selected stationery from trusted suppliers
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-sm text-gray-600">
              Quick and reliable delivery across Zanzibar
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Customer Focus</h3>
            <p className="text-sm text-gray-600">
              Dedicated to providing excellent customer service
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Best Value</h3>
            <p className="text-sm text-gray-600">
              Competitive prices without compromising quality
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About Zenjitech</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Zenjitech is a technology company committed to developing innovative solutions for local businesses
            and communities in Zanzibar. ZanPaper is one of our initiatives aimed at modernizing the stationery
            supply chain and making it more accessible through technology.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Through ZanPaper, we combine our technology expertise with a deep understanding of local needs to
            create a platform that serves students, businesses, and creative professionals effectively.
          </p>

          <div className="mt-8">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
