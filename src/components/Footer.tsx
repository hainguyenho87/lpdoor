import { MapPin, Phone, Mail, Youtube, Map, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../data';

export function Footer() {
  return (
    <footer id="contact" className="bg-steel-900 text-wood-50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="font-display font-bold text-3xl tracking-tight mb-6 inline-block">
              {siteInfo.name.split(' ')[0]} {siteInfo.name.split(' ')[1]} <span className="text-wood-400">{siteInfo.name.split(' ').slice(2).join(' ')}</span>
            </a>
            <p className="text-wood-200/80 mb-6 leading-relaxed">
              Nhà cung cấp và thi công cửa thép vân gỗ hàng đầu. Uy tín, chất lượng, giá xưởng, bảo hành dài hạn.
            </p>
            <div className="flex space-x-3">
              <a href={siteInfo.socials.facebook} target="_blank" rel="noreferrer" title="Facebook Lâm Phương Door" className="w-10 h-10 rounded-full bg-wood-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="font-bold">f</span>
              </a>
              <a href={siteInfo.socials.youtube} target="_blank" rel="noreferrer" title="Youtube Lâm Phương Door" className="w-10 h-10 rounded-full bg-wood-800 flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube className="w-5 h-5 text-white" />
              </a>
              <a href={siteInfo.socials.shopee} target="_blank" rel="noreferrer" title="Shopee Lâm Phương Door" className="w-10 h-10 rounded-full bg-wood-800 flex items-center justify-center hover:bg-orange-500 transition-colors">
                <ShoppingBag className="w-5 h-5 text-white" />
              </a>
              <a href={siteInfo.socials.maps} target="_blank" rel="noreferrer" title="Bản đồ Lâm Phương Door" className="w-10 h-10 rounded-full bg-wood-800 flex items-center justify-center hover:bg-green-600 transition-colors">
                <Map className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Sản Phẩm & Tìm Kiếm</h4>
            <ul className="space-y-3">
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Kích thước cửa chính 4 cánh</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Kích thước cửa chính 2 cánh</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Kích thước cửa phòng ngủ</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Kích thước cửa sổ 2 cánh</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Hỗ Trợ Khách Hàng</h4>
            <ul className="space-y-3">
              <li><Link to="/kien-thuc" className="text-wood-200/80 hover:text-white transition-colors">Cách xem kích thước chuẩn</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Cửa thép vân gỗ Huế</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Cửa thép vân gỗ Quảng Trị</Link></li>
              <li><Link to="/mau-cua" className="text-wood-200/80 hover:text-white transition-colors">Cửa thép vân gỗ Hà Tĩnh</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Liên Hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-wood-400 mr-3 flex-shrink-0 mt-0.5" />
                <a href={siteInfo.socials.maps} target="_blank" rel="noreferrer" className="text-wood-200/80 hover:text-white transition-colors">Showroom: {siteInfo.showroom}</a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-wood-400 mr-3 flex-shrink-0" />
                <a href={`tel:${siteInfo.phoneRaw}`} className="text-wood-200/80 hover:text-white transition-colors font-bold text-lg">{siteInfo.hotline}</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-wood-400 mr-3 flex-shrink-0" />
                <a href={`mailto:${siteInfo.email}`} className="text-wood-200/80 hover:text-white transition-colors break-all">{siteInfo.email}</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-wood-800 text-center md:flex md:justify-between md:text-left">
          <p className="text-wood-200/60 text-sm">
            &copy; {new Date().getFullYear()} {siteInfo.name}. Kích thước cửa chính, kích thước cửa phòng ngủ chuẩn phong thủy.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 justify-center">
            <a href="#" className="text-wood-200/60 hover:text-white text-sm transition-colors">Zalo: {siteInfo.hotline}</a>
            <a href={siteInfo.socials.facebook} target="_blank" rel="noreferrer" className="text-wood-200/60 hover:text-white text-sm transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
