// Products Data
const products = [
    // Gaming Products
    {
        id: "NintendoSwitch",
        name: "Nintendo Switch OLED Game Console",
        price: 350,
        image: "Gallery/gaming/Nintendo_Switch_OLED_Game_console_Full_HD_10007454-623173.jpg",
        category: "gaming",
        features: [
            "Portable hybrid console", 
            "Play anywhere", 
            "Large game library", 
        ],
        featured: false
    },

    {
        id: "PSVR2",
        name: "Sony PlayStation VR2",
        price: 499,
        image: "Gallery/gaming/Sony_PlayStation_VR2_Virtual_reality_system_9453895-640842.jpg",
        category: "gaming",
        features: [
            "Immersive 4K HDR visuals",
            "Eye-tracking and adaptive triggers",
            "Comfortable design for long sessions", 
        ],
        featured: false
    },

    {
        id: "MSIGamepad",
        name: "MSI Force GC30 V2",
        price: 45,
        image: "Gallery/gaming/MSI_Force_GC30_V2_Gamepad_wireless,_wired_for_S1043G0080-EC4-588097.jpg",
        category: "gaming",
        features: [
            "Wired and wireless modes",
            "Long-lasting battery",
            "Durable buttons and precise control", 
        ],
        featured: true
    },

    {
        id: "LogitechShifter",
        name: "Logitech Driving Force Shifter",
        price: 60,
        image: "Gallery/gaming/Logitech-941000130-Consoles-74401.jpg",
        category: "gaming",
        features: [
            "Six-speed shifter",
            "Durable steel and leather construction",
            "Compatible with Logitech G29 and G920", 
        ],
        featured: false
    },

    {
        id: "LogitechG230",
        name: "Logitech G230 Headset",
        price: 59,
        image: "Gallery/gaming/Logitech-981000540-Multimedia-102926.jpg",
        category: "gaming",
        features: [
            "Lightweight design for extended use",
            "High-quality stereo sound",
            "Noise-cancelling microphone", 
        ],
        featured: true
    },

    {
        id: "LogitechProX",
        name: "Logitech G Pro X Headset",
        price: 129,
        image: "Gallery/gaming/Logitech_G_Pro_X_Headset_full_size_wired_3.5_981-000818-660495.jpg",
        category: "gaming",
        features: [
            "Clear voice communication with Blue Voice technology",
            "Durable steel and aluminium construction", 
        ],
        featured: false
    },

    {
        id: "TCA",
        name: "Thrustmaster TCA Yoke Pack",
        price: 499,
        image: "Gallery/gaming/Thrustmaster_Civil_Aviation__TCA__Yoke_Pack_Boeing_4460210-907721.jpg",
        category: "gaming",
        features: [
            "Officially licensed by Boeing",
            "Suspend PENDUL_R mechanism",
            "Adjustable springs for smooth flight control", 
        ],
        featured: false
    },

    {
        id: "ThrustMasterT300",
        name: "ThrustMaster T300 RS GT Edition",
        price: 399,
        image: "Gallery/gaming/ThrustMaster_T300_RS_GT_Edition_wheel_and_pedals___4160681-120327.jpg",
        category: "gaming",
        features: [
            "Response force feedback system",
            "Official Gran Turismo Edition",
            "Detachable racing wheel"
        ],
        featured: false
    },

    {
        id: "PS5",
        name: "Sony PlayStation 5 Slim",
        price: 549,
        image: "Gallery/gaming/Sony_PlayStation_5_Disc_Edition_SLIM_9577171-524599.jpg",
        category: "gaming",
        features: [
            "Ultra-fast SSD",
            "Ray tracing technology",
            "Enhanced performance in a slimmer design"
        ],
        featured: false
    },

    {
        id: "Backbone",
        name: "Backbone One Controller",
        price: 99,
        image: "Gallery/gaming/backbone.jpg",
        category: "gaming",
        features: [
            "Compatible with iOS devices",
            "Plug and play gaming experience",
            "Lightweight and portable"
        ],
        featured: true
    },

    {
        id: "Dualsense",
        name: "Sony Dualsense Wireless Controller",
        price: 69,
        image: "Gallery/gaming/controller2.jpg",
        category: "gaming",
        features: [
            "Immersive haptic feedback",
            "Adaptive triggers",
            "Exclusive PS5 design"
        ],
        featured: false
    },

    {
        id: "MizarController",
        name: "DragonShock Mizar Controller",
        price: 59,
        image: "Gallery/gaming/DragonShock_Mizar_Wireless_Controller_for_PS4_Red_Camo_DSCPS4RC-143580.jpg",
        category: "gaming",
        features: [
            "Wireless connectivity for PS4",
            "Red camo design",
            "Ergonomic grip for comfort"
        ],
        featured: false
    },

    {
        id: "AcerOrion",
        name: "Acer Predator Orion 7000",
        price: 2499,
        image: "Gallery/gaming/Acer_Predator_Orion_7000_PO7655_Tower_gaming_Core_DG.E3ZEG.00B-456153.jpg",
        category: "gaming",
        features: [
            "12th Gen Intel Core i7 processor",
            "NVIDIA GeForce RTX 3080 GPU",
            "Customizable RGB lighting"
        ],
        featured: false
    },

    {
        id: "ASUSROG",
        name: "ASUS ROG Strix G16CHR",
        price: 2199,
        image: "Gallery/gaming/ASUS_ROG_Strix_G16CHR_1490KF029W_Mid_tower_90PF04T1M009R0-392461.jpg",
        category: "gaming",
        features: [
            "Intel Core i9 processor",
            "NVIDIA GeForce RTX 3090 GPU",
            "Liquid cooling system"
        ],
        featured: false
    },

    {
        id: "HPOmen",
        name: "HP Omen GT21",
        price: 2799,
        image: "Gallery/gaming/hp-omen-gt21-0007nv-powerhouse-gaming-pc.jpg",
        category: "gaming",
        features: [
            "12th Gen Intel Core i9 processor",
            "NVIDIA RTX 4080 GPU",
            "VR-ready performance"
        ],
        featured: false
    },

    {
        id: "Cyberpower",
        name: "CyberpowerPC Wyvern",
        price: 1899,
        image: "Gallery/gaming/gaming pc.jpg",
        category: "gaming",
        features: [
            "Intel Core i7 processor",
            "NVIDIA RTX 3070 GPU",
            "Custom RGB lighting"
        ],
        featured: false
    },

    // Phone Products
    {
        id: "modalIphone13ProMax",
        name: "Apple iPhone 13 Pro Max 5G",
        price: "1,099",
        image: "Gallery/phones/Apple_iPhone_13_Pro_Max_5G_smartphone_dualSIM_MLLA3ZDA-427207.jpg",
        category: "phones",
        features: [
          "6.7-inch Super Retina XDR display",
          "A15 Bionic chip",
          "Triple 12 MP camera system"
        ],
        featured: false
      },
      {
        id: "modalIphone14",
        name: "Apple iPhone 14 5G",
        price: "1,199",
        image: "Gallery/phones/Apple_iPhone_14_5G_smartphone_dualSIM_Internal_MPUF3ZDA-589231.jpg",
        category: "phones",
        features: [
          "6.1-inch Super Retina XDR display",
          "A15 Bionic chip",
          "Dual 12 MP camera system"
        ],
        featured: false
      },
      {
        id: "modalIphone15Pro",
        name: "Apple iPhone 15 Pro",
        price: "1,299",
        image: "Gallery/phones/Apple_iPhone_15_Pro_256GB_Natural_Titanium_MTV53ZDA-513486.jpg",
        category: "phones",
        features: [
          "6.1-inch Super Retina XDR display",
          "A17 Pro chip",
          "Triple 48 MP camera system"
        ],
        featured: false
      },
      {
        id: "modalIphone13",
        name: "Apple iPhone 13",
        price: "799",
        image: "Gallery/phones/Apple_iPhone_13_5G_smartphone_dual-SIM_512_GB_MLQC3ZDA-221970.jpg",
        category: "phones",
        features: [
          "6.1-inch Super Retina XDR display",
          "A15 Bionic chip",
          "Dual 12 MP camera system"
        ],
        featured: false
      },
      {
        id: "modalPixel9",
        name: "Google Pixel 9",
        price: "699",
        image: "Gallery/phones/Google_Pixel_9_5G_smartphone_dualSIM_RAM_12_GB_GA05843GB-639241.jpg",
        category: "phones",
        features: [
          "6.7-inch AMOLED display",
          "Snapdragon 8 Gen 2 chipset",
          "Triple 50 MP camera system"
        ],
        featured: false
      },
      {
        id: "modalPixel9Pro",
        name: "Google Pixel 9 Pro",
        price: "1,099",
        image: "Gallery/phones/Google_Pixel_9_Pro_5G_smartphone_dualSIM_RAM_16_GB_GA05227GB-518165.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "16 GB RAM",
          "120 Hz AMOLED Display",
          "Triple-camera setup with 50 MP main sensor"
        ],
        featured: false
      },
      {
        id: "modalPixel7",
        name: "Google Pixel 7",
        price: "699",
        image: "Gallery/phones/Google_Pixel_7_5G_smartphone_dualSIM_RAM_8_GB_GA03923-GB-168900.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "8 GB RAM",
          "6.3-inch AMOLED Display",
          "Dual-camera setup with 50 MP main sensor"
        ],
        featured: false
      },
      {
        id: "modalPixel8a",
        name: "Google Pixel 8a",
        price: "549",
        image: "Gallery/phones/Google_Pixel_8a_128GB_Porcelain_Smartphone_128_GA04988GB-568817.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "128 GB Storage",
          "High-Performance Battery"
        ],
        featured: true
      },
      {
        id: "modalGalaxyS24",
        name: "Samsung Galaxy S24 Ultra",
        price: "1,199",
        image: "Gallery/phones/Samsung Galaxy S24 Ultra - 5G smartphone.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "Dynamic AMOLED 2X Display",
          "Quad-camera system with 200 MP sensor"
        ],
        featured: false
      },
      {
        id: "modalGalaxyA54",
        name: "Samsung Galaxy A54",
        price: "449",
        image: "Gallery/phones/Samsung_Galaxy_A54_5G_5G_smartphone_SM-A546BZKCEUE-467894.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "6.4-inch Super AMOLED Display",
          "Triple-camera system",
          "Long-lasting battery"
        ],
        featured: false
      },
      {
        id: "modalGalaxyA55",
        name: "Samsung Galaxy A55",
        price: "499",
        image: "Gallery/phones/Samsung_Galaxy_A55_5G_smartphone_dualSIM_RAM_8_SMA556BZKAEUB-858337.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "6.5-inch AMOLED Display",
          "Quad-camera system"
        ],
        featured: true
      },
      {
        id: "modalGalaxyS20FE",
        name: "Samsung Galaxy S20 FE",
        price: "599",
        image: "Gallery/phones/Samsung_Galaxy_S20_FE_4G_smartphone_SM-G780GZBDEUB-654309.jpg",
        category: "phones",
        features: [
          "120 Hz Display",
          "4500mAh Battery",
          "Triple-camera system"
        ],
        featured: false
      },
      {
        id: "modalXiaomi14Ultra",
        name: "Xiaomi 14 Ultra",
        price: "1,099",
        image: "Gallery/phones/Xiaomi 14 Ultra - 5G smartphone.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "12 GB RAM",
          "Leica Camera System"
        ],
        featured: false
      },
      {
        id: "modalXiaomi14T",
        name: "Xiaomi 14T",
        price: "799",
        image: "Gallery/phones/Xiaomi 14T_5G smartphone_dual_SIM_RAM 12 GB_Internal Memory 256 GB.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "12 GB RAM",
          "256 GB Storage"
        ],
        featured: false
      },
      {
        id: "modalXiaomi13T",
        name: "Xiaomi 13T",
        price: "699",
        image: "Gallery/phones/Xiaomi_13T_5G_smartphone_dualSIM_RAM_8_GB_Internal_MZB0EK5EU-853136.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "8 GB RAM",
          "128 GB Internal Storage"
        ],
        featured: true
      },
      {
        id: "modalRedmiNote13Pro",
        name: "Xiaomi Redmi Note 13 Pro",
        price: "599",
        image: "Gallery/phones/Xiaomi Redmi Note 13 Pro.jpg",
        category: "phones",
        features: [
          "108 MP Camera",
          "8 GB RAM",
          "5,000 mAh Battery"
        ],
        featured: false
      },
      {
        id: "modalMotoG84",
        name: "Motorola Moto G84",
        price: "899",
        image: "Gallery/phones/Motorola Moto G84_5G smartphone_dual-SIM_RAM 12 GB_Internal Memory 256 GB.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "12 GB RAM",
          "256 GB Internal Storage"
        ],
        featured: false
      },
      {
        id: "modalEdge50Pro",
        name: "Motorola Edge 50 Pro",
        price: "899",
        image: "Gallery/phones/Motorola Edge 50 Pro.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "120 Hz Display",
          "50 MP Triple Camera System"
        ],
        featured: false
      },
      {
        id: "modalNothingPhone2a",
        name: "Nothing Phone (2a)",
        price: "899",
        image: "Gallery/phones/Nothing Phone (2a)_5G smartphone.jpg",
        category: "phones",
        features: [
          "5G Connectivity",
          "Glyph Interface",
          "Dual 50 MP Camera"
        ],
        featured: false
      },
      {
          id: "OnePlus12",
          name: "OnePlus 12",
          price: "899",
          image: "Gallery/phones/OnePlus 12 - 5G smartphone.jpg",
          category: "phones",
          features: [
              "5G Connectivity",
              "16GB RAM",
              "120W Fast Charging"
          ],
          featured: false
      },
    
    // Computers Products
    {
        id: "modalMacBookAir",
        name: "Apple MacBook Air",
        price: "1,299",
        image: "Gallery/Computers/Apple_MacBook_Air_M3_M3_10-core_GPU_16_GB_RAM_512_GB_MXCV3BA-265958.jpg",
        category: "computers",
        features: [
          "Processor: Apple M3 Chip (10-core GPU)",
          "RAM: 16 GB",
          "Storage: 512 GB SSD",
          "Operating System: macOS (Latest Version)"
        ],
        featured: false
      },
      {
        id: "modalMacBookPro",
        name: "Apple MacBook Pro",
        price: "1,999",
        image: "Gallery/Computers/Apple_MacBook_Pro_M3_Pro_M3_Pro_18core_GPU_18_GB_RAM_MRW13BA-223775.jpg",
        category: "computers",
        features: [
          "Processor: Apple M3 Pro (18-core GPU)",
          "RAM: 18 GB",
          "Storage: 1 TB SSD",
          "Operating System: macOS (Latest Version)"
        ],
        featured: true
      },
      {
        id: "modalThinkPadT14",
        name: "Lenovo ThinkPad T14",
        price: "1,299",
        image: "Gallery/Computers/ThinkPad_T14_Gen_5_Intel_CT1_01.png",
        category: "computers",
        features: [
          "Processor: Intel Core i7",
          "RAM: 16 GB",
          "Storage: 512 GB SSD",
          "Operating System: Windows 11"
        ],
        featured: true
      },
      {
        id: "modalHP470G10",
        name: "HP 470 G10 Notebook",
        price: "1,099",
        image: "Gallery/Computers/HP_470_G10_Notebook_Intel_Core_i5_1335U_up_to_4.6_GHz_9B9P1EA-598322.jpg",
        category: "computers",
        features: [
          "Processor: Intel Core i5-1335U (up to 4.6 GHz)",
          "RAM: 8 GB",
          "Storage: 256 GB SSD",
          "Operating System: Windows 11"
        ],
        featured: false
      },
      {
        id: "modalMicrosoftSurface",
        name: "Microsoft Surface Laptop Studio",
        price: "1,899",
        image: "Gallery/Computers/Microsoft_Surface_Laptop_Studio_2_for_Business_YZZ-00004-600999.jpg",
        category: "computers",
        features: [
          "14.4-inch PixelSense Flow touchscreen with a 120Hz refresh rate",
          "13th Gen Intel® Core™ i7-13800H",
          "NVIDIA® GeForce RTX™ 4060 Laptop GPU",
          "Up to 64 GB LPDDR5x RAM",
          "Up to 2 TB SSD",
          "Comes pre-installed with Windows 11 Pro"
        ],
        featured: true
      },
      {
        id: "modalDellLatitude",
        name: "Dell Latitude 3540",
        price: "845",
        image: "Gallery/Computers/Dell Latitude 3540.jpg",
        category: "computers",
        features: [
          "15.6-inch Full HD (1920 x 1080) IPS display",
          "13th Gen Intel® Core™ i5-1335U",
          "Up to 64 GB DDR4 RAM",
          "Up to 1 TB PCIe SSD",
          "Wi-Fi 6E, Bluetooth, and optional 4G LTE"
        ],
        featured: false
      },
      {
        id: "modalSamsungViewFinity",
        name: "Samsung ViewFinity",
        price: "999",
        image: "Gallery/Computers/Samsung_ViewFinity-min.jpg",
        category: "computers",
        features: [
          "27-inch 4K UHD display",
          "HDR10 support",
          "99% sRGB color accuracy"
        ],
        featured: false
      },
      {
        id: "modalAppleStudioDisplay",
        name: "Apple Studio Display",
        price: "1,599",
        image: "Gallery/Computers/Apple_Studio_Display_Nanotexture_glass_LCD_monitor_MMYW3D_A-580588.jpg",
        category: "computers",
        features: [
          "27-inch 5K Retina display",
          "True Tone technology",
          "Nano-texture glass"
        ],
        featured: false
      },
      {
        id: "modalASUSProArt",
        name: "ASUS ProArt PA278QV",
        price: "479",
        image: "Gallery/Computers/ASUS_ProArt_PA278QV_LED_monitor_27_2560_90LM05L1-B01370-537123.jpg",
        category: "computers",
        features: [
          "27-inch WQHD display",
          "100% sRGB",
          "Factory-calibrated for color accuracy"
        ],
        featured: false
      },
      {
        id: "modalAOC",
        name: "AOC 27B2H",
        price: "149",
        image: "Gallery/Computers/AOC_27B2H_LED_monitor_27_1920_x_1080_Full_HD_27B2H-979393.jpg",
        category: "computers",
        features: [
          "27-inch Full HD display",
          "Slim bezel design",
          "IPS panel"
        ],
        featured: false
      },
      {
        id: "modalAcerVeriton",
        name: "Acer Veriton Z4 VZ4717GT Allinone",
        price: "1,399",
        image: "Gallery/Computers/Acer_Veriton_Z4_VZ4717GT_Allinone_Core_i5_13400_DQ.VZUEG.003-752052.jpg",
        category: "computers",
        features: [
          "Powered by an Intel® Core™ i5 processor and 16 GB of RAM",
          "27-inch Full HD touchscreen with wide viewing angles",
          "Includes a 512 GB SSD",
          "Includes TPM 2.0 and a built-in privacy webcam with a shutter for enhanced data protection",
          "Wi-Fi 6E and multiple USB ports, including USB-C"
        ],
        featured: false
      },
      {
        id: "modalAppleImac",
        name: "Apple iMac with 4.5K Retina display All in one",
        price: "1,299",
        image: "Gallery/Computers/Apple iMac with 4.5K Retina display_All_in_one M4.jpg",
        category: "computers",
        features: [
          "24-inch 4.5K Retina display with 500 nits brightness and P3 wide color",
          "Apple M4 chip with up to 10-core CPU and 10-core GPU",
          "16GB unified memory, configurable up to 32GB",
          "256GB SSD, configurable up to 2TB",
          "12MP Center Stage camera, studio-quality three-mic array, and six-speaker sound system with Spatial Audio"
        ],
        featured: false
      },
      {
        id: "modalHpEliteone",
        name: "HP EliteOne 870 G9 allinone",
        price: "1,643.99",
        image: "Gallery/Computers/HP_EliteOne_870_G9_Wolf_Pro_Security_allinone_A0YY8EAABD-479950.jpg",
        category: "computers",
        features: [
          "27-inch QHD (2560 x 1440) IPS touchscreen",
          "Intel Core i5-14500 with vPro technology",
          "8GB RAM, expandable up to 64GB",
          "256GB SSD",
          "Wi-Fi 6E, Bluetooth 5.3, multiple USB ports, and Thunderbolt 4"
        ],
        featured: false
      },
      {
        id: "modalLenovoThinkCentre",
        name: "Lenovo ThinkCentre-Neo 50a Gen 5 12SD-Allinone",
        price: "1,417.99",
        image: "Gallery/Computers/Lenovo_ThinkCentre_Neo_50a_Gen_5_12SD_Allinone_12SD000BGE-179557.jpg",
        category: "computers",
        features: [
          "23.8-inch Full HD (1920 x 1080) IPS display",
          "Intel Core i5-14500",
          "16GB RAM",
          "256GB SSD",
          "Integrated webcam, Wi-Fi 6, and multiple USB ports"
        ],
        featured: false
      },
      {
        id: "modalDell",
        name: "Dell-87X24-Desktop",
        price: "1,300",
        image: "Gallery/Computers/Dell-87X24-Desktop-computers-304746_hdpb-cl.jpg",
        category: "computers",
        features: [
          "Intel® Core™ i5-13500",
          "16 GB DDR5 RAM",
          "512 GB SSD",
          "Integrated Intel® UHD Graphics 770",
          "Comes pre-installed with Windows 11 Pro"
        ],
        featured: false
      },
      {
        id: "modalHPDesktop",
        name: "HP Desktop Pro 300 G6 Micro tower",
        price: "1,329",
        image: "Gallery/Computers/HP_Desktop_Pro_300_G6_Micro_tower_Core_i5_10400_294S6EA-404220.jpg",
        category: "computers",
        features: [
          "Intel Core i5-14500",
          "16GB RAM",
          "512GB SSD",
          "Wi-Fi 6, Bluetooth 5.3, and multiple USB ports",
          "Compact design suitable for small spaces"
        ],
        featured: false
      },
      {
        id: "modalHPElite600",
        name: "HP Elite 600 G9",
        price: "1,200",
        image: "Gallery/Computers/HP Elite 600 G9  SFF  Core i7 13700_2.1 GHz_RAM 16 GB_SSD 512 GB_NVMe_UHD Graphics 770_Gigabit Ethernet_Win 11 Pro.jpg",
        category: "computers",
        features: [
          "Intel Core i5-14500",
          "16GB RAM",
          "512GB SSD",
          "Wi-Fi 6, Bluetooth 5.3, and multiple USB ports",
          "Designed for business environments with enhanced security features"
        ],
        featured: false
      },
      {
        id: "modalAcerChromebox",
        name: "Acer Chromebox CXI4-Mini PC",
        price: "599",
        image: "Gallery/Computers/Acer_Chromebox_CXI4_Mini_PC_1_x_Core_i3_10110U_2.1_DT.Z1NEG.00C-81193.jpg",
        category: "computers",
        features: [
          "Intel Core i5-1245U",
          "8GB RAM",
          "256GB SSD",
          "Chrome OS",
          "Wi-Fi 6, Bluetooth 5.2, and multiple USB ports"
        ],
        featured: false
      },
      {
        id: "modalAppleMacMini",
        name: "Apple Mac Mini",
        price: "500",
        image: "Gallery/Computers/APPLE_MAC_MINI_-_M1-3-min.png",
        category: "computers",
        features: [
          "Apple M4 chip with 10-core CPU and 10-core GPU",
          "16GB RAM",
          "256GB SSD",
          "Wi-Fi 6E, Bluetooth 5.3, and multiple USB ports",
          "Compact design with improved performance"
        ],
        featured: false
      },
      {
        id: "modalZotacBarb",
        name: "ZOTAC Barb Magnus Mini PC",
        price: "1,599",
        image: "Gallery/Computers/ZOTAC_Barb_Magnus_EN374070C_ZBOXEN374070CBEW5B-328246.jpg",
        category: "computers",
        features: [
          "Intel Core i7-13700HX with 16 cores and 24 threads",
          "NVIDIA GeForce RTX 4070 Laptop GPU with 8GB GDDR6 for excellent graphics performance",
          "Supports up to 64GB DDR5 RAM and dual M.2 NVMe PCIe 4.0 slots for fast SSD storage",
          "Dual 2.5Gbps Ethernet, Wi-Fi 6, Thunderbolt 4, USB 3.1, HDMI 2.1, and DisplayPort 1.4a",
          "Compact 2.65L chassis, supports up to three displays (8K resolution)"
        ],
        featured: false
      },
    // Accessories Products
    {
        id: "modalTERRATEC",
        name: "TERRATEC ChargeAIR All Wireless Charging Mat",
        price: "49.99",
        image: "Gallery/Accessories/TERRATEC_ChargeAIR_All_Wireless_charging_mat___AC_power_326444-206159.jpg",
        category: "accessories",
        features: [
          "Qi-certified wireless charging for compatible devices.",
          "Simultaneous charging of multiple devices.",
          "Sleek, compact design suitable for desktops."
        ],
        featured: false
      },
      {
        id: "modalSamsungCharger",
        name: "Samsung Fast Charging Wall Charger",
        price: "19.99",
        image: "Gallery/Accessories/Samsung_Fast_Charging_Wall_Charger_EP-TA800XWEGWW-873454.jpg",
        category: "accessories",
        features: [
          "Adaptive Fast Charging technology for quick power-ups.",
          "Compact design for portability.",
          "Compatible with a wide range of Samsung devices."
        ],
        featured: false
      },
      {
        id: "modalAcerDock",
        name: "Acer USB-C Docking Station",
        price: "199.99",
        image: "Gallery/Accessories/Acer hub.jpg",
        category: "accessories",
        features: [
          "Multiple ports including HDMI, USB 3.0, and Ethernet for expanded connectivity.",
          "Supports dual display output for increased productivity.",
          "USB-C Power Delivery for charging connected devices."
        ],
        featured: false
      },
      {
        id: "modalBelkin",
        name: "Belkin ROCKSTAR Charging Station",
        price: "129.99",
        image: "Gallery/accessories/Belkin_ROCKSTAR_Charging_station_120_Watt_10_output_B2B139VF-859502.jpg",
        category: "accessories",
        features: [
          "Charges up to 10 devices simultaneously.",
          "Intelligent power delivery for optimal charging speed.",
          "Compact design suitable for desktop use."
        ],
        featured: true
      },
      {
        id: "modalASUSWT425",
        name: "ASUS WT425 Wireless Optical Mouse",
        price: "29.99",
        image: "Gallery/accessories/Asus-90XB0280BMU000-Keyboards---Mice-944749_alru-p8.jpg",
        category: "accessories",
        features: [
          "2.4 GHz wireless connectivity for reliable performance.",
          "Optical sensor with adjustable DPI for precision.",
          "Ergonomic design with six buttons for enhanced productivity."
        ],
        featured: false
      },
      {
        id: "modalAppleMagic",
        name: "Apple Magic Mouse Multi-Touch Wireless",
        price: "79.99",
        image: "Gallery/Accessories/Apple Magic Mouse  multi-touch  wireless  Bluetooth  (USB‑C) white  MXK53ZA.jpg",
        category: "accessories",
        features: [
          "Multi-Touch surface for intuitive gesture control.",
          "Wireless Bluetooth connectivity.",
          "Rechargeable battery with long-lasting performance."
        ],
        featured: false
      },
      {
        id: "modalLogitechG402",
        name: "Logitech G402 Gaming Mouse",
        price: "38.99",
        image: "Gallery/accessories/Logitech_Gaming_Mouse_WL_Logitech_G402-min.jpg",
        category: "accessories",
        features: [
          "LIGHTSPEED wireless technology for pro-grade performance.",
          "HERO 25K sensor for precise tracking up to 25,600 DPI.",
          "POWERPLAY compatible for continuous wireless charging."
        ],
        featured: false
      },
      {
        id: "modalLogiLink",
        name: "LogiLink-ID0031",
        price: "10",
        image: "Gallery/Accessories/LogiLink-ID0031-Keyboards---Mice-255441.jpg",
        category: "accessories",
        features: [
          "USB 2.0 hub with 4 ports for expanded connectivity.",
          "Compact and lightweight design for portability.",
          "Plug and play functionality, no drivers required."
        ],
        featured: false
      },
      {
        id: "modalRazerV",
        name: "Gaming Mouse Mat, RGB",
        price: "69.99",
        image: "Gallery/accessories/Razer_VIPER_8K_-1-min.jpg",
        category: "accessories",
        features: [
          "Razer Optical Mouse Switches for faster response times.",
          "Lightweight design at 69 grams for swift movements.",
          "16,000 DPI optical sensor for precise tracking."
        ],
        featured: false
      },
      {
        id: "modalRazerG",
        name: "Razer Goliathus Extended Chroma Mouse Pad",
        price: "59.99",
        image: "Gallery/Accessories/Razer_Goliathus_Extended_Chroma_Mouse_RZ02-02500100-R3M1-877577.jpg",
        category: "accessories",
        features: [
          "Customizable RGB lighting powered by Razer Chroma with 16.8 million color options.",
          "Micro-textured cloth surface for precise mouse control.",
          "Non-slip rubber base to prevent movement during intense gaming sessions."
        ],
        featured: false
      },
      {
        id: "modalASUSROG",
        name: "ASUS ROG Sheath Mouse Pad",
        price: "49.99",
        image: "Gallery/Accessories/Asus-90MP00K1B0UA00-Keyboards---Mice-168990_3s76-xi.jpg",
        category: "accessories",
        features: [
          "Extra-large surface area to accommodate all gaming gear.",
          "Optimized surface for smooth mouse gliding and precise control.",
          "Anti-fray stitched edges for durability."
        ],
        featured: true
      },
      {
        id: "modalMouseMat",
        name: "Gaming Mouse Mat, RGB",
        price: "17.99",
        image: "Gallery/accessories/mouse pad2.jpg",
        category: "accessories",
        features: [
          "RGB lighting.",
          "800 x 300 mm size.",
          "Non-slip base.",
          "Durable surface for gaming precision."
        ],
        featured: false
      },
      {
        id: "modalLogitechTouch",
        name: "Logitech Wireless Touch Keyboard",
        price: "39.99",
        image: "Gallery/accessories/Logitech_Wireless_Touch_Keyboard_K400_Plus___920-007145-858730.jpg",
        category: "accessories",
        features: [
          "Integrated touchpad for easy navigation.",
          "Wireless connectivity with a range up to 10 meters.",
          "Media-friendly key layout for effortless control."
        ],
        featured: false
      },
      {
        id: "modalMagicKeyboard",
        name: "Apple Magic Keyboard with Numeric Keypad",
        price: "179",
        image: "Gallery/accessories/Apple_Magic_Keyboard_with_Numeric_Keypad_Russian_-729279.jpg",
        category: "accessories",
        features: [
          "Extended layout with document navigation controls.",
          "Rechargeable battery with long-lasting performance.",
          "Wireless Bluetooth connectivity."
        ],
        featured: false
      },
      {
        id: "modalLogitechKeyboard",
        name: "Logitech Wireless Combo MK270 Keyboard Set",
        price: "32.99",
        image: "Gallery/Accessories/Logitech_Wireless_Combo_MK270_Keyboard_set__920-004509-971128_5pre-c4.jpg",
        category: "accessories",
        features: [
          "Wireless keyboard and mouse.",
          "Long battery life.",
          "Compact design.",
          "Plug-and-play USB receiver."
        ],
        featured: false
      },
      {
        id: "modalRazerB",
        name: "Razer BlackWidow V3 Keyboard",
        price: "134.99",
        image: "Gallery/Accessories/Razer_BlackWidow_V3_Keyboard_backlit__-539631.jpg",
        category: "accessories",
        features: [
          "Razer Green mechanical switches",
          "Transparent switch housing",
          "Ergonomic wrist rest"
        ],
        featured: false
      },
      {
        id: "modalAppleWatch",
        name: "Apple Watch Ultra 2",
        price: "799",
        image: "Gallery/accessories/Apple_Watch_Ultra_2_49_mm_titanium_smart_watch_MREX3FDA-579364.jpg",
        category: "accessories",
        features: [
          "49mm titanium case designed for durability in extreme environments.",
          "Advanced health and safety features, including precise GPS tracking.",
          "Available in a new black titanium finish."
        ],
        featured: false
      },
      {
        id: "modalFitbitSense2",
        name: "Fitbit Sense 2",
        price: "9.99",
        image: "Gallery/Accessories/Fitbit_Sense_2_-_40_mm_-_graphite-min.jpg",
        category: "accessories",
        features: [
          "Health monitoring",
          "Graphite finish",
          "Water-resistant",
          "Bluetooth connectivity"
        ],
        featured: false
      },
      {
        id: "modalGarmin",
        name: "Garmin Forerunner 255 Music 46 mm sport watch",
        price: "399.99",
        image: "Gallery/Accessories/Garmin_Forerunner_255_Music_46_mm_sport_watch_0100264130-93723.jpg",
        category: "accessories",
        features: [
          "Advanced running insights with personalized workout suggestions.",
          "Music storage for phone-free listening during workouts.",
          "Up to 14 days of battery life in smartwatch mode."
        ],
        featured: false
      },
      {
        id: "modalSamsungClassic",
        name: "Samsung Galaxy Watch6 Classic 43mm watch",
        price: "400",
        image: "Gallery/Accessories/Samsung_Galaxy_Watch6_Classic_43_mm_watch_SMR950NZKAEUE-257627.jpg",
        category: "accessories",
        features: [
          "Rotating bezel for intuitive navigation.",
          "Comprehensive health monitoring, including heart rate and sleep tracking.",
          "Available in Wi-Fi and LTE models."
        ],
        featured: false
      },
      {
        id: "modalSamsungWatch6",
        name: "Samsung Galaxy Watch6 44mm smart watch",
        price: "329.99",
        image: "Gallery/Accessories/Samsung_Galaxy_Watch6_44_mm_smart_watch_SMR940NZSAEUE-845881.jpg",
        category: "accessories",
        features: [
          "Sleek design with a vibrant AMOLED display.",
          "Advanced fitness tracking features, including body composition analysis.",
          "Long-lasting battery life with fast charging capabilities."
        ],
        featured: false
      },
      {
        id: "modalXiaomiBand",
        name: "Xiaomi Smart Band 7",
        price: "50",
        image: "Gallery/Accessories/Xiaomi_Smart_Band_7_Activity_tracker_with_band_wrist_BHR6006EU-830069.jpg",
        category: "accessories",
        features: [
          "1.62-inch AMOLED display with customizable watch faces.",
          "Over 110 sports modes for comprehensive fitness tracking.",
          "Up to 14 days of battery life on a single charge."
        ],
        featured: true
      },
      {
        id: "modalAirPods",
        name: "Apple AirPods Max Headphones",
        price: "32.99",
        image: "Gallery/Accessories/Apple_AirPods_Max_Headphones_with_mic_sky_blue_MGYL3ZMA-381799.jpg",
        category: "accessories",
        features: [
          "High-fidelity audio",
          "Active Noise Cancellation",
          "Comfortable over-ear fit",
          "20 hours of battery life"
        ],
        featured: false
      },
      {
        id: "modalAppeAirPods",
        name: "Apple AirPods 3rd Generation",
        price: "179",
        image: "Gallery/Accessories/Apple_AirPods_with_Lightning_Charging_Case_3rd_MPNY3ZMA-892787.jpg",
        category: "accessories",
        features: [
          "Spatial audio with dynamic head tracking for immersive sound.",
          "Sweat and water-resistant design.",
          "Up to 6 hours of listening time on a single charge."
        ],
        featured: false
      },
      {
        id: "modalBeats",
        name: "Beats Powerbeats Pro",
        price: "249",
        image: "Gallery/Accessories/Beats_Powerbeats_Pro_True_wireless_earphones_with_mic_MY5D2ZM_A-384188.jpg",
        category: "accessories",
        features: [
          "Totally wireless high-performance earphones",
          "Adjustable, secure-fit ear hooks for comfort and stability.",
          "Up to 9 hours of listening time (more than 24 hours with charging case)."
        ],
        featured: false
      },
      {
        id: "modalPixelBuds",
        name: "Google Pixel Buds Pro",
        price: "199",
        image: "Gallery/Accessories/Google_Pixel_Buds_Pro_True_wireless_earphones_GA03201DE-319776.jpg",
        category: "accessories",
        features: [
          "Active Noise Cancellation with Silent Seal™",
          "Custom 11 mm speaker drivers for high-quality audio.",
          "Up to 11 hours of listening time (up to 31 hours with charging case)."
        ],
        featured: false
      },
      {
        id: "modalJBLTune",
        name: "JBL TUNE 510BT",
        price: "49.95",
        image: "Gallery/Accessories/JBL_TUNE_510BT_Headphones_with_mic_on-ear_JBLT510BTBLKEU-600314.jpg",
        category: "accessories",
        features: [
          "Wireless Bluetooth streaming.",
          "JBL Pure Bass Sound for deep, powerful audio.",
          "Up to 40 hours of battery life with quick charge feature."
        ],
        featured: false
      },
      {
        id: "modalDoenci",
        name: "Doenci Headset Holder",
        price: "15",
        image: "Gallery/Accessories/holder3.jpg",
        category: "accessories",
        features: [
          "Under-desk mount design to save space.",
          "360-degree rotating arm for easy access.",
          "Adhesive and screw installation options for versatility."
        ],
        featured: false
      }
];