import { DollarSign, Zap, Shield, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: DollarSign,
    title: 'Best Prices',
    description: 'We compare prices across hundreds of providers to ensure you get the best deals on flights, buses, hotels, and events.',
    color: 'bg-green-500',
  },
  {
    icon: Zap,
    title: 'Fast Booking',
    description: 'Book your tickets in just a few clicks. Our streamlined process gets you from search to confirmation in under 2 minutes.',
    color: 'bg-blue-500',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your payment information is encrypted and protected with bank-level security. Book with confidence.',
    color: 'bg-purple-500',
  },
  {
    icon: CheckCircle,
    title: 'Verified Partners',
    description: 'All our partners are carefully vetted to ensure quality service and reliable bookings every time.',
    color: 'bg-orange-500',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose <span className="text-blue-600">ExclusiveTravel</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We make travel booking simple, secure, and affordable. Here's why millions of travelers trust us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
