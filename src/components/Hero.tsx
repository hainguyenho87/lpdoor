import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { siteInfo } from '../data';

export function Hero() {
  return (
    <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-wood-200/50 text-wood-800 mb-6 border border-wood-300">
              <ShieldCheck className="w-4 h-4 mr-2 text-wood-600" />
              <span className="text-sm font-semibold tracking-wide uppercase">Cửa Thép Vân Gỗ Chính Hãng</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-steel-900 leading-tight mb-6">
              Đẳng cấp không gian, <br />
              <span className="text-wood-700">Trường tồn thời gian.</span>
            </h1>
            
            <p className="text-lg text-steel-800/80 mb-6 max-w-xl mx-auto lg:mx-0">
              {siteInfo.name} chuyên thi công, lắp đặt cửa thép vân gỗ hàng đầu tại <strong className="text-wood-800">Huế, Quảng Trị, Hà Tĩnh</strong>. Tư vấn đo đạc <strong className="text-wood-800">kích thước cửa chính, kích thước cửa phòng ngủ</strong> chuẩn phong thủy.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-8 text-wood-700">
              <MapPin className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">Showroom: {siteInfo.showroom}</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#products" 
                className="inline-flex items-center justify-center px-8 py-4 sm:py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-wood-700 hover:bg-wood-800 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                Khám phá mẫu cửa
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href={siteInfo.zalo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 sm:py-3.5 border border-wood-300 text-base font-medium rounded-full text-wood-900 bg-white/50 hover:bg-wood-100 transition-all backdrop-blur-sm w-full sm:w-auto"
              >
                Nhận báo giá Zalo
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-wood-900/10 z-10" />
              <img 
                src="/images/hero-bg.jpg" 
                alt="Cửa thép vân gỗ Huế" 
                loading="eager"
                className="w-full h-full object-cover"
              />
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-wood-200 rounded-full blur-3xl opacity-50 z-0"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-wood-400 rounded-full blur-3xl opacity-30 z-0"></div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-8 bg-white p-4 rounded-xl shadow-xl z-20 flex items-center gap-4 max-w-[240px] sm:max-w-xs"
            >
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-wood-100 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-wood-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-steel-900">An Toàn Tuyệt Đối</p>
                <p className="text-xs text-steel-800/70">Chống cháy & chống đột nhập</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
