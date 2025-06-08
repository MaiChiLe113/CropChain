/**
 * - Author: 
 *    1. Tran Minh Hai - 105550542
 *    2. Nguyen Duc Nam - 105544406
 * 
 * - File: ProductData.js
 * - Description: storing data of products 
 */
const ProductsData = [
  {
    id: 1,
    title: "Beetroot",
    image: "https://s3-hcmc02.higiocloud.vn/images/2022/cu-den.jpg",
    price: "5.35",
    unit: "kg",
    type: "Root Vegetables",
    stock: "",
    des: "",
  },
  {
    id: 2,
    title: "Green salad",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2023/02/xa-lach-lolo-xanh-wineco-300g.jpg",
    price: "2.67",
    unit: "pack",
    type: "Leafy Greens",
    stock: "",
    des: "",
  },
  {
    id: 3,
    title: "South African pear",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/le-nam-phi_7ae2df26-6191-4ef0-ae1e-f76a6b80487a-og.jpg",
    price: "3.12",
    unit: "kg",
    type: "Fruits & Gourds",
    stock: "65",
    des: "South African pears have a mild sweet taste, are very crunchy and fragrant, and are more delicious when eaten cold in hot weather, and are favored by consumers around the world. They are a good source of Vitamin C, which strengthens the body's immune system and participates in the production of many red blood cells, creating more red blood cells.",
    code: "123456789abcxyz",
  },
  {
    id: 4,
    title: "Onion",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/hanh-tay_d8ff0a92-e7c3-49d0-9134-b20945823dee-og.jpg",
    price: "3.87",
    unit: "kg",
    type: "Others",
  },
  {
    id: 5,
    title: "Carrot",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2023/07/ca-rot-20230721084932.png",
    price: "4.246",
    unit: "kg",
    type: "Root Vegetables",
  },
  {
    id: 6,
    title: "Kale",
    image: "https://s3-hcmc02.higiocloud.vn/images/2023/02/cai-ngong-500g.jpg",
    price: "3.45",
    unit: "packet",
    type: "Leafy Greens",
  },
  {
    id: 7,
    title: "Mushroom",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/nam-dong-co-nam-huong-200g.jpg",
    price: "7.19",
    unit: "box",
    type: "Others",
  },
  {
    id: 8,
    title: "Blueberry",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/viet-quat-my-hop-125g_db1b3ee9-15fe-4e3e-80f3-10540d54a026-og.jpg",
    price: "3.45",
    unit: "box",
    type: "Fruits & Gourds",
  },
  {
    id: 9,
    title: "Japanese sweet potato",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/khoai-lang-giong-nhat.jpg",
    price: "4.25",
    unit: "kg",
    type: "Root Vegetables",
  },
  {
    id: 10,
    title: "Dole banana",
    image:
      "https://s3-hcmc02.higiocloud.vn/images/2022/chuoi-dole_fc99ba34-15a7-41f1-8363-33a3c414d3d6-og.jpg",
    price: "7.65",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 11,
    title: "Spinach",
    image: "https://bactom.com/wp-content/uploads/2022/05/cai-bo-xoi-rh.webp",
    price: "4.78",
    unit: "packet",
    type: "Others",
  },
  {
    id: 12,
    title: "Edamame Soybeans 400g",
    image:
      "https://product.hstatic.net/1000301274/product/_10100098_-dau-nanh-edamame-400g-removebg-preview_0e4afd2254ce4146b1b9019d9531ccce_grande.png",
    price: "5.12",
    unit: "400g",
    type: "Others",
  },
  {
    id: 13,
    title: "Korean sesame leaves",
    image:
      "https://product.hstatic.net/1000301274/product/l_-kenhip_grande.png",
    price: "3.57",
    unit: "pack",
    type: "Leafy Greens",
  },
  {
    id: 14,
    title: "Chicken drumstick mushrooms",
    image:
      "https://images-handler.kamereo.vn/eyJidWNrZXQiOiJpbWFnZS1oYW5kbGVyLXByb2QiLCJrZXkiOiJzdXBwbGllci82NTQvUFJPRFVDVF9JTUFHRS9mMmQ0ZDU4Zi00NWM4LTQ2NzctYjY3OC04MWU4MTA1ZGE4MTUucG5nIn0=",
    price: "5.87",
    unit: "200g",
    type: "Others",
  },
  {
    id: 15,
    title: "Spring onion",
    image: "https://bactom.com/wp-content/uploads/2022/06/hanh-la.webp",
    price: "1.836",
    unit: "bunch",
    type: "Others",
  },
  {
    id: 16,
    title: "Malabar spinach",
    image: "https://bactom.com/wp-content/uploads/2022/05/Rau-mong-toi.jpg",
    price: "3.247",
    unit: "packet",
    type: "Leafy Greens",
  },
  {
    id: 17,
    title: "Vietnamese zucchini",
    image: "https://bactom.com/wp-content/uploads/2022/06/Bi-xanh.webp",
    price: "7.65",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 18,
    title: "Tomato",
    image: "https://bactom.com/wp-content/uploads/2020/09/ca-chua.jpg",
    price: "9.654",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 19,
    title: "Kohlrabi",
    image: "https://bactom.com/wp-content/uploads/2022/06/su-hao.webp",
    price: "6.852",
    unit: "kg",
    type: "Root Vegetables",
  },
  {
    id: 20,
    title: "",
    image: "",
    price: "",
    unit: "",
    type: "",
  },
  {
    id: 21,
    title: "Cabbage",
    image:
      "https://product.hstatic.net/200000940115/product/523a8cd7d34a4ca251b9289d079ca5_ac58a61e0ad04de4be68327d1c6a2e0e_master_7f135deedae844f49e2a79e644f3ea11_master.jpg",
    price: "3.432",
    unit: "kg",
    type: "Leafy Greens",
  },
  {
    id: 22,
    title: "Pumpkin",
    image:
      "https://product.hstatic.net/200000940115/product/bi_do_hat_dau_huu_co_b03f29a6449d4e7ebb7951b2e357e565_grande_b4b2124ee6ef4293b6aa8ac79c9a27f3_master.jpg",
    price: "2.47",
    unit: "fruit",
    type: "Fruits & Gourds",
  },
  {
    id: 23,
    title: "Broccoli",
    image:
      "https://product.hstatic.net/200000940115/product/x400_1397312390b149f18524dd6db333ae4c_e6f73041da0b4d09af5789feee3d5739_24f23beffea14047916a8dbb4f54efec_master.jpg",
    price: "4.79",
    unit: "tree",
    type: "Others",
  },
  {
    id: 24,
    title: "Yellow grapefruit",
    image:
      "https://product.hstatic.net/200000940115/product/2-875081657688748-1657688748--400x400_7df5ffdc7ee943e5a39d70a06af1222c_6cd7a6332dcb4bb3a60a6d1cf112294b_master.jpg",
    price: "3.237",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 25,
    title: "Bok choy",
    image:
      "https://product.hstatic.net/200000940115/product/cai_thia_8877c389e0584cb49897f2176f9028fd_grande_f1a45a33058b4d3f8ad88845b0621fed_master.jpg",
    price: "1.99",
    unit: "packet",
    type: "Leafy Greens",
  },
  {
    id: 26,
    title: "Sweet orange",
    image:
      "https://product.hstatic.net/200000940115/product/9-917611658893166-1658893166--400x400_0f05b2582ad7417db9900c861f76cf2b_fe9f54eb24614b78b5b1a0f091efa4bd_master.png",
    price: "2.38",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 27,
    title: "Valencia orange",
    image:
      "https://product.hstatic.net/200000940115/product/6-466601657608081-1657608081--400x400_7e116b8c125f432da4a37c93ca404677_4747296e53164b08951653300cc3743a_master.jpg",
    price: "2.68",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 28,
    title: "",
    image: "",
    price: "1",
    unit: "",
    type: "",
  },
  {
    id: 29,
    title: "",
    image: "",
    price: "1",
    unit: "",
    type: "",
  },
  {
    id: 30,
    title: "",
    image: "",
    price: "4",
    unit: "",
    type: "",
  },
  {
    id: 31,
    title: "Dalat VietGap Yellow Bell Pepper",
    image:
      "https://lh3.googleusercontent.com/_VpgcRAhY_8TVkgTd0cZhyuzqUQZHXzviCiX2aQcWlllQKroWdE0NxGeWpv9tagSL1E7n1bYjbfArs8TCT7JDEP-5LAp6sd8=w1000-rw",
    price: "2.568",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 32,
    title: "Dai Ngan Organic Bitter Melon",
    image:
      "https://lh3.googleusercontent.com/TtZjCh8xHPADqGWdGl6Vk4ip8NGRCeToP6IexhruDoAtkWFBI5cos_Tq35n25wTVJA4BXvCVKqgU81VTPbXeVXucDlds2s7_=w500-rw",
    price: "3.435",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 33,
    title: "Dai Ngan Organic Kohlrabi",
    image:
      "https://lh3.googleusercontent.com/xXNnW21_r1Be28rjXqCLqFMFZD0J1pxI2PAZf0yPLIzShQotSPNR1Vt0P_Th9L5YWjkZeII5PnYMvoLLc1p_l_IlV07LmAVy=w500-rw",
    price: "1.89",
    type: "Root Vegetables",
  },
  {
    id: 34,
    title: "Dai Ngan organic green beans",
    image:
      "https://lh3.googleusercontent.com/nVqPtZmr0HQeopFiwBUZIpeIKVdLYdUotWVly6mAjqgufieKyidwbhSjflO4e8M689_GfzfrOP_wOypzhl81A0ESBSrIbf5foQ=w500-rw",
    price: "3.57",
    unit: "tray",
    type: "Fruits & Gourds",
  },
  {
    id: 35,
    title: "Dalat VietGap cherry tomatoes",
    image:
      "https://lh3.googleusercontent.com/3R-qZ9yarMczAk6QGkzM2fDbK37fghC6LhYXGVoCmu2d31wtPqe6WrSD37vglEMUSdm5ZvQrjPJrVH0NmyxhrwBBUtbTALiM=w500-rw",
    price: "2.324",
    unit: "kg",
    type: "Fruits & Gourds",
  },
  {
    id: 36,
    title: "Dai Ngan Organic Cucumber",
    image:
      "https://lh3.googleusercontent.com/SOGBEiULmpfOVwqw2hlFD9sOIse6svx9ZjeW1Jn-_H_UZThhfVyzVey_kYSFqJLmswB0HawE-oDXoN82aZyB1tNLyPXFIbzdeA=w500-rw",
    price: "1.456",
    unit: "tray",
    type: "Fruits & Gourds",
  },
  {
    id: 37,
    title: "",
    image: "",
    price: "3",
    unit: "",
    type: "",
  },
  {
    id: 38,
    title: "",
    image: "",
    price: "2",
    unit: "",
    type: "",
  },
  {
    id: 39,
    title: "",
    image: "",
    price: "5",
    unit: "",
    type: "",
  },
  {
    id: 40,
    title: "",
    image: "",
    price: "4",
    unit: "",
    type: "",
  },
];

export default ProductsData;
