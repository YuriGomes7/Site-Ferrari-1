
// =====================================================
// INTRODUÇÃO
// =====================================================

const intro = document.getElementById('intro');
const introVideo = document.getElementById('intro-video');
const skipIntro = document.getElementById('skip-intro');

const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const container = document.querySelector('.container');

const items = container ? Array.from(container.querySelectorAll('.list .item')) : [];
const indicator = document.querySelector('.indicators');
const dots = indicator ? indicator.querySelectorAll('ul li') : [];
const number = indicator ? indicator.querySelector('.number') : null;

let photoIndex = 0;
let photoInterval = null;

let active = 0;
const firstPosition = 0;
const lastPosition = Math.max(0, items.length - 1);

const colors = [
    '#7e2525',
    '#777777',
    '#1b4d78',
    '#1b4d78',
    '#7e2525',
    '#7e2525',
    '#7e2525'
];

let introFinished = false;

function finishIntro() {
    if (introFinished || !intro) return;

    introFinished = true;

    if (introVideo) {
        introVideo.pause();
    }

    intro.classList.add('hide');
    document.body.classList.add('site-ready');

    setTimeout(() => {
        if (intro.isConnected) {
            intro.remove();
        }
    }, 1300);
}

if (intro) {
    intro.addEventListener('click', (event) => {
        if (event.target !== skipIntro) {
            finishIntro();
        }
    });
}

if (skipIntro) {
    skipIntro.addEventListener('click', (event) => {
        event.stopPropagation();
        finishIntro();
    });
}

if (introVideo) {
    introVideo.play().catch(() => {});
}


// =====================================================
// SLIDER PRINCIPAL
// =====================================================

function showPhoto() {
    if (!items[active]) return;

    const currentPhotos = items[active].querySelectorAll('.photo-image');

    currentPhotos.forEach((photo) => {
        photo.classList.remove('active');
    });

    if (currentPhotos.length > 0) {
        photoIndex = photoIndex % currentPhotos.length;
        currentPhotos[photoIndex].classList.add('active');
    }
}

function startPhotoSlideshow() {
    clearInterval(photoInterval);
    photoInterval = null;

    if (!items[active]) return;

    const currentPhotos = items[active].querySelectorAll('.photo-image');

    photoIndex = 0;

    if (currentPhotos.length === 0) return;

    showPhoto();

    if (currentPhotos.length > 1) {
        photoInterval = setInterval(() => {
            photoIndex = (photoIndex + 1) % currentPhotos.length;
            showPhoto();
        }, 2000);
    }
}

function updateSlider() {
    if (!container || items.length === 0) return;

    clearInterval(photoInterval);
    photoInterval = null;

    items.forEach((item) => {
        item.classList.remove('active');
    });

    items[active].classList.add('active');

    dots.forEach((dot) => {
        dot.classList.remove('active');
    });

    if (dots[active]) {
        dots[active].classList.add('active');
    }

    if (number) {
        number.textContent = String(active + 1).padStart(2, '0');
    }

    container.style.setProperty(
        '--glow-color',
        colors[active] || '#7e2525'
    );

    // CONTROLE AUTOMÁTICO DOS VÍDEOS
    items.forEach((item, index) => {
        const video = item.querySelector('.car-video, .luce-video');

        if (!video) return;

        if (index === active) {

            // FERRARI LUCE: TENTAR REPRODUZIR COM SOM
            if (video.classList.contains('luce-video')) {
                video.muted = false;
                video.volume = 1;
            } else {
                // OUTROS VÍDEOS PERMANECEM SEM SOM
                video.muted = true;
            }

            video.play().catch((error) => {
                console.warn(
                    'O navegador bloqueou a reprodução automática do vídeo:',
                    error
                );
            });

        } else {
            // AO SAIR DO SLIDE, PAUSAR E SILENCIAR
            video.pause();
            video.muted = true;

            try {
                video.currentTime = 0;
            } catch (error) {}
        }
    });

    if (items[active].classList.contains('photo-slide')) {
        startPhotoSlideshow();
    }
}

function nextSlide() {
    if (items.length === 0) return;

    active = active + 1 > lastPosition
        ? firstPosition
        : active + 1;

    updateSlider();
}

function previousSlide() {
    if (items.length === 0) return;

    active = active - 1 < firstPosition
        ? lastPosition
        : active - 1;

    updateSlider();
}

if (nextButton) {
    nextButton.addEventListener('click', nextSlide);
}

