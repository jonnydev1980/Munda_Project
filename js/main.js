/* ============================================================
   MUNDA — main.js v3
   i18n (EN/DE), preloader, navigation, scroll reveals,
   scrollspy, progress bar, back-to-top, videos, form, diagram
   ============================================================ */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================
     I18N — EN / DE
     ========================================================== */
  const I18N = {
    en: {
      meta_title: 'MUNDA KOSOVA — Textile Lighting Systems',
      meta_desc: 'MUNDA KOSOVA — textile lighting systems for the interior of tomorrow. LED-based light, woven into technical textiles. Pristina, Kosovo.',
      skip: 'Skip to content',
      nav_technology: 'Technology', nav_applications: 'Applications', nav_company: 'Company',
      nav_careers: 'Careers', nav_contact: 'Contact', nav_cta: 'Get in touch',
      lang_group: 'Language', menu_open: 'Open menu', menu_close: 'Close menu', to_top: 'Back to top',
      game_title: 'Design Your Light',
      game_desc: 'Design the textile lighting system of your interior — live. Color, shape, intensity, animation and lighting zones.',
      game_launch: 'Launch experience',
      game_btn: 'Open experience', game_close: 'Close game panel', game_label: 'Play',
      hero_kicker: 'MUNDA KOSOVA — Textile Lighting Systems',
      hero_title_1: 'MUNDA', hero_title_2: 'KOSOVA',
      hero_sub: 'Textile lighting systems for the interior of tomorrow.',
      hero_cta_tech: 'Explore Technology', hero_cta_contact: 'Contact MUNDA',
      scroll_hint: 'SCROLL', coords: '42.66° N — 21.17° E',
      ticker_1: 'LARGE-AREA ILLUMINATION', ticker_2: 'FREE-FORM SHAPES', ticker_3: 'DYNAMIC LIGHT',
      ticker_4: 'ULTRA-THIN · <5 MM LIGHT GUIDE', ticker_5: 'CRASH-SAFE ZONES',
      ticker_6: 'FLEXIBLE & DRAPEABLE', ticker_7: 'LATERAL + AXIAL EMISSION', ticker_8: 'SERIES-PRODUCTION READY',
      partners_label: 'Series production · certified',
      p_audi_sub: 'World premiere 2024', p_parent_sub: 'Parent company', p_iso_sub: 'ISO 9001:2015',
      sec_idea: 'The idea',
      idea_head: 'Combine expertise in technical textiles with knowledge of LED-based light technology — and you create something that\u2019s <em>really new</em>.',
      idea_p1: 'A new technology. One that opens up entirely new possibilities — for innovative technical lighting applications in the automotive industry and in many other industries. Welcome to the world of textile light.',
      idea_p2: 'Welcome to MUNDA.',
      fact1_dd: 'Founded in Erkrath by AUNDE & MENTOR as equal partners',
      fact2_dd: 'Total thickness of the light guide — for its entire design',
      fact3_dd: 'World premiere in series production — Audi A3 facelift',
      fact4_dd: 'Quality management certified by TÜV Rheinland Cert GmbH',
      sec_tech: 'Technology',
      tech_head: 'Textile light.<br><em>Engineered.</em>',
      tech_p1: 'Textile lighting systems consist of one or more LED light sources and a textile material — individual fibres or a fabric — that acts as the <strong>light guide</strong>.',
      tech_p2: 'Clear plastic optical fibres (POFs) made from PMMA are woven — as weft threads — with warp threads of white polyester to form light-guiding fibre mats. The light-guiding fibres are combined in a ferrule and connected to the LED modules. Light is emitted at the side of the fibre (<em>lateral emission</em>), activated exactly where it is wanted by individual light-scattering surface structures. A top fabric covers the mat; optionally a diffusor fabric and a reflector layer are added. Leave the mat unactivated, and light exits at the end — <em>axial emission</em> — the basis for linear lighting.',
      svg_cover: 'top fabric', svg_layers: 'diffusor / reflector (optional)',
      svg_mat: 'light-guiding fibre mat — POF weft × white-polyester warp',
      svg_emit: 'lateral emission — activated zone', svg_ferrule: 'ferrule',
      svg_led: 'LED module', svg_led_sub: 'monochrome · white · RGB',
      svg_axial: 'axial emission →', svg_linear: 'linear lighting',
      diagram_label: 'How it works',
      diagram_default: 'An LED module feeds light into woven optical fibres. The fibres guide the light along the mat — and release it exactly where light-scattering surface structures activate it. Hover the numbered points to explore each layer.',
      dg_led: 'The LED module — an integrated LED (monochrome, white or RGB), its driver and thermal elements — generates the light.',
      dg_ferrule: 'The ferrule combines the light-guiding individual fibres and connects them to the LED module.',
      dg_mat: 'Light-guiding fibre mat — clear POF fibres made from PMMA, woven as weft threads with warp threads of white polyester.',
      dg_emit: 'Lateral emission — individual light-scattering surface structures release the light exactly where the output is wanted.',
      dg_cover: 'A top fabric covers the fibre mat. Optionally, a diffusor fabric and a reflector layer are added.',
      dg_axial: 'Leave the mat unactivated and light exits at the end — axial emission, the basis for linear lighting.',
      adv1_t: 'Optimal use of the installation space',
      adv1_p: 'The light guide does not even need 5 mm for its entire design, and it can be folded into (almost) any shape. Its installation space is flexibly separated from that of the electronics — enabling product upgrades in facelifts and relaunches.',
      adv2_t: 'Tool-free economics',
      adv2_p: 'No component-specific tool investments — unlike injection moulding. Textile lighting is economical even in small series, and the larger the illuminated area, the greater the advantage.',
      adv3_t: 'Short development times',
      adv3_p: 'The light guide is a roll-to-roll product, configured for each application. Tool-less technology and available LED modules enable fast prototyping, early series-like visualisation — and late design changes.',
      adv4_t: 'Dynamic light',
      adv4_p: 'Assign individual fibres or fibre bundles to different LED modules — and create dynamic light scenarios that other technologies can only achieve with far greater effort and cost.',
      adv5_t: 'Crash test — no problem',
      adv5_p: 'Its flexibility allows integration in crash-sensitive zones — illuminating larger areas of the vehicle where other technologies are not permitted.',
      sec_auto: 'Automotive', auto_caption: 'Door panel — ambient light, integrated',
      auto_head: 'The world premiere<br>in series production.',
      auto_p1: 'In summer 2024, textile lighting celebrated its premiere with the new <strong>Audi A3 facelift</strong> — the first production vehicle with textile lighting solutions from MUNDA.',
      auto_p2: 'Audi is the first car manufacturer in the world to integrate a textile lighting system into the <strong>door panels</strong> of a series-production vehicle — impressively demonstrating how this lighting innovation makes it possible to integrate large-scale ambient lighting aesthetically and safely, even in <strong>crash-sensitive zones</strong>.',
      auto_tag1: 'Audi A3 facelift 2024', auto_tag2: 'First series-production application',
      auto_tag3: 'Door-panel integration', auto_tag4: 'Crash-sensitive zones',
      alt_door: 'Car door panel illuminated by a large-area blue ambient light — textile lighting integrated into the door panel',
      sec_ben: 'Benefits',
      ben_head: 'Designed for large areas,<br>free forms and <em>dynamic light</em>.',
      b1_t: 'Illuminate larger areas',
      b1_p: 'Textile lighting solutions are ideal for illuminating larger areas — ambient light across a surface, not just along a line.',
      b2_t: 'Free-form shapes',
      b2_p: 'The light guide can be folded into (almost) any shape. Light that follows the interior — not the other way round.',
      b3_t: 'Dynamic light',
      b3_p: 'Individual fibres assigned to separate LED modules enable dynamic light scenarios with minimal effort.',
      b4_t: 'Ultra-thin',
      b4_p: 'Less than 5 mm for the entire light-guide design. Light that disappears into the interior.',
      b5_cap: 'Ambient light — large-area, free-form',
      b6_t: 'Flexible & drapeable',
      b6_p: 'Easy assembly and draping — greater flexibility even in complicated installation situations.',
      b7_t: 'New design options — beyond textiles',
      b7_p: 'Textile lighting provides new design options in non-textile products too, and integrates into existing products with minimal changes to joining processes.',
      alt_seats: 'Audi interior with illuminated surfaces and ambient light',
      sec_app: 'Applications',
      app_head: 'From the door panel<br>to the product of <em>tomorrow</em>.',
      app1_kicker: 'Automotive', app1_t: 'From function to emotion',
      app1_p: 'Where orientation was once the focus of automotive interior lighting, today it is atmosphere, well-being and character — and the desire for individual lighting. Textile lighting answers with large-area ambient light, integrated aesthetically and safely — even in crash-sensitive zones.',
      app1_tag1: 'Ambient light', app1_tag2: 'Door panels', app1_tag3: 'Facelifts & relaunches',
      app_caption: 'Light, woven into the interior surface',
      app2_kicker: 'Beyond automotive', app2_t: 'Product-integrated light',
      app2_p: 'Demand for product-integrated lighting is also on the rise in many other industries, for increasingly multifunctional products — generating practical added value through functional, aesthetic and emotional aspects.',
      app2_note: 'MUNDA is a development company. The system solutions we develop are manufactured, and distributed, by our parent companies MENTOR and AUNDE.',
      app2_tag1: 'Functional value', app2_tag2: 'Aesthetic value', app2_tag3: 'Emotional value',
      alt_starry: 'Audi interior at night — illuminated dashboard and ambient light',
      sec_mot: 'In motion', mot_head: 'Be <em>inspired</em>.',
      mot_sub: 'Two short films from MUNDA — the technology, and its world premiere in the Audi A3 facelift. Videos are hosted on YouTube; they load only when you press play.',
      video1_t: 'Textile Lighting Systems', video1_m: 'The technology in motion',
      video2_t: 'Textile Lichtsysteme im Audi A3 Facelift', video2_m: 'World premiere in series production',
      mot_note: 'Videos by MENTOR Lichtlösungen und HMI-Komponenten — embedded from the MUNDA website',
      play_aria_1: 'Play video: Textile Lighting Systems',
      play_aria_2: 'Play video: Textile Lichtsysteme im Audi A3 Facelift',
      watch_youtube: 'Watch on YouTube ↗',
      alt_video1: 'Video preview: Textile Lighting Systems',
      alt_video2: 'Video preview: Textile Lichtsysteme im Audi A3 Facelift',
      sec_co: 'Company', co_head: 'Two companies.<br>One <em>new technology</em>.',
      co_p1: 'MUNDA Textile Lichtsysteme GmbH in Erkrath was founded by AUNDE and MENTOR as equal partners in the summer of 2019.',
      co_p2: 'The name MUNDA — derived from <strong>MEN</strong>TOR und <strong>AUNDE</strong> — stands for the basic idea behind the joint venture: two companies with a common objective, contributing their key expertise and creating something new — textile lighting systems at the highest technical level, suitable for mass production in the most demanding industries.',
      co_caption: 'The interior of tomorrow — light as design material',
      co_p1k: 'Parent — AUNDE', co_p1t: 'Technical textiles',
      co_p1b: 'AUNDE, a globally leading automotive supplier, contributes its expertise in the field of technical textiles. Founded in Mönchengladbach in 1899, the AUNDE Group — with its brands AUNDE, ISRINGHAUSEN and FEHRER — produces yarns, technical textiles, foams, seat covers, seats, technical springs and interior modules. More than 24,500 employees, 117 factories in 28 countries.',
      co_p2k: 'Parent — MENTOR', co_p2t: 'Product-integrated light',
      co_p2b: 'MENTOR, one of Germany\u2019s leading specialists in product-integrated light, brings many years of experience in LED-based light technology. Founded in 1920, MENTOR is a recognised development partner and series supplier for key automotive manufacturers and renowned OEMs — with production sites on three continents and representations in over 40 countries.',
      cert_k: 'Certified quality',
      cert_p: 'MUNDA\u2019s quality management system is certified by TÜV Rheinland Cert GmbH according to ISO 9001:2015.',
      cert_btn: 'Download certificate', cert_link: 'Company brochure',
      co_q1: '\u201CThe textile lighting systems from MUNDA will meet these new requirements and help create entirely new customer experiences.\u201D',
      co_q1c: 'Rolf Königs — CEO, AUNDE Group',
      co_q2: '\u201CThe technology under development at MUNDA will open up new areas of application and further growth opportunities in many industries.\u201D',
      co_q2c: 'Wido Weyer — Managing Director, MENTOR',
      alt_ambient: 'Audi interior with soft ambient lighting',
      sec_faq: 'FAQ', faq_head: 'Frequently asked<br><em>questions</em>.',
      faq_sub: 'Straight answers about the technology — all grounded in MUNDA\u2019s published information.',
      faq_cta: 'Still curious? Talk to us',
      faq1_q: 'What exactly is a textile lighting system?',
      faq1_a: 'The name comes from the textile material acting as the <strong>light guide</strong> — not from use in textile end products. Textile lighting systems consist of one or more LED light sources and a textile material — individual fibres or a fabric — that guides the light.',
      faq2_q: 'How does the light get into the fabric?',
      faq2_a: 'Clear plastic optical fibres (POFs) made from PMMA are woven — as weft threads — with warp threads of white polyester to form light-guiding fibre mats. The fibres are combined in a ferrule and connected to the LED modules, whose special mixer optic distributes the light optimally to all polished fibre ends.',
      faq3_q: 'How is the light emitted?',
      faq3_a: 'Usually at the side of the fibre or fabric — <strong>lateral emission</strong> — activated exactly where the light output is wanted by individual light-scattering surface structures. If the fibre mat is not activated, light exits at its end — <strong>axial emission</strong> — which is used to implement linear lighting.',
      faq4_q: 'How thin is the light guide?',
      faq4_a: 'The light guide does not even need <strong>5 mm</strong> for its entire design, and it can be folded into (almost) any shape. Its installation space is flexibly separated from that of the electronics components.',
      faq5_q: 'Is it suitable for crash-relevant zones?',
      faq5_a: 'Yes — its flexibility allows integration even in crash-sensitive zones, as demonstrated by the Audi A3 facelift, the first series-production vehicle with textile lighting solutions from MUNDA, integrated into the door panels.',
      faq6_q: 'Is it economical for small series?',
      faq6_a: 'Unlike injection moulding, no component-specific tool investments are required. Textile lighting is economical even in small series — and the larger the illuminated area, the greater the economic advantage.',
      faq7_q: 'How can I obtain MUNDA\u2019s textile lighting solutions?',
      faq7_a: 'MUNDA is a pure development company. The textile lighting solutions are available directly from the parent companies — <strong>MENTOR</strong> or <strong>AUNDE</strong> — who also handle manufacturing, logistics and sales.',
      sec_car: 'Careers', car_head: 'Break new ground<br><em>with us</em>.',
      car_p1: 'We are a committed, dynamic team working with passion and great enthusiasm on developing a new technology — a technology that enables our customers from the automotive industry and many other sectors to improve their products with light, making them more useful, better looking and more individual.',
      car_p2: 'We do this with the spirit of a start-up company, backed by strong partners. Our parent companies MENTOR and AUNDE — both over 100 years old — are equal partners behind MUNDA, providing our financial basis as well as the infrastructure, sales and production facilities for the components and systems we develop.',
      job1_k: 'Erkrath, Germany', job1_t: 'Our headquarters',
      job1_p: 'All positions at our Erkrath site are currently filled. However, we welcome unsolicited applications.',
      job2_k: 'Pristina, Kosovo', job2_t: 'Our plant — hiring now',
      job2_p: 'Find the current job vacancies for our plant in Pristina on our job portal.',
      job2_btn: 'View openings', hr_k: 'Managing director',
      sec_con: 'Contact', con_head: 'Let\u2019s illuminate<br><em>what\u2019s next.</em>',
      con_sub: 'MUNDA develops textile lighting solutions. The system solutions we develop are available directly from our parent companies MENTOR or AUNDE.',
      con_hq: 'Headquarters', con_ceo: 'CEO', con_mkt: 'Marketing',
      con_sa: 'Sales — AUNDE', con_sm: 'Sales — MENTOR',
      form_k: 'Send a message', form_t: 'Tell us about your application.',
      form_note: 'This form opens your email application — nothing is stored on this website.',
      f_name: 'Name *', f_email: 'Email *', f_company: 'Company', f_msg: 'Message *',
      ph_name: 'Your name', ph_email: 'you@company.com', ph_company: 'Company (optional)', ph_msg: 'Your message',
      form_btn: 'Send message',
      f_err_name: 'Please enter your name.',
      f_err_email: 'Please enter a valid email address.',
      f_err_msg: 'Please write a short message (at least 10 characters).',
      form_ok: 'Opening your email application… If nothing happens, write directly to stephan.sost@munda.tech.',
      foot_tag: 'Textile lighting systems — developed in Erkrath, Germany, for the automotive industry and beyond.',
      foot_imprint: 'Imprint', foot_privacy: 'Privacy',
      foot_note: 'Concept redesign — content sourced from munda.tech'
    },

    de: {
      meta_title: 'MUNDA KOSOVA — Textile Lichtsysteme',
      meta_desc: 'MUNDA KOSOVA — textile Lichtsysteme für das Interieur von morgen. LED-basiertes Licht, gewebt in technische Textilien. Pristina, Kosovo.',
      skip: 'Zum Inhalt springen',
      nav_technology: 'Technologie', nav_applications: 'Anwendungen', nav_company: 'Unternehmen',
      nav_careers: 'Karriere', nav_contact: 'Kontakt', nav_cta: 'Kontakt aufnehmen',
      lang_group: 'Sprache', menu_open: 'Menü öffnen', menu_close: 'Menü schließen', to_top: 'Nach oben',
      game_title: 'Design Your Light',
      game_desc: 'Gestalten Sie das textile Lichtsystem Ihres Innenraums live – Farbe, Form, Intensität, Animation und Beleuchtungszonen.',
      game_launch: 'Erlebnis starten',
      game_btn: 'Erlebnis öffnen', game_close: 'Spiel-Panel schließen', game_label: 'Spielen',
      hero_kicker: 'MUNDA KOSOVA — Textile Lichtsysteme',
      hero_title_1: 'MUNDA', hero_title_2: 'KOSOVA',
      hero_sub: 'Textile Lichtsysteme für das Interieur von morgen.',
      hero_cta_tech: 'Technologie entdecken', hero_cta_contact: 'MUNDA kontaktieren',
      scroll_hint: 'SCROLLEN', coords: '42.66° N — 21.17° O',
      ticker_1: 'GROSSFLÄCHIGE BELEUCHTUNG', ticker_2: 'FREIFORMEN', ticker_3: 'DYNAMISCHES LICHT',
      ticker_4: 'ULTRADÜNN · <5 MM LICHTLEITER', ticker_5: 'CRASH-SICHERE ZONEN',
      ticker_6: 'FLEXIBEL & VERFORMBAR', ticker_7: 'LATERALE + AXIALE AUSKOPPLUNG', ticker_8: 'SERIENREIF',
      partners_label: 'Serienproduktion · zertifiziert',
      p_audi_sub: 'Weltpremiere 2024', p_parent_sub: 'Muttergesellschaft', p_iso_sub: 'ISO 9001:2015',
      sec_idea: 'Die Idee',
      idea_head: 'Wer Expertenwissen im Bereich technischer Textilien mit dem Wissen über LED-basierte Lichttechnik verbindet, schafft etwas, das <em>wirklich neu</em> ist.',
      idea_p1: 'Eine neue Technologie. Eine, die völlig neue Möglichkeiten eröffnet – für innovative technische Lichtanwendungen in der Automobilindustrie und in vielen anderen Branchen. Willkommen in der Welt des textilen Lichts.',
      idea_p2: 'Willkommen bei MUNDA.',
      fact1_dd: '2019 als Joint Venture von AUNDE & MENTOR in Erkrath gegründet',
      fact2_dd: 'Gesamtdicke des Lichtleiters – für den gesamten Aufbau',
      fact3_dd: 'Weltpremiere in der Serienproduktion – Audi A3 Facelift',
      fact4_dd: 'Qualitätsmanagement zertifiziert durch TÜV Rheinland Cert GmbH',
      sec_tech: 'Technologie',
      tech_head: 'Textiles Licht.<br><em>Entwickelt.</em>',
      tech_p1: 'Textile Lichtsysteme bestehen in ihrem Grundaufbau aus einer oder mehreren LED-Lichtquellen und einem textilen Material – einzelnen Fasern oder einem Gewebe –, das als <strong>Lichtleiter</strong> dient.',
      tech_p2: 'Klare Polymer-optische Fasern (POFs) aus PMMA werden als Schussfäden mit Kettfäden aus weißem Polyestergarn zu lichtleitenden Fasermatten verwebt. Die lichtleitenden Einzelfasern werden in einer Ferrule zusammengeführt und mit dieser an die LED-Module angebunden. Das Licht tritt in der Regel an der Seite der Faser aus (<em>laterale Auskopplung</em>) und wird an den gewünschten Lichtaustrittsbereichen gezielt mit individuellen, lichtstreuenden Oberflächenstrukturen aktiviert. Vor der Fasermatte wird ein Deckstoff appliziert; optional kommen ein Diffusorstoff und eine Reflektorschicht hinzu. Wird die Fasermatte nicht aktiviert, tritt das Licht am Ende aus – <em>axiale Auskopplung</em> – die Grundlage für Linienbeleuchtung.',
      svg_cover: 'Deckstoff', svg_layers: 'Diffusorstoff / Reflektorschicht (optional)',
      svg_mat: 'lichtleitende Fasermatte – POF-Schuss × Polyester-Kette',
      svg_emit: 'laterale Auskopplung – aktivierter Bereich', svg_ferrule: 'Ferrule',
      svg_led: 'LED-Modul', svg_led_sub: 'monochrom · weiß · RGB',
      svg_axial: 'axiale Auskopplung →', svg_linear: 'Linienbeleuchtung',
      diagram_label: 'So funktioniert es',
      diagram_default: 'Ein LED-Modul speist Licht in verwobene optische Fasern. Die Fasern führen das Licht entlang der Matte – und geben es genau dort ab, wo lichtstreuende Oberflächenstrukturen es aktivieren. Bewegen Sie den Mauszeiger über die nummerierten Punkte, um die Schichten zu erkunden.',
      dg_led: 'Das LED-Modul – integrierte LED (monochrom, weiß oder RGB), Treiber und Thermoelemente – erzeugt das Licht.',
      dg_ferrule: 'Die Ferrule führt die lichtleitenden Einzelfasern zusammen und bindet sie an das LED-Modul an.',
      dg_mat: 'Lichtleitende Fasermatte – klare POF-Fasern aus PMMA, als Schussfäden mit Kettfäden aus weißem Polyestergarn verwebt.',
      dg_emit: 'Laterale Auskopplung – individuelle, lichtstreuende Oberflächenstrukturen geben das Licht genau dort ab, wo es benötigt wird.',
      dg_cover: 'Ein Deckstoff wird vor der lichtleitenden Fasermatte appliziert. Optional kommen ein Diffusorstoff und eine Reflektorschicht hinzu.',
      dg_axial: 'Wird die Fasermatte nicht aktiviert, tritt das Licht am Ende aus – axiale Auskopplung, die Grundlage für Linienbeleuchtung.',
      adv1_t: 'Optimale Nutzung des Bauraums',
      adv1_p: 'Der Lichtleiter benötigt für seinen gesamten Aufbau keine 5 mm und lässt sich sphärisch nahezu frei verformen. Sein Bauraum ist flexibel vom Bauraum der Elektronikkomponenten trennbar – das ermöglicht Produktaufwertungen im Rahmen von Facelifts oder Relaunches.',
      adv2_t: 'Initiale Investitionen und Stückkosten',
      adv2_p: 'Anders als beim Kunststoff-Spritzguss fallen keine initialen bauteilspezifischen Werkzeuginvestitionen an. Textile Lichtlösungen sind daher auch bei Kleinserien sehr wirtschaftlich – und je größer die Leuchtfläche, desto größer der Vorteil.',
      adv3_t: 'Kurze Entwicklungszeiten – schnelles Prototyping',
      adv3_p: 'Der Lichtleiter ist ein textiles Rolle-zu-Rolle-Produkt, das für jede Kundenapplikation neu konfektioniert wird. Die werkzeuglose Technologie und verfügbare LED-Module ermöglichen sehr kurze Entwicklungszeiten, zeitnahes Prototyping – und Designänderungen auch zu einem späten Entwicklungsstand.',
      adv4_t: 'Dynamisches Licht',
      adv4_p: 'Ordnet man einzelne Fasern oder Faserbündel verschiedenen LED-Modulen zu, ergeben sich dynamische Lichtszenarien, die mit anderen Technologien nur mit viel größerem Aufwand und Kosten realisierbar sind.',
      adv5_t: 'Crashtest – kein Problem',
      adv5_p: 'Dank seiner Flexibilität lässt sich das textile Lichtsystem auch in crashempfindlichen Zonen integrieren – und beleuchtet so größere Flächen in Fahrzeugbereichen, die mit anderen Technologien nicht zulässig wären.',
      sec_auto: 'Automotive', auto_caption: 'Türverkleidung – integriertes Ambientelicht',
      auto_head: 'Die Weltpremiere<br>in der Serienproduktion.',
      auto_p1: 'Im Sommer 2024 feierte textiles Licht mit dem neuen <strong>Audi A3 Facelift</strong> seine Premiere – dem ersten Serienfahrzeug mit textilen Lichtlösungen von MUNDA.',
      auto_p2: 'Audi ist der erste Automobilhersteller der Welt, der ein textiles Lichtsystem in die <strong>Türverkleidungen</strong> eines Serienfahrzeugs integriert – und zeigt eindrucksvoll, wie sich großflächiges Ambientelicht ästhetisch und sicher auch in <strong>crashempfindlichen Zonen</strong> integrieren lässt.',
      auto_tag1: 'Audi A3 Facelift 2024', auto_tag2: 'Erste Serienanwendung',
      auto_tag3: 'Integration in Türverkleidungen', auto_tag4: 'Crashempfindliche Zonen',
      alt_door: 'Türverkleidung eines Autos, beleuchtet von großflächigem blauem Ambientelicht – textiles Licht in der Türverkleidung',
      sec_ben: 'Vorteile',
      ben_head: 'Entwickelt für große Flächen,<br>freie Formen und <em>dynamisches Licht</em>.',
      b1_t: 'Große Flächen beleuchten',
      b1_p: 'Textile Lichtlösungen sind prädestiniert für die Beleuchtung größerer Flächen – Ambientelicht über eine Fläche, nicht nur entlang einer Linie.',
      b2_t: 'Freie Formen',
      b2_p: 'Der Lichtleiter lässt sich in (fast) jede Form bringen. Licht, das dem Interieur folgt – nicht umgekehrt.',
      b3_t: 'Dynamisches Licht',
      b3_p: 'Einzelne Fasern, verschiedenen LED-Modulen zugeordnet, ermöglichen dynamische Lichtszenarien mit minimalem Aufwand.',
      b4_t: 'Ultradünn',
      b4_p: 'Weniger als 5 mm für den gesamten Lichtleiter-Aufbau. Licht, das im Interieur verschwindet.',
      b5_cap: 'Ambientelicht – großflächig, frei geformt',
      b6_t: 'Flexibel & verformbar',
      b6_p: 'Einfache Konfektionierbarkeit und Verformbarkeit – größere Flexibilität selbst in komplizierten Bauraumsituationen.',
      b7_t: 'Neue Designmöglichkeiten – auch außerhalb von Textilien',
      b7_p: 'Textile Lichtlösungen eröffnen auch in nicht-textilen Produkten neue Designmöglichkeiten und lassen sich mit minimalen Anpassungen in bestehende Produkte und Produktionsprozesse integrieren.',
      alt_seats: 'Audi-Interieur mit beleuchteten Flächen und Ambientelicht',
      sec_app: 'Anwendungen',
      app_head: 'Von der Türverkleidung<br>zum Produkt von <em>morgen</em>.',
      app1_kicker: 'Automotive', app1_t: 'Von der Funktion zur Emotion',
      app1_p: 'Stand früher vor allem eine gute Orientierung im Mittelpunkt der Interieurbeleuchtung, so sind es heute emotionale Aspekte wie Ambiente, Wohlfühlen und Wertigkeit – und der Wunsch nach individueller Beleuchtung. Textiles Licht antwortet mit großflächigem Ambientelicht, ästhetisch und sicher integriert – selbst in crashempfindlichen Zonen.',
      app1_tag1: 'Ambientelicht', app1_tag2: 'Türverkleidungen', app1_tag3: 'Facelifts & Relaunches',
      app_caption: 'Licht, in die Interieurfläche gewebt',
      app2_kicker: 'Über Automotive hinaus', app2_t: 'Produktintegriertes Licht',
      app2_p: 'Auch in immer multifunktionaler werdenden Produkten vieler anderer Branchen steigt der Bedarf an produktintegriertem Licht – um über funktionale, ästhetische und emotionale Aspekte sinnvollen Mehrwert in den Produkten von morgen zu generieren.',
      app2_note: 'MUNDA ist eine reine Entwicklungsgesellschaft. Die von uns entwickelten Systemlösungen werden von unseren Muttergesellschaften MENTOR und AUNDE hergestellt und vertrieben.',
      app2_tag1: 'Funktionaler Mehrwert', app2_tag2: 'Ästhetischer Mehrwert', app2_tag3: 'Emotionaler Mehrwert',
      alt_starry: 'Audi-Interieur bei Nacht – beleuchtetes Armaturenbrett und Ambientelicht',
      sec_mot: 'In Bewegung', mot_head: 'Lassen Sie sich <em>inspirieren</em>.',
      mot_sub: 'Zwei kurze Filme von MUNDA – die Technologie und ihre Weltpremiere im Audi A3 Facelift. Die Videos werden auf YouTube gehostet und laden erst beim Abspielen.',
      video1_t: 'Textile Lighting Systems', video1_m: 'Die Technologie in Bewegung',
      video2_t: 'Textile Lichtsysteme im Audi A3 Facelift', video2_m: 'Weltpremiere in der Serienproduktion',
      mot_note: 'Videos von MENTOR Lichtlösungen und HMI-Komponenten – eingebettet von der MUNDA-Website',
      play_aria_1: 'Video abspielen: Textile Lighting Systems',
      play_aria_2: 'Video abspielen: Textile Lichtsysteme im Audi A3 Facelift',
      watch_youtube: 'Auf YouTube ansehen ↗',
      alt_video1: 'Videovorschau: Textile Lighting Systems',
      alt_video2: 'Videovorschau: Textile Lichtsysteme im Audi A3 Facelift',
      sec_co: 'Unternehmen', co_head: 'Zwei Unternehmen.<br>Eine <em>neue Technologie</em>.',
      co_p1: 'Die MUNDA Textile Lichtsysteme GmbH in Erkrath wurde im Sommer 2019 von AUNDE und MENTOR als gleichberechtigte Partner gegründet.',
      co_p2: 'Unser Name MUNDA – abgeleitet von <strong>MEN</strong>TOR und <strong>AUNDE</strong> – symbolisiert den Grundgedanken des Joint Ventures: Zwei Unternehmen mit einem gemeinsamen Ziel bringen ihre jeweiligen Kernkompetenzen ein und schaffen etwas Neues – textile Lichtsysteme auf höchstem technischem Niveau, geeignet für den Einsatz in der Serienproduktion höchst anspruchsvoller Branchen.',
      co_caption: 'Das Interieur von morgen – Licht als Designmaterial',
      co_p1k: 'Muttergesellschaft – AUNDE', co_p1t: 'Technische Textilien',
      co_p1b: 'AUNDE, einer der weltweit führenden Automobilzulieferer, bringt sein Know-how im Bereich technischer Textilien ein. Die 1899 in Mönchengladbach gegründete AUNDE Gruppe produziert mit den Marken AUNDE, ISRINGHAUSEN und FEHRER Garne, technische Textilien, Schäume, Sitzbezüge, Sitze, technische Federn und Interieurmodule. Über 24.500 Mitarbeiter, 117 Werke in 28 Ländern.',
      co_p2k: 'Muttergesellschaft – MENTOR', co_p2t: 'Produktintegriertes Licht',
      co_p2b: 'MENTOR, einer der führenden deutschen Spezialisten für produktintegriertes Licht, bringt jahrzehntelange Erfahrung mit LED-basierter Lichttechnik ein. Das 1920 gegründete Unternehmen ist anerkannter Entwicklungspartner und Serienlieferant für bedeutende Automobilhersteller und namhafte OEMs – mit Produktionsstandorten auf drei Kontinenten und Vertretungen in über 40 Ländern.',
      cert_k: 'Zertifizierte Qualität',
      cert_p: 'Das Qualitätsmanagementsystem von MUNDA ist durch die TÜV Rheinland Cert GmbH nach ISO 9001:2015 zertifiziert.',
      cert_btn: 'Zertifikat herunterladen', cert_link: 'Unternehmensbroschüre',
      co_q1: '\u201EMit textilen Lichtsystemen von MUNDA werden wir diesen neuen Anforderungen gerecht und helfen, ganz neue Kundenerlebnisse zu kreieren.\u201C',
      co_q1c: 'Rolf Königs — CEO, AUNDE Gruppe',
      co_q2: '\u201EDie bei MUNDA entstehende Technologie eröffnet uns in vielen Branchen neue Einsatzfelder und weitere Wachstumsmöglichkeiten.\u201C',
      co_q2c: 'Wido Weyer — Geschäftsführender Gesellschafter, MENTOR',
      alt_ambient: 'Audi-Interieur mit weichem Ambientelicht',
      sec_faq: 'FAQ', faq_head: 'Häufig gestellte<br><em>Fragen</em>.',
      faq_sub: 'Klare Antworten zur Technologie – basierend auf den veröffentlichten Informationen von MUNDA.',
      faq_cta: 'Noch Fragen? Sprechen Sie uns an',
      faq1_q: 'Was genau ist ein textiles Lichtsystem?',
      faq1_a: 'Die Bezeichnung leitet sich vom textilen Material als <strong>Lichtleiter</strong> ab – nicht vom Einsatz in textilen Endprodukten. Textile Lichtsysteme bestehen aus einer oder mehreren LED-Lichtquellen und einem textilen Material – einzelnen Fasern oder einem Gewebe –, das das Licht leitet.',
      faq2_q: 'Wie gelangt das Licht ins Gewebe?',
      faq2_a: 'Klare Polymer-optische Fasern (POFs) aus PMMA werden als Schussfäden mit Kettfäden aus weißem Polyestergarn zu lichtleitenden Fasermatten verwebt. Die Fasern werden in einer Ferrule zusammengeführt und an die LED-Module angebunden, deren spezielle Mischoptik das Licht optimal auf alle polierten Faserenden verteilt.',
      faq3_q: 'Wie wird das Licht ausgekoppelt?',
      faq3_a: 'In der Regel an der Seite der Faser oder des Gewebes – <strong>laterale Auskopplung</strong> – aktiviert genau an den gewünschten Lichtaustrittsbereichen durch individuelle, lichtstreuende Oberflächenstrukturen. Wird die Fasermatte nicht aktiviert, tritt das Licht am Ende aus – <strong>axiale Auskopplung</strong> – genutzt zur Realisierung von Linienbeleuchtung.',
      faq4_q: 'Wie dünn ist der Lichtleiter?',
      faq4_a: 'Der Lichtleiter benötigt für seinen gesamten Aufbau keine <strong>5 mm</strong> und lässt sich in (fast) jede Form bringen. Sein Bauraum ist flexibel vom Bauraum der Elektronikkomponenten trennbar.',
      faq5_q: 'Ist es für crashempfindliche Zonen geeignet?',
      faq5_a: 'Ja – dank seiner Flexibilität lässt es sich auch in crashempfindlichen Zonen integrieren, wie der Audi A3 Facelift zeigt: das erste Serienfahrzeug mit textilen Lichtlösungen von MUNDA, integriert in die Türverkleidungen.',
      faq6_q: 'Ist es auch für Kleinserien wirtschaftlich?',
      faq6_a: 'Anders als beim Kunststoff-Spritzguss fallen keine bauteilspezifischen Werkzeuginvestitionen an. Textile Lichtlösungen sind daher auch bei Kleinserien sehr wirtschaftlich – und je größer die zu beleuchtende Fläche, desto größer der wirtschaftliche Vorteil.',
      faq7_q: 'Wie erhalte ich die textilen Lichtlösungen von MUNDA?',
      faq7_a: 'MUNDA ist eine reine Entwicklungsgesellschaft. Die textilen Lichtlösungen erhalten Sie direkt bei den Muttergesellschaften – <strong>MENTOR</strong> oder <strong>AUNDE</strong> – die auch Fertigung, Logistik und Vertrieb übernehmen.',
      sec_car: 'Karriere', car_head: 'Gehen Sie mit uns<br><em>neue Wege</em>.',
      car_p1: 'Wir sind ein engagiertes, dynamisches Team, das mit Leidenschaft und großem Enthusiasmus an der Entwicklung einer neuen Technologie arbeitet – einer Technologie, die es unseren Kunden aus der Automobilindustrie und vielen anderen Branchen ermöglicht, ihre Produkte mit Licht zu verbessern: nützlicher, schöner und individueller.',
      car_p2: 'Wir tun dies mit dem Spirit eines Start-ups – aber mit starken Partnern im Rücken. Unsere Muttergesellschaften MENTOR und AUNDE, beide über 100 Jahre alt, stehen als gleichberechtigte Partner hinter MUNDA: Sie bilden unsere finanzielle Basis und stellen Infrastruktur, Vertrieb und Produktion für die von uns entwickelten Komponenten und Systeme.',
      job1_k: 'Erkrath, Deutschland', job1_t: 'Unser Hauptsitz',
      job1_p: 'Alle Positionen an unserem Standort Erkrath sind derzeit besetzt. Initiativbewerbungen sind jedoch jederzeit willkommen.',
      job2_k: 'Pristina, Kosovo', job2_t: 'Unser Werk – jetzt bewerben',
      job2_p: 'Aktuelle Stellenangebote für unser Werk in Pristina finden Sie auf unserem Jobportal.',
      job2_btn: 'Stellenangebote ansehen', hr_k: 'Geschäftsführer',
      sec_con: 'Kontakt', con_head: 'Lassen Sie uns<br><em>das Kommende beleuchten.</em>',
      con_sub: 'MUNDA entwickelt textile Lichtlösungen. Die von uns entwickelten Systemlösungen erhalten Sie direkt bei unseren Muttergesellschaften MENTOR oder AUNDE.',
      con_hq: 'Hauptsitz', con_ceo: 'Geschäftsführung', con_mkt: 'Marketing',
      con_sa: 'Vertrieb – AUNDE', con_sm: 'Vertrieb – MENTOR',
      form_k: 'Nachricht senden', form_t: 'Erzählen Sie uns von Ihrer Anwendung.',
      form_note: 'Dieses Formular öffnet Ihr E-Mail-Programm – auf dieser Website wird nichts gespeichert.',
      f_name: 'Name *', f_email: 'E-Mail *', f_company: 'Unternehmen', f_msg: 'Nachricht *',
      ph_name: 'Ihr Name', ph_email: 'sie@firma.com', ph_company: 'Unternehmen (optional)', ph_msg: 'Ihre Nachricht',
      form_btn: 'Nachricht senden',
      f_err_name: 'Bitte geben Sie Ihren Namen ein.',
      f_err_email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      f_err_msg: 'Bitte schreiben Sie eine kurze Nachricht (mindestens 10 Zeichen).',
      form_ok: 'Ihr E-Mail-Programm wird geöffnet… Falls nichts passiert, schreiben Sie direkt an stephan.sost@munda.tech.',
      foot_tag: 'Textile Lichtsysteme – entwickelt in Erkrath, Deutschland, für die Automobilindustrie und darüber hinaus.',
      foot_imprint: 'Impressum', foot_privacy: 'Datenschutz',
      foot_note: 'Konzept-Redesign – Inhalte von munda.tech'
    }
  };

  let activeLang = 'en';

  function applyLang(lang) {
    activeLang = (lang === 'de') ? 'de' : 'en';
    const dict = I18N[activeLang];
    document.documentElement.lang = activeLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const k = el.getAttribute('data-i18n-ph');
      if (dict[k] != null) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const k = el.getAttribute('data-i18n-aria');
      if (dict[k] != null) el.setAttribute('aria-label', dict[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const k = el.getAttribute('data-i18n-alt');
      if (dict[k] != null) el.setAttribute('alt', dict[k]);
    });

    document.title = dict.meta_title;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', dict.meta_desc);
    const ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', dict.meta_title);
    const ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', dict.meta_desc);

    document.querySelectorAll('.lang-btn').forEach(b => {
      const on = b.getAttribute('data-lang') === activeLang;
      b.classList.toggle('lang-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    const cap = document.getElementById('diagramCaption');
    if (cap) {
      const cl = cap.querySelector('.caption-label');
      const ct = cap.querySelector('.caption-text');
      if (cl) cl.textContent = dict.diagram_label;
      if (ct) ct.innerHTML = dict.diagram_default;
    }

    const status = document.getElementById('formStatus');
    if (status) { status.textContent = ''; status.classList.remove('err'); }
    document.querySelectorAll('.field.invalid').forEach(f => f.classList.remove('invalid'));
  }

  function switchLang(lang) {
    applyLang(lang);
    try { localStorage.setItem('munda-lang', lang); } catch (e) { /* ignore */ }
    if (history.replaceState) history.replaceState(null, '', lang === 'de' ? '#de' : '#en');
  }

  let savedLang = null;
  try { savedLang = localStorage.getItem('munda-lang'); } catch (e) { /* ignore */ }
  const initialLang = savedLang === 'de' ? 'de' : (location.hash === '#de' ? 'de' : 'en');
  applyLang(initialLang);
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => switchLang(b.getAttribute('data-lang')));
  });

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      preloader.classList.add('done');
      setTimeout(() => preloader.remove(), 700);
    };
    if (prefersReduced || sessionStorage.getItem('munda-loaded')) {
      preloader.remove();
    } else {
      window.addEventListener('load', () => setTimeout(hide, 450), { once: true });
      setTimeout(hide, 3200);
    }
  }

  /* ---------- Scroll: nav state, progress bar, back-to-top ---------- */
  const nav = document.getElementById('siteNav');
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('toTop');
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 24);
      if (progress) {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      }
      if (toTop) toTop.classList.toggle('visible', y > 700);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
  }

  /* ---------- Floating game launcher (shell only — game added later) ---------- */
  const gameWrap = document.getElementById('gameFabWrap');
  const gameFab = document.getElementById('gameFab');
  const gamePanel = document.getElementById('gamePanel');
  const gameClose = document.getElementById('gameClose');

  if (gameWrap && gameFab && gamePanel && gameClose) {
    function setGame(open) {
      gameWrap.classList.toggle('open', open);
      gameFab.setAttribute('aria-expanded', String(open));
      gamePanel.setAttribute('aria-hidden', String(!open));
      if (open) gameClose.focus(); else gameFab.focus();
    }
    gameFab.addEventListener('click', () => setGame(!gameWrap.classList.contains('open')));
    gameClose.addEventListener('click', () => setGame(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setGame(false); });
    document.addEventListener('click', e => {
      if (gameWrap.classList.contains('open') && !gameWrap.contains(e.target)) setGame(false);
    });
  }

  /* ---------- Hero: cursor light + gentle parallax ---------- */
  const hero = document.getElementById('hero');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hero && finePointer && !prefersReduced) {
    const heroBg = hero.querySelector('.hero-bg');
    let pTick = false;

    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });

    if (heroBg) {
      window.addEventListener('scroll', () => {
        if (pTick) return;
        pTick = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          heroBg.style.transform = 'translateY(' + Math.min(y * 0.18, 260) + 'px) scale(1.14)';
          pTick = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', I18N[activeLang][open ? 'menu_close' : 'menu_open']);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (open) {
      const first = menu.querySelector('a');
      if (first) first.focus();
    } else {
      toggle.focus();
    }
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Reveal on scroll (never leaves content hidden) ---------- */
  const reveals = document.querySelectorAll('.reveal');

  function revealElement(el) {
    if (el.classList.contains('in')) return;
    const parent = el.parentElement;
    const siblings = parent ? parent.querySelectorAll(':scope > .reveal') : [el];
    const idx = Array.prototype.indexOf.call(siblings, el);
    el.style.transitionDelay = Math.min(idx * 90, 450) + 'ms';
    el.classList.add('in');
  }

  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });

    reveals.forEach(el => {
      // already in the viewport → reveal immediately, no IO dependency
      const r = el.getBoundingClientRect();
      if (r.top < (window.innerHeight || document.documentElement.clientHeight) * 0.96) {
        revealElement(el);
      } else {
        io.observe(el);
      }
    });

    // guaranteed fallback: everything visible shortly after load
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.querySelectorAll('.reveal:not(.in)').forEach(revealElement);
      }, 2200);
    });
  } else {
    reveals.forEach(revealElement);
  }

  /* ---------- Scrollspy ---------- */
  const spyTargets = ['technology', 'applications', 'company', 'careers', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    spyTargets.forEach(s => spy.observe(s));
  }

  /* ---------- Video cards (privacy-friendly click-to-play) ---------- */
  document.querySelectorAll('.video-card').forEach(card => {
    const vid = card.getAttribute('data-video');
    if (!vid) return;
    const isFirst = vid === 'IGpKJ99Q6Wk';

    function fallback() {
      const title = I18N[activeLang][isFirst ? 'video1_t' : 'video2_t'] || 'Video';
      card.innerHTML = '';
      const a = document.createElement('a');
      a.className = 'video-fallback';
      a.href = 'https://www.youtube.com/watch?v=' + vid;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Watch ' + title + ' on YouTube');
      a.innerHTML =
        '<span class="video-play" aria-hidden="true"><i></i></span>' +
        '<div class="video-meta"><h3></h3><p class="mono">' + I18N[activeLang].watch_youtube + '</p></div>';
      a.querySelector('h3').textContent = title;
      card.appendChild(a);
      card.setAttribute('aria-label', 'Watch ' + title + ' on YouTube');
    }

    function play() {
      if (card.querySelector('iframe, .video-fallback')) return;
      const title = I18N[activeLang][isFirst ? 'video1_t' : 'video2_t'] || 'Video';
      const frame = document.createElement('iframe');
      frame.className = 'video-frame';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&rel=0';
      frame.title = title;
      frame.allow = 'autoplay; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      card.innerHTML = '';
      card.appendChild(frame);
      card.setAttribute('aria-label', title);

      /* if the player reports an error (e.g. embedding blocked / no origin),
         fall back to a direct YouTube link — the video stays reachable */
      let settled = false;
      const cleanup = () => { window.removeEventListener('message', onMsg); clearTimeout(timer); };
      const fail = () => { if (settled) return; settled = true; cleanup(); fallback(); };
      const ok = () => { if (settled) return; settled = true; cleanup(); };
      const onMsg = e => {
        if (!e.source || e.source !== frame.contentWindow) return;
        const d = e.data;
        if (!d || typeof d !== 'object') return;
        if (d.event === 'onReady') ok();
        if (d.event === 'onError') fail();
      };
      const timer = setTimeout(fail, 10000);
      window.addEventListener('message', onMsg);
    }

    card.addEventListener('click', play);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); }
    });
  });

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.getElementById('formStatus');
    const fields = {
      name: form.querySelector('#f-name'),
      email: form.querySelector('#f-email'),
      message: form.querySelector('#f-msg')
    };

    function setInvalid(input, msg) {
      const field = input.closest('.field');
      field.classList.add('invalid');
      const err = field.querySelector('.field-err');
      if (err) err.textContent = msg;
    }
    function setValid(input) {
      input.closest('.field').classList.remove('invalid');
    }
    function validate(input) {
      const dict = I18N[activeLang];
      const v = input.value.trim();
      if (input === fields.name) {
        if (v.length < 2) { setInvalid(input, dict.f_err_name); return false; }
      } else if (input === fields.email) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { setInvalid(input, dict.f_err_email); return false; }
      } else if (input === fields.message) {
        if (v.length < 10) { setInvalid(input, dict.f_err_msg); return false; }
      }
      setValid(input);
      return true;
    }

    Object.values(fields).forEach(inp => {
      inp.addEventListener('input', () => {
        setValid(inp);
        if (status) { status.textContent = ''; status.classList.remove('err'); }
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      Object.values(fields).forEach(inp => { if (!validate(inp)) ok = false; });
      if (!ok) {
        const firstBad = form.querySelector('.field.invalid input, .field.invalid textarea');
        if (firstBad) firstBad.focus();
        return;
      }
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const company = form.querySelector('#f-company').value.trim();
      const message = fields.message.value.trim();
      const subject = encodeURIComponent('MUNDA website enquiry — ' + name);
      const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        (company ? 'Company: ' + company + '\n' : '') +
        '\n' + message
      );
      window.location.href = 'mailto:stephan.sost@munda.tech?subject=' + subject + '&body=' + body;
      status.classList.remove('err');
      status.textContent = I18N[activeLang].form_ok;
    });
  }

  /* ---------- Interactive technology diagram ---------- */
  const svg = document.getElementById('diagramSvg');
  const caption = document.getElementById('diagramCaption');

  if (svg && caption) {
    const captionLabel = caption.querySelector('.caption-label');
    const captionText = caption.querySelector('.caption-text');
    const parts = svg.querySelectorAll('.dg-part');
    const hotspots = svg.querySelectorAll('.hs');

    function activate(partKey) {
      parts.forEach(p => {
        const is = p.dataset.part === partKey;
        p.classList.toggle('active', is);
        p.classList.toggle('dim', !is);
      });
      hotspots.forEach(h => h.classList.toggle('active', h.dataset.part === partKey));
      const num = svg.querySelector('.hs[data-part="' + partKey + '"] .hs-num');
      captionLabel.textContent = num
        ? (activeLang === 'de' ? 'Bauteil 0' : 'Component 0') + num.textContent
        : I18N[activeLang].diagram_label;
      captionText.innerHTML = I18N[activeLang]['dg_' + partKey] || I18N[activeLang].diagram_default;
    }

    function reset() {
      parts.forEach(p => p.classList.remove('active', 'dim'));
      hotspots.forEach(h => h.classList.remove('active'));
      captionLabel.textContent = I18N[activeLang].diagram_label;
      captionText.innerHTML = I18N[activeLang].diagram_default;
    }

    hotspots.forEach(h => {
      const partKey = h.dataset.part;
      h.addEventListener('pointerenter', () => activate(partKey));
      h.addEventListener('focus', () => activate(partKey));
    });
    svg.addEventListener('pointerleave', reset);

    /* Travelling light pulse along the fibre */
    const pulse = document.getElementById('pulseDot');
    const diagram = document.getElementById('techDiagram');

    if (pulse && !prefersReduced) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M100 213 C 150 213, 205 213, 232 213 L 250 213 L 250 228 L 776 228');
      path.setAttribute('style', 'display:none');
      svg.querySelector('defs').appendChild(path);

      const len = path.getTotalLength();
      let rafId = null;

      function tick(t) {
        const d = (t * 0.0011) % 1;
        const pt = path.getPointAtLength(d * len);
        pulse.setAttribute('cx', pt.x);
        pulse.setAttribute('cy', pt.y);
        pulse.style.visibility = 'visible';
        rafId = requestAnimationFrame(tick);
      }
      const dio = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            if (!rafId) rafId = requestAnimationFrame(tick);
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      }, { threshold: 0.12 });
      dio.observe(diagram);
    }
  }
})();
