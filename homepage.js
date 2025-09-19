document.addEventListener('DOMContentLoaded', function() {
    const allOptionsButton = document.getElementById('all-options');
    const myMenuBar = document.getElementById('myMenuBar');
    const closeMenuBarButton = document.getElementById('closeMenuBar');
    const hasDropdowns = document.querySelectorAll('.has-dropdown');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

const products = [
    {
        "id": "nk-item-1",
        "name": "Football Jersey T-Shirt (Half)",
        "price": "₹759",
        "mrp": "₹799",
        "discount": "5% OFF",
        "score": "4.7",
        "reviews": "13442 Reviews",
        "image": "images/homepage/jersey-design.png",
        "section": "new-kicks",
        "category": "jerseys",
        "type": "Half Sleeve",
        "description": "Sport your passion with this comfortable Football Jersey T-Shirt. Designed for breathability and freedom of movement, it’s perfect for casual wear, training, or showing support for your favorite team."
    },
    {
        "id": "nk-item-2",
        "name": "Cosco Premier Football",
        "price": "₹1079",
        "mrp": "₹1199",
        "discount": "10% OFF",
        "score": "4.3",
        "reviews": "3447 Reviews",
        "image": "images/homepage/cosco-ball.jpg",
        "section": "new-kicks",
        "category": "balls",
        "type": "Training Ball",
        "description": "Elevate your game with the Cosco Premier Football. Durable and designed for consistent performance, this ball is ideal for training sessions and casual matches, offering excellent touch and control."
    },
    {
        "id": "nk-item-3",
        "name": "Adidas X Crazyfast.1 Boots",
        "price": "₹11249",
        "mrp": "₹14999",
        "discount": "25% OFF",
        "score": "4.2",
        "reviews": "998 Reviews",
        "image": "images/homepage/adidas-shoes.jpg",
        "section": "new-kicks",
        "category": "football-boots",
        "type": "FG",
        "description": "Unleash your speed with the Adidas X Crazyfast.1 Boots. Engineered for firm ground, these boots offer explosive acceleration and superior grip, helping you dominate the pitch with every stride."
    },
    {
        "id": "nk-item-4",
        "name": "TAGVO Football Shin Guards",
        "price": "₹674",
        "mrp": "₹749",
        "discount": "10% OFF",
        "score": "4.8",
        "reviews": "1539 Reviews",
        "image": "images/homepage/shin-guards.jpg",
        "section": "new-kicks",
        "category": "accessories",
        "type": "Shin Guards",
        "description": "Protect your shins with TAGVO Football Shin Guards. Lightweight yet highly protective, these guards offer essential defense against impacts during intense matches, ensuring you stay safe on the field."
    },
    {
        "id": "pc-item-1",
        "name": "PUMA Ultimate 5 Boots",
        "price": "₹6074",
        "mrp": "₹6749",
        "discount": "10% OFF",
        "score": "4.6",
        "reviews": "2663 Reviews",
        "image": "images/homepage/puma-sneakers.jpg",
        "section": "players-choice",
        "category": "football-boots",
        "type": "FG",
        "description": "Experience superior performance with the PUMA Ultimate 5 Boots. Designed for firm ground play, these boots provide excellent traction and ball control, giving you the edge in every game."
    },
    {
        "id": "pc-item-2",
        "name": "Adidas AdiZero 8.0 Gloves",
        "price": "₹1779",
        "mrp": "₹1874",
        "discount": "5% OFF",
        "score": "4.6",
        "reviews": "4422 Reviews",
        "image": "images/homepage/gloves.webp",
        "section": "players-choice",
        "category": "accessories",
        "type": "Gloves",
        "description": "Get a firm grip on the game with Adidas AdiZero 8.0 Gloves. Engineered for comfort and optimal ball handling, these gloves provide superior control and protection for every player."
    },
    {
        "id": "pc-item-3",
        "name": "Real Madrid Long sleeve Jersey",
        "price": "₹1630",
        "mrp": "₹2174",
        "discount": "25% OFF",
        "score": "4.2",
        "reviews": "9891 Reviews",
        "image": "images/homepage/full-sleeve.jpg",
        "section": "players-choice",
        "category": "jerseys",
        "type": "Full Sleeve",
        "description": "Show your loyalty with the Real Madrid Long Sleeve Jersey. Perfect for cooler days on the pitch or supporting your team from the stands, this jersey offers comfort and style with authentic club detailing."
    },
    {
        "id": "pc-item-4",
        "name": "PUMA Football Socks Black",
        "price": "₹337",
        "mrp": "₹374",
        "discount": "10% OFF",
        "score": "4.4",
        "reviews": "7765 Reviews",
        "image": "images/homepage/socks.jpg",
        "section": "players-choice",
        "category": "accessories",
        "type": "Socks",
        "description": "Step up your game with PUMA Football Socks. Designed for comfort and support, these black socks provide a snug fit and cushioning, essential for long training sessions and intense matches."
    },
    {
        "id": "tc-item-1",
        "name": "Nike CP X CR7 Kit",
        "price": "₹1349",
        "mrp": "₹1499",
        "discount": "10% OFF",
        "score": "4.9",
        "reviews": "557 Reviews",
        "image": "images/homepage/cr7.avif",
        "section": "top-categories",
        "category": "full-playing-sets",
        "type": "Ronaldo CR7 Combo",
        "description": "Channel your inner Ronaldo with the Nike CP X CR7 Kit. This full playing set offers a complete look for fans, combining style and performance inspired by the football legend."
    },
    {
        "id": "tc-item-2",
        "name": "Argentina 2024 Copa America Home Kit",
        "price": "₹1352",
        "mrp": "₹1424",
        "discount": "5% OFF",
        "score": "4.8",
        "reviews": "632 Reviews",
        "image": "images/homepage/argentina.jpg",
        "section": "top-categories",
        "category": "full-playing-sets",
        "type": "Argentina",
        "description": "Support La Albiceleste with the Argentina 2024 Copa America Home Kit. This iconic jersey lets you wear your pride for the national team, combining comfort and a classic design."
    },
    {
        "id": "tc-item-3",
        "name": "Real Madrid 24/25 Home Kit",
        "price": "₹1214",
        "mrp": "₹1349",
        "discount": "10% OFF",
        "score": "4.9",
        "reviews": "597 Reviews",
        "image": "images/homepage/realmadrid.jpg",
        "section": "top-categories",
        "category": "full-playing-sets",
        "type": "Real Madrid",
        "description": "Represent Los Blancos with the Real Madrid 24/25 Home Kit. This official jersey is perfect for fans, offering comfort and authentic club details to show your support for the legendary team."
    },
    {
        "id": "tc-item-4",
        "name": "AC Milan Home Kit",
        "price": "₹1011",
        "mrp": "₹1349",
        "discount": "25% OFF",
        "score": "4.7",
        "reviews": "483 Reviews",
        "image": "images/homepage/acmilan.png",
        "section": "top-categories",
        "category": "full-playing-sets",
        "type": "AC Milan",
        "description": "Cheer on the Rossoneri with the AC Milan Home Kit. This iconic jersey allows you to proudly display your allegiance, combining classic design with comfort for any fan."
    },
  {
    "id": "jersey-fs-1",
    "name": "Manchester City Puma Black",
    "price": "₹1799",
    "mrp": "₹2199",
    "discount": "18% OFF",
    "score": "4.6",
    "reviews": "450 Reviews",
    "image": "images/homepage/fs1.avif",
    "category": "jerseys",
    "type": "Full Sleeve",
    "description": "Represent Die Mannschaft with the Germany Away Full Sleeve Jersey. Designed for comfort and style, perfect for supporting your team in any weather."
  },
  {
    "id": "jersey-fs-2",
    "name": "Adidas Arsenal Long Sleeve Jersey",
    "price": "₹1799",
    "mrp": "₹2199",
    "discount": "18% OFF",
    "score": "4.6",
    "reviews": "450 Reviews",
    "image": "images/homepage/fs2.avif",
    "category": "jerseys",
    "type": "Full Sleeve",
    "description": "Represent Die Mannschaft with the Germany Away Full Sleeve Jersey. Designed for comfort and style, perfect for supporting your team in any weather."
  },
  {
    "id": "jersey-fs-3",
    "name": "Adidas Jacquard Long Sleeve Jersey",
    "price": "₹1799",
    "mrp": "₹2199",
    "discount": "18% OFF",
    "score": "4.6",
    "reviews": "450 Reviews",
    "image": "images/homepage/fs3.webp",
    "category": "jerseys",
    "type": "Full Sleeve",
    "description": "Represent Die Mannschaft with the Germany Away Full Sleeve Jersey. Designed for comfort and style, perfect for supporting your team in any weather."
  },
  {
    "id": "jersey-fs-4",
    "name": "Nike Football Full Sleeve Jersey",
    "price": "₹1799",
    "mrp": "₹2199",
    "discount": "18% OFF",
    "score": "4.6",
    "reviews": "450 Reviews",
    "image": "images/homepage/fs4.jfif",
    "category": "jerseys",
    "type": "Full Sleeve",
    "description": "Represent Die Mannschaft with the Germany Away Full Sleeve Jersey. Designed for comfort and style, perfect for supporting your team in any weather."
  },
  {
    "id": "jersey-hs-1",
    "name": "PUMA X KIDSUPER Al-Hilal Jersey",
    "price": "₹1599",
    "mrp": "₹1899",
    "discount": "15% OFF",
    "score": "4.8",
    "reviews": "780 Reviews",
    "image": "images/homepage/hs1.avif",
    "category": "jerseys",
    "type": "Half Sleeve",
    "description": "Show your Seleção pride with the Brazil Home Half Sleeve Jersey. A classic design for every fan, offering comfort and breathability."
  },
  {
    "id": "jersey-hs-2",
    "name": "AC Milan Half Sleeve Jersey",
    "price": "₹1599",
    "mrp": "₹1899",
    "discount": "15% OFF",
    "score": "4.8",
    "reviews": "780 Reviews",
    "image": "images/homepage/hs2.avif",
    "category": "jerseys",
    "type": "Half Sleeve",
    "description": "Show your Seleção pride with the Brazil Home Half Sleeve Jersey. A classic design for every fan, offering comfort and breathability."
  },
  {
    "id": "jersey-hs-3",
    "name": "Egypt 2025 PUMA Jersey",
    "price": "₹1599",
    "mrp": "₹1899",
    "discount": "15% OFF",
    "score": "4.8",
    "reviews": "780 Reviews",
    "image": "images/homepage/hs3.avif",
    "category": "jerseys",
    "type": "Half Sleeve",
    "description": "Show your Seleção pride with the Brazil Home Half Sleeve Jersey. A classic design for every fan, offering comfort and breathability."
  },
  {
    "id": "jersey-hs-4",
    "name": "PUMA Morocco Men's Jersey",
    "price": "₹1599",
    "mrp": "₹1899",
    "discount": "15% OFF",
    "score": "4.8",
    "reviews": "780 Reviews",
    "image": "images/homepage/hs4.avif",
    "category": "jerseys",
    "type": "Half Sleeve",
    "description": "Show your Seleção pride with the Brazil Home Half Sleeve Jersey. A classic design for every fan, offering comfort and breathability."
  },
  {
    "id": "jersey-sv-1",
    "name": "Sleeveless Vest Orange",
    "price": "₹899",
    "mrp": "₹1099",
    "discount": "18% OFF",
    "score": "4.5",
    "reviews": "320 Reviews",
    "image": "images/homepage/sv1.webp",
    "category": "jerseys",
    "type": "Sleeveless Vest",
    "description": "Train cool and comfortably with the official Barcelona Sleeveless Vest. Ideal for intense sessions or casual wear."
  },
  {
    "id": "jersey-sv-2",
    "name": "Barcelona Sleeveless Vest",
    "price": "₹899",
    "mrp": "₹1099",
    "discount": "18% OFF",
    "score": "4.5",
    "reviews": "320 Reviews",
    "image": "images/homepage/sv2.jpg",
    "category": "jerseys",
    "type": "Sleeveless Vest",
    "description": "Train cool and comfortably with the official Barcelona Sleeveless Vest. Ideal for intense sessions or casual wear."
  },
  {
    "id": "jersey-sv-3",
    "name": "Team India Sleeveless Vest",
    "price": "₹899",
    "mrp": "₹1099",
    "discount": "18% OFF",
    "score": "4.5",
    "reviews": "320 Reviews",
    "image": "images/homepage/sv3.jpg",
    "category": "jerseys",
    "type": "Sleeveless Vest",
    "description": "Train cool and comfortably with the official Barcelona Sleeveless Vest. Ideal for intense sessions or casual wear."
  },
  {
    "id": "fb-fg-1",
    "name": "Nike Tiempo Legend 9 Elite Boots",
    "price": "₹13999",
    "mrp": "₹16999",
    "discount": "17% OFF",
    "score": "4.9",
    "reviews": "600 Reviews",
    "image": "images/homepage/fg1.avif",
    "category": "football-boots",
    "type": "FG",
    "description": "Explosive speed meets comfort with the Nike Mercurial Vapor 15 FG. Engineered for optimal performance on firm ground."
  },
  {
    "id": "fb-fg-2",
    "name": "Nike Zoom Mercurial Superfly 9 Elite Boots",
    "price": "₹13999",
    "mrp": "₹16999",
    "discount": "17% OFF",
    "score": "4.9",
    "reviews": "600 Reviews",
    "image": "images/homepage/fg2.jpg",
    "category": "football-boots",
    "type": "FG",
    "description": "Explosive speed meets comfort with the Nike Mercurial Vapor 15 FG. Engineered for optimal performance on firm ground."
  },
  {
    "id": "fb-fg-3",
    "name": "Adidas Predator Elite Laceless Boots",
    "price": "₹13999",
    "mrp": "₹16999",
    "discount": "17% OFF",
    "score": "4.9",
    "reviews": "600 Reviews",
    "image": "images/homepage/fg3.avif",
    "category": "football-boots",
    "type": "FG",
    "description": "Explosive speed meets comfort with the Nike Mercurial Vapor 15 FG. Engineered for optimal performance on firm ground."
  },
  {
    "id": "fb-sg-1",
    "name": "PUMA Ultra Ultimates.1 Boots",
    "price": "₹12499",
    "mrp": "₹15000",
    "discount": "17% OFF",
    "score": "4.7",
    "reviews": "380 Reviews",
    "image": "images/homepage/sg1.jpg",
    "category": "football-boots",
    "type": "SG",
    "description": "Unleash precision on soft ground with the Adidas Predator Accuracy.1 SG. Enhanced grip and control for decisive play."
  },
  {
    "id": "fb-sg-2",
    "name": "Adidas Predator Accuracy.3",
    "price": "₹12499",
    "mrp": "₹15000",
    "discount": "17% OFF",
    "score": "4.7",
    "reviews": "380 Reviews",
    "image": "images/homepage/sg2.webp",
    "category": "football-boots",
    "type": "SG",
    "description": "Unleash precision on soft ground with the Adidas Predator Accuracy.1 SG. Enhanced grip and control for decisive play."
  },
  {
    "id": "fb-sg-3",
    "name": "Nike Tiempo Legend IV Pro",
    "price": "₹12499",
    "mrp": "₹15000",
    "discount": "17% OFF",
    "score": "4.7",
    "reviews": "380 Reviews",
    "image": "images/homepage/sg3.jpg",
    "category": "football-boots",
    "type": "SG",
    "description": "Unleash precision on soft ground with the Adidas Predator Accuracy.1 SG. Enhanced grip and control for decisive play."
  },
  {
    "id": "fb-tf-1",
    "name": "FUTURE 7 PLAY TT Football Boots",
    "price": "₹4599",
    "mrp": "₹5499",
    "discount": "16% OFF",
    "score": "4.5",
    "reviews": "420 Reviews",
    "image": "images/homepage/tf1.avif",
    "category": "football-boots",
    "type": "TF",
    "description": "Adaptable and agile, the PUMA Future Match TF provides excellent traction and comfort on turf surfaces."
  },
  {
    "id": "fb-tf-2",
    "name": "PUMA Future Match TF",
    "price": "₹4599",
    "mrp": "₹5499",
    "discount": "16% OFF",
    "score": "4.5",
    "reviews": "420 Reviews",
    "image": "images/homepage/tf2.webp",
    "category": "football-boots",
    "type": "TF",
    "description": "Adaptable and agile, the PUMA Future Match TF provides excellent traction and comfort on turf surfaces."
  },
  {
    "id": "fb-tf-3",
    "name": "Adidas X.3 Laceless Astro Turf Football Boots",
    "price": "₹4599",
    "mrp": "₹5499",
    "discount": "16% OFF",
    "score": "4.5",
    "reviews": "420 Reviews",
    "image": "images/homepage/tf3.avif",
    "category": "football-boots",
    "type": "TF",
    "description": "Adaptable and agile, the PUMA Future Match TF provides excellent traction and comfort on turf surfaces."
  },
  {
    "id": "ball-match-1",
    "name": "Mundial de Clubes FIFA Final League Ball",
    "price": "₹4999",
    "mrp": "₹5899",
    "discount": "15% OFF",
    "score": "4.9",
    "reviews": "200 Reviews",
    "image": "images/homepage/mb1.avif",
    "category": "balls",
    "type": "Match Ball",
    "description": "Experience superior aerodynamics and consistent flight with the Nike Flight Match Ball, designed for top-level play."
  },
  {
    "id": "ball-match-2",
    "name": "Nike Flight Match Ball",
    "price": "₹4999",
    "mrp": "₹5899",
    "discount": "15% OFF",
    "score": "4.9",
    "reviews": "200 Reviews",
    "image": "images/homepage/mb2.avif",
    "category": "balls",
    "type": "Match Ball",
    "description": "Experience superior aerodynamics and consistent flight with the Nike Flight Match Ball, designed for top-level play."
  },
  {
    "id": "ball-training-1",
    "name": "NIVIA Shining Star Stitchless Football Size 5",
    "price": "₹1299",
    "mrp": "₹1499",
    "discount": "13% OFF",
    "score": "4.6",
    "reviews": "300 Reviews",
    "image": "images/homepage/tb1.webp",
    "category": "balls",
    "type": "Training Ball",
    "description": "Durable and reliable, the PUMA Orbita Training Ball is perfect for daily practice, offering consistent performance."
  },
  {
    "id": "ball-futsal-1",
    "name": "Futsal 3 MS Football",
    "price": "₹1999",
    "mrp": "₹2299",
    "discount": "13% OFF",
    "score": "4.7",
    "reviews": "180 Reviews",
    "image": "images/homepage/fb1.avif",
    "category": "balls",
    "type": "Futsal Ball",
    "description": "Master indoor play with the Adidas Tango Futsal Ball. Designed for optimal control and reduced bounce on hard surfaces."
  },
  {
    "id": "ball-futsal-2",
    "name": "Futsal 3 MS Football Red",
    "price": "₹1999",
    "mrp": "₹2299",
    "discount": "13% OFF",
    "score": "4.7",
    "reviews": "180 Reviews",
    "image": "images/homepage/fb2.avif",
    "category": "balls",
    "type": "Futsal Ball",
    "description": "Master indoor play with the Adidas Tango Futsal Ball. Designed for optimal control and reduced bounce on hard surfaces."
  }, 
  {
    "id": "acc-socks-1",
    "name": "Nike Matchfit Socks",
    "price": "₹449",
    "mrp": "₹499",
    "discount": "10% OFF",
    "score": "4.6",
    "reviews": "600 Reviews",
    "image": "images/homepage/socks1.jpg",
    "category": "accessories",
    "type": "Socks",
    "description": "Experience comfort and grip with Adidas Traxion Crew Socks. Designed to prevent slipping inside your boots."
  },
  {
    "id": "acc-shinguard-1",
    "name": "G Form Shin Guard",
    "price": "₹899",
    "mrp": "₹999",
    "discount": "10% OFF",
    "score": "4.7",
    "reviews": "400 Reviews",
    "image": "images/homepage/shg1.avif",
    "category": "accessories",
    "type": "Shin Guards",
    "description": "Lightweight and durable, Nike J Guard Shin Guards offer reliable protection without restricting movement."
  },
  {
    "id": "acc-arm-1",
    "name": "Nike Football Pro Dri-FIT Sleeves",
    "price": "₹1199",
    "mrp": "₹1399",
    "discount": "14% OFF",
    "score": "4.5",
    "reviews": "250 Reviews",
    "image": "images/homepage/as1.webp",
    "category": "accessories",
    "type": "Arm Sleeves",
    "description": "Stay cool and protected with Under Armour HeatGear Arm Sleeves. Ideal for sun protection and muscle support."
  },
  {
    "id": "acc-arm-2",
    "name": "Adidas Arm Sleeves",
    "price": "₹1199",
    "mrp": "₹1399",
    "discount": "14% OFF",
    "score": "4.5",
    "reviews": "250 Reviews",
    "image": "images/homepage/as2.webp",
    "category": "accessories",
    "type": "Arm Sleeves",
    "description": "Stay cool and protected with Under Armour HeatGear Arm Sleeves. Ideal for sun protection and muscle support."
  },
  {
    "id": "acc-gloves-1",
    "name": "ADIDAS Freak 3.0 Gloves",
    "price": "₹2499",
    "mrp": "₹2999",
    "discount": "17% OFF",
    "score": "4.8",
    "reviews": "350 Reviews",
    "image": "images/homepage/gloves1.webp",
    "category": "accessories",
    "type": "Gloves",
    "description": "Command your box with PUMA One Grip Goalkeeper Gloves. Excellent grip and cushioning for confident saves."
  },
  {
    "id": "acc-gloves-2",
    "name": "Nike Vapor Jet 5.0 Gloves",
    "price": "₹2499",
    "mrp": "₹2999",
    "discount": "17% OFF",
    "score": "4.8",
    "reviews": "350 Reviews",
    "image": "images/homepage/gloves2.jpeg",
    "category": "accessories",
    "type": "Gloves",
    "description": "Command your box with PUMA One Grip Goalkeeper Gloves. Excellent grip and cushioning for confident saves."
  },
  {
    "id": "acc-headband-1",
    "name": "Nike Dri-FIT Headband",
    "price": "₹399",
    "mrp": "₹450",
    "discount": "11% OFF",
    "score": "4.3",
    "reviews": "180 Reviews",
    "image": "images/homepage/nike_headband.jpg",
    "category": "accessories",
    "type": "Headbands",
    "description": "Keep sweat out of your eyes with the Nike Dri-FIT Headband. Lightweight and absorbent for intense play."
  },
  {
    "id": "pe-goalpost-1",
    "name": "Harrod Folding Freestanding Steel Football Goalpost",
    "price": "₹3999",
    "mrp": "₹4500",
    "discount": "11% OFF",
    "score": "4.5",
    "reviews": "120 Reviews",
    "image": "images/homepage/goalpost.webp",
    "category": "playing-equipment",
    "type": "Mini Goalpost",
    "description": "Practice your shots anywhere with this foldable mini goalpost pair. Easy to set up and transport."
  },
  {
    "id": "pe-cones-1",
    "name": "Training Cones (Set of 10)",
    "price": "₹499",
    "mrp": "₹550",
    "discount": "9% OFF",
    "score": "4.3",
    "reviews": "80 Reviews",
    "image": "images/homepage/cones1.webp",
    "category": "playing-equipment",
    "type": "Cones",
    "description": "Enhance your drills with this set of 10 durable training cones. Essential for agility and dribbling exercises."
  },
  {
    "id": "pe-cones-2",
    "name": "Training Marker Cones",
    "price": "₹499",
    "mrp": "₹550",
    "discount": "9% OFF",
    "score": "4.3",
    "reviews": "80 Reviews",
    "image": "images/homepage/cones2.webp",
    "category": "playing-equipment",
    "type": "Cones",
    "description": "Enhance your drills with this set of 10 durable training cones. Essential for agility and dribbling exercises."
  },
  {
    "id": "shorts-match-1",
    "name": "Nike Football Shorts (Blue)",
    "price": "₹599",
    "mrp": "₹699",
    "discount": "14% OFF",
    "score": "4.5",
    "reviews": "300 Reviews",
    "image": "images/homepage/shorts1.avif",
    "category": "shorts",
    "type": "Match Shorts",
    "description": "Essential match day football shorts, designed for comfort and unrestricted movement during play."
  },
  {
    "id": "shorts-match-2",
    "name": "Adidas Football Shorts",
    "price": "₹599",
    "mrp": "₹699",
    "discount": "14% OFF",
    "score": "4.5",
    "reviews": "300 Reviews",
    "image": "images/homepage/shorts2.avif",
    "category": "shorts",
    "type": "Match Shorts",
    "description": "Essential match day football shorts, designed for comfort and unrestricted movement during play."
  },
  {
    "id": "shorts-match-3",
    "name": "Nike Men's Shorts",
    "price": "₹599",
    "mrp": "₹699",
    "discount": "14% OFF",
    "score": "4.5",
    "reviews": "300 Reviews",
    "image": "images/homepage/shorts3.avif",
    "category": "shorts",
    "type": "Match Shorts",
    "description": "Essential match day football shorts, designed for comfort and unrestricted movement during play."
  },
  {
    "id": "shorts-training-1",
    "name": "PUMA Training Football Shorts",
    "price": "₹649",
    "mrp": "₹749",
    "discount": "13% OFF",
    "score": "4.4",
    "reviews": "250 Reviews",
    "image": "images/homepage/trshorts1.avif",
    "category": "shorts",
    "type": "Training Shorts",
    "description": "Breathable and lightweight training shorts for optimal performance during your drills."
  },
  {
    "id": "shorts-training-2",
    "name": "Training Football Shorts (Grey)",
    "price": "₹649",
    "mrp": "₹749",
    "discount": "13% OFF",
    "score": "4.4",
    "reviews": "250 Reviews",
    "image": "images/homepage/trshorts2.avif",
    "category": "shorts",
    "type": "Training Shorts",
    "description": "Breathable and lightweight training shorts for optimal performance during your drills."
  }
];

    sessionStorage.setItem('allProducts', JSON.stringify(products));

    allOptionsButton.addEventListener('click', function() {
        myMenuBar.classList.add('open');
    });

    closeMenuBarButton.addEventListener('click', function() {
        myMenuBar.classList.remove('open');
        hasDropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    });

    hasDropdowns.forEach(dropdown => {
        const parentLink = dropdown.querySelector('a');

        parentLink.addEventListener('click', function(event) {
            if (parentLink.getAttribute('href') === '#') {
                event.preventDefault();
            }

            const wasActive = dropdown.classList.contains('active');

            hasDropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });

            if (!wasActive) {
                dropdown.classList.add('active');
            } else {
                dropdown.classList.remove('active');
            }
        });
    });

    document.addEventListener('click', function(event) {
        if (!myMenuBar.contains(event.target) && myMenuBar.classList.contains('open') && !allOptionsButton.contains(event.target)) {
            myMenuBar.classList.remove('open');
            hasDropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });

    if (searchButton && searchInput) {
        const performSearch = () => {
            const query = searchInput.value.toLowerCase().trim();
            if (query) {
                window.location.href = `productslist.html?search=${encodeURIComponent(query)}`;
            } else {
                alert('Please enter a search term.');
            }
        };

        searchButton.addEventListener('click', performSearch);

        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                performSearch();
            }
        });
    }

    function displayProducts(productsToDisplay) {
        const newArrivalsGrid = document.getElementById('new-kicks-grid');
        const topPicksGrid = document.getElementById('players-choice-grid');
        const salesGrid = document.getElementById('top-categories-grid');

        if (newArrivalsGrid) newArrivalsGrid.innerHTML = '';
        if (topPicksGrid) topPicksGrid.innerHTML = '';
        if (salesGrid) salesGrid.innerHTML = '';

        const newArrivals = productsToDisplay.filter(product => product.section === 'new-kicks').slice(0, 4);
        const topPicks = productsToDisplay.filter(product => product.section === 'players-choice').slice(0, 4);
        const sales = productsToDisplay.filter(product => product.section === 'top-categories').slice(0, 4);

        const createProductCard = (product) => {
            const productCard = document.createElement('div');
            productCard.classList.add('items');
            productCard.setAttribute('data-product-id', product.id);

            let priceHtml = '';
            if (product.section === 'top-categories' || product.mrp || product.discount) {
                priceHtml = `
                    <p class="cost-details-txt">${product.price}</p>
                    <p class="mrp">${product.mrp}</p>
                    <p class="discount">${product.discount}</p>
                `;
            } else {
                priceHtml = `<p class="cost-details-txt">${product.price}</p>`;
            }

            productCard.innerHTML = `
                <div class="img-area" style="background-image: url(${product.image});"></div>
                <div class="details-area">
                    <div class="item-name-area">
                        <p class="item-name-txt">${product.name}</p>
                    </div>
                    <div class="cost-details-area-sales">
                        ${priceHtml}
                    </div>
                    <div class="reviews-area">
                        <div class="score-area">
                            <p class="score-area-txt">${product.score}</p>
                        </div>
                        <div class="review-number-area">
                            <p class="review-number-txt">${product.reviews}</p>
                        </div>
                    </div>
                </div>
            `;

            productCard.addEventListener('click', function() {
                window.location.href = `productpage.html?id=${product.id}`;
            });
            return productCard;
        };

        if (newArrivalsGrid) {
            newArrivals.forEach(product => {
                newArrivalsGrid.appendChild(createProductCard(product));
            });
        }
        if (topPicksGrid) {
            topPicks.forEach(product => {
                topPicksGrid.appendChild(createProductCard(product));
            });
        }
        if (salesGrid) {
            sales.forEach(product => {
                salesGrid.appendChild(createProductCard(product));
            });
        }
    }

    displayProducts(products);
});