if (prevButton) {
    prevButton.addEventListener('click', previousSlide);
}


// CONTROLE MANUAL DE SEGURANÇA DO ÁUDIO DOS VÍDEOS
items.forEach((item) => {
    const video = item.querySelector('.car-video, .luce-video');

    if (!video) return;

    video.addEventListener('click', () => {
        if (item !== items[active]) return;

        video.muted = !video.muted;
        video.volume = 1;

        if (!video.paused) return;

        video.play().catch((error) => {
            console.warn('Não foi possível reproduzir o vídeo:', error);
        });
    });
});

const luceVideo = document.querySelector('.luce-video');

if (luceVideo) {
    luceVideo.addEventListener('ended', () => {
        if (items[active] && items[active].contains(luceVideo)) {
            nextSlide();
        }
    });
}


// =====================================================
// GALERIA DO MENU DE CARROS
// =====================================================

document.querySelectorAll('.cars-menu-gallery').forEach((gallery) => {
    const mainImage = gallery.querySelector('.cars-menu-main-image');
    const thumbnails = gallery.querySelectorAll('.cars-menu-thumbnails img');

    thumbnails.forEach((thumbnail) => {
        thumbnail.addEventListener('click', () => {
            if (!mainImage) return;

            mainImage.src = thumbnail.src;
            mainImage.alt = thumbnail.alt;

            thumbnails.forEach((image) => {
                image.classList.remove('active');
            });

            thumbnail.classList.add('active');
        });
    });
});


// =====================================================
// DADOS DOS VEÍCULOS
// =====================================================

const vehicles = {
    f8: {
        name: 'Ferrari F8 Tributo',
        year: '2022',
        price: 'R$ 3.893.192,00',
        fipe: '031047-6',
        description: 'Uma Ferrari desenvolvida para entregar desempenho extraordinário, design aerodinâmico e uma experiência de condução marcante.',
        whatsapp: 'https://wa.me/5511964232597?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Ferrari%20F8%20Tributo.',
        specs: [
            ['Motor', 'V8 3.9 biturbo'],
            ['Potência', '720 cv'],
            ['Tração', 'Traseira'],
            ['Câmbio', 'Automático de dupla embreagem'],
            ['0 a 100 km/h', 'Aproximadamente 2,9 segundos'],
            ['Ano', '2022']
        ],
        images: [
            './Ferrari%20F8%20Tributo%20carro.png',
            './Ferrari%20F8%20Tributo%20farol.png',
            './Ferrari%20F8%20Tributo%20painel%202.png',
            './Ferrari%20F8%20Tributo%20painel.jpg',
            './Ferrari%20F8%20Tributo%20painel.png',
            './Ferrari%20F8%20Tributo%20pneu.png',
            './Ferrari%20F8%20Tributo%20porta.png'
        ],
        video: './video_melhorado_720p.mp4',
        videoTitle: 'F8 TRIBUTO — A PERFORMANCE QUE TRANSFORMA CADA TRAJETO EM UMA EXPERIÊNCIA EXTRAORDINÁRIA.'
    },

    '296': {
        name: 'Ferrari 296 GTB',
        year: '2024',
        price: 'R$ 3.123.293,00',
        fipe: '031054-9',
        description: 'A combinação de tecnologia híbrida e engenharia esportiva em um modelo que entrega potência, precisão e desempenho impressionante.',
        whatsapp: 'https://wa.me/5511964232597?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Ferrari%20296%20GTB.',
        specs: [
            ['Motor', 'V6 3.0 híbrido biturbo'],
            ['Potência combinada', '830 cv'],
            ['Tração', 'Traseira'],
            ['Câmbio', 'Automático de dupla embreagem'],
            ['0 a 100 km/h', '2,9 segundos'],
            ['Ano', '2024']
        ],
        images: [
            './Ferrari%20296%20GTB%20Carro.jpg',
            './Ferrari%20296%20GTB%20frente.jpg',
            './Ferrari%20296%20GTB%20lateral.jpg',
            './Ferrari%20296%20GTB%20painel.jpg',
            './Ferrari%20296%20GTB%20traseira.jpg',
            './Ferrari%20296%20GTB%20volante.jpg'
        ],
        video: './videoplayback%20(1).mp4',
        videoTitle: 'ENGENHARIA DE PRECISÃO. DESEMPENHO QUE REDEFINE OS LIMITES.'
    },

    roma: {
        name: 'Ferrari Roma Spider',
        year: '2024',
        price: 'R$ 3.385.300,00',
        fipe: '031057-3',
        description: 'Uma interpretação elegante da esportividade italiana, com design sofisticado, carroceria conversível e motor V8 biturbo. A Ferrari Roma Spider combina luxo, tecnologia e desempenho em uma experiência única.',
        whatsapp: 'https://wa.me/5511964232597?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Ferrari%20Roma%20Spider.',
        specs: [
            ['Motor', 'V8 3.9 biturbo'],
            ['Potência', '620 cv'],
            ['Carroceria', 'Conversível'],
            ['Tração', 'Traseira'],
            ['Câmbio', 'Automático de dupla embreagem'],
            ['0 a 100 km/h', 'Aproximadamente 3,4 segundos'],
            ['Ano', '2024']
        ],
        images: [
            './Ferrari%20Roma%20Spider%20carro%20fora.png',
            './Ferrari%20Roma%20Spider%20frente.png',
            './Ferrari%20Roma%20Spider%20painel%203.png',
            './Ferrari%20Roma%20Spider%20painel%204.png',
            './Ferrari%20Roma%20Spider%20roda.png',
            './Ferrari%20Roma%20Spider%20teto%20solar.png'
        ],
        video: './videoplayback%20(2).mp4',
        videoTitle: 'FERRARI ROMA SPIDER — A ELEGÂNCIA ITALIANA EM SUA FORMA MAIS PURA.'
    }
};


