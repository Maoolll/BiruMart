// Data produk. Ganti emoji/color dengan foto asli: tambahkan  img:'img/nama.jpg'  pada produk.
const PRODUCTS=[
{id:'MM3301',name:'Chitato Sapi Panggang 68gr',brand:'PT. Indofood Fritolay Makmur',cat:'Snack',price:10000,disc:0,emoji:'🥔',color:'#FFE08A',desc:'Keripik kentang bergelombang dengan rasa sapi panggang gurih, renyah di setiap gigitan.'},
{id:'MM3317',name:'Pocky Strawberry 75gr',brand:'PT. Glico Indonesia',cat:'Snack',price:10000,disc:10,emoji:'🍓',color:'#FFC2D1',desc:'Stik biskuit renyah berlapis cokelat stroberi manis. Cocok untuk teman santai.'},
{id:'MM3303',name:"Lay's Rumput Laut 68gr",brand:'PT. Indofood Fritolay Makmur',cat:'Snack',price:10000,disc:0,emoji:'🍟',color:'#C7F0D8',desc:"Keripik kentang tipis Lay's dengan taburan rasa rumput laut khas Asia."},
{id:'MM3304',name:'Taro Seaweed 36gr',brand:'PT. Tudung Putra Jaya',cat:'Snack',price:10000,disc:0,emoji:'🍘',color:'#B8E0B0',desc:'Snack rumput laut panggang renyah, ringan dan gurih.'},
{id:'MM3302',name:'Chitato BBQ 68gr',brand:'PT. Glico Indonesia',cat:'Snack',price:12000,disc:0,emoji:'🍖',color:'#FFB88A',desc:'Chitato varian barbeque dengan aroma smoky dan bumbu meresap.'},
{id:'MM3305',name:'Cheetos Jagung Bakar 60gr',brand:'PT. Indofood Fritolay Makmur',cat:'Snack',price:9000,disc:15,emoji:'🧀',color:'#FFD166',desc:'Snack jagung puff berbumbu jagung bakar manis gurih.'},
{id:'MM3306',name:'Oreo Vanilla 133gr',brand:'PT. Mondelez Indonesia',cat:'Snack',price:11500,disc:0,emoji:'🍪',color:'#D9D9F3',desc:'Biskuit cokelat klasik dengan krim vanilla lembut.'},
{id:'MM3307',name:'Tango Wafer Cokelat 176gr',brand:'PT. Orang Tua',cat:'Snack',price:13000,disc:10,emoji:'🧇',color:'#E6C9A8',desc:'Wafer renyah berlapis krim cokelat, dalam kemasan keluarga.'},
{id:'MM3401',name:'Teh Pucuk Harum 350ml',brand:'PT. Mayora Indah',cat:'Minuman',price:4000,disc:0,emoji:'🍵',color:'#BFE8B3',desc:'Teh melati segar dengan rasa pas, nikmat diminum dingin.'},
{id:'MM3402',name:'Pocari Sweat 500ml',brand:'PT. Amerta Indah Otsuka',cat:'Minuman',price:7500,disc:0,emoji:'💧',color:'#B8DCFF',desc:'Minuman isotonik pengganti cairan dan elektrolit tubuh.'},
{id:'MM3403',name:'Ultra Milk Cokelat 200ml',brand:'PT. Ultrajaya Milk',cat:'Minuman',price:6000,disc:10,emoji:'🥛',color:'#E2C2A3',desc:'Susu UHT rasa cokelat, kaya kalsium dan praktis dibawa.'},
{id:'MM3404',name:'Le Minerale 600ml',brand:'PT. Tirta Fresindo Jaya',cat:'Minuman',price:3500,disc:0,emoji:'🚰',color:'#CFEFFF',desc:'Air mineral dengan kandungan mineral alami yang seimbang.'},
{id:'MM3501',name:'SilverQueen Cashew 58gr',brand:'PT. Petra Food',cat:'Cokelat',price:14000,disc:0,emoji:'🍫',color:'#D7B98E',desc:'Cokelat susu dengan kacang mede utuh yang renyah.'},
{id:'MM3502',name:'Beng-Beng Maxx 32gr',brand:'PT. Mayora Indah',cat:'Cokelat',price:3500,disc:0,emoji:'🍬',color:'#E8B4A0',desc:'Wafer karamel dan cokelat berlapis, favorit sepanjang masa.'},
{id:'MM3601',name:'Indomie Goreng Special',brand:'PT. Indofood CBP',cat:'Mie',price:3200,disc:0,emoji:'🍜',color:'#FFDD9A',desc:'Mi goreng dengan bumbu khas, kecap manis, dan bawang goreng.'},
{id:'MM3602',name:'Mie Sedaap Soto 75gr',brand:'PT. Wings Surya',cat:'Mie',price:3000,disc:5,emoji:'🍲',color:'#FFE9A8',desc:'Mi kuah rasa soto dengan aroma rempah yang segar.'},
{id:'MM3701',name:'Relaxa Mint 28gr',brand:'PT. Mayora Indah',cat:'Permen',price:5000,disc:0,emoji:'🍭',color:'#C6F2E4',desc:'Permen mint penyegar napas dengan sensasi dingin tahan lama.'},
{id:'MM3702',name:'Yupi Gummy Bear 45gr',brand:'PT. Yupi Indo Jelly Gum',cat:'Permen',price:6500,disc:10,emoji:'🧸',color:'#FFC8DD',desc:'Permen gummy kenyal berbentuk beruang aneka rasa buah.'}
];
