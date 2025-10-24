// ============================================
// BASE DE DATOS DE NOTICIAS
// ============================================

const newsData = [
  {
    id: 1,
    title: "GTA 6 confirma fecha de lanzamiento para otoño de 2025",
    category: "lanzamientos",
    date: "2025-10-19",
    image: "imagenes/GTA_6.jpg",
    excerpt: "Rockstar Games finalmente confirma la ventana de lanzamiento del juego más esperado de la década.",
    content: "Después de años de especulación, Rockstar Games ha confirmado oficialmente que Grand Theft Auto VI llegará en otoño de 2025. El anuncio se realizó durante una presentación especial donde se revelaron nuevos detalles sobre Vice City, la ubicación principal del juego. Los jugadores podrán explorar una versión masiva de la ciudad inspirada en Miami, con gráficos de nueva generación y un sistema de clima dinámico revolucionario. El juego contará con dos protagonistas principales y un modo multijugador completamente renovado que promete superar a GTA Online.",
    tags: ["Rockstar", "GTA 6", "Lanzamiento", "Open World"],
    featured: true
  },
  {
    id: 2,
    title: "PlayStation 6 en desarrollo: Sony busca ingenieros para nueva consola",
    category: "hardware",
    date: "2025-10-18",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800",
    excerpt: "Ofertas de trabajo revelan que Sony ya está trabajando en la siguiente generación de consolas.",
    content: "Sony Interactive Entertainment ha publicado varias ofertas de trabajo que confirman el desarrollo de la PlayStation 6. Los puestos solicitan ingenieros especializados en arquitectura de hardware de próxima generación, con experiencia en ray tracing avanzado y tecnologías de IA. Aunque la PS5 apenas tiene dos años en el mercado, es normal que las compañías comiencen el desarrollo de nuevas consolas con años de anticipación. Los expertos de la industria estiman que la PS6 no llegaría antes de 2028, manteniendo el ciclo típico de 7-8 años entre generaciones.",
    tags: ["PlayStation", "Sony", "Consolas", "Hardware"],
    featured: false
  },
  {
    id: 3,
    title: "Valorant Champions 2025: Finales épicas con premio de $3 millones",
    category: "esports",
    date: "2025-10-17",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    excerpt: "El torneo más importante de Valorant culmina con actuaciones memorables y un nuevo campeón mundial.",
    content: "Los Valorant Champions 2025 concluyeron este fin de semana con una final electrizante que mantuvo a millones de espectadores al borde de sus asientos. El equipo Paper Rex de Singapur se coronó como campeón mundial tras derrotar 3-2 a Fnatic en una serie que llegó al quinto mapa. Con un premio de $3 millones de dólares, este torneo estableció un nuevo récord de audiencia con más de 2.5 millones de espectadores simultáneos en Twitch y YouTube. Riot Games anunció que el próximo Champions 2026 tendrá lugar en São Paulo, Brasil, con un fondo de premios aún mayor.",
    tags: ["Valorant", "Esports", "Riot Games", "Champions"],
    featured: true
  },
  {
    id: 4,
    title: "Actualización masiva de Cyberpunk 2077 añade nuevo distrito completo",
    category: "actualizaciones",
    date: "2025-10-16",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800",
    excerpt: "CD Projekt RED sorprende con contenido gratuito que expande Night City significativamente.",
    content: "CD Projekt RED ha lanzado la actualización 2.5 de Cyberpunk 2077, que incluye un nuevo distrito llamado 'Pacifica Norte' completamente explorable. Esta expansión gratuita añade más de 15 horas de contenido nuevo, incluyendo misiones secundarias, personajes únicos y nuevas mecánicas de gameplay. El estudio polaco continúa su compromiso de mejorar el juego tras su problemático lanzamiento en 2020. La actualización también incluye mejoras de rendimiento, nuevas opciones de personalización y un sistema de romance expandido. Los jugadores de PC, PlayStation 5 y Xbox Series X/S pueden descargar la actualización ahora mismo.",
    tags: ["Cyberpunk 2077", "CD Projekt", "Actualización", "RPG"],
    featured: false
  },
  {
    id: 5,
    title: "NVIDIA RTX 5090 promete el doble de rendimiento que la 4090",
    category: "hardware",
    date: "2025-10-15",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800",
    excerpt: "La nueva generación de tarjetas gráficas de NVIDIA revolucionará el gaming en 4K y 8K.",
    content: "NVIDIA ha presentado oficialmente su serie RTX 50, encabezada por la impresionante RTX 5090. Según los benchmarks oficiales, esta tarjeta ofrece hasta el doble de rendimiento en ray tracing comparado con la generación anterior. Con 24GB de VRAM GDDR7 y la nueva arquitectura Blackwell, la RTX 5090 es capaz de ejecutar juegos en 8K a 60 FPS con configuraciones ultra. El precio de lanzamiento será de $1,999 dólares, con disponibilidad prevista para diciembre de 2025. NVIDIA también anunció las RTX 5080, 5070 Ti y 5070, ofreciendo opciones para diferentes presupuestos.",
    tags: ["NVIDIA", "RTX 5090", "GPU", "Hardware"],
    featured: true
  },
  {
    id: 6,
    title: "Hollow Knight Silksong finalmente recibe fecha de lanzamiento",
    category: "lanzamientos",
    date: "2025-10-14",
    image: "imagenes/hollow_knight_silksong.jpg",
    excerpt: "Tras años de espera, Team Cherry confirma el lanzamiento de la secuela más anticipada.",
    content: "Team Cherry ha terminado la larga espera de los fans al confirmar que Hollow Knight: Silksong se lanzará el 14 de febrero de 2026. El anuncio se realizó mediante un espectacular tráiler cinemático que muestra nuevas áreas, enemigos y habilidades de Hornet. El juego promete ser significativamente más grande que su predecesor, con más de 150 nuevos enemigos, 12 áreas principales y docenas de jefes desafiantes. Silksong estará disponible en Nintendo Switch, PlayStation 5, Xbox Series X/S y PC, con lanzamiento simultáneo en Game Pass. Los desarrolladores confirmaron que el juego está completo y este tiempo extra se ha utilizado para pulir cada detalle.",
    tags: ["Hollow Knight", "Indie", "Metroidvania", "Team Cherry"],
    featured: false
  },
  {
    id: 7,
    title: "League of Legends Worlds 2025: T1 busca su quinto título mundial",
    category: "esports",
    date: "2025-10-13",
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800",
    excerpt: "El campeonato mundial de LoL llega a su fase final con equipos legendarios enfrentándose.",
    content: "El Campeonato Mundial de League of Legends 2025 ha llegado a las semifinales con matchups épicos. T1, liderado por el legendario Faker, se enfrentará a Gen.G en lo que promete ser una de las series más intensas del torneo. Con cuatro títulos mundiales en su historial, T1 busca consolidarse como la dinastía más dominante en la historia de los esports. El torneo, celebrado en Londres, ha batido récords de asistencia con más de 20,000 espectadores en el O2 Arena. La final se celebrará el 27 de octubre, con un fondo de premios de $2.5 millones. Riot Games ha confirmado que Worlds 2026 se realizará en Seúl, Corea del Sur.",
    tags: ["League of Legends", "Worlds", "T1", "Esports"],
    featured: false
  },
  {
    id: 8,
    title: "Microsoft adquiere estudio independiente detrás de éxito viral",
    category: "industria",
    date: "2025-10-12",
    image: "https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=800",
    excerpt: "Xbox Game Studios expande su portafolio con la compra de un prometedor estudio indie.",
    content: "Microsoft ha anunciado la adquisición de Moonlight Studios, el equipo responsable del exitoso juego indie 'Echoes of Tomorrow' que vendió más de 5 millones de copias. Esta es la primera adquisición importante de Xbox desde la compra de Activision Blizzard. Moonlight Studios continuará operando de manera independiente bajo el paraguas de Xbox Game Studios, con acceso a mayores recursos y presupuesto para sus futuros proyectos. Phil Spencer, CEO de Microsoft Gaming, confirmó que todos los juegos futuros del estudio estarán disponibles en Game Pass desde el día de lanzamiento. Los términos financieros del acuerdo no fueron revelados.",
    tags: ["Microsoft", "Xbox", "Adquisición", "Industria"],
    featured: false
  },
  {
    id: 9,
    title: "Fortnite Capítulo 5 introduce mecánicas de construcción revolucionarias",
    category: "actualizaciones",
    date: "2025-10-11",
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800",
    excerpt: "Epic Games reinventa su battle royale con cambios fundamentales que dividen a la comunidad.",
    content: "Epic Games ha lanzado el Capítulo 5 de Fortnite con cambios masivos al sistema de construcción que han generado reacciones mixtas. El nuevo 'Sistema de Construcción Dinámica' permite a los jugadores construir estructuras que responden al terreno y clima, con física mejorada y nuevos materiales. Además, se ha introducido un modo permanente sin construcción para jugadores que prefieren el combate directo. El mapa ha sido completamente rediseñado con biomas únicos, incluyendo una zona volcánica activa y ruinas subacuáticas explorables. La actualización también incluye colaboraciones con marcas populares y un nuevo pase de batalla con más de 100 ítems desbloqueables.",
    tags: ["Fortnite", "Battle Royale", "Epic Games", "Actualización"],
    featured: true
  },
  {
    id: 10,
    title: "Steam Deck 2 confirmado para 2026 con potencia comparable a PS5",
    category: "hardware",
    date: "2025-10-10",
    image: "https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=800",
    excerpt: "Valve anuncia la segunda generación de su exitosa consola portátil con mejoras significativas.",
    content: "Valve Corporation ha confirmado oficialmente el desarrollo del Steam Deck 2, con lanzamiento previsto para el segundo trimestre de 2026. La nueva versión contará con un procesador AMD custom basado en arquitectura RDNA 4, ofreciendo rendimiento comparable a una PlayStation 5 en un formato portátil. La pantalla OLED de 8 pulgadas tendrá resolución de 1200p y tasa de refresco variable hasta 120Hz. La batería mejorada promete 6-8 horas de juego continuo, mientras que el almacenamiento base será de 512GB con opción de expansión. El precio inicial se estima en $549 dólares para el modelo básico. Valve garantiza compatibilidad total con la biblioteca de juegos del Steam Deck original.",
    tags: ["Steam Deck", "Valve", "Handheld", "Hardware"],
    featured: false
  },
  {
    id: 11,
    title: "Final Fantasy XVII anunciado con nuevo sistema de combate en tiempo real",
    category: "lanzamientos",
    date: "2025-10-09",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
    excerpt: "Square Enix revela el próximo capítulo de su legendaria saga con cambios revolucionarios.",
    content: "Square Enix ha sorprendido a los fans con el anuncio de Final Fantasy XVII durante un evento especial en Tokio. El juego promete ser el más ambicioso de la saga, con un sistema de combate completamente en tiempo real desarrollado en colaboración con PlatinumGames. La historia seguirá a un nuevo elenco de personajes en un mundo de fantasía steampunk, mezclando elementos clásicos de FF con innovaciones modernas. El juego será exclusivo de PlayStation 5 durante un año antes de llegar a PC y Xbox. Se utilizará Unreal Engine 5 para crear los entornos más detallados de la serie. El lanzamiento está programado para finales de 2027.",
    tags: ["Final Fantasy", "Square Enix", "JRPG", "Anuncio"],
    featured: true
  },
  {
    id: 12,
    title: "Overwatch 3 en desarrollo: Blizzard busca redención tras controversias",
    category: "industria",
    date: "2025-10-08",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    excerpt: "Documentos filtrados sugieren que Blizzard está trabajando en una tercera entrega del shooter.",
    content: "Documentos internos filtrados revelan que Blizzard Entertainment está en las primeras etapas de desarrollo de Overwatch 3. Después de las críticas recibidas por Overwatch 2, el estudio busca reinventar la franquicia con un modo campaña completo para un jugador y nuevas mecánicas de juego. El proyecto, con nombre en código 'Echo', estaría siendo desarrollado por un equipo completamente nuevo bajo la supervisión de Aaron Keller. Blizzard aún no ha comentado oficialmente sobre estas filtraciones, pero fuentes cercanas sugieren un posible anuncio en la BlizzCon 2026. El juego buscaría volver a las raíces del Overwatch original mientras incorpora lecciones aprendidas.",
    tags: ["Overwatch", "Blizzard", "Shooter", "Rumor"],
    featured: false
  },
  {
    id: 13,
    title: "Counter-Strike 3 oficialmente en desarrollo con Source 3 Engine",
    category: "lanzamientos",
    date: "2025-10-07",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800",
    excerpt: "Valve confirma que está trabajando en la próxima evolución de su legendario shooter táctico.",
    content: "Valve ha confirmado que Counter-Strike 3 está en desarrollo activo utilizando el nuevo Source 3 Engine. Esta será la mayor actualización de la franquicia en más de una década. El juego contará con gráficos completamente renovados usando ray tracing global, física destructible limitada y un nuevo sistema de audio espacial. Los mapas clásicos como Dust 2 y Mirage serán completamente reconstruidos manteniendo su esencia competitiva. Valve promete un motor anti-trampas de nueva generación y mejoras significativas en los servidores para reducir la latencia. El lanzamiento está previsto para 2026, con una beta cerrada comenzando a principios del próximo año para profesionales de esports.",
    tags: ["Counter-Strike", "Valve", "FPS", "Esports"],
    featured: false
  },
  {
    id: 14,
    title: "Nintendo Switch 2 soportará 4K y retrocompatibilidad total",
    category: "hardware",
    date: "2025-10-06",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800",
    excerpt: "Especificaciones filtradas revelan las capacidades de la nueva consola híbrida de Nintendo.",
    content: "Fuentes confiables han revelado las especificaciones completas de la Nintendo Switch 2, cuyo anuncio oficial se espera para noviembre. La consola contará con un chip custom NVIDIA basado en arquitectura Ampere, permitiendo juegos en 4K cuando esté conectada al dock. En modo portátil, la pantalla OLED de 8 pulgadas funcionará a 1080p. La retrocompatibilidad será total, tanto física como digital, con todos los juegos de Switch original. La batería mejorada ofrecerá 7 horas de autonomía, mientras que los Joy-Con tendrán detección magnética mejorada. El almacenamiento interno será de 256GB, con ranura para tarjetas microSD de hasta 2TB. El precio estimado es de $449 dólares.",
    tags: ["Nintendo", "Switch 2", "Consola", "Hardware"],
    featured: true
  },
  {
    id: 15,
    title: "Destiny 3 anunciado tras 10 años de Destiny 2",
    category: "lanzamientos",
    date: "2025-10-05",
    image: "https://images.unsplash.com/photo-1551103782-8ab3e98c8f3f?w=800",
    excerpt: "Bungie revela que está trabajando en una secuela completa de su shooter looter.",
    content: "Bungie ha anunciado oficialmente Destiny 3, marcando el final de la era de Destiny 2 que duró una década. El nuevo juego promete un soft reboot de la franquicia, manteniendo la esencia del shooter looter mientras introduce cambios fundamentales. Los jugadores comenzarán desde cero, pero habrá recompensas especiales por veteranos. El juego utilizará un motor gráfico completamente nuevo desarrollado específicamente para la nueva generación de consolas. Bungie confirmó que habrá un modelo de expansiones anuales similar, pero sin las temporadas que causaron burnout en muchos jugadores. Destiny 3 llegará en 2027 a PlayStation 5, Xbox Series X/S y PC, con desarrollo paralelo de versiones nativas para PS6.",
    tags: ["Destiny", "Bungie", "Looter Shooter", "MMO"],
    featured: false
  },
  {
    id: 16,
    title: "AMD Radeon RX 8000 desafía el dominio de NVIDIA en ray tracing",
    category: "hardware",
    date: "2025-10-04",
    image: "https://images.unsplash.com/photo-1587202372583-49330a15584d?w=800",
    excerpt: "La nueva generación de GPUs de AMD promete competir directamente con las RTX 5000.",
    content: "AMD ha presentado su serie Radeon RX 8000, liderada por la impresionante RX 8900 XTX. Esta generación marca un salto significativo en rendimiento de ray tracing, donde AMD históricamente ha quedado atrás de NVIDIA. La nueva arquitectura RDNA 4 incluye cores de ray tracing de tercera generación y tecnología FSR 4 con IA dedicada. La RX 8900 XTX con 24GB de VRAM se posiciona como competencia directa de la RTX 5090, pero a un precio de $1,599 dólares, $400 menos que su rival. AMD promete disponibilidad amplia desde el lanzamiento en noviembre. Los benchmarks independientes muestran paridad en rasterización y un 85% del rendimiento en ray tracing.",
    tags: ["AMD", "Radeon", "GPU", "Hardware"],
    featured: false
  },
  {
    id: 17,
    title: "Minecraft 2 en desarrollo: Microsoft confirma secuela oficial",
    category: "industria",
    date: "2025-10-03",
    image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800",
    excerpt: "Después de 16 años, el juego más vendido de la historia tendrá una secuela.",
    content: "Microsoft ha confirmado que Mojang Studios está desarrollando Minecraft 2, una secuela completa del juego más vendido de todos los tiempos. El nuevo juego utilizará un motor gráfico moderno con soporte para ray tracing nativo, mientras mantiene la estética de bloques icónica. Las características principales incluyen chunks infinitamente grandes, dimensiones expandidas, nuevos biomas y un sistema de física mejorado. La compatibilidad cruzada será total entre todas las plataformas desde el lanzamiento. Los jugadores podrán importar sus mundos de Minecraft original, aunque con algunas limitaciones técnicas. El juego se lanzará en 2028 y seguirá el modelo de actualización continua del original.",
    tags: ["Minecraft", "Microsoft", "Mojang", "Sandbox"],
    featured: true
  },
  {
    id: 18,
    title: "Genshin Impact anuncia expansión a consolas de próxima generación",
    category: "actualizaciones",
    date: "2025-10-02",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800",
    excerpt: "HoYoverse optimiza su exitoso gacha para aprovechar el hardware de nueva generación.",
    content: "HoYoverse ha anunciado una actualización masiva para Genshin Impact que optimizará el juego para PlayStation 5 Pro y Xbox Series X. La versión mejorada incluirá texturas 4K, ray tracing en tiempo real, 60 FPS estables y tiempos de carga reducidos a segundos. La actualización será gratuita para todos los jugadores actuales y llegará en diciembre. Además, se anunció la región de Natlan Parte 2, que duplicará el tamaño del mapa actual con nuevos personajes, misiones y mecánicas. El juego, que ha generado más de $5 mil millones desde su lanzamiento, continúa expandiéndose con contenido regular cada seis semanas.",
    tags: ["Genshin Impact", "HoYoverse", "Gacha", "Actualización"],
    featured: false
  },
  {
    id: 19,
    title: "Call of Duty: Black Ops 7 vuelve a la Guerra Fría con campaña narrativa",
    category: "lanzamientos",
    date: "2025-10-01",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    excerpt: "Activision regresa a las raíces de Black Ops con una historia enfocada en espionaje.",
    content: "Activision ha revelado Call of Duty: Black Ops 7, que llevará a los jugadores de vuelta a los años 80 en una historia de espionaje ambientada durante la Guerra Fría. Desarrollado por Treyarch, el juego promete una campaña de 12 horas con múltiples finales basados en decisiones del jugador. El modo zombies regresa con mapas más grandes y una historia conectada. El multijugador incluirá 16 mapas al lanzamiento, el mayor número en años. La integración con Warzone continuará, pero con un mapa específico de Black Ops separado. El lanzamiento está programado para noviembre de 2025 en todas las plataformas, incluido Game Pass desde el día uno.",
    tags: ["Call of Duty", "Activision", "Shooter", "Black Ops"],
    featured: false
  },
  {
    id: 20,
    title: "Elden Ring 2 oficialmente confirmado por FromSoftware y Bandai Namco",
    category: "lanzamientos",
    date: "2025-09-30",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800",
    excerpt: "La secuela del revolucionario souls-like llegará en 2027 con mundo abierto expandido.",
    content: "FromSoftware y Bandai Namco han confirmado que Elden Ring 2 está en desarrollo activo, con Hidetaka Miyazaki nuevamente como director. El juego expandirá el concepto del original con un mapa tres veces más grande, incluyendo mazmorras legacy más extensas y nuevas mecánicas de exploración vertical. George R.R. Martin regresa para escribir la mitología del nuevo mundo. El combate incorporará lecciones de Sekiro con un sistema de parrys mejorado, mientras mantiene la libertad de construcción de personajes de Elden Ring. El multijugador cooperativo será más robusto, permitiendo equipos de hasta 4 jugadores. El lanzamiento está previsto para 2027 en PS5, Xbox Series X/S y PC.",
    tags: ["Elden Ring", "FromSoftware", "Souls-like", "RPG"],
    featured: true
  }
];

