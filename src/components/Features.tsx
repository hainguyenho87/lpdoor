import { motion } from 'motion/react';
import { Shield, Flame, Bug, Droplet, Clock, ThumbsUp } from 'lucide-react';

export function Features() {
  const features = [
    {
      name: 'Chống cháy lan',
      description: 'Lõi Honeycomb paper/Magie Oxit kết hợp thép tấm nguyên khối ngăn chặn lửa lây lan hiệu quả.',
      icon: Flame,
    },
    {
      name: 'Không mối mọt',
      description: 'Chất liệu thép mạ điện hoàn toàn miễn nhiễm với sự tấn công của mối mọt theo thời gian.',
      icon: Bug,
    },
    {
      name: 'Chống nước, cong vênh',
      description: 'Cấu trúc vững chắc không co ngót, cong vênh dưới tác động của thời tiết nóng ẩm.',
      icon: Droplet,
    },
    {
      name: 'An toàn chống trộm',
      description: 'Hệ thống khóa đa điểm, bản lề chịu lực cùng khung thép dày bảo vệ tối đa cho gia đình.',
      icon: Shield,
    },
    {
      name: 'Độ bền vượt trội',
      description: 'Tuổi thọ lên đến hơn 20 năm, màu sơn tĩnh điện vân gỗ bền màu không phai.',
      icon: Clock,
    },
    {
      name: 'Thẩm mỹ cao',
      description: 'Công nghệ in vân gỗ chân thực, đa dạng màu sắc phù hợp với mọi kiến trúc hiện đại và cổ điển.',
      icon: ThumbsUp,
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-wood-600 tracking-wide uppercase mb-3">Tại sao chọn chúng tôi</h2>
          <p className="text-3xl md:text-4xl font-display font-bold text-steel-900 mb-4">
            Ưu điểm vượt trội của cửa thép vân gỗ
          </p>
          <p className="text-lg text-steel-800/70">
            Sự kết hợp hoàn hảo giữa vẻ đẹp truyền thống và công nghệ vật liệu hiện đại.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-wood-50 p-8 rounded-2xl border border-wood-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-wood-200 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-wood-700" />
                </div>
                <h3 className="text-xl font-bold text-steel-900 mb-3">{feature.name}</h3>
                <p className="text-steel-800/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
