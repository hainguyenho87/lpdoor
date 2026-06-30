import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  const points = [
    'Sản xuất trên dây chuyền công nghệ hiện đại, khép kín.',
    'Sử dụng vật liệu thép mạ điện nhập khẩu chất lượng cao.',
    'Đội ngũ kỹ thuật viên giàu kinh nghiệm, thi công chuyên nghiệp.',
    'Cam kết bảo hành dài hạn, bảo trì trọn đời.',
  ];

  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px]">
              <img 
                src="/images/about-bg.jpg" 
                alt="Xưởng sản xuất Lâm Phương Door" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wood-900/60 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                  <div className="text-3xl font-display font-bold text-white mb-1">10+</div>
                  <div className="text-white/80 text-sm">Năm kinh nghiệm trong ngành sản xuất & phân phối cửa thép.</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold text-wood-600 tracking-wide uppercase mb-3">Về Lâm Phương Door</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-steel-900 mb-6">
              Nâng tầm không gian sống với giải pháp cửa an toàn, thẩm mỹ
            </h3>
            
            <p className="text-lg text-steel-800/80 mb-6 leading-relaxed">
              Lâm Phương Door tự hào là đơn vị tiên phong trong lĩnh vực cung cấp và lắp đặt cửa thép vân gỗ cao cấp. Chúng tôi không chỉ bán một bộ cửa, chúng tôi mang đến sự an tâm, vẻ đẹp bền vững và giá trị đích thực cho ngôi nhà của bạn.
            </p>
            
            <p className="text-lg text-steel-800/80 mb-8 leading-relaxed">
              Với phương châm "Chất lượng tạo niềm tin", mỗi sản phẩm đều được kiểm tra nghiêm ngặt trước khi xuất xưởng, đảm bảo độ chính xác và hoàn thiện cao nhất.
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-wood-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-steel-800">{point}</span>
                </li>
              ))}
            </ul>

            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-steel-900 hover:bg-wood-800 transition-colors"
            >
              Liên hệ tư vấn ngay
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