// ============================================
// VARIABLES GLOBALES
// ============================================

let currentCategory = 'all';
let displayedNewsCount = 6;
const newsPerLoad = 6;

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', options);
}

function getCategoryLabel(category) {
  const labels = {
    'lanzamientos': 'Lanzamientos',
    'actualizaciones': 'Actualizaciones',
    'esports': 'Esports',
    'hardware': 'Hardware',
    'industria': 'Industria'
  };
  return labels[category] || category;
}

// ============================================
// SISTEMA DE PARTÍCULAS
// ============================================

function createParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    particlesContainer.appendChild(particle);
  }
}

// ============================================
// RENDERIZAR NOTICIAS
// ============================================

function renderNews() {
  const newsGrid = document.getElementById('newsGrid');
  const loadingSpinner = document.getElementById('loadingSpinner');
  
  if (!newsGrid) return;
  
  loadingSpinner.style.display = 'flex';
  newsGrid.innerHTML = '';
  
  setTimeout(() => {
    const filteredNews = currentCategory === 'all' 
      ? newsData 
      : newsData.filter(news => news.category === currentCategory);
    
    const newsToDisplay = filteredNews.slice(0, displayedNewsCount);
    
    loadingSpinner.style.display = 'none';
    
    newsToDisplay.forEach((news, index) => {
      const newsCard = document.createElement('article');
      newsCard.className = 'news-card';
      newsCard.style.animationDelay = `${index * 0.1}s`;
      
      newsCard.innerHTML = `
        <div class="news-image">
          <img src="${news.image}" alt="${news.title}" loading="lazy">
          <span class="news-badge">${getCategoryLabel(news.category)}</span>
        </div>
        <div class="news-content">
          <h3 class="news-title">${news.title}</h3>
          <p class="news-excerpt">${news.excerpt}</p>
          <div class="news-footer">
            <span class="news-date">📅 ${formatDate(news.date)}</span>
            <button class="read-more-btn" data-id="${news.id}">Leer más →</button>
          </div>
        </div>
      `;
      
      newsGrid.appendChild(newsCard);
    });
    
    updateLoadMoreButton(filteredNews.length);
    addReadMoreListeners();
  }, 500);
}

