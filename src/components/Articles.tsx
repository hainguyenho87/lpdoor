import { motion } from 'motion/react';
import { articlesData } from '../data';
import { BookOpen } from 'lucide-react';

export function Articles() {
  return (
    <section id="articles" className="py-20 bg-wood-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-wood-600 tracking-wide uppercase mb-3">Góc tư vấn phong thủy & kỹ thuật</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-steel-900 mb-4">
            Kiến thức Cửa Thép Vân Gỗ
          </h3>
          <p className="text-lg text-steel-800/70">
            Tra cứu kích thước chuẩn, kinh nghiệm chọn mẫu cửa chuẩn phong thủy cho gia chủ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesData.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-wood-200 flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-wood-500 mb-3">
                  <BookOpen className="w-4 h-4 mr-1.5" />
                  <span>{article.date}</span>
                </div>
                <h4 className="text-xl font-bold text-steel-900 mb-3 font-display leading-snug">
                  {article.title}
                </h4>
                <p className="text-steel-800/70 text-sm mb-6 flex-grow">
                  {article.excerpt}
                </p>
                <a
                  href="#contact"
                  className="inline-flex font-medium text-wood-700 hover:text-wood-900 transition-colors text-sm items-center"
                >
                  Đọc tiếp <span className="ml-1">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
