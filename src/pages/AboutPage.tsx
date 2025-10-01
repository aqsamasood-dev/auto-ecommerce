import React from 'react';
import { Users, Award, MapPin, Phone, Mail, Clock } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-900 via-red-800 to-red-700 py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">About AutoParts</h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto">
              Your trusted partner for premium automotive parts and exceptional service since 2004
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Founded in 2004 by automotive enthusiast John Martinez, AutoParts began as a 
                  small family business with a simple mission: provide high-quality automotive 
                  parts at fair prices with exceptional customer service.
                </p>
                <p>
                  What started in a modest 2,000 square foot warehouse has grown into one of the 
                  region's most trusted automotive parts suppliers, serving both professional 
                  mechanics and DIY enthusiasts across the country.
                </p>
                <p>
                  Over the years, we've built strong relationships with leading manufacturers 
                  and suppliers, ensuring we can offer the widest selection of genuine OEM and 
                  high-quality aftermarket parts at competitive prices.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AutoParts warehouse"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to being more than just a parts supplier – we're your automotive partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-12 h-12" />,
                title: 'Quality First',
                description: 'We only stock parts that meet or exceed OEM specifications, ensuring reliability and performance.'
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: 'Customer Focused',
                description: 'Every decision we make is guided by what\'s best for our customers and their vehicles.'
              },
              {
                icon: <Clock className="w-12 h-12" />,
                title: 'Fast & Reliable',
                description: 'We understand urgency in automotive repairs. Fast processing and shipping is our priority.'
              }
            ].map((value, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-lg shadow-md">
                <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center text-red-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced team of automotive professionals is here to help you find the right parts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'John Martinez',
                role: 'Founder & CEO',
                experience: '25+ years in automotive',
                image: 'https://images.pexels.com/photos/3807506/pexels-photo-3807506.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                name: 'Sarah Johnson',
                role: 'Technical Director',
                experience: 'ASE Master Technician',
                image: 'https://images.pexels.com/photos/3642618/pexels-photo-3642618.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                name: 'Mike Chen',
                role: 'Parts Specialist',
                experience: '15+ years experience',
                image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                name: 'Lisa Rodriguez',
                role: 'Customer Success',
                experience: 'Expert in customer service',
                image: 'https://images.pexels.com/photos/3807506/pexels-photo-3807506.jpeg?auto=compress&cs=tinysrgb&w=400'
              }
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 mx-auto rounded-full object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-1">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have questions about a part or need expert advice? Our team is here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">
                      123 Auto Street<br />
                      nothren bipas<br />
                      Multan Punjab
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">03456124214</p>
                    <p className="text-sm text-gray-400">Mon-Fri 8AM-6PM PST</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">honda@autoparts.com</p>
                    <p className="text-sm text-gray-400">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-semibold mb-6">Business Hours</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-300">Monday - Friday</span>
                  <span className="text-white">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Saturday</span>
                  <span className="text-white">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Sunday</span>
                  <span className="text-white">10:00 AM - 4:00 PM</span>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-red-800 rounded-lg">
                <h4 className="text-lg font-semibold mb-3">Emergency Support</h4>
                <p className="text-red-100">
                  Need urgent parts? Call our emergency line for after-hours assistance.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-semibold mb-6">Why Choose AutoParts</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">20+ years of automotive expertise</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">Largest inventory in the region</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">Same-day shipping on in-stock items</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">Competitive pricing guaranteed</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">Expert technical support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;