// =====================================================
// PÁGINA DE DETALHES DO VEÍCULO
// =====================================================

const vehiclePage = document.getElementById('vehicle-page');
const vehicleContent = document.getElementById('vehicle-detail-content');
const closeVehicleButton = document.getElementById('close-vehicle-page');

const lightbox = document.getElementById('vehicle-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeLightboxButton = document.getElementById('close-lightbox');

let currentVehicleImages = [];
let currentVehicleImageIndex = 0;

function openVehicle(vehicleId) {
    const vehicle = vehicles[vehicleId];

    if (!vehicle || !vehiclePage || !vehicleContent) return;

    currentVehicleImages = vehicle.images;
    currentVehicleImageIndex = 0;

    clearInterval(photoInterval);
    photoInterval = null;

    vehicleContent.innerHTML = `
        <div class="vehicle-detail-heading">
            <span>FERRARI | ${vehicle.year}</span>
            <h1>${vehicle.name}</h1>
            <p>${vehicle.description}</p>
        </div>

        ${vehicleId === 'f8' ? `
            <section class="f8-feature" aria-label="Destaque Ferrari F8 Tributo 2022">
                <img src="${vehicle.images[0]}" alt="Ferrari F8 Tributo 2022 em destaque">
                <div class="f8-feature-overlay"></div>

                <div class="f8-feature-copy">
                    <span>YURI GOMES | FERRARI</span>
                    <h2>F8 <em>TRIBUTO</em></h2>
                    <p>720 CV DE PURA PERFORMANCE</p>
                </div>

                <span class="f8-feature-year">2022</span>
            </section>
        ` : ''}

        <div class="vehicle-detail-layout">
            <div class="vehicle-gallery">
                <div class="vehicle-gallery-main" id="vehicle-main-photo">
                    <img id="vehicle-main-image" src="${vehicle.images[0]}" alt="${vehicle.name}">
                </div>

                <div class="vehicle-thumbnails" id="vehicle-thumbnails">
                    ${vehicle.images.map((image, index) => `
                        <button
                            type="button"
                            class="${index === 0 ? 'active' : ''}"
                            data-image-index="${index}"
                            aria-label="Ver foto ${index + 1}"
                        >
                            <img src="${image}" alt="${vehicle.name} - foto ${index + 1}">
                        </button>
                    `).join('')}
                </div>

                ${vehicle.video ? `
                    <section class="vehicle-video-section">
                        <div class="vehicle-video-heading">
                            <span>EXPERIÊNCIA FERRARI</span>
                            <h2>${vehicle.videoTitle}</h2>
                        </div>

                        <div class="vehicle-video">
                            <video controls playsinline preload="metadata">
                                <source src="${vehicle.video}" type="video/mp4">
                                Seu navegador não consegue reproduzir este vídeo.
                            </video>
                        </div>
                    </section>
                ` : ''}
            </div>

            <div class="vehicle-information">
                <span class="vehicle-information-label">VALOR DE REFERÊNCIA FIPE</span>
                <p class="vehicle-price">${vehicle.price}</p>
                <p class="vehicle-fipe-code">Código FIPE: ${vehicle.fipe}</p>

                <h2>Ficha técnica</h2>

                <div class="vehicle-spec-list">
                    ${vehicle.specs.map(spec => `
                        <div class="vehicle-spec-row">
                            <span>${spec[0]}</span>
                            <strong>${spec[1]}</strong>
                        </div>
                    `).join('')}
                </div>

                <a
                    class="vehicle-whatsapp"
                    href="${vehicle.whatsapp}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Tenho interesse neste veículo
                </a>

                <p class="vehicle-note">
                    Valor de referência da Tabela FIPE — dezembro de 2026.
                    O preço de negociação pode variar conforme conservação,
                    quilometragem e condições do veículo.
                </p>
            </div>
        </div>
    `;

    vehiclePage.classList.add('open');
    vehiclePage.setAttribute('aria-hidden', 'false');

    const carsDetails = document.getElementById('cars-details');

    if (carsDetails) {
        carsDetails.open = false;
    }

    document.body.classList.add('vehicle-open');

    const thumbnails = vehicleContent.querySelectorAll('[data-image-index]');
    const mainPhoto = document.getElementById('vehicle-main-photo');

    thumbnails.forEach((thumbnail) => {
        thumbnail.addEventListener('click', () => {
            const index = Number(thumbnail.dataset.imageIndex);

            if (
                !Number.isInteger(index) ||
                index < 0 ||
                index >= currentVehicleImages.length
            ) {
                return;
            }

            currentVehicleImageIndex = index;
            updateVehicleImage();
        });
    });

    if (mainPhoto) {
        mainPhoto.addEventListener('click', () => {
            openLightbox(currentVehicleImages[currentVehicleImageIndex]);
        });
    }

    vehiclePage.scrollTop = 0;
}

function closeVehiclePage() {
    if (!vehiclePage || !vehicleContent) return;

    vehicleContent.querySelectorAll('video').forEach((video) => {
        video.pause();
    });

    vehiclePage.classList.remove('open');
    vehiclePage.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('vehicle-open');

    if (lightbox && lightbox.classList.contains('open')) {
        closeLightbox();
    }
}

function openLightbox(imageSrc) {
    if (!lightbox || !lightboxImage || !imageSrc) return;

    lightboxImage.src = imageSrc;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
}

function updateVehicleImage() {
    if (!vehicleContent) return;

    const mainImage = document.getElementById('vehicle-main-image');
    const thumbnails = vehicleContent.querySelectorAll('[data-image-index]');

    if (
        !mainImage ||
        currentVehicleImages.length === 0 ||
        !currentVehicleImages[currentVehicleImageIndex]
    ) {
        return;
    }

    mainImage.src = currentVehicleImages[currentVehicleImageIndex];

    thumbnails.forEach((thumbnail, index) => {
        thumbnail.classList.toggle(
            'active',
            index === currentVehicleImageIndex
        );
    });
}

document.querySelectorAll('[data-open-car]').forEach((button) => {
    button.addEventListener('click', () => {
        openVehicle(button.dataset.openCar);
    });
});

if (closeVehicleButton) {
    closeVehicleButton.addEventListener('click', closeVehiclePage);
}

if (closeLightboxButton) {
    closeLightboxButton.addEventListener('click', closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}


// =====================================================
// AVALIAÇÕES
// =====================================================

const reviewsList = document.getElementById('reviews-list');
const reviewsPageButtons = document.getElementById('reviews-page-buttons');
const reviewsPrev = document.getElementById('reviews-prev');
const reviewsNext = document.getElementById('reviews-next');
const reviewsPageInfo = document.getElementById('reviews-page-info');

const reviewsAverage = document.getElementById('reviews-average');
const reviewsTotalElement = document.getElementById('reviews-total');

const reviewsPerPage = 10;
const totalReviews = 80;

let totalReviewPages = Math.ceil(totalReviews / reviewsPerPage);
let currentReviewPage = 1;
let activeReviewFilter = 'all';

const reviewFilterButtons = document.querySelectorAll('.review-filter-button');

const reviewNames = [
    'Gabriel Martins', 'Lucas Ferreira', 'Rafael Oliveira',
    'Matheus Costa', 'Bruno Almeida', 'Felipe Rodrigues',
    'Gustavo Santos', 'Leonardo Carvalho', 'Pedro Henrique Lima',
    'Vinicius Moreira', 'André Ribeiro', 'Thiago Nascimento',
    'Eduardo Gomes', 'Daniel Barbosa', 'Rodrigo Cardoso',
    'Marcelo Teixeira', 'Fernando Mendes', 'Caio Araújo',
    'Igor Monteiro', 'Samuel Correia', 'João Pedro Silva',
    'Arthur Fernandes', 'Enzo Martins', 'Davi Pereira',
    'Henrique Castro', 'Murilo Batista', 'Diego Vieira',
    'Alexandre Lopes', 'Ricardo Dias', 'Vitor Hugo Rocha',
    'Carlos Eduardo Melo', 'Renato Freitas', 'Guilherme Campos',
    'Otávio Moreira', 'Luiz Felipe Barros', 'Antônio Ribeiro',
    'César Augusto Pinto', 'Fábio Macedo', 'Roberto Cavalcante',
    'Leandro Duarte', 'Mariana Souza', 'Camila Oliveira',
    'Juliana Martins', 'Beatriz Ferreira', 'Larissa Costa',
    'Isabela Almeida', 'Amanda Rodrigues', 'Carolina Santos',
    'Fernanda Carvalho', 'Gabriela Lima', 'Letícia Moreira',
    'Bruna Ribeiro', 'Natália Gomes', 'Aline Barbosa',
    'Priscila Cardoso', 'Vanessa Teixeira', 'Mariana Mendes',
    'Júlia Araújo', 'Bianca Monteiro', 'Sofia Correia',
    'Ana Clara Silva', 'Luana Fernandes', 'Manuela Pereira',
    'Clara Castro', 'Isadora Batista', 'Vitória Vieira',
    'Débora Lopes', 'Renata Dias', 'Patrícia Rocha',
    'Elisa Melo', 'Michele Freitas', 'Tatiane Campos',
    'Nicole Barros', 'Alice Pinto', 'Cecília Macedo',
    'Laura Cavalcante', 'Eduarda Duarte', 'Melissa Nascimento',
    'Rebeca Castro'
];

const fiveStarComments = [
    'Comprei meu carro e fiquei muito satisfeito! Veículo impecável, exatamente como anunciado.',
    'Excelente experiência de compra! O carro veio em ótimo estado e superou minhas expectativas.',
    'Atendimento de primeira e muita transparência durante toda a negociação.',
    'Estou muito feliz com meu novo carro! Tudo ocorreu conforme combinado.',
    'Veículo muito bem conservado, documentação em ordem e negociação tranquila.',
    'Fiquei impressionado com a qualidade do carro. Recomendo a todos!',
    'Desde o primeiro contato até a entrega, fui muito bem atendido.',
    'Carro excelente, muito bonito e em perfeito estado de conservação.',
    'Compra segura e sem dor de cabeça. Com certeza faria negócio novamente.',
    'O veículo chegou exatamente como foi apresentado. Muito satisfeito!',
    'Ótimo atendimento, preço justo e carro de excelente procedência.',
    'Realizei meu sonho de trocar de carro! Obrigado pela atenção e profissionalismo.'
];

const threeStarComments = [
    'O carro atende bem às minhas expectativas, mas alguns detalhes poderiam ser melhores.',
    'Gostei da compra, porém acredito que alguns pontos do veículo poderiam receber mais atenção.',
    'O atendimento foi bom, mas senti falta de mais informações sobre alguns detalhes do carro.',
    'O veículo é interessante, mas alguns acabamentos poderiam estar em melhores condições.',
    'Foi uma experiência de compra positiva, embora alguns detalhes do carro pudessem ser melhorados.'
];

const twoStarComments = [
    'O carro é bonito e atende bem, mas encontrei alguns detalhes que poderiam ser melhorados.',
    'A compra foi boa, porém alguns aspectos do veículo poderiam ser melhores.',
    'O veículo é interessante, mas gostaria que algumas informações sobre seu estado tivessem sido mais detalhadas.'
];

const reviews = Array.from({ length: totalReviews }, (_, index) => {
    let rating;
    let comment;

    if (index < 72) {
        rating = 5;
        comment = fiveStarComments[index % fiveStarComments.length];
    } else if (index < 77) {
        rating = 3;
        comment = threeStarComments[(index - 72) % threeStarComments.length];
    } else {
        rating = 2;
        comment = twoStarComments[(index - 77) % twoStarComments.length];
    }

    return {
        name: reviewNames[index] || 'Cliente',
        rating,
        comment
    };
});

function renderReviewStars(rating) {
    return `
        <span class="review-stars" aria-label="${rating} de 5 estrelas">
            ${Array.from({ length: 5 }, (_, index) => `
                <span class="${index < rating ? 'filled' : 'empty'}">★</span>
            `).join('')}
        </span>
    `;
}

function getFilteredReviews() {
    if (activeReviewFilter === 'all') {
        return reviews;
    }

    return reviews.filter((review) => {
        return review.rating === Number(activeReviewFilter);
    });
}

function renderReviewPagination() {
    if (!reviewsPageButtons) return;

    reviewsPageButtons.innerHTML = '';

    for (let page = 1; page <= totalReviewPages; page++) {
        const button = document.createElement('button');

        button.type = 'button';
        button.textContent = page;
        button.classList.toggle('active', page === currentReviewPage);
        button.setAttribute('aria-label', `Ir para a página ${page}`);

        if (page === currentReviewPage) {
            button.setAttribute('aria-current', 'page');
        }

        button.addEventListener('click', () => {
            currentReviewPage = page;
            renderReviews();
        });

        reviewsPageButtons.appendChild(button);
    }
}

function renderReviews() {
    if (!reviewsList) return;

    const filteredReviews = getFilteredReviews();

    totalReviewPages = Math.max(
        1,
        Math.ceil(filteredReviews.length / reviewsPerPage)
    );

    if (currentReviewPage > totalReviewPages) {
        currentReviewPage = totalReviewPages;
    }

    const start = (currentReviewPage - 1) * reviewsPerPage;
    const end = start + reviewsPerPage;
    const currentReviews = filteredReviews.slice(start, end);

    reviewsList.innerHTML = currentReviews.map((review) => `
        <article class="review-card">
            <div class="review-card-header">
                <div class="review-avatar">
                    ${review.name.slice(-2)}
                </div>

                <div class="review-person">
                    <strong>${review.name}</strong>
                    <span>Avaliação demonstrativa</span>
                </div>

                <div class="review-rating">
                    ${renderReviewStars(review.rating)}
                </div>
            </div>

            <p class="review-comment">${review.comment}</p>

            <span class="review-demo-label">
                Conteúdo demonstrativo
            </span>
        </article>
    `).join('');

    if (reviewsPageInfo) {
        reviewsPageInfo.textContent =
            `Página ${currentReviewPage} de ${totalReviewPages} — ${filteredReviews.length} avaliações`;
    }

    if (reviewsPrev) {
        reviewsPrev.disabled = currentReviewPage === 1;
    }

    if (reviewsNext) {
        reviewsNext.disabled = currentReviewPage === totalReviewPages;
    }

    renderReviewPagination();
}

reviewFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeReviewFilter = button.dataset.filter;
        currentReviewPage = 1;

        reviewFilterButtons.forEach((item) => {
            const selected = item === button;

            item.classList.toggle('active', selected);
            item.setAttribute('aria-pressed', String(selected));
        });

        renderReviews();
    });
});

