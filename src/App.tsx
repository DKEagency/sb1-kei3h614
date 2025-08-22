import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Coaching from './pages/Coaching';
import Vlog from './pages/Vlog';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Deals from './pages/Deals';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Newsletter from './pages/Newsletter';
import Testimonials from './pages/Testimonials';
import NotFound from './pages/NotFound';

function App() {
  // Sample blog data - réduit à 3 articles spécifiques
  const articles = [
    {
      id: '1',
      title: 'Gestion de bankroll : les principes essentiels pour durer',
      excerpt: 'Un guide complet sur la gestion de bankroll pour les joueurs de tous niveaux. Apprenez à protéger votre capital et à progresser dans les limites.',
      image: 'https://images.unsplash.com/photo-1611174743420-3d7df880ce32?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '25 mars 2025',
      author: 'PokerCoachPro',
      category: 'Bankroll',
      content: `
        <h2>Gestion de bankroll : les principes essentiels pour durer</h2>
        
        <p>La gestion de bankroll est sans doute l'aspect le plus important du poker professionnel, mais aussi le plus négligé par les joueurs amateurs. Une bonne gestion de votre capital vous permettra non seulement de survivre aux inévitables downswings, mais aussi de progresser sereinement dans les limites.</p>
        
        <h3>Qu'est-ce qu'une bankroll et pourquoi est-elle si importante ?</h3>
        
        <p>Votre bankroll représente le capital que vous consacrez exclusivement au poker. Cette somme doit être complètement séparée de vos finances personnelles et considérée comme un outil de travail. L'importance d'une gestion rigoureuse de votre bankroll repose sur trois piliers fondamentaux :</p>
        
        <ul>
          <li><strong>Protection contre la variance</strong> : Le poker est un jeu où le skill et la chance s'entremêlent. Même le meilleur joueur du monde connaîtra des périodes de pertes.</li>
          <li><strong>Stabilité émotionnelle</strong> : Une bankroll adéquate vous permet de prendre des décisions rationnelles sans la pression financière.</li>
          <li><strong>Progression méthodique</strong> : Elle vous offre un cadre pour monter les limites de manière responsable.</li>
        </ul>
        
        <h3>Les règles de base de la gestion de bankroll</h3>
        
        <p>Voici les recommandations que j'applique personnellement et que je conseille à tous mes élèves :</p>
        
        <h4>Pour le Cash Game</h4>
        
        <ul>
          <li><strong>NL10-NL25</strong> : 30 buy-ins (300-750€)</li>
          <li><strong>NL50-NL100</strong> : 40 buy-ins (2000-4000€)</li>
          <li><strong>NL200-NL500</strong> : 50 buy-ins (10000-25000€)</li>
          <li><strong>NL1000+</strong> : 60+ buy-ins (60000€+)</li>
        </ul>
        
        <h4>Pour les Tournois (MTT)</h4>
        
        <ul>
          <li><strong>Micro-stakes</strong> : 150 buy-ins</li>
          <li><strong>Low-stakes</strong> : 200 buy-ins</li>
          <li><strong>Mid-stakes</strong> : 250 buy-ins</li>
          <li><strong>High-stakes</strong> : 300+ buy-ins</li>
        </ul>
        
        <p>Ces règles peuvent sembler conservatrices, mais elles sont conçues pour vous protéger contre les downswings sévères qui peuvent atteindre 20-30 buy-ins même pour les bons joueurs.</p>
        
        <h3>Stratégies avancées de gestion de bankroll</h3>
        
        <h4>Le stop-loss quotidien</h4>
        
        <p>Fixez-vous une limite de pertes quotidienne, généralement entre 2 et 5 buy-ins selon votre tolérance au risque. Une fois cette limite atteinte, arrêtez de jouer pour la journée. Cette règle simple vous évitera de prendre des décisions émotionnelles et de "tilter".</p>
        
        <h4>La règle des 5%</h4>
        
        <p>Ne risquez jamais plus de 5% de votre bankroll totale sur une seule session. Cette règle s'applique particulièrement aux tournois à buy-in élevé.</p>
        
        <h4>Le shot-taking calculé</h4>
        
        <p>Occasionnellement, vous pouvez prendre un "shot" à une limite supérieure si vous avez au moins 20 buy-ins pour cette limite. Si vous perdez 2-3 buy-ins, redescendez immédiatement à votre limite habituelle.</p>
        
        <h3>Outils de suivi de bankroll</h3>
        
        <p>Pour gérer efficacement votre bankroll, utilisez des outils spécialisés :</p>
        
        <ul>
          <li><a href="https://www.pokertracker.com" target="_blank" rel="noopener noreferrer">PokerTracker 4</a> - Excellent pour le suivi des sessions cash game</li>
          <li><a href="https://www.sharkscope.com" target="_blank" rel="noopener noreferrer">SharkScope</a> - Idéal pour les joueurs de tournois</li>
          <li><a href="https://www.holdemmanager.com" target="_blank" rel="noopener noreferrer">Holdem Manager 3</a> - Alternative complète à PokerTracker</li>
          <li><a href="https://www.revolut.com" target="_blank" rel="noopener noreferrer">Revolut</a> - Pour séparer vos finances poker de vos finances personnelles</li>
        </ul>
        
        <div class="cta-box">
          <h4>Téléchargez mon template Excel de gestion de bankroll</h4>
          <p>J'ai créé un template Excel complet pour suivre votre bankroll, calculer votre ROI et déterminer quand monter de limite.</p>
          <button class="download-btn" onClick="window.handleDownload('https://example.com/bankroll-template.xlsx')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Télécharger le template
          </button>
        </div>
        
        <h3>Conclusion</h3>
        
        <p>La gestion de bankroll n'est pas glamour, mais c'est ce qui fait la différence entre les joueurs qui durent et ceux qui abandonnent après quelques mois. Soyez discipliné, suivez ces principes, et vous vous donnerez les meilleures chances de réussir sur le long terme.</p>
        
        <p>Pour approfondir ce sujet, je vous recommande le livre "The Mathematics of Poker" de Bill Chen, qui aborde la théorie du Kelly Criterion, un concept mathématique essentiel pour optimiser la croissance de votre bankroll.</p>
        
        <div class="author-box">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" alt="PokerCoachPro" class="author-img" />
          <div>
            <h4>PokerCoachPro</h4>
            <p>Coach poker professionnel depuis 8 ans, spécialiste en gestion de bankroll et stratégie MTT.</p>
            <a href="/coaching" class="author-link">Réserver un coaching</a>
          </div>
        </div>
      `
    },
    {
      id: '2',
      title: 'Les meilleurs outils pour analyser votre jeu en 2025',
      excerpt: 'Revue complète des logiciels et outils d\'analyse les plus performants pour améliorer votre jeu. Comparatif, avantages et inconvénients.',
      image: 'https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '20 février 2025',
      author: 'PokerCoachPro',
      category: 'Outils',
      content: `
        <h2>Les meilleurs outils pour analyser votre jeu en 2025</h2>
        
        <p>L'écosystème des outils poker a considérablement évolué ces dernières années, avec l'émergence de solutions basées sur l'IA et des solveurs toujours plus puissants. Dans cet article, je vous présente un comparatif complet des meilleurs outils disponibles en 2025 pour analyser et améliorer votre jeu.</p>
        
        <h3>Trackers et bases de données</h3>
        
        <p>Les trackers restent la pierre angulaire de l'arsenal de tout joueur sérieux. Ils vous permettent de collecter des données sur votre jeu et celui de vos adversaires, puis de les analyser pour identifier vos fuites.</p>
        
        <h4>PokerTracker 5</h4>
        
        <p>La dernière version de PokerTracker a été entièrement repensée avec une interface plus intuitive et de nouvelles fonctionnalités d'analyse basées sur l'IA.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Interface utilisateur moderne, rapports détaillés, compatibilité avec tous les sites majeurs</li>
          <li><strong>Points faibles</strong> : Prix élevé (199€), courbe d'apprentissage importante</li>
          <li><strong>Prix</strong> : 199€ (licence à vie)</li>
          <li><a href="https://www.pokertracker.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>Holdem Manager 4</h4>
        
        <p>Le concurrent direct de PokerTracker a également fait peau neuve avec une version optimisée pour les multi-tableurs et les joueurs professionnels.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Excellente gestion des multi-tables, filtres avancés, intégration avec les solveurs</li>
          <li><strong>Points faibles</strong> : Consommation de ressources élevée</li>
          <li><strong>Prix</strong> : 179€ (licence à vie)</li>
          <li><a href="https://www.holdemmanager.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>DriveHUD 3.0</h4>
        
        <p>Alternative plus abordable qui gagne en popularité grâce à sa légèreté et sa simplicité d'utilisation.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Léger, facile à utiliser, abordable</li>
          <li><strong>Points faibles</strong> : Moins de fonctionnalités avancées</li>
          <li><strong>Prix</strong> : 99€ (licence à vie)</li>
          <li><a href="https://drivehud.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h3>Solveurs et outils GTO</h3>
        
        <p>Les solveurs ont révolutionné l'approche du poker en permettant de calculer des stratégies optimales dans pratiquement toutes les situations.</p>
        
        <h4>GTO Wizard</h4>
        
        <p>La référence en matière de solveur en ligne, accessible depuis n'importe quel navigateur sans installation.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Accessible partout, interface intuitive, mises à jour constantes</li>
          <li><strong>Points faibles</strong> : Nécessite une connexion internet, abonnement mensuel</li>
          <li><strong>Prix</strong> : 49€/mois ou 399€/an</li>
          <li><a href="https://gtowizard.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>PioSOLVER Edge</h4>
        
        <p>Le solveur le plus puissant du marché, utilisé par l'élite du poker mondial.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Précision inégalée, capacités de calcul avancées, personnalisation poussée</li>
          <li><strong>Points faibles</strong> : Prix très élevé, nécessite un ordinateur puissant</li>
          <li><strong>Prix</strong> : 999€</li>
          <li><a href="https://www.piosolver.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>SimplePostflop</h4>
        
        <p>Solveur simplifié idéal pour les débutants et intermédiaires qui veulent s'initier à l'approche GTO.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Facile à utiliser, abordable, parfait pour l'apprentissage</li>
          <li><strong>Points faibles</strong> : Moins précis que les solveurs haut de gamme</li>
          <li><strong>Prix</strong> : 149€</li>
          <li><a href="https://www.simplepostflop.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h3>Outils d'entraînement</h3>
        
        <p>Ces outils vous permettent de pratiquer et d'améliorer vos compétences de manière interactive.</p>
        
        <h4>PokerSnowie</h4>
        
        <p>Logiciel d'IA qui vous permet de jouer contre un adversaire virtuel avancé et d'analyser vos décisions.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Feedback immédiat, progression adaptative, interface conviviale</li>
          <li><strong>Points faibles</strong> : Stratégie parfois discutable dans certaines situations</li>
          <li><strong>Prix</strong> : 129€/an</li>
          <li><a href="https://www.pokersnowie.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>GTO Trainer</h4>
        
        <p>Application mobile qui vous permet de vous entraîner aux stratégies GTO où que vous soyez.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Mobile, pratique, exercices variés</li>
          <li><strong>Points faibles</strong> : Moins complet que les solutions desktop</li>
          <li><strong>Prix</strong> : 9,99€/mois</li>
          <li><a href="https://gtotrainer.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <div class="cta-box">
          <h4>Téléchargez mon guide complet des outils poker</h4>
          <p>J'ai créé un PDF détaillé de 25 pages qui explique comment configurer et utiliser efficacement tous ces outils, avec des tutoriels pas à pas.</p>
          <button class="download-btn" onClick="window.handleDownload('https://example.com/guide-outils-poker.pdf')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Télécharger le guide
          </button>
        </div>
        
        <h3>Outils de gestion financière</h3>
        
        <p>La gestion de votre bankroll est aussi importante que votre stratégie à la table.</p>
        
        <h4>Poker Bankroll Tracker</h4>
        
        <p>Application dédiée au suivi de votre bankroll avec des graphiques et statistiques détaillés.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Spécialisé poker, graphiques détaillés, synchronisation multi-appareils</li>
          <li><strong>Points faibles</strong> : Interface basique</li>
          <li><strong>Prix</strong> : Gratuit (version de base) / 4,99€/mois (premium)</li>
          <li><a href="https://www.pokerbankrolltracker.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h4>Revolut</h4>
        
        <p>Bien que ce ne soit pas un outil poker à proprement parler, Revolut est idéal pour séparer votre bankroll de vos finances personnelles.</p>
        
        <ul>
          <li><strong>Points forts</strong> : Virements instantanés, multi-devises, cartes virtuelles</li>
          <li><strong>Points faibles</strong> : Pas spécifique au poker</li>
          <li><strong>Prix</strong> : Gratuit (version de base)</li>
          <li><a href="https://www.revolut.com" target="_blank" rel="noopener noreferrer">Site officiel <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></li>
        </ul>
        
        <h3>Conclusion</h3>
        
        <p>L'investissement dans de bons outils d'analyse est essentiel pour tout joueur qui souhaite progresser sérieusement. Je recommande de commencer par un tracker (PokerTracker ou Holdem Manager) et d'ajouter progressivement d'autres outils à votre arsenal en fonction de vos besoins et de votre niveau.</p>
        
        <p>N'oubliez pas que ces outils ne sont que des aides : ils ne remplaceront jamais une bonne compréhension des concepts fondamentaux du poker et une pratique régulière.</p>
        
        <div class="video-embed">
          <h4>Tutoriel vidéo : Configuration optimale de PokerTracker 5</h4>
          <p>Dans cette vidéo, je vous montre comment configurer PokerTracker 5 pour maximiser votre analyse de jeu :</p>
          <div class="video-container">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Configuration de PokerTracker 5" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        </div>
        
        <div class="author-box">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" alt="PokerCoachPro" class="author-img" />
          <div>
            <h4>PokerCoachPro</h4>
            <p>Expert en outils d'analyse poker et coach professionnel. J'utilise quotidiennement ces outils pour mon coaching et mon jeu personnel.</p>
            <a href="/coaching" class="author-link">Réserver un coaching</a>
          </div>
        </div>
      `
    },
    {
      id: '3',
      title: 'Poker en ligne vs live : adapter sa stratégie',
      excerpt: 'Les différences clés entre le poker en ligne et en live, et comment ajuster votre approche pour exceller dans les deux environnements.',
      image: 'https://images.unsplash.com/photo-1495727034151-8fdc73e332a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '5 février 2025',
      author: 'PokerCoachPro',
      category: 'Stratégie',
      content: `
        <h2>Poker en ligne vs live : adapter sa stratégie</h2>
        
        <p>Bien que les règles soient identiques, le poker en ligne et le poker live sont deux mondes différents qui nécessitent des ajustements stratégiques significatifs. Dans cet article, je vais détailler les principales différences et vous donner des conseils concrets pour exceller dans ces deux environnements.</p>
        
        <h3>Les différences fondamentales</h3>
        
        <h4>Rythme de jeu</h4>
        
        <p>La différence la plus évidente est le rythme de jeu :</p>
        
        <ul>
          <li><strong>En ligne</strong> : 60-100 mains par heure (par table), possibilité de multi-tabler</li>
          <li><strong>Live</strong> : 25-30 mains par heure maximum</li>
        </ul>
        
        <p>Cette différence de cadence a des implications majeures sur la variance et la stratégie. En ligne, vous pouvez jouer beaucoup plus de mains, ce qui réduit la variance à long terme, mais augmente les fluctuations à court terme en raison du multi-tabling.</p>
        
        <h4>Niveau des adversaires</h4>
        
        <ul>
          <li><strong>En ligne</strong> : Niveau moyen plus élevé, même aux petites limites</li>
          <li><strong>Live</strong> : Plus de joueurs récréatifs, surtout en cash game</li>
        </ul>
        
        <p>En ligne, l'accès facile aux outils d'apprentissage et la possibilité de jouer beaucoup plus de mains accélèrent la courbe d'apprentissage des joueurs. En live, la barrière d'entrée (déplacement au casino, interaction sociale) attire davantage de joueurs occasionnels.</p>
        
        <h4>Tells et lecture</h4>
        
        <ul>
          <li><strong>En ligne</strong> : Tells limités aux timings de décision et patterns de jeu</li>
          <li><strong>Live</strong> : Tells physiques, verbaux et comportementaux</li>
        </ul>
        
        <p>La lecture de l'adversaire prend une dimension complètement différente en live, où l'observation des réactions physiques peut fournir des informations précieuses.</p>
        
        <h3>Ajustements stratégiques pour le poker en ligne</h3>
        
        <h4>1. Adoptez une approche plus mathématique</h4>
        
        <p>En ligne, sans l'avantage des tells physiques, vous devez vous appuyer davantage sur la théorie et les mathématiques :</p>
        
        <ul>
          <li>Utilisez des ranges de mains plus strictes et équilibrées</li>
          <li>Appliquez des stratégies GTO (Game Theory Optimal) comme base</li>
          <li>Soyez plus attentif aux sizing de mises et aux fréquences</li>
        </ul>
        
        <h4>2. Exploitez les données</h4>
        
        <p>L'un des grands avantages du poker en ligne est l'accès aux données :</p>
        
        <ul>
          <li>Utilisez un tracker comme <a href="https://www.pokertracker.com" target="_blank" rel="noopener noreferrer">PokerTracker</a> ou <a href="https://www.holdemmanager.com" target="_blank" rel="noopener noreferrer">Holdem Manager</a></li>
          <li>Analysez vos sessions régulièrement pour identifier vos fuites</li>
          <li>Utilisez les HUDs pour adapter votre jeu en fonction des tendances de vos adversaires</li>
        </ul>
        
        <h4>3. Gérez votre multi-tabling</h4>
        
        <p>Le multi -tabling peut augmenter votre hourly rate, mais attention :</p>
        
        <ul>
          <li>Commencez par 2-4 tables et augmentez progressivement</li>
          <li>Réduisez le nombre de tables quand vous affrontez des adversaires forts</li>
          <li>Utilisez des outils comme <a href="https://www.tableninjaplus.com" target="_blank" rel="noopener noreferrer">Table Ninja</a> pour optimiser votre workflow</li>
        </ul>
        
        <h3>Ajustements stratégiques pour le poker live</h3>
        
        <h4>1. Exploitez les joueurs récréatifs</h4>
        
        <p>En live, vous rencontrerez plus de joueurs faibles qu'en ligne :</p>
        
        <ul>
          <li>Adoptez une approche plus exploitante que GTO</li>
          <li>Simplifiez votre jeu contre les joueurs faibles (value bet plus large, bluff moins)</li>
          <li>Soyez attentif aux patterns de jeu récurrents (ex: check-raise = toujours forte main)</li>
        </ul>
        
        <h4>2. Maîtrisez la lecture physique</h4>
        
        <p>Les tells physiques peuvent être extrêmement révélateurs en live :</p>
        
        <ul>
          <li>Observez les mains, la respiration, le regard et la posture</li>
          <li>Soyez attentif aux changements de comportement (soudaine nervosité ou calme)</li>
          <li>Contrôlez vos propres tells (maintenez une "poker face" constante)</li>
        </ul>
        
        <h4>3. Adaptez-vous au rythme plus lent</h4>
        
        <p>Le poker live est un marathon, pas un sprint :</p>
        
        <ul>
          <li>Préparez-vous pour des sessions longues (8-12 heures)</li>
          <li>Restez concentré malgré les périodes d'inactivité</li>
          <li>Profitez du temps supplémentaire pour observer et analyser vos adversaires</li>
        </ul>
        
        <div class="cta-box">
          <h4>Téléchargez ma checklist "Transition Online vers Live"</h4>
          <p>J'ai créé une checklist complète pour les joueurs en ligne qui souhaitent faire la transition vers le poker live, avec tous les ajustements nécessaires.</p>
          <button class="download-btn" onClick="window.handleDownload('https://example.com/checklist-online-live.pdf')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Télécharger la checklist
          </button>
        </div>
        
        <h3>Compétences transférables entre les deux formats</h3>
        
        <p>Malgré les différences, certaines compétences sont essentielles dans les deux environnements :</p>
        
        <ul>
          <li><strong>Discipline et gestion émotionnelle</strong> : Essentiel pour éviter le tilt</li>
          <li><strong>Compréhension des concepts fondamentaux</strong> : Ranges, équité, cotes du pot</li>
          <li><strong>Adaptabilité</strong> : Capacité à ajuster votre stratégie en fonction de la table</li>
        </ul>
        
        <h3>Étude de cas : Ma transition du online au live</h3>
        
        <p>Après avoir joué exclusivement en ligne pendant 3 ans, ma première expérience en live a été un choc. Habitué à jouer 8 tables simultanément, je trouvais le rythme insupportablement lent et je m'ennuyais entre les mains.</p>
        
        <p>J'ai commis plusieurs erreurs classiques :</p>
        
        <ul>
          <li>Jouer trop de mains par ennui</li>
          <li>Sous-estimer des adversaires en apparence faibles</li>
          <li>Négliger les informations visuelles disponibles</li>
        </ul>
        
        <p>Après plusieurs sessions d'ajustement, j'ai finalement trouvé mon rythme en :</p>
        
        <ul>
          <li>Utilisant le temps supplémentaire pour observer attentivement mes adversaires</li>
          <li>Prenant des notes mentales détaillées sur chaque joueur</li>
          <li>Adaptant ma stratégie GTO pour exploiter les tendances spécifiques du live</li>
        </ul>
        
        <p>Le résultat ? Un taux de victoire significativement plus élevé en live qu'en ligne aux mêmes limites.</p>
        
        <h3>Conclusion</h3>
        
        <p>Le poker en ligne et le poker live sont deux jeux différents qui partagent les mêmes règles. Pour réussir dans les deux environnements, vous devez comprendre leurs spécificités et adapter votre stratégie en conséquence.</p>
        
        <p>Si vous êtes principalement un joueur en ligne qui souhaite faire la transition vers le live (ou vice versa), prenez le temps de vous adapter et ne vous découragez pas si les résultats ne sont pas immédiats. Avec de la pratique et les bons ajustements, vous pouvez exceller dans les deux formats.</p>
        
        <div class="video-embed">
          <h4>Vidéo : Mes 5 conseils pour réussir en poker live</h4>
          <p>Dans cette vidéo, je partage mes 5 conseils essentiels pour les joueurs en ligne qui souhaitent réussir en poker live :</p>
          <div class="video-container">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Conseils pour le poker live" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        </div>
        
        <div class="author-box">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" alt="PokerCoachPro" class="author-img" />
          <div>
            <h4>PokerCoachPro</h4>
            <p>Joueur professionnel avec plus de 10 ans d'expérience en poker live et en ligne. J'ai gagné plus de 500 000€ dans les deux formats.</p>
            <a href="/coaching" class="author-link">Réserver un coaching</a>
          </div>
        </div>
      `
    }
  ];

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="coaching" element={<Coaching />} />
        <Route path="vlog" element={<Vlog />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:id" element={<BlogArticle articles={articles} />} />
        <Route path="deals" element={<Deals />} />
        <Route path="booking" element={<Booking />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<Faq />} />
        <Route path="newsletter" element={<Newsletter />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;