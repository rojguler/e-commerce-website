const { Product } = require('./models');
const { sequelize } = require('./config/db');
require('dotenv').config();

// All 84 products from productsdata.js
const productsData = [
    // Gaming Products (16 items)
    {
        name: "Nintendo Switch OLED Game Console",
        price: 350,
        category: "gaming",
        image: "Gallery/gaming/Nintendo_Switch_OLED_Game_console_Full_HD_10007454-623173.jpg",
        description: "Portable hybrid console with large game library. Play anywhere with enhanced OLED screen.",
        stock: 45,
        rating: 4.7,
        featured: false
    },
    {
        name: "Sony PlayStation VR2",
        price: 499,
        category: "gaming",
        image: "Gallery/gaming/Sony_PlayStation_VR2_Virtual_reality_system_9453895-640842.jpg",
        description: "Immersive 4K HDR VR experience with eye-tracking and adaptive triggers.",
        stock: 30,
        rating: 4.8,
        featured: false
    },
    {
        name: "MSI Force GC30 V2",
        price: 45,
        category: "gaming",
        image: "Gallery/gaming/MSI_Force_GC30_V2_Gamepad_wireless,_wired_for_S1043G0080-EC4-588097.jpg",
        description: "Wireless/wired gamepad with durable buttons and precise control.",
        stock: 120,
        rating: 4.5,
        featured: true
    },
    {
        name: "Logitech Driving Force Shifter",
        price: 60,
        category: "gaming",
        image: "Gallery/gaming/Logitech-941000130-Consoles-74401.jpg",
        description: "Six-speed shifter with durable steel and leather construction.",
        stock: 50,
        rating: 4.6,
        featured: false
    },
    {
        name: "Logitech G230 Headset",
        price: 59,
        category: "gaming",
        image: "Gallery/gaming/Logitech-981000540-Multimedia-102926.jpg",
        description: "Lightweight gaming headset with high-quality stereo sound.",
        stock: 85,
        rating: 4.4,
        featured: true
    },
    {
        name: "Logitech G Pro X Headset",
        price: 129,
        category: "gaming",
        image: "Gallery/gaming/Logitech_G_Pro_X_Headset_full_size_wired_3.5_981-000818-660495.jpg",
        description: "Professional gaming headset with Blue Voice technology.",
        stock: 60,
        rating: 4.8,
        featured: false
    },
    {
        name: "Thrustmaster TCA Yoke Pack",
        price: 499,
        category: "gaming",
        image: "Gallery/gaming/Thrustmaster_Civil_Aviation__TCA__Yoke_Pack_Boeing_4460210-907721.jpg",
        description: "Official Boeing-licensed flight yoke for realistic simulation.",
        stock: 15,
        rating: 4.9,
        featured: false
    },
    {
        name: "ThrustMaster T300 RS GT Edition",
        price: 399,
        category: "gaming",
        image: "Gallery/gaming/ThrustMaster_T300_RS_GT_Edition_wheel_and_pedals___4160681-120327.jpg",
        description: "Official Gran Turismo racing wheel with force feedback.",
        stock: 25,
        rating: 4.7,
        featured: false
    },
    {
        name: "Sony PlayStation 5 Slim",
        price: 549,
        category: "gaming",
        image: "Gallery/gaming/Sony_PlayStation_5_Disc_Edition_SLIM_9577171-524599.jpg",
        description: "Next-gen gaming console with ultra-fast SSD and ray tracing.",
        stock: 35,
        rating: 4.9,
        featured: true
    },
    {
        name: "Backbone One Controller",
        price: 99,
        category: "gaming",
        image: "Gallery/gaming/backbone.jpg",
        description: "Mobile gaming controller for iOS devices. Plug and play.",
        stock: 75,
        rating: 4.6,
        featured: true
    },
    {
        name: "Sony Dualsense Wireless Controller",
        price: 69,
        category: "gaming",
        image: "Gallery/gaming/controller2.jpg",
        description: "PS5 controller with haptic feedback and adaptive triggers.",
        stock: 150,
        rating: 4.8,
        featured: false
    },
    {
        name: "DragonShock Mizar Controller",
        price: 35,
        category: "gaming",
        image: "Gallery/gaming/DragonShock_Mizar_Wireless_Controller_for_PS4_Red_Camo_DSCPS4RC-143580.jpg",
        description: "Wireless PS4 controller in red camo design.",
        stock: 90,
        rating: 4.3,
        featured: false
    },
    {
        name: "HP OMEN GT21 Gaming PC",
        price: 1499,
        category: "gaming",
        image: "Gallery/gaming/hp-omen-gt21-0007nv-powerhouse-gaming-pc.jpg",
        description: "Powerful gaming desktop with latest GPU and CPU.",
        stock: 20,
        rating: 4.7,
        featured: true
    },
    {
        name: "Acer Predator Orion 7000",
        price: 2299,
        category: "gaming",
        image: "Gallery/gaming/Acer_Predator_Orion_7000_PO7655_Tower_gaming_Core_DG.E3ZEG.00B-456153.jpg",
        description: "High-end gaming tower with RGB lighting and extreme performance.",
        stock: 10,
        rating: 4.9,
        featured: true
    },
    {
        name: "ASUS ROG Strix G16CHR",
        price: 1899,
        category: "gaming",
        image: "Gallery/gaming/ASUS_ROG_Strix_G16CHR_1490KF029W_Mid_tower_90PF04T1M009R0-392461.jpg",
        description: "Mid-tower gaming PC with ROG design and powerful specs.",
        stock: 15,
        rating: 4.8,
        featured: false
    },
    {
        name: "Gaming Desktop PC",
        price: 1199,
        category: "gaming",
        image: "Gallery/gaming/gaming pc.jpg",
        description: "Custom gaming PC with RGB lighting and high performance.",
        stock: 25,
        rating: 4.6,
        featured: false
    },

    // Phones (20 items)
    {
        name: "Apple iPhone 16 Pro Max",
        price: 1199,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_16_Pro_Max_256_GB_black_titanium_MYW73FS_A-223077.jpg",
        description: "Latest iPhone with A18 Pro chip, titanium design, and advanced camera system.",
        stock: 50,
        rating: 4.9,
        featured: true
    },
    {
        name: "Apple iPhone 16 Pro",
        price: 999,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_16_Pro_128_GB_desert_titanium_MYGF3FS_A-551099.jpg",
        description: "Pro iPhone with desert titanium finish and ProMotion display.",
        stock: 60,
        rating: 4.8,
        featured: true
    },
    {
        name: "Apple iPhone 16",
        price: 799,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_16_128_GB_teal_MYEB3FS_A-906098.jpg",
        description: "Latest iPhone in beautiful teal color with dual camera system.",
        stock: 80,
        rating: 4.7,
        featured: false
    },
    {
        name: "Apple iPhone 15 Pro Max",
        price: 1099,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_15_Pro_Max_256_GB_blue_titanium_MU7A3RX_A-891177.jpg",
        description: "Last year's Pro Max with blue titanium and excellent camera.",
        stock: 40,
        rating: 4.8,
        featured: false
    },
    {
        name: "Apple iPhone 15",
        price: 699,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_15_128_GB_black_MTP03RX_A-329043.jpg",
        description: "iPhone 15 in classic black with Dynamic Island.",
        stock: 70,
        rating: 4.6,
        featured: false
    },
    {
        name: "Apple iPhone 14",
        price: 599,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_14_128_GB_midnight_MPUF3RX_A-638181.jpg",
        description: "iPhone 14 in midnight color - great value flagship.",
        stock: 65,
        rating: 4.5,
        featured: false
    },
    {
        name: "Apple iPhone 13",
        price: 499,
        category: "phones",
        image: "Gallery/Phones/Apple_iPhone_13_128_GB_pink_MLPH3RX_A-677305.jpg",
        description: "iPhone 13 in pink - still a powerful performer.",
        stock: 55,
        rating: 4.4,
        featured: false
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        price: 1199,
        category: "phones",
        image: "Gallery/Phones/Samsung_Galaxy_S24_Ultra_256_GB_titanium_gray_SM-S928BZTGEUE-103781.jpg",
        description: "Samsung's flagship with S Pen, 200MP camera, and titanium build.",
        stock: 45,
        rating: 4.9,
        featured: true
    },
    {
        name: "Samsung Galaxy S24+",
        price: 999,
        category: "phones",
        image: "Gallery/Phones/Samsung_Galaxy_S24__256_GB_cobalt_violet_SM-S926BZVGEUE-837997.jpg",
        description: "Large display flagship in stunning cobalt violet.",
        stock: 50,
        rating: 4.7,
        featured: false
    },
    {
        name: "Samsung Galaxy S24",
        price: 799,
        category: "phones",
        image: "Gallery/Phones/Samsung_Galaxy_S24_256_GB_amber_yellow_SM-S921BZYGEUE-234099.jpg",
        description: "Compact flagship in vibrant amber yellow.",
        stock: 60,
        rating: 4.6,
        featured: false
    },
    {
        name: "Samsung Galaxy Z Fold6",
        price: 1799,
        category: "phones",
        image: "Gallery/Phones/Samsung_Galaxy_Z_Fold6_256_GB_navy_SM-F956BZBGEUE-806653.jpg",
        description: "Foldable phone with tablet-sized display and S Pen support.",
        stock: 25,
        rating: 4.8,
        featured: true
    },
    {
        name: "Samsung Galaxy A55",
        price: 449,
        category: "phones",
        image: "Gallery/Phones/Samsung_Galaxy_A55_5G_256_GB_awesome_navy_SM-A556BZKGEUE-672209.jpg",
        description: "Mid-range 5G phone with great cameras and display.",
        stock: 100,
        rating: 4.5,
        featured: false
    },
    {
        name: "Google Pixel 9 Pro XL",
        price: 1099,
        category: "phones",
        image: "Gallery/Phones/Google_Pixel_9_Pro_XL_256_GB_hazel_GA05732-GB-338051.jpg",
        description: "Google's flagship with best-in-class AI and camera.",
        stock: 35,
        rating: 4.8,
        featured: true
    },
    {
        name: "Google Pixel 9 Pro",
        price: 999,
        category: "phones",
        image: "Gallery/Phones/Google_Pixel_9_Pro_256_GB_porcelain_GA05631-GB-208117.jpg",
        description: "Compact Pro Pixel with advanced AI features.",
        stock: 40,
        rating: 4.7,
        featured: false
    },
    {
        name: "Google Pixel 8a",
        price: 499,
        category: "phones",
        image: "Gallery/Phones/Google_Pixel_8a_128_GB_obsidian_GA05843-GB-318945.jpg",
        description: "Affordable Pixel with flagship camera experience.",
        stock: 75,
        rating: 4.6,
        featured: false
    },
    {
        name: "Xiaomi 14 Ultra",
        price: 1299,
        category: "phones",
        image: "Gallery/Phones/Xiaomi_14_Ultra_512_GB_Black_6941812776940-341621.jpg",
        description: "Premium phone with Leica camera system and fast charging.",
        stock: 30,
        rating: 4.8,
        featured: false
    },
    {
        name: "Xiaomi Redmi Note 13 Pro",
        price: 349,
        category: "phones",
        image: "Gallery/Phones/Xiaomi_Redmi_Note_13_Pro_256_GB_Midnight_black_6941812762998-774613.jpg",
        description: "Budget-friendly phone with 200MP camera and AMOLED display.",
        stock: 120,
        rating: 4.5,
        featured: false
    },
    {
        name: "OnePlus 12",
        price: 799,
        category: "phones",
        image: "Gallery/Phones/OnePlus_12_256_GB_Silky_Black_5011102097809-906859.jpg",
        description: "Flagship killer with Hasselblad camera and fast charging.",
        stock: 55,
        rating: 4.7,
        featured: false
    },
    {
        name: "Honor Magic6 Pro",
        price: 1099,
        category: "phones",
        image: "Gallery/Phones/Honor_Magic6_Pro_512_GB_Epi_Green_6936520828838-994681.jpg",
        description: "Premium Honor flagship with AI photography and long battery life.",
        stock: 35,
        rating: 4.6,
        featured: false
    },
    {
        name: "Motorola Edge 50 Pro",
        price: 599,
        category: "phones",
        image: "Gallery/Phones/Motorola_edge_50_pro_256_GB_Luxe_Lavender_840023268649-996189.jpg",
        description: "Stylish mid-range phone in luxe lavender with curved display.",
        stock: 65,
        rating: 4.4,
        featured: false
    },

    // Computers (20 items)
    {
        name: "Apple MacBook Air M3 13",
        price: 1099,
        category: "computers",
        image: "Gallery/Computers/Apple_MacBook_Air_13__2024__M3_Midnight_MRXV3ZEA-291909.jpg",
        description: "Ultra-thin laptop with M3 chip, all-day battery, and midnight color.",
        stock: 50,
        rating: 4.9,
        featured: true
    },
    {
        name: "Apple MacBook Air M3 15",
        price: 1299,
        category: "computers",
        image: "Gallery/Computers/Apple_MacBook_Air_15__2024__M3_Starlight_MRYV3ZEA-589909.jpg",
        description: "Large-screen MacBook Air in starlight with M3 performance.",
        stock: 45,
        rating: 4.8,
        featured: true
    },
    {
        name: "Apple MacBook Pro 14 M3",
        price: 1599,
        category: "computers",
        image: "Gallery/Computers/Apple_MacBook_Pro_14__2023__M3_Space_Black_MR7J3ZEA-621421.jpg",
        description: "Pro laptop in space black with M3 chip and stunning display.",
        stock: 40,
        rating: 4.9,
        featured: true
    },
    {
        name: "Apple MacBook Pro 16 M3 Pro",
        price: 2499,
        category: "computers",
        image: "Gallery/Computers/Apple_MacBook_Pro_16__2023__M3_Pro_Silver_MRW23ZEA-969849.jpg",
        description: "Powerful 16-inch MacBook with M3 Pro for professionals.",
        stock: 25,
        rating: 4.9,
        featured: true
    },
    {
        name: "ASUS Zenbook 14 OLED",
        price: 799,
        category: "computers",
        image: "Gallery/Computers/ASUS_Zenbook_14_OLED_UM3406HA-PZ075W_Jasper_Gray_4711387655634-568545.jpg",
        description: "Thin and light laptop with stunning OLED display.",
        stock: 60,
        rating: 4.7,
        featured: false
    },
    {
        name: "Dell XPS 13 Plus",
        price: 1299,
        category: "computers",
        image: "Gallery/Computers/Dell_XPS_13_Plus_9320_i7-1260P_black_Dell1-654189.jpg",
        description: "Premium ultrabook with edge-to-edge keyboard and modern design.",
        stock: 35,
        rating: 4.6,
        featured: false
    },
    {
        name: "Dell XPS 15",
        price: 1799,
        category: "computers",
        image: "Gallery/Computers/Dell_XPS_15_9530_i7-13700H_silver_Dell3-420653.jpg",
        description: "15-inch powerhouse for creators with 4K display option.",
        stock: 30,
        rating: 4.7,
        featured: false
    },
    {
        name: "HP Spectre x360 14",
        price: 1399,
        category: "computers",
        image: "Gallery/Computers/HP_Spectre_x360_2-in-1_Laptop_14-ef2003nv_14EF2003NV-886959.jpg",
        description: "Convertible 2-in-1 laptop with 360-degree hinge and gem-cut design.",
        stock: 40,
        rating: 4.6,
        featured: false
    },
    {
        name: "HP Pavilion 15",
        price: 699,
        category: "computers",
        image: "Gallery/Computers/HP_Pavilion_Laptop_15-eh3008nv_15EH3008NV-588949.jpg",
        description: "Budget-friendly laptop for everyday computing tasks.",
        stock: 80,
        rating: 4.3,
        featured: false
    },
    {
        name: "Lenovo ThinkPad X1 Carbon",
        price: 1499,
        category: "computers",
        image: "Gallery/Computers/Lenovo_ThinkPad_X1_Carbon_Gen_11_Intel_i7_21HM006XMZ-945529.jpg",
        description: "Business ultrabook with legendary keyboard and durability.",
        stock: 45,
        rating: 4.8,
        featured: false
    },
    {
        name: "Lenovo IdeaPad Slim 5",
        price: 649,
        category: "computers",
        image: "Gallery/Computers/Lenovo_IdeaPad_Slim_5_14IRU9_Core_Ultra_7_83D2000UMH-565501.jpg",
        description: "Slim and portable laptop with Intel Ultra processor.",
        stock: 70,
        rating: 4.4,
        featured: false
    },
    {
        name: "Lenovo Yoga 9i",
        price: 1599,
        category: "computers",
        image: "Gallery/Computers/Lenovo_Yoga_9_2-in-1_Laptop_14IMH9_Core_Ultra_7_83AC007UMZ-993797.jpg",
        description: "Premium 2-in-1 with rotating soundbar hinge and OLED display.",
        stock: 35,
        rating: 4.7,
        featured: false
    },
    {
        name: "Microsoft Surface Laptop 6",
        price: 1299,
        category: "computers",
        image: "Gallery/Computers/Microsoft_Surface_Laptop_6_for_Business_Ultra_7_ZSM-00024-789841.jpg",
        description: "Elegant laptop with Alcantara keyboard and touchscreen.",
        stock: 40,
        rating: 4.6,
        featured: false
    },
    {
        name: "Microsoft Surface Pro 10",
        price: 999,
        category: "computers",
        image: "Gallery/Computers/Microsoft_Surface_Pro_10_for_Business_Ultra_5_ZIW-00005-313941.jpg",
        description: "Versatile tablet/laptop hybrid with detachable keyboard.",
        stock: 50,
        rating: 4.5,
        featured: false
    },
    {
        name: "MSI Prestige 16 AI Evo",
        price: 1799,
        category: "computers",
        image: "Gallery/Computers/MSI_Prestige_16_AI_Evo_B1MG-050PL_9S7-164283-050-613853.jpg",
        description: "AI-powered laptop for content creators with powerful GPU.",
        stock: 30,
        rating: 4.7,
        featured: false
    },
    {
        name: "MSI Stealth 16 Studio",
        price: 2299,
        category: "computers",
        image: "Gallery/Computers/MSI_Stealth_16_Studio_A13VG-062PL_9S7-176213-062-369749.jpg",
        description: "Thin gaming laptop that doubles as a creator workstation.",
        stock: 20,
        rating: 4.8,
        featured: false
    },
    {
        name: "Acer Swift 3",
        price: 599,
        category: "computers",
        image: "Gallery/Computers/rsz_Acer-Swift-3.jpg",
        description: "Affordable ultrabook with solid build and performance.",
        stock: 75,
        rating: 4.3,
        featured: false
    },
    {
        name: "Acer Aspire 5",
        price: 499,
        category: "computers",
        image: "Gallery/Computers/rsz_aspire-1.jpg",
        description: "Budget laptop for students and home use.",
        stock: 90,
        rating: 4.1,
        featured: false
    },
    {
        name: "HP Envy 13",
        price: 849,
        category: "computers",
        image: "Gallery/Computers/rsz_hp.jpg",
        description: "Stylish ultrabook with premium materials and good battery.",
        stock: 55,
        rating: 4.4,
        featured: false
    },
    {
        name: "Generic Laptop Silver",
        price: 599,
        category: "computers",
        image: "Gallery/Computers/thin-laptop-silver-dell-scp.png",
        description: "Thin and light silver laptop for everyday tasks.",
        stock: 65,
        rating: 4.2,
        featured: false
    },

    // Accessories (28 items)
    {
        name: "Apple Magic Mouse Black",
        price: 79,
        category: "accessories",
        image: "Gallery/Accessories/Apple_Magic_Mouse_black_MMMQ3ZMA-317977.jpg",
        description: "Wireless mouse with Multi-Touch surface and rechargeable battery.",
        stock: 120,
        rating: 4.3,
        featured: false
    },
    {
        name: "Apple Magic Trackpad White",
        price: 129,
        category: "accessories",
        image: "Gallery/Accessories/Apple_Magic_Trackpad_white_MK2D3ZMA-381645.jpg",
        description: "Large wireless trackpad with Force Touch and gestures.",
        stock: 80,
        rating: 4.5,
        featured: false
    },
    {
        name: "Apple USB-C to Lightning Cable 1m",
        price: 19,
        category: "accessories",
        image: "Gallery/Accessories/Apple_USB-C_to_Lightning_Cable_1_m_MQGJ2ZMA-327869.jpg",
        description: "Fast charging cable for iPhone and iPad.",
        stock: 200,
        rating: 4.4,
        featured: false
    },
    {
        name: "Apple Watch Ultra 2",
        price: 799,
        category: "accessories",
        image: "Gallery/Accessories/Apple_Watch_Ultra_2_GPS__Cellular_49_mm_titanium_MRE43VRA-941401.jpg",
        description: "Rugged smartwatch with 49mm titanium case and extreme battery.",
        stock: 40,
        rating: 4.9,
        featured: true
    },
    {
        name: "Fitbit Sense 2",
        price: 249,
        category: "accessories",
        image: "Gallery/Accessories/Fitbit_Sense_2_-_40_mm_-_graphite-min.jpg",
        description: "Health-focused smartwatch with stress management and ECG.",
        stock: 65,
        rating: 4.5,
        featured: false
    },
    {
        name: "Garmin Forerunner 255 Music",
        price: 399,
        category: "accessories",
        image: "Gallery/Accessories/Garmin_Forerunner_255_Music_46_mm_sport_watch_0100264130-93723.jpg",
        description: "Advanced running watch with music storage and training plans.",
        stock: 50,
        rating: 4.7,
        featured: false
    },
    {
        name: "Samsung Galaxy Watch6 Classic 43mm",
        price: 400,
        category: "accessories",
        image: "Gallery/Accessories/Samsung_Galaxy_Watch6_Classic_43_mm_watch_SMR950NZKAEUE-257627.jpg",
        description: "Premium smartwatch with rotating bezel and health tracking.",
        stock: 55,
        rating: 4.6,
        featured: false
    },
    {
        name: "Samsung Galaxy Watch6 44mm",
        price: 329,
        category: "accessories",
        image: "Gallery/Accessories/Samsung_Galaxy_Watch6_44_mm_smart_watch_SMR940NZSAEUE-845881.jpg",
        description: "Stylish smartwatch with body composition analysis.",
        stock: 70,
        rating: 4.5,
        featured: false
    },
    {
        name: "Xiaomi Smart Band 7",
        price: 50,
        category: "accessories",
        image: "Gallery/Accessories/Xiaomi_Smart_Band_7_Activity_tracker_with_band_wrist_BHR6006EU-830069.jpg",
        description: "Affordable fitness tracker with 110+ sports modes and long battery.",
        stock: 150,
        rating: 4.6,
        featured: true
    },
    {
        name: "Apple AirPods Max Headphones",
        price: 549,
        category: "accessories",
        image: "Gallery/Accessories/Apple_AirPods_Max_Headphones_with_mic_sky_blue_MGYL3ZMA-381799.jpg",
        description: "Premium over-ear headphones with spatial audio and ANC.",
        stock: 35,
        rating: 4.8,
        featured: true
    },
    {
        name: "Apple AirPods 3rd Generation",
        price: 179,
        category: "accessories",
        image: "Gallery/Accessories/Apple_AirPods_with_Lightning_Charging_Case_3rd_MPNY3ZMA-892787.jpg",
        description: "True wireless earbuds with spatial audio and sweat resistance.",
        stock: 100,
        rating: 4.7,
        featured: false
    },
    {
        name: "Beats Powerbeats Pro",
        price: 249,
        category: "accessories",
        image: "Gallery/Accessories/Beats_Powerbeats_Pro_True_wireless_earphones_with_mic_MY5D2ZM_A-384188.jpg",
        description: "Sports earphones with ear hooks and 9-hour battery life.",
        stock: 60,
        rating: 4.6,
        featured: false
    },
    {
        name: "Google Pixel Buds Pro",
        price: 199,
        category: "accessories",
        image: "Gallery/Accessories/Google_Pixel_Buds_Pro_True_wireless_earphones_GA03201DE-319776.jpg",
        description: "True wireless earbuds with Silent Seal ANC and 11-hour battery.",
        stock: 75,
        rating: 4.5,
        featured: false
    },
    {
        name: "JBL TUNE 510BT",
        price: 49,
        category: "accessories",
        image: "Gallery/Accessories/JBL_TUNE_510BT_Headphones_with_mic_on-ear_JBLT510BTBLKEU-600314.jpg",
        description: "Affordable wireless headphones with 40-hour battery and bass boost.",
        stock: 110,
        rating: 4.4,
        featured: false
    },
    {
        name: "Doenci Headset Holder",
        price: 15,
        category: "accessories",
        image: "Gallery/Accessories/holder3.jpg",
        description: "Under-desk headset mount with 360-degree rotating arm.",
        stock: 85,
        rating: 4.2,
        featured: false
    },
    {
        name: "Logitech MX Master 3S",
        price: 99,
        category: "accessories",
        image: "Gallery/Accessories/Logitech_MX_Master_3S_Wireless_Mouse_910-006559-257525.jpg",
        description: "Professional wireless mouse with ultra-quiet clicks and 8K DPI.",
        stock: 90,
        rating: 4.8,
        featured: true
    },
    {
        name: "Logitech MX Keys",
        price: 99,
        category: "accessories",
        image: "Gallery/Accessories/Logitech_MX_Keys_Wireless_Keyboard_920-009417-635949.jpg",
        description: "Premium wireless keyboard with smart illumination and typing comfort.",
        stock: 75,
        rating: 4.7,
        featured: false
    },
    {
        name: "Logitech G502 HERO",
        price: 79,
        category: "accessories",
        image: "Gallery/Accessories/mouse1.jpg",
        description: "Gaming mouse with 25K DPI sensor and customizable weights.",
        stock: 95,
        rating: 4.7,
        featured: false
    },
    {
        name: "Razer BlackWidow V3",
        price: 139,
        category: "accessories",
        image: "Gallery/Accessories/razer-blackwidow-v3-tenkeyless-mechanical-gaming-keyboard-removebg-preview.png",
        description: "Mechanical gaming keyboard with RGB lighting and green switches.",
        stock: 65,
        rating: 4.6,
        featured: false
    },
    {
        name: "SteelSeries Arctis 7+",
        price: 169,
        category: "accessories",
        image: "Gallery/Accessories/SteelSeries-Arctis-7-Wireless-Gaming-Headset-PNG-Free-Image.png",
        description: "Wireless gaming headset with lossless 2.4GHz and 30-hour battery.",
        stock: 55,
        rating: 4.6,
        featured: false
    },
    {
        name: "Anker PowerCore 20000",
        price: 49,
        category: "accessories",
        image: "Gallery/Accessories/1200px-Anker_logo.svg.png",
        description: "High-capacity portable charger with 20000mAh battery.",
        stock: 120,
        rating: 4.5,
        featured: false
    },
    {
        name: "Samsung T7 Portable SSD 1TB",
        price: 129,
        category: "accessories",
        image: "Gallery/Accessories/Samsung_Portable_SSD_T7_Shield_1_TB_black_MU-PE1T0S_EU-677393.jpg",
        description: "Fast USB 3.2 external SSD with shock resistance and 1TB storage.",
        stock: 70,
        rating: 4.7,
        featured: false
    },
    {
        name: "SanDisk Extreme PRO 128GB",
        price: 29,
        category: "accessories",
        image: "Gallery/Accessories/san.jpg",
        description: "Fast microSD card with 170MB/s read speed for 4K video.",
        stock: 150,
        rating: 4.6,
        featured: false
    },
    {
        name: "WD My Passport 2TB",
        price: 79,
        category: "accessories",
        image: "Gallery/Accessories/Western_Digital_My_Passport_6_TB_external_hard_drive_WDBPKJ0060BBL-WESN-101261.jpg",
        description: "Portable hard drive with automatic backup and password protection.",
        stock: 85,
        rating: 4.4,
        featured: false
    },
    {
        name: "Belkin USB-C Hub 7-in-1",
        price: 79,
        category: "accessories",
        image: "Gallery/Accessories/Belkin-Adapter-removebg-preview.png",
        description: "Multiport USB-C adapter with HDMI, USB-A, SD card, and charging.",
        stock: 95,
        rating: 4.5,
        featured: false
    },
    {
        name: "HP USB-C Dock G5",
        price: 199,
        category: "accessories",
        image: "Gallery/Accessories/HP_USB-C_Dock_G5_5TW10AA_ABB-509005.jpg",
        description: "Professional docking station with dual 4K display support.",
        stock: 45,
        rating: 4.6,
        featured: false
    },
    {
        name: "Cable Management Box",
        price: 19,
        category: "accessories",
        image: "Gallery/Accessories/cable-box.jpg",
        description: "Organize cables and hide power strips for a clean desk setup.",
        stock: 100,
        rating: 4.3,
        featured: false
    },
    {
        name: "Laptop Stand Aluminum",
        price: 39,
        category: "accessories",
        image: "Gallery/Accessories/laptop-stand.jpg",
        description: "Ergonomic laptop stand with adjustable height and cooling.",
        stock: 80,
        rating: 4.4,
        featured: false
    }
];

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seed...\n');
        
        // Connect to database
        await sequelize.authenticate();
        console.log('✅ Database connection established\n');
        
        // Sync database (create tables if they don't exist)
        await sequelize.sync();
        console.log('✅ Database tables synced\n');
        
        // Check if products already exist
        const existingCount = await Product.count();
        
        if (existingCount > 0) {
            console.log(`⚠️  Database already has ${existingCount} products`);
            console.log('Do you want to:');
            console.log('  1. Skip seeding (keep existing data)');
            console.log('  2. Add missing products (recommended)');
            console.log('  3. Clear and reseed everything\n');
            
            // For automated seeding, we'll just add missing products
            console.log('Adding missing products...\n');
        }
        
        // Insert products
        let addedCount = 0;
        let skippedCount = 0;
        
        for (const productData of productsData) {
            // Check if product with same name already exists
            const existingProduct = await Product.findOne({
                where: { name: productData.name }
            });
            
            if (existingProduct) {
                console.log(`⏭️  Skipped: ${productData.name} (already exists)`);
                skippedCount++;
            } else {
                await Product.create(productData);
                console.log(`✅ Added: ${productData.name}`);
                addedCount++;
            }
        }
        
        console.log('\n' + '='.repeat(60));
        console.log('🎉 Database Seeding Complete!\n');
        console.log(`📊 Summary:`);
        console.log(`   - Products added: ${addedCount}`);
        console.log(`   - Products skipped: ${skippedCount}`);
        console.log(`   - Total in database: ${existingCount + addedCount}`);
        console.log('='.repeat(60) + '\n');
        
        // Show featured products
        const featuredProducts = await Product.findAll({
            where: { featured: true },
            attributes: ['id', 'name', 'category', 'price']
        });
        
        console.log(`⭐ Featured Products (${featuredProducts.length}):\n`);
        featuredProducts.forEach((p, i) => {
            console.log(`   ${i+1}. ${p.name} - $${p.price} (${p.category})`);
        });
        
        console.log('\n✨ Your database is ready! Start the server with: npm run dev\n');
        
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Seeding error:', error.message);
        console.error('\nMake sure:');
        console.error('  1. MySQL is running');
        console.error('  2. .env file exists with correct credentials');
        console.error('  3. Database "smartgear" is created\n');
        process.exit(1);
    }
}

// Run the seeder
seedDatabase();

