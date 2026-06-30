import { motion } from 'motion/react';
import { Download, Eye } from 'lucide-react';
import { siteInfo } from '../data';
import catalogData from '../catalogData.json';

export function Catalog() {
  return (
    <section id="catalog" className="py-24 bg-steel-900 text-wood-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-wood-500 to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-wood-400 tracking-wide uppercase mb-3">Bộ Sưu Tập Mới Nhất</h2>
            <p className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Catalog Sản Phẩm
            </p>
            <p className="text-lg text-wood-200/80">
              Khám phá bộ sưu tập các mẫu cửa thép vân gỗ đẹp nhất với thiết kế hiện đại, độ bền cao.
            </p>
          </div>
          <div className="flex-shrink-0">
            <a 
              href={siteInfo.zalo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-wood-400 text-sm font-medium rounded-full text-wood-50 bg-transparent hover:bg-wood-800 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Tải file PDF trọn bộ
            </a>
          </div>
        </div>

        {catalogData.map((category) => (
          <div key={category.name} className="mb-20 last:mb-0">
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-wood-700/50 pb-4 capitalize font-display">
              {category.name}
            </h3>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {category.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                  className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-wood-800/50 border border-wood-700/50 hover:border-wood-500/50 transition-colors"
                >
                  <div className="relative">
                    <img
                      src={image}
                      alt={`${category.name} ${index + 1}`}
                      loading="lazy"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-steel-900 via-steel-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    
                    {/* Overlay Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex items-center justify-between">
                          <a href={siteInfo.zalo} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                            <Eye className="w-4 h-4 text-white" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
