const showcaseItems = [
{brand:'molinero',title:'Molinero Salt Caramel Sticks',text:'Вафельні трубочки зі смаком солоної карамелі, family-size формат.',image:'assets/cutouts/molinero-salt-caramel-sticks.png'},
{brand:'molinero',title:'Molinero Chocolate Wafer',text:'Хрусткі вафлі з шоколадним смаком.',image:'assets/cutouts/molinero-chocolate-wafer.png'},
{brand:'molinero',title:'Molinero Milk & Vanilla',text:'Вафлі з м’яким молочно-ванільним профілем.',image:'assets/cutouts/molinero-milk-vanilla-wafer.png'},
{brand:'molinero',title:'Molinero Coconut',text:'Вафлі з кокосовим акцентом та ніжним кремом.',image:'assets/cutouts/molinero-coconut-wafer.png'},
{brand:'molinero',title:'Molinero Salt Caramel',text:'Вафлі з солоною карамеллю у premium жовтому коді.',image:'assets/cutouts/molinero-salt-caramel-wafer.png'},
{brand:'bonisano',title:'Boni Sano 5 Grains',text:'Зернове печиво у display-форматі.',image:'assets/cutouts/boni-5-grains-box.png'},
{brand:'bonisano',title:'Boni Sano Coconut & Oatmeal',text:'Здобне печиво у зручному індивідуальному форматі.',image:'assets/cutouts/boni-coconut-oat.png'},
{brand:'bonisano',title:'Boni Sano Good Grain',text:'Листкове зернове печиво для зручного перекусу.',image:'assets/cutouts/boni-good-grain.png'},
{brand:'bonisano',title:'Boni Sano Healthy Seeds',text:'Печиво із зерновою основою та сучасним позиціонуванням.',image:'assets/cutouts/boni-healthy-seeds.png'},
{brand:'bonisano',title:'Fantuci Black Currant & Cherry',text:'Mini Fantuci у яскравому premium-оформленні.',image:'assets/cutouts/fantuci-red.png'},
{brand:'bonisano',title:'Fantuci Apricot',text:'Десерт Fantuci з абрикосовим конфітюром.',image:'assets/cutouts/fantuci-orange.png'},
{brand:'bonisano',title:'Fantuci Blueberry',text:'Десерт Fantuci у синій візуальній стилістиці.',image:'assets/cutouts/fantuci-blue.png'},
{brand:'bonisano',title:'Fantuci Raspberry',text:'Десерт Fantuci з ягідною подачею.',image:'assets/cutouts/fantuci-pink.png'},
{brand:'rodeo',title:'Rodeo Vanilla',text:'Sandwich cookies зі смаком ванілі та дитячим дизайном.',image:'assets/cutouts/rodeo-vanilla.png'},
{brand:'rodeo',title:'Rodeo Cherry',text:'Sandwich cookies зі смаком вишні у яскравій червоній упаковці.',image:'assets/cutouts/rodeo-cherry.png'},
{brand:'rodeo',title:'Rodeo Vanilla Display',text:'Display box для імпульсного продажу.',image:'assets/cutouts/rodeo-vanilla-box.png'},
{brand:'rodeo',title:'Rodeo Cherry Display',text:'Display-формат для shelf presentation.',image:'assets/cutouts/rodeo-cherry-box.png'},
{brand:'elly',title:'Elly Creamy Bar Display',text:'Глазурований маршмелоу-бар зі смаком вершків.',image:'assets/cutouts/elly-creamy-box.png'},
{brand:'elly',title:'Elly Orange Bar Display',text:'Глазурований бар із апельсиновим акцентом.',image:'assets/cutouts/elly-orange-box.png'},
{brand:'elly',title:'Elly Banana Bar Display',text:'Маршмелоу-бар зі смаком банану.',image:'assets/cutouts/elly-banana-box.png'},
{brand:'elly',title:'Elly Cherry Bar Display',text:'Маршмелоу-бар із вишневим смаком.',image:'assets/cutouts/elly-cherry-box.png'},
{brand:'elly',title:'Elly Smile Pouch',text:'Жувальний маршмелоу Smile-face у doypack.',image:'assets/cutouts/elly-pouch-smile.png'},
{brand:'elly',title:'Elly Bloom Pouch',text:'Жувальний маршмелоу Smile-bloom у doypack.',image:'assets/cutouts/elly-pouch-bloom.png'},
{brand:'elly',title:'Elly Dessert Cherry',text:'Десерт з маршмелоу зі смаком вишні.',image:'assets/cutouts/elly-dessert-cherry.png'},
{brand:'elly',title:'Elly Dessert Chocolate',text:'Глазурований маршмелоу-десерт.',image:'assets/cutouts/elly-dessert-choco.png'},
{brand:'elly',title:'Elly Dessert Coconut',text:'Десерт з кокосовим покриттям.',image:'assets/cutouts/elly-dessert-coconut.png'},
{brand:'elly',title:'Elly Dessert Peach',text:'Маршмелоу-десерт зі смаком персика.',image:'assets/cutouts/elly-dessert-peach.png'}
];
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const state={filter:'all'};
const brandLabel=key=>({molinero:'Molinero',bonisano:'Boni Sano',rodeo:'Rodeo',elly:'Elly'})[key]||key;
function renderGrid(){const items=showcaseItems.filter(i=>state.filter==='all'||i.brand===state.filter);$('#productsGrid').innerHTML=items.map(i=>`<article class="product-card reveal visible"><div class="product-card__media"><img src="${i.image}" alt="${i.title}"></div><div class="product-card__body"><span class="product-card__brand">${brandLabel(i.brand)}</span><h3>${i.title}</h3><p>${i.text}</p></div></article>`).join('')}
function setupFilters(){$$('#filters .filter').forEach(btn=>btn.onclick=()=>{$$('#filters .filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');state.filter=btn.dataset.filter;renderGrid()})}
function setupMenu(){$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open')}
function setupReveal(){const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.18});$$('.reveal').forEach(el=>ob.observe(el))}
renderGrid();setupFilters();setupMenu();setupReveal();
