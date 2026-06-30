import { motion } from 'motion/react';
import { productsData, siteInfo } from '../data';
import { PhoneCall } from 'lucide-react';

export function Products() {
  return (
    <section id="products" className="py-20 bg-wood-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-wood-600 tracking-wide uppercase mb-3">Danh mục sản phẩm</h2>
          <p className="text-3xl md:text-4xl font-display font-bold text-steel-900 mb-4">
            Khám phá các dòng cửa nổi bật
          </p>
          <p className="text-lg text-steel-800/70">
            Dễ dàng tra cứu mẫu cửa, xem kích thước cửa chính, cửa phòng ngủ phù hợp phong thủy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
          {productsData.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-wood-100 flex flex-col"
            >
              <div className="aspect-[4/3] sm:aspect-[3/2] overflow-hidden relative">
                <div className="absolute inset-0 bg-steel-900/10 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={product.image}
                  alt={`${product.name} - ${product.seoKeyword}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-wood-800 shadow-sm">
                  {product.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-steel-900 mb-2 font-display">{product.name}</h3>
                <p className="text-steel-800/70 mb-6 flex-grow">{product.description}</p>
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-wood-100">
                  <a
                    href={siteInfo.zalo}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex justify-center items-center px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition-colors text-sm shadow-md"
                  >
                    Nhận báo giá qua Zalo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