if (reviewsPrev) {
    reviewsPrev.addEventListener('click', () => {
        if (currentReviewPage > 1) {
            currentReviewPage--;
            renderReviews();
        }
    });
}

if (reviewsNext) {
    reviewsNext.addEventListener('click', () => {
        if (currentReviewPage < totalReviewPages) {
            currentReviewPage++;
            renderReviews();
        }
    });
}

if (reviewsAverage) {
    reviewsAverage.textContent = '4,7625';
}

if (reviewsTotalElement) {
    reviewsTotalElement.textContent = '80';
}

renderReviews();


// =====================================================
// MEMORIAL FERRARI — MÚSICA AUTOMÁTICA
// =====================================================

const tributesPage = document.getElementById('tributes-page');
const openTributesButton = document.getElementById('open-tributes');
const closeTributesButton = document.getElementById('close-tributes');

const tributeMusic = new Audio(
    'https://yurigomes7.github.io/Site-Ferrari-1/musica-homenagem.mp3'
);

tributeMusic.loop = true;
tributeMusic.volume = 0.35;
tributeMusic.preload = 'auto';

const musicButton = document.createElement('button');

musicButton.type = 'button';
musicButton.className = 'tribute-music-button';
musicButton.textContent = '♫ PAUSAR MÚSICA';
musicButton.setAttribute('aria-label', 'Pausar música da homenagem');

