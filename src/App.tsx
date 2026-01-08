import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Bus,
  Navigation,
  MessageCircle,
  Clock,
  Route,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Send,
  ChevronDown,
  Star,
  Users,
  Zap,
  Shield,
  Train,
  Plane,
  Search,
  MapPinned,
  CircleDot,
  Timer,
  Wallet,
  ChevronRight,
  LocateFixed
} from 'lucide-react'
import './App.css'

// Animated Route SVG Background - Carte d'Algérie stylisée
const RouteBackground = () => (
  <svg className="route-bg" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="routeGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="#00BBF9" stopOpacity="0.1"/>
      </linearGradient>
      <linearGradient id="routeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9B5DE5" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="#00BBF9" stopOpacity="0.1"/>
      </linearGradient>
      <linearGradient id="algeriaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#006233" stopOpacity="0.3"/>
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1"/>
        <stop offset="100%" stopColor="#D21034" stopOpacity="0.3"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    {/* Routes principales - inspirées des autoroutes algériennes */}
    <path
      className="route-line"
      d="M-50 400 Q200 300 400 350 T700 250 T1000 350 T1450 200"
      stroke="url(#routeGradient1)"
      strokeWidth="3"
      fill="none"
      filter="url(#glow)"
    />
    <path
      className="route-line"
      d="M-50 500 Q300 600 500 450 T900 550 T1200 400 T1450 500"
      stroke="url(#routeGradient2)"
      strokeWidth="2"
      fill="none"
      style={{ animationDelay: '1s' }}
    />
    <path
      className="route-line"
      d="M-50 200 Q150 150 350 250 T650 150 T950 250 T1450 100"
      stroke="url(#routeGradient1)"
      strokeWidth="2"
      fill="none"
      style={{ animationDelay: '2s' }}
    />

    {/* Noeuds de transport - Villes algériennes */}
    {[
      { x: 200, y: 320, delay: 0, label: 'Oran' },
      { x: 500, y: 280, delay: 0.5, label: 'Alger' },
      { x: 750, y: 220, delay: 1, label: 'Sétif' },
      { x: 1000, y: 320, delay: 1.5, label: 'Constantine' },
      { x: 400, y: 500, delay: 0.8, label: 'Djelfa' },
      { x: 700, y: 520, delay: 1.2, label: 'Biskra' },
      { x: 1100, y: 420, delay: 1.8, label: 'Annaba' },
    ].map((node, i) => (
      <g key={i}>
        <circle
          cx={node.x}
          cy={node.y}
          r="8"
          fill="#00F5D4"
          opacity="0.8"
        >
          <animate
            attributeName="r"
            values="6;10;6"
            dur="2s"
            repeatCount="indefinite"
            begin={`${node.delay}s`}
          />
          <animate
            attributeName="opacity"
            values="0.5;1;0.5"
            dur="2s"
            repeatCount="indefinite"
            begin={`${node.delay}s`}
          />
        </circle>
        <circle
          cx={node.x}
          cy={node.y}
          r="16"
          fill="none"
          stroke="#00F5D4"
          strokeWidth="1"
          opacity="0.3"
        >
          <animate
            attributeName="r"
            values="12;24;12"
            dur="2s"
            repeatCount="indefinite"
            begin={`${node.delay}s`}
          />
          <animate
            attributeName="opacity"
            values="0.3;0;0.3"
            dur="2s"
            repeatCount="indefinite"
            begin={`${node.delay}s`}
          />
        </circle>
      </g>
    ))}
  </svg>
)

// Navigation Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = ['Fonctionnalités', 'Itinéraires', 'Horaires', 'Assistant IA', 'Télécharger']

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="nav-container">
        <a href="#" className="logo">
          <div className="logo-icon">
            <Route size={24} />
          </div>
          <span className="logo-text">Qsafecity</span>
          <span className="logo-suffix">transport</span>
        </a>

        <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="nav-link"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        <div className="nav-actions">
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer
          </motion.button>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

