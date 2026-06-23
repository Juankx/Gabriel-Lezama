export const defaultContent = {
  site: {
    brandName: 'GABRIEL',
    brandSubtitle: 'DISEÑADOR',
    pageTitle: 'Gabriel - Diseñador Gráfico | Portafolio Profesional',
    metaDescription:
      'Portafolio profesional de Gabriel - Diseñador gráfico especializado en diseño para impresión, folletos y material publicitario',
  },
  hero: {
    highlight1: 'diseño para impresión',
    highlight2: 'folletos',
    highlight3: 'material publicitario',
    ctaText: 'Ver Portafolio',
    skills: [
      { label: 'Branding', icon: 'Palette' },
      { label: 'Folletos', icon: 'FileText' },
      { label: 'Impresión', icon: 'Printer' },
    ],
    videoSrc: '/videos/FondoPalmerasVideo.mp4',
  },
  sobreMi: {
    profileInitial: 'G',
    profileImage: '',
    paragraph1:
      'Soy un diseñador gráfico apasionado con más de 5 años de experiencia creando material impreso de alta calidad. Mi enfoque combina creatividad, funcionalidad y atención al detalle para entregar piezas que no solo se ven bien en pantalla, sino que también lucen impecables en la imprenta.',
    paragraph2:
      'Me especializo en folletos, catálogos, tarjetas de presentación, flyers, empaques y todo tipo de material publicitario para impresión. Cada proyecto es una oportunidad para crear piezas tangibles que conecten con la audiencia.',
    tools: ['Photoshop', 'Illustrator', 'InDesign', 'Acrobat', 'Pre-prensa'],
    skills: [
      'Tipografía',
      'Composición',
      'Teoría del Color',
      'Maquetación',
      'Pre-prensa',
      'Sangrado y Márgenes',
      'Gestión de Proyectos',
      'Comunicación Visual',
    ],
  },
  portafolio: {
    subtitle:
      'Una selección de mis mejores trabajos de diseño para impresión: folletos, catálogos, branding y material publicitario.',
    categories: ['Todos', 'Folletos', 'Branding', 'Editorial', 'Publicidad', 'Empaque', 'Menús', 'Eventos'],
    projects: [
      {
        id: 1,
        title: 'Folleto Corporativo - TechCorp',
        category: 'Folletos',
        description:
          'Tríptico informativo para empresa de tecnología con diseño limpio y jerarquía visual clara.',
        image: '/projects/01-folleto-techcorp.png',
        tags: ['Tríptico', 'Corporativo', 'Impresión'],
      },
      {
        id: 2,
        title: 'Empaque - EcoFood',
        category: 'Empaque',
        description:
          'Diseño de etiquetas y empaques para línea de productos orgánicos con enfoque eco-friendly.',
        image: '/projects/02-empaque-ecofood.png',
        tags: ['Etiquetas', 'Packaging', 'Alimentos'],
      },
      {
        id: 3,
        title: 'Catálogo de Productos - ModaStyle',
        category: 'Editorial',
        description:
          'Catálogo impreso de 24 páginas para colección de temporada con maquetación editorial.',
        image: '/projects/03-catalogo-modastyle.png',
        tags: ['Catálogo', 'Editorial', 'Moda'],
      },
      {
        id: 4,
        title: 'Tarjetas y Papelería - StartupHub',
        category: 'Branding',
        description:
          'Kit de papelería corporativa: tarjetas de presentación, sobres y carpeta institucional.',
        image: '/projects/04-papeleria-startuphub.png',
        tags: ['Tarjetas', 'Papelería', 'Branding'],
      },
      {
        id: 5,
        title: 'Flyers Promocionales - Fashion Brand',
        category: 'Publicidad',
        description:
          'Serie de flyers y volantes para campaña de temporada con diseño impactante.',
        image: '/projects/05-flyers-fashion-brand.png',
        tags: ['Flyers', 'Volantes', 'Promoción'],
      },
      {
        id: 6,
        title: 'Revista - Design Quarterly',
        category: 'Editorial',
        description:
          'Diseño editorial para revista trimestral con tipografía creativa y composición innovadora.',
        image: '/projects/06-revista-design-quarterly.png',
        tags: ['Revista', 'Tipografía', 'Maquetación'],
      },
      {
        id: 7,
        title: 'Menú de Restaurante - La Cocina',
        category: 'Menús',
        description:
          'Menú impreso para restaurante con diseño elegante y fácil lectura para el comensal.',
        image: '/projects/07-menu-la-cocina.png',
        tags: ['Menú', 'Restaurante', 'Impresión'],
      },
      {
        id: 8,
        title: 'Poster - Festival de Música',
        category: 'Eventos',
        description:
          'Cartel promocional para festival de música con diseño impactante y tipografía dinámica.',
        image: '/projects/08-poster-festival-musica.png',
        tags: ['Poster', 'Eventos', 'Tipografía'],
      },
    ],
  },
  servicios: {
    subtitle:
      'Ofrezco servicios de diseño gráfico enfocados en impresión para que tu marca destaque con material tangible y profesional.',
    ctaTitle: '¿Tienes un proyecto en mente?',
    ctaText:
      'Estoy aquí para ayudarte a convertir tus ideas en diseños impactantes. Contáctame para discutir tu proyecto y obtener una propuesta personalizada.',
    ctaButton: 'Iniciar Proyecto',
    services: [
      {
        id: 1,
        title: 'Folletos y Brochures',
        description:
          'Diseño de folletos, dípticos y trípticos informativos con composición clara y atractiva.',
        icon: 'FileText',
        color: 'from-blue-500 to-blue-600',
        features: ['Dípticos y Trípticos', 'Folletos Informativos', 'Catálogos Cortos', 'Archivos Listos para Imprimir'],
      },
      {
        id: 2,
        title: 'Branding Impreso',
        description:
          'Identidad visual aplicada a material impreso: tarjetas, papelería y señalética corporativa.',
        icon: 'Palette',
        color: 'from-green-500 to-green-600',
        features: ['Tarjetas de Presentación', 'Papelería Corporativa', 'Sobres y Carpetas', 'Manual de Marca'],
      },
      {
        id: 3,
        title: 'Material Publicitario',
        description: 'Flyers, posters, banners y piezas promocionales para campañas y eventos.',
        icon: 'Megaphone',
        color: 'from-purple-500 to-purple-600',
        features: ['Flyers', 'Posters', 'Banners', 'Volantes'],
      },
      {
        id: 4,
        title: 'Diseño Editorial',
        description: 'Maquetación de revistas, catálogos, libros y publicaciones impresas profesionales.',
        icon: 'BookOpen',
        color: 'from-red-500 to-red-600',
        features: ['Revistas', 'Catálogos', 'Libros', 'Informes'],
      },
      {
        id: 5,
        title: 'Empaque y Etiquetas',
        description: 'Diseño de empaques, etiquetas y stickers que destaquen en el punto de venta.',
        icon: 'Layers',
        color: 'from-indigo-500 to-indigo-600',
        features: ['Cajas y Bolsas', 'Etiquetas de Producto', 'Stickers', 'Packaging'],
      },
      {
        id: 6,
        title: 'Invitaciones y Eventos',
        description: 'Piezas impresas para bodas, conferencias, lanzamientos y celebraciones especiales.',
        icon: 'Calendar',
        color: 'from-yellow-500 to-yellow-600',
        features: ['Invitaciones', 'Programas', 'Credenciales', 'Menús de Evento'],
      },
      {
        id: 7,
        title: 'Menús y Señalética',
        description: 'Menús para restaurantes, carteles informativos y material de señalización impresa.',
        icon: 'CreditCard',
        color: 'from-pink-500 to-pink-600',
        features: ['Menús de Restaurante', 'Carteles', 'Señalética', 'Display de Punto de Venta'],
      },
      {
        id: 8,
        title: 'Pre-prensa',
        description: 'Preparación de archivos finales optimizados para imprenta con los estándares correctos.',
        icon: 'Printer',
        color: 'from-orange-500 to-orange-600',
        features: ['Archivos PDF/X', 'Sangrado y Márgenes', 'Perfiles de Color', 'Revisión Final'],
      },
    ],
  },
  testimonios: {
    subtitle:
      'Testimonios de clientes satisfechos que han confiado en mi trabajo para llevar sus proyectos al siguiente nivel.',
    items: [
      {
        id: 1,
        name: 'María González',
        company: 'CEO, TechStartup',
        avatar: 'MG',
        rating: 5,
        text: 'Gabriel diseñó nuestro folleto corporativo y la papelería de la empresa. El material impreso quedó impecable y la imprenta no tuvo ningún problema con los archivos. Muy profesional.',
        color: 'from-blue-500 to-blue-600',
      },
      {
        id: 2,
        name: 'Carlos Rodríguez',
        company: 'Director de Marketing, EcoFood',
        avatar: 'CR',
        rating: 5,
        text: 'Las etiquetas y empaques que creó Gabriel para nuestra línea de productos orgánicos se ven increíbles en el punto de venta. Comunican perfectamente nuestros valores de sostenibilidad.',
        color: 'from-green-500 to-green-600',
      },
      {
        id: 3,
        name: 'Ana Martínez',
        company: 'Fundadora, FashionBrand',
        avatar: 'AM',
        rating: 5,
        text: 'El catálogo de temporada que diseñó Gabriel fue un éxito total. La maquetación, tipografía y calidad de impresión superaron nuestras expectativas. Lo recomiendo sin dudarlo.',
        color: 'from-purple-500 to-purple-600',
      },
      {
        id: 4,
        name: 'Luis Fernández',
        company: 'Dueño, Restaurante La Cocina',
        avatar: 'LF',
        rating: 5,
        text: 'Nuestro menú impreso quedó elegante y fácil de leer. Gabriel entendió exactamente la imagen que queríamos transmitir. Los clientes siempre elogian el diseño.',
        color: 'from-orange-500 to-orange-600',
      },
      {
        id: 5,
        name: 'Sofia Herrera',
        company: 'Organizadora, Festival Sonoro',
        avatar: 'SH',
        rating: 5,
        text: 'Los posters y flyers para nuestro festival de música fueron impactantes. Gabriel manejó perfectamente los plazos de impresión y entregó archivos listos para producción.',
        color: 'from-pink-500 to-pink-600',
      },
    ],
    stats: [
      { number: '50+', label: 'Proyectos Completados' },
      { number: '100%', label: 'Clientes Satisfechos' },
      { number: '5+', label: 'Años de Experiencia' },
      { number: '100%', label: 'Archivos Listos para Imprimir' },
    ],
  },
  contacto: {
    subtitle:
      '¿Tienes un proyecto en mente? Me encantaría escuchar sobre tu idea y ayudarte a convertirla en realidad. ¡Contáctame!',
    infoText:
      'Estoy disponible para proyectos freelance y colaboraciones. Responde rápidamente a todas las consultas y me encanta discutir nuevas ideas y oportunidades.',
    email: 'gabriel@disenador.com',
    phone: '+593 95 889 6356',
    location: 'Quito, Ecuador',
    formPlaceholder: 'Cuéntame sobre tu folleto, catálogo o material impreso...',
    socialLinks: [
      { name: 'Instagram', url: 'https://instagram.com', color: 'from-pink-500 to-purple-600' },
      { name: 'Behance', url: 'https://behance.net', color: 'from-blue-600 to-blue-700' },
      { name: 'Dribbble', url: 'https://dribbble.com', color: 'from-pink-400 to-red-500' },
      { name: 'LinkedIn', url: 'https://linkedin.com', color: 'from-blue-700 to-blue-800' },
    ],
  },
  footer: {
    description:
      'Diseñador gráfico especializado en material impreso: folletos, catálogos, branding y publicidad. Transformando ideas en piezas tangibles de alta calidad.',
    newsletterTitle: '¿Quieres estar al día?',
    newsletterText:
      'Suscríbete a mi newsletter para recibir novedades, consejos de diseño para impresión y ofertas especiales.',
    email: 'gabriel@disenador.com',
    phone: '+593 95 889 6356',
    location: 'Quito, Ecuador',
  },
};
