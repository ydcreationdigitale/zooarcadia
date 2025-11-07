const animalsData = {
    savane: [
        { name:'Lion', image:'images/lion.jpg'},
        { name:'Girafe', image:'images/girafe.jpg' },
        { name:'Zèbre', image:'images/zebre.jpg' },
        { name:'Éléphant', image:'images/elephant.jpg' }
    ],
    jungle: [
        { name:'Jaguar', image:'images/jaguar.jpg' },
        { name:'Singe', image:'images/singe.jpg' },
        { name:'Perroquet', image:'images/peroquet.jpg' },
        { name:'Tigre', image:'images/tigre.jpg' }
    ],
    marais: [
        { name:'Crocodile', image:'images/crocodile.jpg' },
        { name:'Flamant Rose', image:'images/flamantrose.jpg' },
        { name:'Tortue', image:'images/tortue.jpg' },
        { name:'Héron', image:'images/heron.jpg' }
    ]
};

function openHabitat(habitat) {
    const modal = document.getElementById('habitatModal');
    const title = document.getElementById('modalTitle');
    const grid = document.getElementById('animalGrid');
    
    const titles = { savane:'🦁 Animaux de la Savane', jungle:'🐆 Animaux de la Jungle', marais:'🐊 Animaux des Marais' };
    title.textContent = titles[habitat];
    grid.innerHTML = '';

    animalsData[habitat].forEach(animal=>{
        const card = document.createElement('div');
        card.className='animal-card';
        card.onclick=()=>openGallery(animal.image);
        card.innerHTML=`
            <div class="animal-image" style="background-image:url('${animal.image}')"></div>
            <div class="animal-name">${animal.name}</div>
        `;
        grid.appendChild(card);
    });

    modal.style.display='block';
}

function closeModal(){ document.getElementById('habitatModal').style.display='none'; }
function openGallery(imageSrc){ const gallery=document.getElementById('gallery'); document.getElementById('galleryImage').src=imageSrc; gallery.style.display='flex'; }
function closeGallery(){ document.getElementById('gallery').style.display='none'; }

window.onclick=function(event){
    const modal=document.getElementById('habitatModal');
    if(event.target==modal){ closeModal(); }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const target=document.querySelector(this.getAttribute('href'));
        if(target){ target.scrollIntoView({ behavior:'smooth', block:'start' }); }
    });
});


