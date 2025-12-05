const { Product } = require('./models');
const { sequelize } = require('./config/db');
require('dotenv').config();

async function makeFeatured() {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL bağlantısı başarılı!\n');
        
        // İlk 10 ürünü featured yap
        const updated = await Product.update(
            { featured: true },
            { 
                where: {},
                limit: 10
            }
        );
        
        console.log(`✅ 10 ürün featured olarak işaretlendi!\n`);
        
        // Featured ürünleri göster
        const featuredProducts = await Product.findAll({
            where: { featured: true },
            attributes: ['id', 'name', 'category', 'price', 'featured']
        });
        
        console.log('📌 Featured Ürünler:\n');
        featuredProducts.forEach((p, i) => {
            console.log(`   ${i+1}. ${p.name} - $${p.price} (${p.category})`);
        });
        
        console.log('\n✨ Tamamlandı!\n');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Hata:', error.message);
        process.exit(1);
    }
}

makeFeatured();