// Hero Section
const HeroSection = () => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section className="hero">
      <RouteBackground />

      <motion.div className="hero-content" style={{ y, opacity }}>
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles size={16} />
          <span>Navigation Intelligente par IA</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Voyagez à Travers
          <br />
          <span className="gradient-text">l'Algérie Facilement</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Horaires de bus en temps réel, planification d'itinéraires intelligente
          et assistance voyage propulsée par l'IA. Votre compagnon de transport
          complet pour explorer l'Algérie en toute confiance.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            className="btn-hero-primary"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 245, 212, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Navigation size={20} />
            Commencer à Naviguer
          </motion.button>
          <motion.button
            className="btn-hero-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir la Démo
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            { value: '50K+', label: 'Utilisateurs Actifs' },
            { value: '69', label: 'Wilayas Couvertes' },
            { value: '99.9%', label: 'Disponibilité' },
          ].map((stat, i) => (
            <div key={i} className="stat-item">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  )
}

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: <MapPin size={32} />,
      title: 'Cartes Intelligentes',
      description: 'Cartes interactives avec mises à jour du trafic en temps réel et plusieurs options d\'itinéraires pour arriver plus vite.',
      color: '#00F5D4'
    },
    {
      icon: <Bus size={32} />,
      title: 'Suivi des Bus en Direct',
      description: 'Suivez les bus en temps réel, consultez les heures d\'arrivée et ne ratez plus jamais votre transport.',
      color: '#00BBF9'
    },
    {
      icon: <Clock size={32} />,
      title: 'Planificateur d\'Horaires',
      description: 'Planifiez vos trajets à l\'avance avec des horaires complets et des suggestions intelligentes.',
      color: '#9B5DE5'
    },
    {
      icon: <MessageCircle size={32} />,
      title: 'Assistant IA de Voyage',
      description: 'Obtenez des réponses instantanées à vos questions de voyage, des recommandations et des conseils personnalisés.',
      color: '#FE6D73'
    },
    {
      icon: <Train size={32} />,
      title: 'Trains & Tramways',
      description: 'Accédez aux horaires SNTF et tramways d\'Alger, Oran, Sétif, Constantine et Ouargla.',
      color: '#F9C74F'
    },
    {
      icon: <Shield size={32} />,
      title: 'Mode Voyage Sécurisé',
      description: 'Partagez votre trajet avec vos proches et accédez aux fonctions d\'urgence en cas de besoin.',
      color: '#00F5D4'
    }
  ]

  return (
    <section className="features" id="fonctionnalités">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Fonctionnalités</span>
          <h2 className="section-title">
            Tout Ce Dont Vous Avez Besoin
            <br />
            <span className="gradient-text">Pour Voyager Sereinement</span>
          </h2>
          <p className="section-subtitle">
            Des outils puissants conçus pour rendre votre voyage fluide et sans stress
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="feature-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div
                className="feature-icon"
                style={{ '--accent': feature.color } as React.CSSProperties}
              >
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Bus Schedule Section - Algerian Routes
const ScheduleSection = () => {
  const schedules = [
    { route: 'Ligne 101', from: 'Alger Centre', to: 'Aéroport Houari Boumédiène', time: '08:30', status: 'on-time', duration: '45 min' },
    { route: 'Ligne 205', from: 'Oran - Place 1er Novembre', to: 'Université USTO', time: '09:15', status: 'on-time', duration: '25 min' },
    { route: 'Ligne 303', from: 'Constantine - Zouaghi', to: 'Centre Ville', time: '09:45', status: 'delayed', duration: '35 min' },
    { route: 'Ligne 412', from: 'Sétif - Gare Routière', to: 'Bordj Bou Arréridj', time: '10:00', status: 'on-time', duration: '1h 30' },
    { route: 'Ligne 507', from: 'Annaba - El Bouni', to: 'Centre Hospitalier', time: '10:30', status: 'on-time', duration: '20 min' },
    { route: 'Ligne 608', from: 'Tlemcen - Gare', to: 'Mansourah', time: '11:00', status: 'on-time', duration: '15 min' },
  ]

  return (
    <section className="schedule" id="horaires">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Horaires en Direct</span>
          <h2 className="section-title">
            Horaires de Bus
            <span className="gradient-text"> en Temps Réel</span>
          </h2>
          <p className="section-subtitle">
            Restez informé avec les heures de départ en direct et les informations sur les itinéraires
          </p>
        </motion.div>

        <motion.div
          className="schedule-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="schedule-header">
            <div className="schedule-col">Ligne</div>
            <div className="schedule-col">Départ</div>
            <div className="schedule-col">Arrivée</div>
            <div className="schedule-col">Heure</div>
            <div className="schedule-col">Durée</div>
            <div className="schedule-col">Statut</div>
          </div>

          {schedules.map((item, i) => (
            <motion.div
              key={i}
              className="schedule-row"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(0, 245, 212, 0.05)' }}
            >
              <div className="schedule-col route-name">
                <Bus size={18} />
                {item.route}
              </div>
              <div className="schedule-col">{item.from}</div>
              <div className="schedule-col">{item.to}</div>
              <div className="schedule-col time">{item.time}</div>
              <div className="schedule-col duration">{item.duration}</div>
              <div className="schedule-col">
                <span className={`status-badge ${item.status}`}>
                  {item.status === 'on-time' ? 'À l\'heure' : 'Retardé'}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="schedule-actions"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="btn-secondary">
            Voir Tous les Itinéraires
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

// AI Chatbot Section
const ChatbotSection = () => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Salam! Je suis votre assistant voyage IA. Comment puis-je vous aider aujourd'hui?" }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)

  const mockResponses = [
    "L'itinéraire le plus rapide vers l'aéroport depuis le centre d'Alger est la Ligne 101. Le trajet dure environ 45 minutes et les bus partent toutes les 15 minutes.",
    "Selon le trafic actuel, je vous recommande de partir vers 7h30 pour arriver à l'université avant 9h00.",
    "Il y a 3 lignes de bus qui passent par la Grande Poste. La Ligne 205 est la plus fréquente, avec un bus toutes les 10 minutes.",
    "Le dernier bus de la gare routière de Constantine part à 23h45. Je peux vous créer un rappel si vous le souhaitez.",
    "Pour votre voyage à Oran, je suggère la Ligne 608. Elle offre un trajet confortable et s'arrête directement au centre-ville!",
    "Le tramway d'Alger dessert 14 stations. La ligne va de Bordj El Kiffan à Mohamadia. Un ticket coûte 40 DA."
  ]

  const handleSend = () => {
    if (!input.trim()) return

    setMessages(prev => [...prev, { type: 'user', text: input }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const response = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      setMessages(prev => [...prev, { type: 'bot', text: response }])
    }, 1500)
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [messages])

  return (
    <section className="chatbot" id="assistant-ia">
      <div className="container">
        <div className="chatbot-layout">
          <motion.div
            className="chatbot-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">Assistant IA</span>
            <h2 className="section-title">
              Découvrez Votre
              <br />
              <span className="gradient-text">Compagnon de Voyage Intelligent</span>
            </h2>
            <p className="section-subtitle">
              Obtenez des réponses instantanées à toutes vos questions de voyage.
              Notre assistant IA vous aide à planifier vos itinéraires, trouver
              les horaires et vous donne des recommandations personnalisées
              selon vos préférences.
            </p>

            <div className="chatbot-features">
              {[
                'Suggestions d\'itinéraires en temps réel',
                'Optimisation des correspondances',
                'Recommandations selon le trafic',
                'Support en arabe et français'
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="chatbot-feature"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                >
                  <Sparkles size={16} />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="chatbot-demo"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="chat-window">
              <div className="chat-header">
                <div className="chat-avatar">
                  <MessageCircle size={20} />
                </div>
                <div className="chat-title">
                  <span>Assistant Qsafe</span>
                  <span className="chat-status">En ligne</span>
                </div>
              </div>

              <div className="chat-messages" ref={chatRef}>
                <AnimatePresence>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      className={`chat-message ${msg.type}`}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {msg.text}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    className="chat-message bot typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                  </motion.div>
                )}
              </div>

              <div className="chat-input-container">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Posez votre question sur votre trajet..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <motion.button
                  className="chat-send"
                  onClick={handleSend}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Send size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Route Planner Demo Section
const RoutePlannerSection = () => {
  const [isSearching, setIsSearching] = useState(false)
  const [showRoute, setShowRoute] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [origin] = useState('Béjaïa')
  const [destination] = useState('Ben Aknoun, Alger')

  const routeSteps = [
    {
      type: 'origin',
      icon: <CircleDot size={20} />,
      location: 'Gare Routière de Béjaïa',
      time: '08:00',
      instruction: 'Point de départ'
    },
    {
      type: 'train',
      icon: <Train size={20} />,
      location: 'Train SNTF → Gare Tafourah, Alger',
      time: '08:15 - 12:30',
      duration: '4h 15min',
      price: '450 DA',
      instruction: 'Prenez le train express Béjaïa-Alger',
      details: 'Quai 2 • Train N°72 • Places disponibles'
    },
    {
      type: 'walk',
      icon: <LocateFixed size={20} />,
      location: 'Marche vers Station Bus',
      time: '12:30 - 12:40',
      duration: '10min',
      instruction: 'Sortie Est → Station C (200m)'
    },
    {
      type: 'bus',
      icon: <Bus size={20} />,
      location: 'Bus Ligne 36 → Ben Aknoun',
      time: '12:45 - 13:15',
      duration: '30min',
      price: '50 DA',
      instruction: 'Bus direct vers Ben Aknoun',
      details: 'Départ toutes les 10min • Arrêt Faculté'
    },
    {
      type: 'destination',
      icon: <MapPinned size={20} />,
      location: 'Ben Aknoun, Alger',
      time: '13:15',
      instruction: 'Destination atteinte'
    }
  ]

  const handleSearch = () => {
    setIsSearching(true)
    setShowRoute(false)
    setCurrentStep(0)

    setTimeout(() => {
      setIsSearching(false)
      setShowRoute(true)

      // Animate steps one by one
      routeSteps.forEach((_, index) => {
        setTimeout(() => {
          setCurrentStep(index + 1)
        }, 500 * (index + 1))
      })
    }, 1500)
  }

  return (
    <section className="route-planner" id="itinéraires">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Planificateur</span>
          <h2 className="section-title">
            Trouvez Votre
            <span className="gradient-text"> Itinéraire Idéal</span>
          </h2>
          <p className="section-subtitle">
            Entrez votre destination et obtenez instantanément le meilleur trajet
            avec tous les modes de transport disponibles
          </p>
        </motion.div>

        <motion.div
          className="planner-demo"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Phone Mockup */}
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              {/* Search Header */}
              <div className="planner-header">
                <div className="planner-logo">
                  <Route size={20} />
                  <span>Qsafe Route</span>
                </div>
              </div>

              {/* Search Inputs */}
              <div className="search-container">
                <div className="search-input-group">
                  <div className="search-input origin">
                    <div className="input-icon origin-dot"></div>
                    <div className="input-content">
                      <span className="input-label">Départ</span>
                      <span className="input-value">{origin}</span>
                    </div>
                  </div>

                  <div className="search-connector">
                    <div className="connector-line"></div>
                    <div className="swap-btn">⇅</div>
                  </div>

                  <div className="search-input destination">
                    <div className="input-icon dest-dot"></div>
                    <div className="input-content">
                      <span className="input-label">Destination</span>
                      <span className="input-value">{destination}</span>
                    </div>
                  </div>
                </div>

                <motion.button
                  className="search-btn"
                  onClick={handleSearch}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSearching ? (
                    <div className="search-loading">
                      <div className="loading-spinner"></div>
                      Recherche en cours...
                    </div>
                  ) : (
                    <>
                      <Search size={18} />
                      Rechercher l'itinéraire
                    </>
                  )}
                </motion.button>
              </div>

              {/* Route Results */}
              <AnimatePresence>
                {showRoute && (
                  <motion.div
                    className="route-results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Route Summary */}
                    <div className="route-summary">
                      <div className="summary-item">
                        <Timer size={16} />
                        <span>5h 15min</span>
                      </div>
                      <div className="summary-divider"></div>
                      <div className="summary-item">
                        <Wallet size={16} />
                        <span>500 DA</span>
                      </div>
                      <div className="summary-divider"></div>
                      <div className="summary-item best">
                        <Sparkles size={16} />
                        <span>Meilleur trajet</span>
                      </div>
                    </div>

                    {/* Route Steps */}
                    <div className="route-steps">
                      {routeSteps.map((step, index) => (
                        <motion.div
                          key={index}
                          className={`route-step ${step.type} ${index < currentStep ? 'active' : ''}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: index < currentStep ? 1 : 0.3,
                            x: index < currentStep ? 0 : -20
                          }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <div className="step-timeline">
                            <div className={`step-icon ${step.type}`}>
                              {step.icon}
                            </div>
                            {index < routeSteps.length - 1 && (
                              <div className="step-line"></div>
                            )}
                          </div>

                          <div className="step-content">
                            <div className="step-header">
                              <span className="step-time">{step.time}</span>
                              {step.duration && (
                                <span className="step-duration">{step.duration}</span>
                              )}
                            </div>
                            <div className="step-location">{step.location}</div>
                            <div className="step-instruction">{step.instruction}</div>
                            {step.details && (
                              <div className="step-details">{step.details}</div>
                            )}
                            {step.price && (
                              <div className="step-price">
                                <Wallet size={12} />
                                {step.price}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      className="start-navigation-btn"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Navigation size={18} />
                      Démarrer la navigation
                      <ChevronRight size={18} />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Initial State */}
              {!showRoute && !isSearching && (
                <div className="planner-placeholder">
                  <div className="placeholder-icon">
                    <MapPinned size={48} />
                  </div>
                  <p>Cliquez sur "Rechercher" pour voir la démo</p>
                </div>
              )}
            </div>
          </div>

          {/* Side Info */}
          <div className="planner-info">
            <motion.div
              className="info-card"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="info-icon train-icon">
                <Train size={28} />
              </div>
              <h3>Trains SNTF</h3>
              <p>Connexions directes vers toutes les grandes villes avec horaires en temps réel</p>
            </motion.div>

            <motion.div
              className="info-card"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="info-icon bus-icon">
                <Bus size={28} />
              </div>
              <h3>Bus Urbains</h3>
              <p>Toutes les lignes de bus avec arrêts et fréquences actualisés</p>
            </motion.div>

            <motion.div
              className="info-card"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="info-icon multimodal-icon">
                <Route size={28} />
              </div>
              <h3>Multimodal</h3>
              <p>Combinez train, bus et tramway pour le trajet optimal</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Wilayas Coverage Section
const CoverageSection = () => {
  const wilayas = [
    'Alger', 'Oran', 'Constantine', 'Annaba', 'Sétif', 'Blida',
    'Tlemcen', 'Béjaïa', 'Tizi Ouzou', 'Batna', 'Biskra', 'Ouargla'
  ]

  return (
    <section className="coverage">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Couverture</span>
          <h2 className="section-title">
            Disponible dans <span className="gradient-text">69 Wilayas</span>
          </h2>
          <p className="section-subtitle">
            Du nord au sud, de l'est à l'ouest - nous couvrons toute l'Algérie
          </p>
        </motion.div>

        <motion.div
          className="wilayas-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {wilayas.map((wilaya, i) => (
            <motion.div
              key={i}
              className="wilaya-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 245, 212, 0.2)' }}
            >
              <MapPin size={14} />
              {wilaya}
            </motion.div>
          ))}
          <motion.div
            className="wilaya-tag more"
            whileHover={{ scale: 1.1 }}
          >
            +57 autres wilayas
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Fatima Z.',
      role: 'Étudiante à Alger',
      text: "Cette application a complètement changé ma façon de me déplacer. Les mises à jour en temps réel me font gagner beaucoup de temps chaque jour !",
      rating: 5
    },
    {
      name: 'Karim B.',
      role: 'Voyageur d\'Affaires',
      text: "En tant que commercial qui voyage beaucoup entre les wilayas, Qsafecity est devenu indispensable. L'assistant IA est brillant !",
      rating: 5
    },
    {
      name: 'Amina M.',
      role: 'Touriste de Constantine',
      text: "Naviguer dans les transports publics était intimidant. Qsafecity a rendu le voyage incroyablement facile et sans stress.",
      rating: 5
    }
  ]

  return (
    <section className="testimonials">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Témoignages</span>
          <h2 className="section-title">
            Aimé par les <span className="gradient-text">Voyageurs Algériens</span>
          </h2>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="testimonial-rating">
                {[...Array(item.rating)].map((_, j) => (
                  <Star key={j} size={18} fill="#F9C74F" stroke="#F9C74F" />
                ))}
              </div>
              <p className="testimonial-text">"{item.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <Users size={20} />
                </div>
                <div className="author-info">
                  <span className="author-name">{item.name}</span>
                  <span className="author-role">{item.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
const CTASection = () => (
  <section className="cta" id="télécharger">
    <div className="container">
      <motion.div
        className="cta-content"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="cta-title">
          Prêt à Transformer
          <br />
          <span className="gradient-text">Votre Façon de Voyager ?</span>
        </h2>
        <p className="cta-subtitle">
          Téléchargez Qsafecity Transport maintenant et découvrez le futur
          de la navigation de transport en Algérie.
        </p>
        <div className="cta-actions">
          <motion.button
            className="btn-cta-primary"
            whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0, 245, 212, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Navigation size={22} />
            Télécharger l'Application
          </motion.button>
          <motion.button
            className="btn-cta-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            En Savoir Plus
          </motion.button>
        </div>
      </motion.div>
    </div>
  </section>
)

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo">
            <div className="logo-icon">
              <Route size={24} />
            </div>
            <span className="logo-text">Qsafecity</span>
            <span className="logo-suffix">transport</span>
          </a>
          <p className="footer-tagline">
            Votre compagnon intelligent pour des voyages fluides à travers l'Algérie.
          </p>
        </div>

        <div className="footer-links">
          <h4>Produit</h4>
          <a href="#">Fonctionnalités</a>
          <a href="#">Itinéraires</a>
          <a href="#">Horaires</a>
          <a href="#">Télécharger</a>
        </div>

        <div className="footer-links">
          <h4>Entreprise</h4>
          <a href="#">À Propos</a>
          <a href="#">Carrières</a>
          <a href="#">Presse</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-links">
          <h4>Légal</h4>
          <a href="#">Politique de Confidentialité</a>
          <a href="#">Conditions d'Utilisation</a>
          <a href="#">Politique des Cookies</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Qsafecity Transport. Tous droits réservés. Fait avec ❤️ en Algérie</p>
      </div>
    </div>
  </footer>
)

// Main App
function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RoutePlannerSection />
        <ScheduleSection />
        <ChatbotSection />
        <CoverageSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
