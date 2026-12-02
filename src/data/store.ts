// Editá acá los datos del local y el catálogo.
import dentalifeImage from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\purina-dentalife-perro-mediano.png.webp";
import dogproSeniorImage from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\155676-1200-auto-removebg-preview.png";
import dogproImage from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\155673-1200-auto-removebg-preview.png";
import dogpro90Image from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\155679-1200-auto-removebg-preview.png";
import catproCarneImage from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\catpro_carne-removebg-preview.png";
import catproPescadoImage from "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\cat_pro_pes-removebg-preview.png";

export const STORE = {
  name: "MD Petshop",
  whatsapp: "543476302602", // formato internacional sin +
  email: "mdpetshop.ep@gmail.com",
  address: "Av. San Martín 565, San Lorenzo, Santa Fe",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+San+Mart%C3%ADn+565,+San+Lorenzo,+Santa+Fe",
  logo: "https://d22fxaf9t8d39k.cloudfront.net/bb0c725a1c186ab7ba465e018e494b8c52a16678660d7bfaa1530b2aea3a7e11487685.png",
  sourceUrl: "https://mdpetshop.empretienda.com.ar/",
  hours: [
    { d: "Lunes a viernes", h: "8:30 a 12:30 y 16:30 a 20:00" },
    { d: "Sábados", h: "9:00 a 13:00" },
  ],
  deliveryMinimum: 15000,
  deliveryAreas: [
    "Granadero Baigorria", "Capitán Bermúdez", "Fray Luis Beltrán", "San Lorenzo", "Ricardone",
    "Puerto General San Martín", "Timbúes", "Aldao", "Andino", "Luis Palacios", "Ibarlucea",
  ],
};

export const waLink = (msg: string) =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;

export type Pet = "Perros" | "Gatos" | "Ambos";
export type Category = "Alimento seco" | "Alimento húmedo" | "Golosinas" | "Higiene";
export type Size = "Hasta 1 kg" | "10 a 15 kg" | "20 kg o más" | "A consultar" | "Único";

export interface Product {
  id: string;
  name: string;
  pet: Pet;
  category: Category;
  size: Size;
  format: string;
  variant: string;
  image: string;
  spec: string;
  description: string;
  price: number;
  previousPrice?: number;
  stock: "ok" | "out";
  featured?: boolean;
  keywords: string;
  sourceUrl: string;
  options?: string[];
  presentations?: Presentation[];
}

export type Presentation = { label: string; price: number; image?: string };

