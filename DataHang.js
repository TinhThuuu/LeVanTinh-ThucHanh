const products = [
    {id:1,
    name:'Iphone 17 Pro Max 256GB | Chính hãng',
    price:37990000,img:'img/iphone-17-pro-max_256.webp',
    desc:'Trả ',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:2,
    name:'Iphone Air 256GB | Chính hãng',
    price:31990000,img:'img/iphone_air256.webp',
    desc:'Trả ',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:3,
    name:'Iphone 17 256GB | Chính hãng',
    price:24990000,img:'img/iphone_17_256.webp',
    desc:'24h.',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:4,
    name:'Samsung Galaxy S25 Ultra 12GB 256GB',
    price:27380000,
    img:'imG/samsung-galaxy-z-fold-7-xanh256.webp',
    desc:'and',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:5,
    name:'Iphone 16 128GB | Chính hãng VN/A',
    price:24990000,img:'img/iphone-16-128.webp',
    desc:'nhỏ.',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:6,
    name:'Iphone 15 Pro MAX 256GB | Chính hãng VN/A',
    price:21990000,img:'img/iphone-15-pro-max_256.webp',
    desc:'Trả góp 0% lãi suất, giao hàng toàn quốc.',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'},
    {id:7,
    name:'Iphone 17 Pro 256GB | Chính hãng',
    price:18990000,img:'img/iphone-17-pro-256-gb.webp',
    desc:'Trả góp 0% lãi suất, giao hàng toàn quốc.',
    note:'Trả góp 0% lãi suất, giao hàng toàn quốc.'}
];

window.onload = function() {
  const container = document.getElementById('product-list');
  if (!container) return;
  let html = '';
  products.forEach(product => {
    html += `
      <div class="product-item" style="border:1px solid #ccc; margin:10px; padding:10px; width:250px; display:inline-block; vertical-align:top;">
        <img src="${product.img}" alt="${product.name}" style="width:100%; height:150px; object-fit:cover;">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <strong>Giá: ${product.price.toLocaleString()} VNĐ</strong>
      </div>
    `;
  });
  container.innerHTML = html;
}