if (tributesPage) {
    tributesPage.appendChild(musicButton);
}

function updateMusicButton() {
    if (!musicButton) return;

    const playing = !tributeMusic.paused;

    musicButton.textContent = playing
        ? '♫ PAUSAR MÚSICA'
        : '♫ ATIVAR MÚSICA';

    musicButton.classList.toggle('is-playing', playing);

    musicButton.setAttribute(
        'aria-label',
        playing ? 'Pausar música da homenagem' : 'Ativar música da homenagem'
    );
}

// TENTAR INICIAR A MÚSICA AUTOMATICAMENTE
function startTributeMusic() {
    if (!tributesPage || !tributesPage.classList.contains('open')) return;

    if (!tributeMusic.paused) {
        updateMusicButton();
        return;
    }

    tributeMusic.play()
        .then(() => {
            updateMusicButton();
        })
        .catch((error) => {
            console.warn(
                'O navegador bloqueou a reprodução automática da música:',
                error
            );

            updateMusicButton();
        });
}

// BOTÃO OPCIONAL PARA PAUSAR OU RETOMAR
if (musicButton) {
    musicButton.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (tributeMusic.paused) {
            startTributeMusic();
        } else {
            tributeMusic.pause();
            updateMusicButton();
        }
    });
}

function stopTributeMusic() {
    tributeMusic.pause();
    tributeMusic.currentTime = 0;
    updateMusicButton();
}

