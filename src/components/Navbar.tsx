import { Menu, Phone, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteInfo, navLinks } from '../data';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-wood-50/95 backdrop-blur-md border-b border-wood-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-display font-black text-2xl md:text-3xl text-wood-900 tracking-tighter uppercase flex items-center gap-1.5">
              <span className="bg-wood-800 text-white px-2 py-0.5 rounded-[2px] shadow-sm">{siteInfo.name.split(' ')[0]}</span>
              <span>{siteInfo.name.split(' ')[1]}</span>
              <span className="text-wood-600 font-medium tracking-widest ml-1">{siteInfo.name.split(' ').slice(2).join(' ')}</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-wood-800 hover:text-wood-600 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <a
                href={siteInfo.zalo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-bold rounded-full text-white bg-blue-500 hover:bg-blue-600 transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Zalo: {siteInfo.hotline}
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href={siteInfo.zalo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-white bg-blue-500 shadow-md hover:bg-blue-600 transition-colors"
              aria-label="Chat Zalo"
            >
              <MessageCircle className="w-4 h-4 mr-1.5" />
              <span className="text-sm font-bold">Zalo</span>
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-wood-800 hover:text-wood-600 focus:outline-none p-1.5"
              aria-label="Mở menu"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-wood-50 border-b border-wood-200 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-3 py-3 rounded-md text-base font-medium text-wood-800 hover:text-wood-600 hover:bg-wood-100"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={siteInfo.zalo}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-md text-base font-bold text-white bg-blue-500 shadow-md hover:bg-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat Zalo ({siteInfo.hotline})
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
