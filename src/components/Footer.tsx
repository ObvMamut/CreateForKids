import { Heart, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-purple-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-pink-400 flex items-center justify-center">
                <Heart className="w-7 h-7 text-white fill-white" />
              </div>
              <h3 className="text-2xl">HOPE FOUNDATION</h3>
            </div>
            <p className="text-pink-200 leading-relaxed">
              Building a better tomorrow through compassion, dedication, and meaningful action.
            </p>
          </div>

          <div>
            <h4 className="text-xl mb-6 text-pink-300">QUICK LINKS</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-pink-200 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#projects" className="text-pink-200 hover:text-white transition-colors">Projects</a></li>
              <li><a href="#achievements" className="text-pink-200 hover:text-white transition-colors">Achievements</a></li>
              <li><a href="#donate" className="text-pink-200 hover:text-white transition-colors">Donate</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl mb-6 text-pink-300">CONTACT</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-400 flex-shrink-0 mt-1" />
                <span className="text-pink-200">123 Charity Lane<br />Hope City, HC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-pink-400 flex-shrink-0" />
                <span className="text-pink-200">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-pink-400 flex-shrink-0" />
                <span className="text-pink-200">info@hopefoundation.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl mb-6 text-pink-300">NEWSLETTER</h4>
            <p className="text-pink-200 mb-4">Stay updated with our latest projects and impact stories.</p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-3 bg-purple-800 border-2 border-pink-400 text-white placeholder-pink-300 outline-none focus:border-pink-300"
              />
              <button className="bg-pink-400 text-purple-900 px-4 py-3 font-bold hover:bg-pink-300 transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-purple-700 pt-8 text-center">
          <p className="text-pink-200">
            © 2024 Hope Foundation. All rights reserved. | Tax ID: 12-3456789
          </p>
        </div>
      </div>
    </footer>
  );
}