function openTributes() {
    if (!tributesPage) return;

    tributesPage.classList.add('open');
    tributesPage.setAttribute('aria-hidden', 'false');
    document.body.classList.add('tributes-open');

    const carsDetails = document.getElementById('cars-details');

    if (carsDetails) {
        carsDetails.open = false;
    }

    tributesPage.scrollTop = 0;

    // COMEÇA A MÚSICA ASSIM QUE A HOMENAGEM ABRE
    startTributeMusic();
}

function closeTributes() {
    if (!tributesPage) return;

    tributesPage.classList.remove('open');
    tributesPage.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('tributes-open');

    stopTributeMusic();
}

if (openTributesButton) {
    openTributesButton.addEventListener('click', openTributes);
}

if (closeTributesButton) {
    closeTributesButton.addEventListener('click', closeTributes);
}


// =====================================================
// LIBERAÇÃO DE ÁUDIO NA PRIMEIRA INTERAÇÃO
// =====================================================

// Se o navegador bloquear o som automático,
// uma interação do visitante permite tentar novamente.

function retryActiveAudio() {

    // TENTAR NOVAMENTE A MÚSICA DO MEMORIAL
    if (
        tributesPage &&
        tributesPage.classList.contains('open') &&
        tributeMusic.paused
    ) {
        startTributeMusic();
    }

    // TENTAR NOVAMENTE O ÁUDIO DA LUCE
    if (items[active]) {
        const video = items[active].querySelector('.luce-video');

        if (video && video.paused) {
            video.muted = false;
            video.volume = 1;

            video.play().catch((error) => {
                console.warn('Não foi possível liberar o áudio da Luce:', error);
            });
        }
    }
}

