const products = [
    {
        id: 1,
        title: "Smartphone Samsung Galaxy A54",
        price: 1899.99,
        discount: 15,
        image: "https://s.zst.com.br/cms-assets/2024/03/review-a54-1-.webp"
    },
    {
        id: 2,
        title: "Notebook Lenovo IdeaPad",
        price: 2999.90,
        discount: 20,
        image: "https://i.zst.com.br/thumbs/12/2b/18/1681129137.jpg"
    },
    {
        id: 3,
        title: "Smart TV LG 50 4K",
        price: 2299.00,
        discount: 10,
        image: "https://i.zst.com.br/thumbs/12/3f/38/-1118332453.jpg"
    },
    {
        id: 4,
        title: "Tênis Nike Air Max",
        price: 399.99,
        discount: 25,
        image: "https://authenticfeet.vtexassets.com/arquivos/ids/492910-800-800?v=638697166709230000&width=800&height=800&aspect=true"
    },
    {
        id: 5,
        title: "Fone JBL Bluetooth",
        price: 199.90,
        discount: 30,
        image: "https://m.media-amazon.com/images/I/51olNZRjn+L.jpg"
    },
    {
        id: 6,
        title: "Cadeira Gamer ThunderX3",
        price: 899.00,
        discount: 18,
        image: "https://static.mundomax.com.br/produtos/82876/550/1.webp"
    },
    {
        id: 7,
        title: "Console PlayStation 5",
        price: 3999.99,
        discount: 5,
        image: "https://i.zst.com.br/thumbs/12/6/32/1246002482.jpg"
    },
    {
        id: 8,
        title: "Apple Watch Series 8",
        price: 2899.00,
        discount: 12,
        image: "https://i.zst.com.br/thumbs/12/39/33/-1313991080.jpg"
    },
    {
        id: 9,
        title: "Tablet Samsung Galaxy Tab",
        price: 2199.90,
        discount: 15,
        image: "https://i.zst.com.br/thumbs/12/22/3c/-23606613.jpg"
    },
    {
        id: 10,
        title: "Câmera Canon EOS Rebel",
        price: 2699.00,
        discount: 8,
        image: "https://mirandacomputacao.jetassets.com.br/produto/49592-principal.png"
    },
    {
        id: 11,
        title: "Mouse Gamer Logitech",
        price: 249.90,
        discount: 20,
        image: "https://i.zst.com.br/thumbs/12/19/16/75567386.jpg"
    },
    {
        id: 12,
        title: "Teclado Mecânico RGB",
        price: 449.90,
        discount: 22,
        image: "https://images.tcdn.com.br/img/img_prod/740836/teclado_mecanico_gamer_redragon_fizz_rgb_switch_blue_abnt_2_preto_k617_rgb_b_12155_2_40460b6c0a41bbac728d5a1175e9ddb5.jpg"
    }
];

function createCards(product){
    return`
    <div class="product-card">
    <img src="${product.image}" alt="${product.title}" class="product-image">
    <h3 class="product-title">${product.title}<br><br></h3>
    <div class="product-price">${formatPrice(product.price)}</div>
    <div class="product-discount">${product.discount}% OFF</div>
    </div>
    `
}

function renderCards(products){
    const grid = document.querySelector('#productsGrid')
    
    grid.innerHTML = products.map(createCards).join('')
}

function formatPrice(price){
    return price.toLocaleString('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
}

function searchProduct(){
    const searchInput = document.getElementById('searchInput').value.toLowerCase()
    const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchInput))

    renderCards(filteredProducts)
}

document.addEventListener('DOMContentLoaded', () =>{
    renderCards(products)

    document.getElementById('searchBtn').addEventListener('click', searchProduct)
})