export const PRODUCTS: Product[] = [
  {
    id: "agility-urinario", name: "Agility Urinario", pet: "Gatos", category: "Alimento seco", size: "10 a 15 kg",
    format: "10+1 kg", variant: "Cuidado urinario", price: 83500, stock: "ok", featured: true,
    image: "https://d22fxaf9t8d39k.cloudfront.net/ef8b00a82ca3ea02303412e2b7fe591f4a04d2d4d5205cee01b009073fc2f08e487685.webp",
    spec: "Alimento balanceado para gatos adultos",
    description: "Fórmula con tecnología Active Health que ayuda a controlar el pH urinario, reducir la formación de cálculos y mantener la salud del tracto urinario inferior.",
    keywords: "agility gato adulto urinario active health", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-seco/agility-urinario",
  },
  {
    id: "old-prince-equilibrium-urinario", name: "Old Prince Equilibrium Urinario", pet: "Gatos", category: "Alimento seco", size: "A consultar",
    format: "Presentación a consultar", variant: "Pollo y arroz", price: 90000, stock: "out",
    image: "https://d22fxaf9t8d39k.cloudfront.net/f2513a70859d11311211cb00209b9c7202b1c0b005d583504c85c34837132624487685.png",
    spec: "Alimento balanceado para gatos adultos",
    description: "Alimento Old Prince Equilibrium Urinario para gatos adultos, sabor pollo y arroz.",
    keywords: "old prince equilibrium gato adulto urinario pollo arroz", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-seco/old-prince-equilibrium-urinario",
  },
  {
    id: "old-prince-premium-cachorros", name: "Old Prince Premium Cachorros", pet: "Perros", category: "Alimento seco", size: "10 a 15 kg",
    format: "15 kg", variant: "Pollo y carne", price: 55500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/c9e3aeb3057a71f723bfd964b502241859e50a4724ead7233f0fd457420f9ed4487685.png",
    spec: "Alimento balanceado para perros cachorros",
    description: "Alimento Old Prince Premium para perros cachorros, sabor pollo y carne.",
    keywords: "old prince premium perro cachorro pollo carne", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/old-prince-premium-cachorros",
  },
  {
    id: "old-prince-premium-adultos-cordero", name: "Old Prince Premium Adultos Cordero", pet: "Perros", category: "Alimento seco", size: "A consultar",
    format: "Presentación a consultar", variant: "Cordero", price: 75500, stock: "out",
    image: "https://d22fxaf9t8d39k.cloudfront.net/762462310cbddca96c652c8f47df0ebbc0cf1bece37e61ad121a820346cf10b1487685.png",
    spec: "Alimento balanceado para perros adultos",
    description: "Alimento Old Prince Premium para perros adultos, sabor cordero.",
    keywords: "old prince premium perro adulto cordero", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/old-prince-premium-adultos-cordero",
  },
  {
    id: "old-prince-premium-adultos", name: "Old Prince Premium Adultos", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20 kg", variant: "Pollo y carne", price: 65500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/4417b73e06d7839777fe975db83ebdf94a3efa3240bd768b449d2117beec3017487685.png",
    spec: "Alimento balanceado para perros adultos",
    description: "Alimento Old Prince Premium para perros adultos, sabor pollo y carne.",
    keywords: "old prince premium perro adulto pollo carne", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/old-prince-premium-adultos",
  },
  {
    id: "old-prince-equilibrium-adultos", name: "Old Prince Equilibrium Adultos Medianos y Grandes", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20 kg", variant: "Pollo y arroz", price: 78900, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/32e003a961f57a5e5ecabc8e583c5badee3c62777a7d34b82b9922df749bafa0487685.jpg",
    spec: "Para perros adultos de razas medianas y grandes",
    description: "Alimento balanceado Old Prince Equilibrium para perros adultos de razas medianas y grandes, sabor pollo y arroz.",
    keywords: "old prince equilibrium perro adulto mediano grande pollo arroz", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/old-prince-equilibrium-adultos-medianos-y-grandes",
  },
  {
    id: "pro-plan-esterilizados", name: "Pro Plan Esterilizados", pet: "Gatos", category: "Alimento seco", size: "Hasta 1 kg",
    format: "1 kg", variant: "Gatos adultos castrados o esterilizados", price: 23500, previousPrice: 26800, stock: "ok", featured: true,
    image: "https://d22fxaf9t8d39k.cloudfront.net/00bf83970468d6b5d9606b8e09112c0d898ecb625fdda0cef114fe712d7d8bee487685.png",
    spec: "Control de peso y tecnología OptiRenal®",
    description: "Alimento completo y balanceado con menos calorías para gatos adultos castrados o esterilizados. Su tecnología OptiRenal® ayuda a proteger la función renal.",
    keywords: "pro plan gato adulto castrado esterilizado peso renal optirenal", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-seco/pro-plan-esterilizados",
  },
  {
    id: "excellent-adultos", name: "Excellent Adultos Medianos y Grandes", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20+2 kg", variant: "Smart Nutrition by Purina®", price: 100500, previousPrice: 107900, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/d9e94b1d0e34713cdb8e2ffec96c12f10bc607dfbd1e8b73e6a737cd4c1926f0487685.jpg",
    spec: "Proteínas de alta calidad y prebiótico natural",
    description: "Nutrición para perros adultos con prebiótico natural para la salud digestiva, ácidos grasos Omega 3 y 6, y nutrientes que contribuyen con la salud articular, piel y pelaje.",
    keywords: "excellent purina perro adulto mediano grande smart nutrition", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/excellent-adultos-medianos-y-grandes",
  },
  {
    id: "excellent-mantenimiento", name: "Excellent Adultos Mantenimiento", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20 kg", variant: "Smart Nutrition by Purina®", price: 76700, previousPrice: 82300, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/9ba7005a7ca549a8e5cf2d858eec2cb348c5f2966efa15862fdc701a331420bc487685.webp",
    spec: "Balance nutricional para una condición corporal saludable",
    description: "Fórmula para perros adultos con proteínas de alta calidad, ácidos grasos Omega 6 y 3, contenido energético adecuado e ingredientes de alta digestibilidad.",
    keywords: "excellent purina perro adulto mantenimiento smart nutrition", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/excellent-adultos-mantenimiento",
  },
  {
    id: "dog-chow-pequenos", name: "Dog Chow Triple Proteína Adultos Minis y Pequeños", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20+4 kg", variant: "Carne, pollo y pescado", price: 73900, previousPrice: 76200, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/6a1ae6f006bda4e41eb9b62fc6c9707e33d97356a58af3c21ae2041a28227aba487685.jpg",
    spec: "Para perros adultos de razas minis y pequeñas",
    description: "Alimento completo y balanceado para perros adultos de 1 a 7 años, con triple proteína, prebiótico natural y la combinación EXTRAlife® de antioxidantes, vitaminas y minerales.",
    keywords: "dog chow purina perro adulto mini pequeño triple proteina extralife", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/dog-chow-triple-proteina-adultos-minis-y-pequenos",
  },
  {
    id: "dog-chow-grandes", name: "Dog Chow Triple Proteína Adultos Medianos y Grandes", pet: "Perros", category: "Alimento seco", size: "20 kg o más",
    format: "20 kg", variant: "Carne, pollo y pescado", price: 69900, previousPrice: 72200, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/2d6987ec35f7687478df4a27ff9d7a3aa6fab2c2c09dd0a93aaa42d1a3e640bd487685.jpg",
    spec: "Para perros adultos de razas medianas y grandes",
    description: "Alimento completo y balanceado para perros adultos de 1 a 7 años, con triple proteína, prebiótico natural y la combinación EXTRAlife® de antioxidantes, vitaminas y minerales.",
    keywords: "dog chow purina perro adulto mediano grande triple proteina extralife", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/dog-chow-triple-proteina-adultos-medianos-y-grandes",
  },
  {
    id: "perfume", name: "Perfume Para Perros y Gatos", pet: "Ambos", category: "Higiene", size: "Único",
    format: "Fragancia a elección", variant: "París, Moscú, Milano o New York", options: ["París", "Moscú", "Milano", "New York"],
    price: 18500, previousPrice: 21500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/30fdb8d68aadeddb31838306928c86e7f21dd47c0fc5c49a57edeeec68cee397487685.webp",
    spec: "Royal Puppies® · Aprobado por SENASA",
    description: "Perfume para después del baño o cepillado. También puede utilizarse para perfumar cuchas e indumentaria. Disponible en fragancias París, Moscú, Milano y New York.",
    keywords: "perfume royal puppies perro gato higiene paris moscu milano new york", sourceUrl: "https://mdpetshop.empretienda.com.ar/varios/higiene/perfume-para-perros-y-gatos",
  },
  {
    id: "piedras-mi-gato", name: "Piedras Sanitarias Mi Gato", pet: "Gatos", category: "Higiene", size: "A consultar",
    format: "4 kg", variant: "Piedras sanitarias", price: 3900, stock: "ok", options: ["4 kg"],
    image: "https://d22fxaf9t8d39k.cloudfront.net/4c7abf88f64a3942cbce852438c595ced00c20de6e2cbe916f1cbe341eac7241487685.png",
    spec: "Bolsa de piedras sanitarias para gatos",
    description: "Bolsa de piedras sanitarias para gatos. Presentación de 4 kg.",
    keywords: "piedras sanitarias mi gato arena higiene", sourceUrl: "https://mdpetshop.empretienda.com.ar/varios/higiene/arena-aglutinante/piedras-sanitarias-mi-gato",
  },
  {
    id: "piedras-absorsol-baby", name: "Piedras Sanitarias Absorsol Baby", pet: "Gatos", category: "Higiene", size: "A consultar",
    format: "2 kg o 4 kg", variant: "Para gatitos bebé", price: 4600, previousPrice: 5200, stock: "ok", options: ["2 kg", "4 kg"],
    image: "https://d22fxaf9t8d39k.cloudfront.net/139112d4d389cf868df52aa9bb1f4ce7d0be1888a26b347bf60ecd510c54457d487685.png",
    spec: "Bolsa de piedras sanitarias para gatitos bebé",
    description: "Bolsa de piedras sanitarias para gatitos bebé. Presentaciones de 2 kg y 4 kg.",
    keywords: "piedras sanitarias absorsol baby gatito cachorro arena higiene", sourceUrl: "https://mdpetshop.empretienda.com.ar/varios/higiene/arena-aglutinante/piedras-sanitarias-absorsol-baby",
  },
  {
    id: "tidy-cat-bidon", name: "Bidón de Arena Aglutinante Tidy Cat", pet: "Gatos", category: "Higiene", size: "Único",
    format: "2,72 kg", variant: "Arena aglutinante", price: 6500, previousPrice: 15000, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/5bfd83470284697fd5e8f8db50cf378a5270ef4788c6a8f059fe8bb431f6f8d6487685.png",
    spec: "Bidón reutilizable · Contenido neto 2,72 kg",
    description: "Bidón de arena aglutinante para gatos reutilizable. Contenido neto: 2,72 kg.",
    keywords: "tidy cat arena aglutinante bidon gato higiene purina", sourceUrl: "https://mdpetshop.empretienda.com.ar/varios/higiene/arena-aglutinante/bidon-de-arena-aglutinante-tidy-cat",
  },
  {
    id: "pouch-vitalcan-complete-gato", name: "Pouch Vitalcan Complete Gato", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 1300, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/39cc4a1964ee2bc668757c89a312fcc7a574b8aa7e14efa77d9b9771e6bc2343487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Trocitos en salsa, completo y balanceado para gatos adultos de todas las razas. Alto aporte de proteína animal, piel saludable y pelaje brillante.",
    keywords: "vitalcan complete pollo adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-vitalcan-complete-gato",
  },
  {
    id: "pouch-felix-sabor-pavo", name: "Pouch Felix Sabor Pavo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pavo", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/f4720e1b461270573a47550599fedacebf01af5c579ec50bac459781ee3f0368487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de pavo en salsa.",
    keywords: "felix purina pavo adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-pavo",
  },
  {
    id: "pouch-felix-sabor-carne", name: "Pouch Felix Sabor Carne", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Carne", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/19e19d4c2252318aa2b0e9cdc3f1b66214cedfaa60087c85739f814a938baebb487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de carne en salsa.",
    keywords: "felix purina carne adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-carne",
  },
  {
    id: "pouch-felix-megamix-gatitos", name: "Pouch Felix Megamix Gatitos", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo, hígado, salmón, sardina y atún", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/0001a92faa51b61fcd4d8c84df4e85504e6c12239553667af3755f6b96ea181e487685.webp",
    spec: "Alimento húmedo para gatitos",
    description: "Filetes jugosos en salsa cremosa, 100% completo y balanceado, con 80% de humedad para ayudar a la hidratación de tu gatito.",
    keywords: "felix purina megamix gatito cachorro pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-megamix-gatitos",
  },
  {
    id: "pouch-felix-megamix", name: "Pouch Felix Megamix", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo, hígado, salmón, sardina y atún", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/901c256293f0569516bf8de4ac7197b125028b9fc66439484129682da4117679487685.webp",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento completo y balanceado con jugosos filetes en salsa cremosa y 80% de humedad. Combina pollo, hígado, salmón, sardina y atún.",
    keywords: "felix purina megamix adulto pollo higado salmon sardina atun pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-megamix",
  },
  {
    id: "pouch-felix-sabor-pollo", name: "Pouch Felix Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/ef109542f98269d828634d1129dc4d7157a31313610483348b467a4e081cd310487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de pollo en salsa.",
    keywords: "felix purina pollo adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-pollo",
  },
  {
    id: "pouch-felix-sabor-pescado-blanco", name: "Pouch Felix Sabor Pescado Blanco", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pescado blanco", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/bc6ad82fec3a98505e8f147aaed21d3cb9ab8e0c239ae61baf0bfb4b92c33583487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de pescado blanco en salsa.",
    keywords: "felix purina pescado blanco adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-pescado-blanco",
  },
  {
    id: "pouch-felix-sabor-salmon", name: "Pouch Felix Sabor Salmón", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Salmón", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/e0b3fec2d424710994b16758ccb2920581d53875bc0a72f6fd3a38e6a9601f18487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de salmón en salsa.",
    keywords: "felix purina salmon adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-salmon",
  },
  {
    id: "pouch-felix-sabor-atun", name: "Pouch Felix Sabor Atún", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Atún", price: 1400, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/1cb5e591bb117ee50cdcf8dde0b51592a5aa296aa5cc9a8deaf9eaef3f769d6e487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con trocitos de atún en salsa.",
    keywords: "felix purina atun adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-felix-sabor-atun",
  },
  {
    id: "pouch-fancy-feast-supremo-sabor-bacalao", name: "Pouch Fancy Feast Supremo Sabor Bacalao", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 75 g", variant: "Bacalao con tomate y papas", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/369d6aad1e83d4fc4b9cbbbb846524af62926e52a2279b5e23da43b01b050938487685.png",
    spec: "Alimento húmedo para gatos adultos de todas las razas",
    description: "Receta completa y balanceada con bacalao, tomate y papas. Sin colorantes ni conservantes artificiales, contribuye a la hidratación.",
    keywords: "fancy feast purina supremo bacalao tomate papas adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-fancy-feast-supremo-sabor-bacalao",
  },
  {
    id: "pouch-cat-chow-gatitos-sabor-pollo", name: "Pouch Cat Chow Gatitos Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/f9dc2a182dd8a475995e7cfdb6275c3cf733fd3e4702c3f60ee306de8bc1c978487685.png",
    spec: "Para gatitos de 1 a 12 meses",
    description: "Alimento húmedo completo y balanceado para gatos en crecimiento de 1 a 12 meses de todas las razas.",
    keywords: "cat chow purina defense hydro gatito cachorro pollo pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-cat-chow-gatitos-sabor-pollo",
  },
  {
    id: "pouch-cat-chow-esterilizados-sabor-pescado", name: "Pouch Cat Chow Esterilizados Sabor Pescado", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pescado", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/041e78f41bea242c0763a394e9bcebe77c6f0993d055cd50f78d3327ce7c8cf3487685.png",
    spec: "Para gatos esterilizados desde los 6 meses",
    description: "Alimento húmedo completo y balanceado para gatos esterilizados a partir de los 6 meses de todas las razas.",
    keywords: "cat chow purina defense hydro esterilizado castrado pescado adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-cat-chow-esterilizados-sabor-pescado",
  },
  {
    id: "pouch-cat-chow-sabor-pollo", name: "Pouch Cat Chow Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/d2a4cfd6508c1ff251d136bb0cc64088db93defe0b2bb116168d89189649913f487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con Defense Hydro® para gatos adultos de todas las razas.",
    keywords: "cat chow purina defense hydro pollo adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-cat-chow-sabor-pollo",
  },
  {
    id: "pouch-cat-chow-sabor-pescado", name: "Pouch Cat Chow Sabor Pescado", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pescado", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/e24a47818b17a261eb3ce627b7a7de550556ce2f8e737113b5d74a7017a16b67487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado con Defense Hydro® para gatos adultos de todas las razas.",
    keywords: "cat chow purina defense hydro pescado adulto pouch humedo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-cat-chow-sabor-pescado",
  },
  {
    id: "pouch-dog-chow-alta-proteina", name: "Pouch Dog Chow Alta Proteína Sabor Carne, Pollo y Cerdo", pet: "Perros", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Carne, pollo y cerdo", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/c01351e19d2606df4f4beea29c1a21f6824c0f695cde6f4bb3247ae75a75a06e487685.png",
    spec: "Para perros adultos de todos los tamaños",
    description: "Alimento húmedo completo y balanceado con carne, cerdo y pollo, en textura Maxi-Filetes.",
    keywords: "dog chow purina alta proteina carne pollo cerdo adulto pouch humedo perro", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-humedo/pouch-dog-chow-alta-proteina-sabor-carne-pollo-y-cerdo",
  },
  {
    id: "pouch-dog-chow-nutricion-reforzada-cordero", name: "Pouch Dog Chow Nutrición Reforzada Sabor Cordero con Arroz", pet: "Perros", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Cordero en filetes con arroz", price: 1500, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/bc2096434f09e2f7d8e218d5f23f033a3a4401aa4fb6ef7639c6c38698666035487685.png",
    spec: "Para perros adultos de todos los tamaños",
    description: "Alimento húmedo completo y balanceado con cordero y arroz, en filetes.",
    keywords: "dog chow purina nutricion reforzada cordero arroz adulto pouch humedo perro", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-humedo/pouch-dog-chow-nutricion-reforzada-sabor-cordero-en-filetes-con-arroz",
  },
  {
    id: "bocaditos-golomiau-pollo", name: "Bocaditos GoloMiau Sabor Pollo", pet: "Gatos", category: "Golosinas", size: "Único",
    format: "Bocaditos 45 g", variant: "Pollo", price: 1800, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/727cf2793dc76388bcf205ed8ad51bc5e6f504021ed3b61fb14c04e6d57c18c7487685.png",
    spec: "Snack para gatos",
    description: "Bocaditos tiernos sabor pollo con taurina. Favorecen la digestión y fortalecen los músculos. Certificados por SENASA.",
    keywords: "golomiau golosina snack premio bocaditos pollo gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/golosinas/bocaditos-golomiau-sabor-pollo",
  },
  {
    id: "bocaditos-golocan-chocolate", name: "Bocaditos GoloCan Sabor Chocolate", pet: "Perros", category: "Golosinas", size: "Único",
    format: "Bocaditos 100 g", variant: "Chocolate", price: 2100, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/19c5473155132841a7a258217f444a9097f12b5f756cedda8c78a8b6f9fcc8a8487685.png",
    spec: "Snack blando para perros de todas las edades",
    description: "Snacks blandos y semihúmedos, fáciles de masticar. Ideales como premio o recompensa diaria.",
    keywords: "golocan golosina snack premio bocaditos chocolate perro", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/golosinas/bocaditos-golocan-sabor-chocolate",
  }, {
    id: "pouch-pro-plan-pollo-en-salsa", name: "Pouch Pro Plan Sabor Pollo en Salsa", pet: "Perros", category: "Alimento húmedo", size: "Único",
    format: "Pouch 100 g", variant: "Pollo en salsa", price: 2800, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/d4f0ceb88f70af6346ea03d35489c373a269cf5d173a8ef69c9ada18b6d83894487685.png",
    spec: "Para perros adultos de todas las razas",
    description: "Alimento húmedo completo y balanceado para perros adultos de todas las razas, con una mezcla de ingredientes que refuerzan los 3 sistemas naturales de protección.",
    keywords: "pro plan purina pouch humedo pollo salsa perro adulto", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-humedo/pouch-pro-plan-sabor-pollo-en-salsa",
  },
  {
    id: "pouch-pro-plan-sabor-pollo", name: "Pouch Pro Plan Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 2900, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/ec3073f6c44c2bb2ec79b362006845a24638e85572455d1588db0e3951c743d6487685.png",
    spec: "Alimento húmedo para gatos adultos",
    description: "Alimento húmedo completo y balanceado para gatos adultos de todas las razas, con trozos en salsa y beneficios nutricionales únicos para cada necesidad.",
    keywords: "pro plan purina pouch humedo pollo gato adulto", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-pro-plan-sabor-pollo",
  },
  {
    id: "pouch-pro-plan-esterilizados-sabor-pollo", name: "Pouch Pro Plan Esterilizados Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 2900, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/4561d2d3cf904222beefca0ccf80048ee1d5688d39d6a5c5f863c1234f140221487685.png",
    spec: "Para gatos adultos castrados o esterilizados",
    description: "Alimento húmedo completo y balanceado para gatos adultos castrados o esterilizados, con trozos en salsa.",
    keywords: "pro plan purina pouch humedo pollo esterilizado castrado gato adulto", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-pro-plan-esterilizados-sabor-pollo",
  },
  {
    id: "pouch-pro-plan-gatitos-sabor-pollo", name: "Pouch Pro Plan Gatitos Sabor Pollo", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Pouch 85 g", variant: "Pollo", price: 2900, stock: "ok",
    image: "https://d22fxaf9t8d39k.cloudfront.net/d4492c564ce9281165ad2536a655637ef3134409400fb2100faf6652aaf81184487685.png",
    spec: "Para gatos hasta 12 meses de edad",
    description: "Alimento húmedo completo y balanceado para gatos hasta 12 meses de edad, con trozos en salsa.",
    keywords: "pro plan purina pouch humedo pollo gatitos cachorro gato", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/pouch-pro-plan-gatitos-sabor-pollo",
  },
  {
    id: "purina-dentalife-perro-mediano", name: "Purina Dentalife Perro Mediano", pet: "Perros", category: "Golosinas", size: "Único",
    format: "Snack dental 119 g", variant: "Perros medianos", price: 4200, stock: "ok",
    image: "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\purina-dentalife-perro-mediano.png.webp",
    spec: "Cuidado oral diario para perros medianos",
    description: "Snack dental de uso diario con una textura porosa que estimula la masticación, incluso con los dientes en áreas difíciles de alcanzar.",
    keywords: "purina dentalife dental snack golosina perro mediano cuidado oral", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/golosinas/purina-dentalife-perro-mediano",
  },
  {
    id: "lata-dogpro-senior-sabor-carne", name: "Lata DogPro Senior Sabor Carne", pet: "Perros", category: "Alimento húmedo", size: "Único",
    format: "Lata 340 g", variant: "Carne", price: 5200, stock: "ok",
    image: "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\155676-1200-auto-removebg-preview.png",
    spec: "Para perros mayores de 7 años",
    description: "Alimento húmedo completo Premium para perros mayores de 7 años, con vitaminas, minerales y proteínas de alto valor biológico. Contiene glucosamina que contribuye a la salud articular y aceite de coco para la flora intestinal.",
    keywords: "dogpro senior carne perro mayor lata humedo", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-humedo/lata-dogpro-senior-sabor-carne",
  },
  {
    id: "lata-dogpro-sabor-carne", name: "Lata DogPro Sabor Carne", pet: "Perros", category: "Alimento húmedo", size: "Único",
    format: "Lata 90 g o 340 g", variant: "Carne", price: 5200, stock: "ok", options: ["90 g", "340 g"],
    image: "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\155673-1200-auto-removebg-preview.png",
    presentations: [
      { label: "Lata 90 g", price: 2000, image: dogpro90Image.url },
      { label: "Lata 340 g", price: 5200, image: dogproImage.url },
    ],
    spec: "Alimento húmedo para perros adultos",
    description: "Alimento completo para perros adultos, elaborado con ingredientes de alta calidad e inspirado en recetas caseras. Su alto contenido de proteínas y grasas aporta palatabilidad y contribuye a la hidratación. Disponible en latas de 90 g ($ 1.900) y 340 g ($ 5.200).",
    keywords: "dogpro adulto carne perro lata humedo", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-humedo/lata-dogpro-sabor-carne",
  },
  {
    id: "lata-catpro-sabor-carne", name: "Lata CatPro Sabor Carne", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Lata 340 g", variant: "Carne", price: 5200, stock: "ok",
    image: "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\catpro_carne-removebg-preview.png",
    spec: "Para gatos adultos desde los 12 meses",
    description: "Alimento húmedo completo Premium, cocido al vapor, con una mezcla equilibrada de macronutrientes, micronutrientes y aditivos de alta calidad para gatos adultos desde los 12 meses.",
    keywords: "catpro adulto carne gato lata humedo", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/lata-catpro-sabor-carne",
  },
  {
    id: "lata-catpro-sabor-pescado", name: "Lata CatPro Sabor Pescado", pet: "Gatos", category: "Alimento húmedo", size: "Único",
    format: "Lata 340 g", variant: "Pescado", price: 5200, stock: "ok",
    image: "/C:\Users\valmi\OneDrive\Documentos\GitHub\md-petshop\public\productos\cat_pro_pes-removebg-preview.png",
    spec: "Para gatos adultos desde los 12 meses",
    description: "Alimento húmedo completo Premium sabor pescado, cocido al vapor, con una mezcla equilibrada de nutrientes de alta calidad para gatos adultos desde los 12 meses.",
    keywords: "catpro adulto pescado gato lata humedo", sourceUrl: "https://mdpetshop.empretienda.com.ar/gatos/alimento-humedo/lata-catpro-sabor-pescado",
  },
  {
    id: "dr-cossia-greenline", name: "Dr. Cossia Greenline", pet: "Perros", category: "Alimento seco", size: "A consultar",
    format: "3 kg o 17 kg", variant: "Pollo y arroz", price: 20900, stock: "ok", options: ["Mordida pequeña", "Mordida grande"],
    image: "https://d22fxaf9t8d39k.cloudfront.net/58c5ee9b1d0856c0f7786fc64a4dc1a52ba2f1618debcab961935cbf11ad3201487685.png",
    presentations: [
      { label: "Bolsa 3 kg", price: 20900 },
      { label: "Bolsa 17 kg", price: 76900 },
    ],
    spec: "Alimento balanceado para perros adultos",
    description: "Fórmula avanzada sabor pollo y arroz, con grasas refinadas de origen vegetal y algarrobo, yucca, tomillo, caléndula, alga marina, romero, té verde, arándanos y achicoria. Proteínas mín. 32%. Disponible en 3 kg ($ 20.900) y 17 kg ($ 76.900), con mordida pequeña o grande.",
    keywords: "dr cossia greenline perro adulto pollo arroz mordida pequeña grande", sourceUrl: "https://mdpetshop.empretienda.com.ar/perros/alimento-seco/dr-cossia-greenline",
  },
];
export const fmt = (n: number) => "$ " + n.toLocaleString("es-AR");
export const discount = (p: Product) => p.previousPrice ? Math.floor((1 - p.price / p.previousPrice) * 100) : 0;
export const productMsg = (p: Product) => {
  const detalle = p.presentations
    ? `${p.variant}: ${p.presentations.map((s) => `${s.label} a ${fmt(s.price)}`).join(" o ")}`
    : `${p.variant}, ${p.format} a ${fmt(p.price)}`;
  return `¡Hola ${STORE.name}! 👋 Me interesa *${p.name}* (${detalle}).${p.stock === "out" ? " Vi que figura sin stock. ¿Cuándo vuelve a estar disponible?" : " ¿Está disponible?"}`;
};