document.addEventListener('pointerdown', retryActiveAudio, true);
document.addEventListener('keydown', retryActiveAudio, true);
document.addEventListener('touchstart', retryActiveAudio, true);


// =====================================================
// VÍDEOS DO MEMORIAL — LOOP DOS ÚLTIMOS 60 SEGUNDOS
// =====================================================

(() => {
    const tributeVideos = document.querySelectorAll('.tribute-moment-video');

    tributeVideos.forEach((video) => {
        const tailSeconds = Number(video.dataset.tailSeconds) || 60;

        let clipStart = 0;
        let configured = false;
        let seekingToStart = false;
        let playbackRequested = false;

        const playVideo = () => {
            if (!configured || seekingToStart || playbackRequested) return;

            video.muted = true;
            playbackRequested = true;

            const playPromise = video.play();

            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    playbackRequested = false;
                });
            }
        };

        const configureVideo = () => {
            if (configured) return;
            if (!Number.isFinite(video.duration) || video.duration <= 0) return;

            configured = true;
            clipStart = Math.max(0, video.duration - tailSeconds);

            seekingToStart = true;

            try {
                video.currentTime = clipStart;
            } catch (error) {
                seekingToStart = false;
                playVideo();
            }
        };

        video.addEventListener('loadedmetadata', configureVideo);
        video.addEventListener('durationchange', configureVideo);

        video.addEventListener('timeupdate', () => {
            if (!configured || seekingToStart) return;

            if (video.currentTime >= video.duration - 0.20) {
                seekingToStart = true;
                playbackRequested = false;

                try {
                    video.currentTime = clipStart;
                } catch (error) {
                    seekingToStart = false;
                }
            }
        });

        video.addEventListener('seeked', () => {
            if (!seekingToStart) return;

            seekingToStart = false;
            playVideo();
        });

        video.addEventListener('ended', () => {
            if (!configured) return;

            seekingToStart = true;
            playbackRequested = false;

            try {
                video.currentTime = clipStart;
            } catch (error) {
                seekingToStart = false;
            }
        });

        video.addEventListener('canplay', () => {
            playVideo();
        });

        video.addEventListener('pause', () => {
            playbackRequested = false;
        });

        if (video.readyState >= 1) {
            configureVideo();
        }

        if (configured && !seekingToStart) {
            playVideo();
        }
    });
})();