// ============================================
// ACTUALIZAR BOTÓN "CARGAR MÁS"
// ============================================

function updateLoadMoreButton(totalNews) {
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (!loadMoreBtn) return;
  
  if (displayedNewsCount >= totalNews) {
    loadMoreBtn.style.display = 'none';
  } else {
    loadMoreBtn.style.display = 'block';
  }
}

// ============================================
// CARGAR MÁS NOTICIAS
// ============================================

function loadMoreNews() {
  displayedNewsCount += newsPerLoad;
  renderNews();
}

// ============================================
// FILTRAR NOTICIAS POR CATEGORÍA
// ============================================

function filterNews(category) {
  currentCategory = category;
  displayedNewsCount = 6;
  
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });
  
  renderNews();
  
  const newsSection = document.querySelector('.news-section');
  if (newsSection) {
    newsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ============================================
// MODAL DE NOTICIAS
// ============================================

function openNewsModal(newsId) {
  const news = newsData.find(n => n.id === parseInt(newsId));
  if (!news) return;
  
  const modal = document.getElementById('newsModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDate = document.getElementById('modalDate');
  const modalCategory = document.getElementById('modalCategory');
  const modalContent = document.getElementById('modalContent');
  const modalTags = document.getElementById('modalTags');
  
  modalImage.src = news.image;
  modalImage.alt = news.title;
  modalTitle.textContent = news.title;
  modalDate.textContent = formatDate(news.date);
  modalCategory.textContent = getCategoryLabel(news.category);
  modalContent.textContent = news.content;
  
  modalTags.innerHTML = '';
  news.tags.forEach(tag => {
    const tagElement = document.createElement('span');
    tagElement.className = 'tag';
    tagElement.textContent = `#${tag}`;
    modalTags.appendChild(tagElement);
  });
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeNewsModal() {
  const modal = document.getElementById('newsModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ============================================
// EVENT LISTENERS
// ============================================

function addReadMoreListeners() {
  const readMoreButtons = document.querySelectorAll('.read-more-btn');
  readMoreButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const newsId = btn.dataset.id;
      openNewsModal(newsId);
    });
  });
}

function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      if (href.length > 1) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

function setupHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
      header.classList.remove('scroll-up');
      header.style.background = 'rgba(15, 15, 35, 0.9)';
      return;
    }
    
    if (currentScroll > 100) {
      header.style.background = 'rgba(15, 15, 35, 0.95)';
      header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
      header.style.background = 'rgba(15, 15, 35, 0.9)';
      header.style.boxShadow = 'none';
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
      header.classList.remove('scroll-up');
      header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
      header.classList.remove('scroll-down');
      header.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
  });
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Crear partículas
  createParticles();
  
  // Configurar scroll suave
  setupSmoothScroll();
  
  // Configurar header scroll
  setupHeaderScroll();
  
  // Renderizar noticias iniciales (solo si estamos en la página de noticias)
  if (document.getElementById('newsGrid')) {
    renderNews();
    
    // Configurar filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        filterNews(category);
      });
    });
    
    // Configurar botón "Cargar más"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', loadMoreNews);
    }
    
    // Configurar modal
    const closeModalBtn = document.getElementById('closeModal');
    const modal = document.getElementById('newsModal');
    
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeNewsModal);
    }
    
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeNewsModal();
        }
      });
    }
    
    // Cerrar modal con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeNewsModal();
      }
    });
  }
  
  // Scroll al inicio
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Mensaje de bienvenida en consola
  console.log('%c¡Bienvenido a GameVerse! 🎮', 'color: #4ecdc4; font-size: 20px; font-weight: bold;');
  console.log('%cDisfruta explorando las últimas noticias de gaming!', 'color: #ff6b6b; font-size: 14px;');
});