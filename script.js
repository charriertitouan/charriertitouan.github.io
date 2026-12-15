/* ==========================================================================
   Portfolio Titouan Charrier — Interactions, Filtres & Fiches Techniques
   ========================================================================== */

const PROJECT_DETAILS = {
  'cocktail-vision': {
    eyebrow: 'Icam P2027 • Module MSI (2026) • Partenaire : Cocktail Vision (Landeronde)',
    title: 'Afficheur LED hybride : mesure, bilan énergétique et simulation d’autonomie photovoltaïque',
    metrics: ['−23 % conso à luminance égale', '≈ 30 % d’autonomie annuelle projetée, à Nantes'],
    sections: [
      {
        heading: 'Problématique',
        text: 'Hybrider un afficheur LED urbain de 2 m² (24 modules 288 × 288 mm) avec un panneau photovoltaïque de 500 Wc relié au réseau, et chiffrer le gain énergétique dans le cadre d’un programme ADEME France 2030.'
      },
      {
        heading: 'Démarche expérimentale & Ingénierie système',
        text: 'Campagne de mesures de consommation et de production solaire (Qualistar+, essais par orientation, obstacles, heure et météo). Conception d’un cône optique sous SolidWorks, imprimé en 3D, pour comparer deux écrans à luminance égale sans influence de la lumière extérieure. Développement d’un outil de simulation annuelle de l’autonomie, selon le lieu, l’orientation, l’inclinaison et l’ombrage.'
      },
      {
        heading: 'Résultats obtenus',
        text: 'À luminance égale, les modules LED produits sur le site affichent −23 % de consommation par rapport aux modules importés de Chine (175 W contre 228 W sur 2 m²). Projection annuelle à Nantes : environ 30 % d’autonomie, soit un gain cumulé d’environ −45 % d’énergie prise au réseau.'
      }
    ],
    tags: ['Métrologie', 'Instrumentation', 'Hybridation photovoltaïque', 'Bilan énergétique', 'Simulation', 'Impression 3D', 'ADEME']
  },
  robotique: {
    eyebrow: 'Icam P2027 (4e année) • Rôle : Chef de projet & Référent Électronique',
    title: 'Coupe de France de Robotique — Robot Principal & PAMI',
    metrics: ['Chef de projet', 'Routage KiCad', 'PAMI éco-conçus (Bois / PLA)'],
    sections: [
      {
        heading: 'Pilotage d’équipe',
        text: 'Coordination pluridisciplinaire des pôles mécanique, électronique, programmation embarquée et design industriel pour concevoir et intégrer un robot autonome principal et des robots secondaires (PAMI).'
      },
      {
        heading: 'Conception électronique',
        text: 'Dimensionnement de l’architecture électrique, sélection des capteurs et actionneurs, routage de cartes électroniques sous KiCad et intégration complète du câblage.'
      },
      {
        heading: 'Démarche d’éco-conception',
        text: 'Optimisation des matériaux et procédés des robots secondaires (PAMI) via des structures en bois et polymère biosourcé PLA fabriquées au fablab (découpe laser et impression 3D), en alternative aux architectures traditionnelles en aluminium ou PVC.'
      }
    ],
    tags: ['Gestion de projet', 'KiCad (PCB)', 'Mécatronique', 'Fabrication Fablab', 'Éco-conception']
  },
  'otis-doe': {
    eyebrow: 'Alternance OTIS Nantes (2024–2027) • Environnement : Modernisation d’ascenseurs',
    title: 'Automatisation des DOE (Projet A4.8) & Coordination Chantier',
    metrics: ['−70 % temps visé', '~300 DOE / mois', 'Milieu hospitalier (CHU Nantes)'],
    sections: [
      {
        heading: 'Automatisation documentaire (Projet A4.8)',
        text: 'Conception et déploiement d’un flux automatisé sous Power Automate interfacé avec SharePoint pour générer, standardiser et structurer les Dossiers des Ouvrages Exécutés (DOE) en fin de chantier, avec un objectif cible de −70 % de temps administratif sur un volume estimé à ~300 DOE/mois.'
      },
      {
        heading: 'Coordination terrain & Logistique',
        text: 'Suivi opérationnel de chantiers de modernisation en milieu occupé complexe (établissements hospitaliers tels que le CHU de Nantes), gestion des approvisionnements, interface technique avec les équipes de montage et suivi sécurité/RSE.'
      }
    ],
    tags: ['Power Automate', 'SharePoint', 'Standardisation', 'Chantier & HSE', 'Gestion de flux']
  },
  'chassis-kart': {
    eyebrow: 'BUT Génie Mécanique et Productique (GMP 3) • Conception & Industrialisation',
    title: 'Reconception d’un Châssis Tubulaire de Karting',
    metrics: ['Masse : 22 kg', 'Tenue choc : 30 000 N', 'Coût unitaire : 313,02 €'],
    sections: [
      {
        heading: 'Cahier des charges',
        text: 'Concevoir un châssis de kart de location (≤ 30 kg) avec une raideur en torsion calibrée à 180 Nm/° (± 10 %, déformation max 1°) afin de garantir le délestage de la roue arrière intérieure en virage.'
      },
      {
        heading: 'Dimensionnement & Simulation FEA',
        text: 'Architecture inspirée de l’Ariel Atom V8 en tubes d’acier allié 25CrMo4 (Ø 32 × 1 mm et 32 × 2 mm) et tôles Strenx 3 mm. Validation par éléments finis en virage (Von Mises < 750 MPa) et au crash frontal (20 000 à 30 000 N, critère < 1 000 MPa sans flambement).'
      },
      {
        heading: 'Résultats & Industrialisation',
        text: 'Masse optimisée à 22 kg, tenue validée sous 30 000 N et élaboration de la gamme complète de fabrication (sciage, 18 cintrages, découpe laser, soudage MAG, meulage) chiffrée à 313,02 € par unité.'
      }
    ],
    tags: ['CAO', 'Éléments finis (FEA)', 'Acier 25CrMo4', 'Gamme de fabrication', 'Chiffrage']
  },
  'reducteur-marin': {
    eyebrow: 'BUT Génie Mécanique et Productique (IUT de Nantes) • Conception Mécanique',
    title: 'Conception d’un Réducteur Marin',
    metrics: ['CAO 3D', 'Dimensionnement RDM', 'Cotation & FAO'],
    sections: [
      {
        heading: 'Objet du projet',
        text: 'Étude et conception complète d’un réducteur mécanique destiné à une application marine dans le cadre du cursus BUT GMP à l’IUT de Nantes.'
      },
      {
        heading: 'Démarche de conception',
        text: 'Analyse fonctionnelle du besoin, dimensionnement mécanique de la chaîne de transmission (engrenages, arbres, guidage par roulements à rouleaux coniques, étanchéité par joint à lèvre), modélisation 3D complète sous CATIA, mise en plan A2 avec cotation fonctionnelle et préparation à l’usinage (FAO).'
      }
    ],
    gallery: [
      {
        src: 'assets/reducteur-dessin.png',
        alt: 'Plan de conception manuel en coupe du réducteur marin',
        caption: 'Plan de conception (coupe manuelle)'
      },
      {
        src: 'assets/reducteur-MEP.png',
        alt: 'Mise en plan A2 CATIA et nomenclature du réducteur marin',
        caption: 'Mise en plan A2 & nomenclature (CATIA)'
      }
    ],
    tags: ['CAO (CATIA)', 'Transmission mécanique', 'RDM', 'Cotation fonctionnelle', 'FAO']
  },
  'prehension-mocn': {
    eyebrow: 'BUT GMP • Projet AMPM • Robotique industrielle & Bridage',
    title: 'Préhension Pneumatique & Bridage Robotisé sur MOCN',
    metrics: ['Répétabilité : 3 µm', 'Effort coupe : 4 000 N', 'Charge MU : 15,1 kg'],
    sections: [
      {
        heading: 'Problématique',
        text: 'Automatiser le transfert et le bridage précis d’un montage d’usinage de 12,8 kg (masse totale chargée de 15,1 kg) par un robot 6 axes (charge utile 70 kg) sur une machine-outil à commande numérique (MOCN).'
      },
      {
        heading: 'Architecture technique',
        text: 'Sélection d’un coupleur pneumatique Schunk (NSR mini 100 / PKL mini 100 à 6 bars ; effort de serrage 1 kN, moment 75 Nm, répétabilité < 50 µm) et d’un système point zéro Norelem (broches de centrage type A et de compensation type B à 4,5–6 bars).'
      },
      {
        heading: 'Performance validée',
        text: 'Maintien rigide sous un effort de coupe de 4 000 N et répétabilité de positionnement atteinte de 3 µm, surpassant l’exigence initiale de 5 µm.'
      }
    ],
    tags: ['Robotique 6 axes', 'Schunk / Norelem', 'Pneumatique', 'Isostatisme', 'Tolérancement']
  },
  'uxello-sprinkler': {
    eyebrow: 'Alternance Uxello — VINCI Energies (2022–2024) • Bureau d’Études',
    title: 'Réseaux Hydrauliques Sprinkler (Industriel & Tertiaire)',
    metrics: ['AutoCAD & Revit', 'SprinklCalc', 'APSAD R1 / NFPA / FM Global'],
    sections: [
      {
        heading: 'Conception CAO & BIM',
        text: 'Modélisation 2D/3D des réseaux hydrauliques sous pression sous AutoCAD et Revit, production des plans d’exécution, isométriques et nomenclatures de préfabrication.'
      },
      {
        heading: 'Calculs de dimensionnement',
        text: 'Vérification des pertes de charge, débits et pressions sous SprinklCalc conformément aux référentiels APSAD R1, NFPA et FM Global sur des affaires industrielles majeures (SMITED 79, Scania Angers, Ange Montbert).'
      }
    ],
    tags: ['AutoCAD', 'Revit', 'SprinklCalc', 'Hydraulique', 'Normes incendie']
  },
  'variateurs-otis': {
    eyebrow: 'Recherche appliquée Icam P2027 • En lien avec l’alternance OTIS',
    title: 'Étude Scientifique : Paramétrage des Variateurs de Fréquence',
    metrics: ['PWM & Rampes', 'Filtrage EMI', 'Efficacité & Confort'],
    sections: [
      {
        heading: 'Objectif de l’étude',
        text: 'Analyser l’influence des paramètres de commande des variateurs de fréquence d’ascenseurs (fréquence de découpage PWM, profils de rampes d’accélération/décélération, filtrage électromagnétique EMI) sur le rendement énergétique global et le confort acoustique/vibratoire en cabine.'
      },
      {
        heading: 'Apports techniques',
        text: 'Caractérisation des compromis entre pertes par commutation, émissions harmoniques et souplesse de fonctionnement mécanique lors des phases transitoires.'
      }
    ],
    tags: ['Électrotechnique', 'Variateurs de fréquence', 'PWM', 'Compatibilité EMI']
  },
  'mono-amortisseur': {
    eyebrow: 'BUT GMP • SAE 1.3 • Cinématique & Prototypage',
    title: 'Architecture de Suspension Mono-Amortisseur & Barre Anti-Roulis',
    metrics: ['Diagramme Pieuvre', 'Modélisation 3D', 'Prototype physique'],
    sections: [
      {
        heading: 'Objectif',
        text: 'Remplacer une suspension classique à double combiné par un système centralisé à mono-amortisseur couplé à une barre anti-roulis, depuis l’étude fonctionnelle jusqu’à la fabrication d’un prototype physique.'
      },
      {
        heading: 'Démarche',
        text: 'Formalisation des contraintes via diagramme Pieuvre (dissociation du pompage et du roulis sans parasiter la direction), benchmark des cinématiques à renvoi/couteau, modélisation 3D complète et itérations d’allègement après essais sur prototype.'
      }
    ],
    tags: ['Analyse fonctionnelle', 'Cinématique', 'CAO', 'Prototypage']
  },
  'bvd-residence': {
    eyebrow: 'Icam P2027 • Projet transverse Bâtiments & Villes Durables (BVD)',
    title: 'Avant-Projet « Résidence Collaborative » Bas-Carbone',
    metrics: ['Conception durable', 'Hygrothermique passive', 'Pilotage ClickUp'],
    sections: [
      {
        heading: 'Contenu du projet',
        text: 'Conception d’un habitat collectif durable intégrant une étude approfondie sur la régulation hygrothermique passive des parois ainsi que le pilotage collaboratif du projet sous ClickUp.'
      }
    ],
    tags: ['Architecture durable', 'Régulation hygrothermique', 'ClickUp']
  },
  'acv-contenants': {
    eyebrow: 'BUT GMP & Icam • SolidWorks Sustainability & Ansys Granta EduPack • Méthode CML',
    title: 'Études d’Éco-Conception & Analyses du Cycle de Vie Comparatives',
    metrics: ['Ansys Granta EduPack', 'Méthode CML', '85 g éq. CO₂ (PET 1,5 L)', 'Seuils de réutilisation'],
    sections: [
      {
        heading: 'Bilan comparatif de contenants',
        text: 'Évaluation multicritère selon la méthode CML sous SolidWorks Sustainability et Ansys Granta EduPack (empreinte carbone, énergie grise, acidification de l’air, eutrophisation) comparant une bouteille PET de 34 g (85 g éq. CO₂ pour 1,5 L), une gourde en verre avec bouchon en liège et une alternative multicouche carton/aluminium, afin de déterminer les seuils de réutilisation permettant l’amortissement environnemental.'
      }
    ],
    tags: ['Ansys Granta EduPack', 'SolidWorks Sustainability', 'Méthode CML', 'ACV', 'Éco-conception']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Année dynamique dans le footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Menu mobile
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('primary-nav');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filtres de projets
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects-grid .project-card');
  const toggleAllBtn = document.getElementById('toggle-all-btn');

  function applyFilter(filter) {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    projectCards.forEach((card) => {
      const isFeatured = card.dataset.featured === 'true';
      const categories = (card.dataset.category || '').split(' ');

      let show = false;
      if (filter === 'all') {
        show = true;
      } else if (filter === 'featured') {
        show = isFeatured;
      } else {
        show = categories.includes(filter);
      }

      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('is-visible');
      }
    });

    if (toggleAllBtn) {
      toggleAllBtn.style.display = filter === 'featured' ? 'inline-flex' : 'none';
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => applyFilter('all'));
  }

  // Modale fiche technique
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalBody = document.getElementById('modal-body');
  const modalTags = document.getElementById('modal-tags');

  function openModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalMetrics.innerHTML = data.metrics.map((m) => `<span>${m}</span>`).join('');
    const sectionsHtml = data.sections
      .map((s) => `<h4>${s.heading}</h4><p>${s.text}</p>`)
      .join('');
    const galleryHtml =
      data.gallery && data.gallery.length
        ? `<div class="modal-gallery">${data.gallery
            .map(
              (item) => `
              <a class="modal-gallery-item" href="${item.src}" target="_blank" rel="noopener noreferrer">
                <img src="${item.src}" alt="${item.alt}" loading="lazy" />
                <div class="modal-gallery-caption">
                  <span>${item.caption}</span>
                  <span>Ouvrir &nearr;</span>
                </div>
              </a>`
            )
            .join('')}</div>`
        : '';
    modalBody.innerHTML = sectionsHtml + galleryHtml;
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.dataset.openModal));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Animation douce au défilement
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
});