// =====================================================
// TECLADO — NAVEGAÇÃO E FECHAMENTO DE TELAS
// =====================================================

document.addEventListener('keydown', (event) => {
    if (lightbox && lightbox.classList.contains('open')) {
        if (event.key === 'Escape') {
            closeLightbox();
        }

        return;
    }

    if (vehiclePage && vehiclePage.classList.contains('open')) {
        if (event.key === 'Escape') {
            closeVehiclePage();
        }

        if (currentVehicleImages.length > 0 && event.key === 'ArrowRight') {
            currentVehicleImageIndex =
                (currentVehicleImageIndex + 1) % currentVehicleImages.length;

            updateVehicleImage();
        }

        if (currentVehicleImages.length > 0 && event.key === 'ArrowLeft') {
            currentVehicleImageIndex =
                (currentVehicleImageIndex - 1 + currentVehicleImages.length) %
                currentVehicleImages.length;

            updateVehicleImage();
        }

        return;
    }

    if (
        tributesPage &&
        tributesPage.classList.contains('open') &&
        event.key === 'Escape'
    ) {
        closeTributes();
        return;
    }

    if (
        document.body.classList.contains('contact-open') &&
        event.key === 'Escape'
    ) {
        closeContact();
        return;
    }

    if (!document.body.classList.contains('site-ready')) return;

    if (event.key === 'ArrowRight') {
        nextSlide();
    }

    if (event.key === 'ArrowLeft') {
        previousSlide();
    }
});


// =====================================================
// FALE CONOSCO — WHATSAPP
// =====================================================

const contactPage = document.getElementById('contact-page');
const openContactButton = document.getElementById('open-contact');
const closeContactButton = document.getElementById('close-contact');
const contactForm = document.getElementById('contact-form');

function openContact() {
    if (!contactPage) return;

    const carsDetails = document.getElementById('cars-details');

    if (carsDetails) {
        carsDetails.open = false;
    }

    contactPage.classList.add('is-open');
    contactPage.setAttribute('aria-hidden', 'false');

    document.body.classList.add('contact-open');

    if (openContactButton) {
        openContactButton.setAttribute('aria-expanded', 'true');
    }
}

function closeContact() {
    if (!contactPage) return;

    contactPage.classList.remove('is-open');
    contactPage.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('contact-open');

    if (openContactButton) {
        openContactButton.setAttribute('aria-expanded', 'false');
    }
}

if (openContactButton) {
    openContactButton.addEventListener('click', openContact);
}

if (closeContactButton) {
    closeContactButton.addEventListener('click', closeContact);
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const nameField = contactForm.elements.namedItem('name');
        const phoneField = contactForm.elements.namedItem('phone');
        const vehicleField = contactForm.elements.namedItem('vehicle');
        const messageField = contactForm.elements.namedItem('message');

        if (!nameField || !phoneField || !vehicleField || !messageField) {
            console.error('Verifique os campos do formulário de contato no HTML.');
            return;
        }

        const name = nameField.value.trim();
        const phone = phoneField.value.trim();
        const vehicle = vehicleField.value;
        const message = messageField.value.trim();

        const whatsappMessage = [
            'Olá! Vim pelo site Yuri Gomes.',
            '',
            `Nome: ${name}`,
            `Telefone: ${phone}`,
            `Veículo de interesse: ${vehicle}`,
            '',
            'Mensagem:',
            message
        ].join('\n');

        const whatsappURL =
            `https://wa.me/5511964232597?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    });
}


// =====================================================
// INICIALIZAÇÃO DO SITE
// =====================================================

updateSlider();
