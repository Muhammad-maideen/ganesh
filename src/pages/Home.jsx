import { useEffect, useRef, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TrendingProducts from '../components/TrendingProducts'
import TestimonialSlider from '../components/TestimonialSlider'
import CursorGrid from '../components/CursorGrid'
import OptionWheel from '../components/OptionWheel'
import FlowingMenu from '../components/FlowingMenu'
import ganeshCeramicVideo from '../assets/ganesh-ceramic.mp4'
import logoScroll from '../assets/logo_scroll.png'



gsap.registerPlugin(ScrollTrigger)

const TILE_IMAGES = [
  '/images/hero-3-C7z4UZT_.jpg',
  '/images/cat-wall-DgJEtjjK.jpg',
  '/images/cat-vitrified-CdpwU5ZU.jpg',
  '/images/cat-marble-BOIuN1G7.jpg',
  '/images/cat-vitrified-CdpwU5ZU.jpg',
  '/images/interactive-process-img-2-ChL3M9LW.jpg',
  '/images/interactive-process-img-3-C8M8ywsP.jpg',
  '/images/interactive-process-img-2-ChL3M9LW.jpg',
  '/images/interactive-process-img-2-ChL3M9LW.jpg',
  '/images/interactive-process-img-4-CpBoqHgj.jpg',
  '/images/tile_calacatta-DASUkj5q.png',
  '/images/featured_leafy_tiles-DIBmDmZg.png',
  '/images/hero-1-CyejdLfP.jpg',
  '/images/cat-marble-BOIuN1G7.jpg',
  '/images/cat-vitrified-CdpwU5ZU.jpg',
  '/images/cat-wall-DgJEtjjK.jpg',
  '/images/cat-wooden-C-IERu9Q.jpg',
  '/images/cat-outdoor-BOD-jnj9.jpg',
  '/images/hero-1-CyejdLfP.jpg',
  '/images/hero-1-CyejdLfP.jpg',
  '/images/hero-2-BwjPoCpB.jpg',
  '/images/hero-3-C7z4UZT_.jpg',
  '/images/interactive-process-img-2-ChL3M9LW.jpg',
  '/images/interactive-process-img-3-C8M8ywsP.jpg'
]

const SANITARY_FLOWING_ITEMS = [
  { link: '#', text: 'Jaquar', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Kerovit', image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Kohler', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Bathtubs', image: 'https://images.unsplash.com/photo-1576016770956-debb63d900ad?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Vanities', image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Bath Accessories', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=600&auto=format&fit=crop' },
  { link: '#', text: 'Shower Partitions', image: 'https://images.unsplash.com/photo-1552321554-5fecd8c7856a?q=80&w=600&auto=format&fit=crop' }
]

const HOME_PROJECTS = [
  {
    category: 'villas',
    title: 'The Ashwood Residence',
    location: 'VILLA · COIMBATORE',
    img: '/images/hero-1-CyejdLfP.jpg'
  },
  {
    category: 'hotels',
    title: 'Marriott Poolside Deck',
    location: 'HOTEL · GOA',
    img: '/images/interactive-process-img-4-CpBoqHgj.jpg'
  },
  {
    category: 'commercial',
    title: 'Phoenix Business Park',
    location: 'COMMERCIAL · CHENNAI',
    img: '/images/tile_calacatta-DASUkj5q.png'
  },
  {
    category: 'hospitals',
    title: 'Sunrise Multispecialty',
    location: 'HEALTHCARE · PUNE',
    img: '/images/featured_leafy_tiles-DIBmDmZg.png'
  }
]

const ASSOCIATION_BRANDS = [
  {
    name: 'Arctec Studior',
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" fill="none"/><path d="M20 15 L35 45 L50 15 Z" stroke="%23122140" stroke-width="2.5" stroke-linejoin="round"/><line x1="27.5" y1="30" x2="42.5" y2="30" stroke="%23122140" stroke-width="1.8"/><text x="65" y="34" font-family="Outfit, sans-serif" font-size="15" font-weight="800" fill="%23122140" letter-spacing="0.05em">ARCTEC</text><text x="65" y="47" font-family="Poppins, sans-serif" font-size="9" font-weight="600" fill="%237489b4" letter-spacing="0.18em">STUDIOR</text></svg>'
  },
  {
    name: 'Kajaria',
    logo: 'https://www.kajariaceramics.com/images/logo.png'
  },
  {
    name: 'Itaca',
    logo: 'https://itaca.in/assets/images/logo.png'
  },
  {
    name: 'Motto',
    logo: 'https://www.mottogroup.in/assets/images/logo.png'
  },
  {
    name: 'Nexion',
    logo: 'https://nexiontiles.com/wp-content/uploads/2021/04/Nexion_Logo_black-1.png'
  }
]

const HERO_SLIDES = [

  {
    place: 'Morbi · Gujarat',
    title: 'TRANSFORMING',
    title2: 'SPACES',
    description: 'Vitrified, marble & stone-finish tiles engineered in Morbi, finished for villas, hotels and homes across India.',
    image: '/images/hero-1-CyejdLfP.jpg',
    ctaPrimaryText: 'Explore Collections',
    ctaPrimaryLink: '/collections',
    ctaSecondaryText: 'Consultation',
    ctaSecondaryLink: '/contact'
  },
  {
    place: 'Luxury Surfaces · Oakwood',
    title: 'ELEGANCE',
    title2: 'OF OAK',
    description: 'Durable wood-plank porcelain tiles that bring warmth and scratch-resistance to your living spaces.',
    image: '/images/cat-vitrified-CdpwU5ZU.jpg',
    ctaPrimaryText: 'Wood Series',
    ctaPrimaryLink: '/collections',
    ctaSecondaryText: 'Find Dealer',
    ctaSecondaryLink: '/dealer-locator'
  },
  {
    place: 'Italian Marble · Calacatta',
    title: 'PRECISION',
    title2: 'GRANDEUR',
    description: 'Ultra-durable double-charge vitrified slabs designed to replicate the finest Italian quarry marble.',
    image: '/images/cat-marble-BOIuN1G7.jpg',
    ctaPrimaryText: 'Marble Slabs',
    ctaPrimaryLink: '/collections',
    ctaSecondaryText: 'Request Quote',
    ctaSecondaryLink: '/contact'
  },
  {
    place: 'Villas & Hotels · Goa',
    title: 'OUTDOOR',
    title2: 'TERRA',
    description: 'Anti-skid outdoor collections engineered to survive extreme monsoons while retaining structural elegance.',
    image: '/images/cat-vitrified-CdpwU5ZU.jpg',
    ctaPrimaryText: 'Outdoor Series',
    ctaPrimaryLink: '/collections',
    ctaSecondaryText: 'Portfolio',
    ctaSecondaryLink: '/projects'
  },
  {
    place: 'Contemporary · Hall',
    title: 'URBAN',
    title2: 'GREY',
    description: 'Monochromatic vitrified tiles calibrated for high-traffic modern lounges and corridors.',
    image: '/images/cat-wall-DgJEtjjK.jpg',
    ctaPrimaryText: 'Lounges',
    ctaPrimaryLink: '/collections',
    ctaSecondaryText: 'View Catalogue',
    ctaSecondaryLink: '/download-catalogue'
  },
  {
    place: 'Precision Batching',
    title: 'CALIBRATED',
    title2: 'BATCHES',
    description: 'Batch-matched tiles that meet international ISO durability and slip-resistance benchmarks.',
    image: '/images/cat-wooden-C-IERu9Q.jpg',
    ctaPrimaryText: 'Certifications',
    ctaPrimaryLink: '/about',
    ctaSecondaryText: 'Dealer Network',
    ctaSecondaryLink: '/dealer-locator'
  }
]

const CURATED_COLLECTIONS = [
  {
    num: '01',
    category: 'ARCHITECTURAL',
    title: 'Premium Vitrified Surfaces',
    desc: 'Vitrified tiles offer low porosity, chemical resistance, and high load capacity, making them perfect for commercial spaces.',
    img: '/images/cat-outdoor-BOD-jnj9.jpg',
    link: '/products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h18v18H3z" />
        <path d="M3 12h18M12 3v18" />
      </svg>
    )
  },
  {
    num: '02',
    category: 'LIVING SPACES',
    title: 'Luxury Marble Collections',
    desc: 'Sourced globally, our marble surfaces elevate any room with striking vein patterns and unmatched opulence.',
    img: '/images/hero-1-CyejdLfP.jpg',
    link: '/collections',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    )
  },
  {
    num: '03',
    category: 'SERVICES',
    title: 'Custom Cutting & Polishing',
    desc: 'Clean cuts to smooth edges and flawless finish, our team delivers results that enhance functionality and appearance.',
    img: '/images/cat-vitrified-CdpwU5ZU.jpg',
    link: '/services',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 12h20L12 2zM12 22l10-10H2l10 10z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  },
  {
    num: '04',
    category: 'INDUSTRIAL',
    title: 'Industria Marble Flooring',
    desc: 'Industrial marble flooring combines strength, durability, and timeless elegance, making it a premium choice for high-traffic environments.',
    img: '/images/hero-1-CyejdLfP.jpg',
    link: '/products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <circle cx="12" cy="12" r="3" fill="#ffffff" stroke="currentColor" />
      </svg>
    )
  },
  {
    num: '05',
    category: 'FLOORING',
    title: 'Laminate Tiles Smart Flooring',
    desc: 'Designed to mimic the natural beauty of wood and stone, these tiles bring a modern aesthetic while delivering exceptional resilience.',
    img: '/images/cat-vitrified-CdpwU5ZU.jpg',
    link: '/products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="12" height="12" rx="1" />
        <rect x="9" y="9" width="12" height="12" rx="1" />
      </svg>
    )
  },
  {
    num: '06',
    category: 'OUTDOOR',
    title: 'Stone Outdoor & Paving',
    desc: 'We specialize in creating pathways with premium stonework and paving slabs engineered to resist weather and mechanical wear.',
    img: '/images/hero-2-BwjPoCpB.jpg',
    link: '/products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h18v18H3V3z" />
        <path d="M3 9h18M3 15h18M9 3v6M15 3v6M6 9v6M12 9v6M18 9v6M9 15v6M15 15v6" />
      </svg>
    )
  }
]

const FAQ_DATA = [
  {
    q: "What types of surfaces do you supply?",
    a: "We specialize in premium vitrified tiles, custom-cut natural marble, granite, quartz, high-end sanitaryware, bath fittings, and luxury kitchen chimneys and hobs."
  },
  {
    q: "Do you provide custom stone cutting and polishing?",
    a: "Yes, our advanced service center offers high-precision custom stone cutting, edge profiling, and mirror polishing calibrated to match your specific architectural drawings."
  },
  {
    q: "Where are your showrooms located?",
    a: "Our premium experience galleries (TileHaus Studios) are located in Pondicherry, Arcot, and Ariyalur, displaying full-size mockups from international brands like Nexion, Kajaria, and Motto."
  },
  {
    q: "How do I ensure batch consistency for large orders?",
    a: "All our tile orders are batch-tracked from the manufacturer. We verify run numbers and calendar parameters prior to shipment to ensure shade and caliber consistency across your entire surface area."
  },
  {
    q: "What is your typical delivery and installation timeline?",
    a: "In-stock standard slabs are delivered within 3-5 business days. Custom-cut profiles or specialty imported marbles vary from 7-14 days depending on design complexity."
  }
]


const PETAL_CATEGORIES = [
  {
    name: 'Studio',
    link: '/visualizer',
    img: '/images/hero-1-CyejdLfP.jpg',
    rotation: -52,
    zIndex: 1
  },
  {
    name: 'Sanitaryware',
    link: '/products',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg',
    rotation: -26,
    zIndex: 3
  },
  {
    name: 'Tiles',
    link: '/products',
    img: '/images/hero-3-C7z4UZT_.jpg',
    rotation: 0,
    zIndex: 2
  },
  {
    name: 'Accessories',
    link: '/products',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg',
    rotation: 26,
    zIndex: 3
  },
  {
    name: 'Interiors',
    link: '/collections',
    img: '/images/hero-1-CyejdLfP.jpg',
    rotation: 52,
    zIndex: 1
  }
]

export default function Home() {
  const containerRef = useRef(null)
  const isMounted = useRef(false)
  const dragRef = useRef({ startX: 0, isDragging: false })

  const [projectFilter, setProjectFilter] = useState('all')
  const [order, setOrder] = useState([0, 1, 2, 3, 4, 5])
  const [detailsEven, setDetailsEven] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [previousSlide, setPreviousSlide] = useState(null)
  const sliderRef = useRef(null)
  const dragStartRef = useRef({ isDragging: false, startX: 0, scrollLeft: 0 })
  const [openFaq, setOpenFaq] = useState(null)

  const handleSliderMouseDown = (e) => {
    dragStartRef.current = {
      isDragging: true,
      startX: e.pageX - sliderRef.current.offsetLeft,
      scrollLeft: sliderRef.current.scrollLeft
    }
    sliderRef.current.style.scrollBehavior = 'auto'
    sliderRef.current.style.cursor = 'grabbing'
  }

  const handleSliderMouseLeave = () => {
    if (!dragStartRef.current.isDragging) return
    dragStartRef.current.isDragging = false
    sliderRef.current.style.scrollBehavior = 'smooth'
    sliderRef.current.style.cursor = 'grab'
  }

  const handleSliderMouseUp = () => {
    if (!dragStartRef.current.isDragging) return
    dragStartRef.current.isDragging = false
    sliderRef.current.style.scrollBehavior = 'smooth'
    sliderRef.current.style.cursor = 'grab'
  }

  const handleSliderMouseMove = (e) => {
    if (!dragStartRef.current.isDragging) return
    e.preventDefault()
    const x = e.pageX - sliderRef.current.offsetLeft
    const walk = (x - dragStartRef.current.startX) * 1.5
    sliderRef.current.scrollLeft = dragStartRef.current.scrollLeft - walk
  }

  const getLayout = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    const isMobile = width < 768

    return {
      width,
      height,
      cardWidth: isMobile ? Math.floor((width - 52) / 2) : 200,
      cardHeight: isMobile ? 160 : 300,
      gap: isMobile ? 12 : 40,
      offsetLeft: isMobile ? 20 : Math.max(width - 760, 620),
      offsetTop: isMobile ? (height - 250) : (height - 430),
      numberSize: isMobile ? 30 : 50,
    }
  }

  const nextSlide = () => {
    setOrder(prev => {
      const next = [...prev]
      const currentActive = next[0]
      next.push(next.shift())
      const newActive = next[0]

      setPreviousSlide(currentActive)
      setActiveSlide(newActive)
      setDetailsEven(d => !d)

      return next
    })
  }

  const prevSlide = () => {
    setOrder(prev => {
      const next = [...prev]
      const currentActive = next[0]
      next.unshift(next.pop())
      const newActive = next[0]

      setPreviousSlide(currentActive)
      setActiveSlide(newActive)
      setDetailsEven(d => !d)

      return next
    })
  }

  // Pointer & Drag Gesture Handlers
  const handleStart = (clientX) => {
    dragRef.current.startX = clientX
    dragRef.current.isDragging = true
  }

  const handleEnd = (clientX) => {
    if (!dragRef.current.isDragging) return
    dragRef.current.isDragging = false
    const deltaX = clientX - dragRef.current.startX
    if (Math.abs(deltaX) > 60) {
      if (deltaX < 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  const onMouseDown = (e) => handleStart(e.clientX)
  const onMouseUp = (e) => handleEnd(e.clientX)
  const onTouchStart = (e) => handleStart(e.touches[0].clientX)
  const onTouchEnd = (e) => handleEnd(e.changedTouches[0].clientX)

  // Autoplay indicator loop
  useEffect(() => {
    gsap.set('.indicator', { x: -window.innerWidth })
    const tl = gsap.timeline({
      onComplete: () => {
        nextSlide()
      }
    })

    tl.to('.indicator', {
      x: 0,
      duration: 6,
      ease: 'none'
    }).to('.indicator', {
      x: window.innerWidth,
      duration: 0.8,
      delay: 0.3,
      ease: 'sine.inOut'
    })

    return () => {
      tl.kill()
    }
  }, [order])

  // GSAP animation for layout card positioning (mount + slide transition)
  useEffect(() => {
    const layout = getLayout()
    const active = order[0]
    const rest = order.slice(1)
    const isMobile = window.innerWidth < 768

    if (!isMounted.current) {
      // INITIAL POSITION SETS
      gsap.set("#pagination", {
        top: layout.offsetTop + (isMobile ? 140 : 330),
        left: layout.offsetLeft,
        y: 0,
        opacity: 1,
        zIndex: 60,
      })

      gsap.set(`#card-${active}`, {
        x: 0,
        y: 0,
        width: layout.width,
        height: layout.height,
        zIndex: 20,
        borderRadius: 0
      })
      gsap.set(`#card-content-${active}`, { x: 0, y: 0, opacity: 0 })

      rest.forEach((i, index) => {
        gsap.set(`#card-${i}`, {
          x: layout.offsetLeft + index * (layout.cardWidth + layout.gap),
          y: layout.offsetTop,
          width: layout.cardWidth,
          height: layout.cardHeight,
          zIndex: 30,
          borderRadius: 10,
        })
        gsap.set(`#card-content-${i}`, {
          x: layout.offsetLeft + index * (layout.cardWidth + layout.gap),
          zIndex: 40,
          y: layout.offsetTop + layout.cardHeight - (isMobile ? 50 : 100),
          opacity: 1
        })
        gsap.set(`#slide-item-${i}`, { x: (index + 1) * layout.numberSize })
      })

      gsap.set(".progress-sub-foreground", {
        width: (isMobile ? 180 : 500) * (1 / order.length) * (active + 1),
      })

      isMounted.current = true
      return
    }

    // SLIDE ROTATION TRANSITION ANIMATION
    if (previousSlide === null) return

    const prv = previousSlide
    const ease = "sine.inOut"

    gsap.set(`#card-${prv}`, { zIndex: 10 })
    gsap.set(`#card-${active}`, { zIndex: 20 })

    gsap.to(`#card-${prv}`, { scale: 1.5, duration: 0.8, ease })

    gsap.to(`#card-content-${active}`, {
      y: layout.offsetTop + layout.cardHeight - 10,
      opacity: 0,
      duration: 0.3,
      ease
    })

    gsap.to(`#slide-item-${active}`, { x: 0, duration: 0.6, ease })
    gsap.to(`#slide-item-${prv}`, { x: -layout.numberSize, duration: 0.6, ease })

    gsap.to(".progress-sub-foreground", {
      width: (isMobile ? 180 : 500) * (1 / order.length) * (active + 1),
      duration: 0.6,
      ease
    })

    gsap.to(`#card-${active}`, {
      x: 0,
      y: 0,
      width: layout.width,
      height: layout.height,
      borderRadius: 0,
      duration: 0.8,
      ease,
      onComplete: () => {
        const xNew = layout.offsetLeft + (rest.length - 1) * (layout.cardWidth + layout.gap)
        gsap.set(`#card-${prv}`, {
          x: xNew,
          y: layout.offsetTop,
          width: layout.cardWidth,
          height: layout.cardHeight,
          zIndex: 30,
          borderRadius: 10,
          scale: 1
        })

        gsap.set(`#card-content-${prv}`, {
          x: xNew,
          y: layout.offsetTop + layout.cardHeight - (isMobile ? 50 : 100),
          opacity: 1,
          zIndex: 40
        })

        gsap.set(`#slide-item-${prv}`, { x: rest.length * layout.numberSize })
      }
    })

    rest.forEach((i, index) => {
      if (i !== prv) {
        const xNew = layout.offsetLeft + index * (layout.cardWidth + layout.gap)
        gsap.set(`#card-${i}`, { zIndex: 30 })

        gsap.to(`#card-${i}`, {
          x: xNew,
          y: layout.offsetTop,
          width: layout.cardWidth,
          height: layout.cardHeight,
          duration: 0.8,
          ease,
          delay: 0.05 * (index + 1)
        })

        gsap.to(`#card-content-${i}`, {
          x: xNew,
          y: layout.offsetTop + layout.cardHeight - (isMobile ? 50 : 100),
          opacity: 1,
          zIndex: 40,
          duration: 0.8,
          ease,
          delay: 0.05 * (index + 1)
        })

        gsap.to(`#slide-item-${i}`, { x: (index + 1) * layout.numberSize, duration: 0.6, ease })
      }
    })
  }, [order, previousSlide])

  // Handle Resize recalculations
  useEffect(() => {
    let lastWidth = window.innerWidth
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return
      lastWidth = window.innerWidth

      const layout = getLayout()
      const active = order[0]
      const rest = order.slice(1)
      const isMobile = window.innerWidth < 768

      gsap.set(`#card-${active}`, {
        width: layout.width,
        height: layout.height
      })

      rest.forEach((i, index) => {
        gsap.set(`#card-${i}`, {
          x: layout.offsetLeft + index * (layout.cardWidth + layout.gap),
          y: layout.offsetTop,
          width: layout.cardWidth,
          height: layout.cardHeight
        })
        gsap.set(`#card-content-${i}`, {
          x: layout.offsetLeft + index * (layout.cardWidth + layout.gap),
          y: layout.offsetTop + layout.cardHeight - (isMobile ? 50 : 100),
        })
        gsap.set(`#slide-item-${i}`, { x: (index + 1) * layout.numberSize })
      })

      gsap.set("#pagination", {
        top: layout.offsetTop + (isMobile ? 140 : 330),
        left: layout.offsetLeft
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [order])

  // GSAP animation for Details panel swap
  useEffect(() => {
    const detailsActive = detailsEven ? "#details-even" : "#details-odd"
    const detailsInactive = detailsEven ? "#details-odd" : "#details-even"

    gsap.set(detailsActive, { zIndex: 22 })
    gsap.to(detailsActive, { opacity: 1, duration: 0.6, delay: 0.3, ease: 'sine.inOut' })

    const activeText = document.querySelector(`${detailsActive} .place-box .text`)
    const activeTitle1 = document.querySelector(`${detailsActive} .title-1`)
    const activeTitle2 = document.querySelector(`${detailsActive} .title-2`)
    const activeDesc = document.querySelector(`${detailsActive} .desc`)
    const activeCta = document.querySelector(`${detailsActive} .cta`)

    gsap.set(activeText, { y: 100 })
    gsap.set(activeTitle1, { y: 100 })
    gsap.set(activeTitle2, { y: 100 })
    gsap.set(activeDesc, { y: 50, opacity: 0 })
    gsap.set(activeCta, { y: 60, opacity: 0 })

    gsap.to(activeText, { y: 0, duration: 0.7, delay: 0.1, ease: 'sine.out' })
    gsap.to(activeTitle1, { y: 0, duration: 0.7, delay: 0.15, ease: 'sine.out' })
    gsap.to(activeTitle2, { y: 0, duration: 0.7, delay: 0.15, ease: 'sine.out' })
    gsap.to(activeDesc, { y: 0, opacity: 1, duration: 0.4, delay: 0.3, ease: 'sine.out' })
    gsap.to(activeCta, { y: 0, opacity: 1, duration: 0.4, delay: 0.35, ease: 'sine.out' })

    gsap.set(detailsInactive, { zIndex: 12 })
    gsap.to(detailsInactive, { opacity: 0, duration: 0.4, ease: 'sine.inOut' })
  }, [activeSlide, detailsEven])

  const filteredHomeProjects = projectFilter === 'all'
    ? HOME_PROJECTS
    : HOME_PROJECTS.filter(p => p.category === projectFilter)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animated counters
      document.querySelectorAll('.counter').forEach(counter => {
        const target = +counter.dataset.target
        const obj = { val: 0 }
        ScrollTrigger.create({
          trigger: counter,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.8,
              ease: 'power2.out',
              onUpdate: () => {
                counter.textContent = Math.floor(obj.val).toLocaleString('en-IN')
              }
            })
          }
        })
      })

      // Custom count-up animation for About Us milestone counter (00 to 30+)
      const aboutStatNum = document.querySelector('.home-about-stat-num')
      if (aboutStatNum) {
        gsap.set(aboutStatNum, { textContent: '00+' })
        const obj = { val: 0 }
        ScrollTrigger.create({
          trigger: aboutStatNum,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: 30,
              duration: 2.2,
              ease: 'power3.out',
              onUpdate: () => {
                const current = Math.floor(obj.val)
                aboutStatNum.textContent = `${current < 10 ? '0' + current : current}+`
              }
            })
          }
        })
      }

      // 2. Premium Staggered Animations section-by-section (Resolves nesting layout thrashing & double-triggers)

      // A. Stats Section Reveal
      gsap.fromTo('.stats .stat-card', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // B. Catalogue Surface Banner Reveal
      gsap.fromTo('.catalogue-banner .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.catalogue-wrapper',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // C. Trending Products Header & Carousel Stagger
      gsap.fromTo('.trending-products .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.trending-products',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // D. Featured Collections (Bento Grid) Reveal
      gsap.fromTo('#collections .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#collections',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // E. Why Choose Us (About Section Layout) Reveal
      gsap.fromTo('#about .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // F. Projects Gallery Reveal
      gsap.fromTo('#projects .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // G. Testimonials Reveal
      gsap.fromTo('#testimonials .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#testimonials',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // H. FAQ Section Reveal
      gsap.fromTo('#faq .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#faq',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // H2. Association Slider Reveal
      gsap.fromTo('.association-slider-section .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.association-slider-section',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // I. Blog Feed Reveal
      gsap.fromTo('#blog .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#blog',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // I. Contact / CTA Banner Reveal
      gsap.fromTo('#contact .reveal', {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      })

      // Scroll-triggered fanning animation for catalog lotus petals
      gsap.utils.toArray('.lotus-petal').forEach((petal) => {
        const targetRot = parseFloat(petal.getAttribute('data-rotation') || '0')

        // Initial state: closed (0deg)
        gsap.set(petal, {
          xPercent: -50,
          y: 0,
          rotation: 0
        })

        // Animates cleanly to target rotation when scrolled into view
        gsap.to(petal, {
          rotation: targetRot,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.catalogue-visual',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        })
      })

      // Dynamic scroll rotating logo on left side (Premium floating & slow rotation)
      gsap.to('.scroll-logo-spin', {
        rotation: -360 * 2, // 2 rotations over the whole page (slow and elegant)
        y: -100, // moves vertically as you scroll, creating a parallax floating effect
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5 // 1.5s inertial delay for smooth, lag-free momentum tracking
        }
      })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section
        className="hero"
        id="hero"
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{ cursor: 'grab' }}
      >
        <div className="indicator"></div>

        {/* ============ DETAILS EVEN ============ */}
        <div
          className="details"
          id="details-even"
          style={{ pointerEvents: detailsEven ? 'auto' : 'none', opacity: detailsEven ? 1 : 0 }}
        >
          <div className="place-box">
            <div className="text">{(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).place}</div>
          </div>
          <div className="title-box-1">
            <div className="title-1">{(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).title}</div>
          </div>
          <div className="title-box-2">
            <div className="title-2">{(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).title2}</div>
          </div>
          <div className="desc">{(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).description}</div>
          <div className="cta">
            <Link to={(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaPrimaryLink} className="discover" id="cta-discover-even">
              {(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaPrimaryText}
            </Link>
            <Link to={(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaSecondaryLink} className="discover-outline" id="cta-outline-even">
              {(detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaSecondaryText}
            </Link>
          </div>
        </div>

        {/* ============ DETAILS ODD ============ */}
        <div
          className="details"
          id="details-odd"
          style={{ pointerEvents: !detailsEven ? 'auto' : 'none', opacity: !detailsEven ? 1 : 0 }}
        >
          <div className="place-box">
            <div className="text">{(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).place}</div>
          </div>
          <div className="title-box-1">
            <div className="title-1">{(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).title}</div>
          </div>
          <div className="title-box-2">
            <div className="title-2">{(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).title2}</div>
          </div>
          <div className="desc">{(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).description}</div>
          <div className="cta">
            <Link to={(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaPrimaryLink} className="discover" id="cta-discover-odd">
              {(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaPrimaryText}
            </Link>
            <Link to={(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaSecondaryLink} className="discover-outline" id="cta-outline-odd">
              {(!detailsEven ? HERO_SLIDES[activeSlide] : (HERO_SLIDES[previousSlide ?? 0])).ctaSecondaryText}
            </Link>
          </div>
        </div>

        {/* Card Backgrounds & Previews */}
        <div id="demo">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className="card"
              id={`card-${idx}`}
              style={{ backgroundImage: `url(${slide.image})`, cursor: idx === order[1] ? 'pointer' : 'grab' }}
              onClick={() => {
                if (idx === order[1]) {
                  nextSlide()
                }
              }}
            />
          ))}
        </div>

        <div className="hero-scrim"></div>

        {/* Card Inner Contents (visible in previews only) */}
        <div id="demo-contents" style={{ pointerEvents: 'none' }}>
          {HERO_SLIDES.map((slide, idx) => (
            <div key={idx} className="card-content" id={`card-content-${idx}`}>
              <div className="content-start"></div>
              <div className="content-place">{slide.place}</div>
              <div className="content-title-1">{slide.title}</div>
              <div className="content-title-2">{slide.title2}</div>
            </div>
          ))}
        </div>

        {/* Progress & Slide numbers Pagination */}
        <div className="pagination" id="pagination">
          <div className="progress-sub-container" >
            <div className="progress-sub-background" >
              <div className="progress-sub-foreground" ></div>
            </div>
          </div>
          <div className="slide-numbers" id="slide-numbers">
            {HERO_SLIDES.map((_, idx) => (
              <div key={idx} className="item" id={`slide-item-${idx}`}>{idx + 1}</div>
            ))}
          </div>
        </div>

        <div className="hero-scroll"><span>SCROLL</span><div className="line-anim"></div></div>
      </section>

      {/* ============ STATS / VALUES ============ */}
      <section className="stats">
        <div className="container stats-cards-grid">

          {/* Card 1: Curated Curation */}
          <div className="stat-card reveal">
            <span className="border-line border-top"></span>
            <span className="border-line border-right"></span>
            <span className="border-line border-bottom"></span>
            <span className="border-line border-left"></span>

            <div className="stat-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 3h12l4 6-10 12L2 9z" strokeLinecap="round" strokeLinejoin="round" /><path d="M11 3L8 9l4 12 4-12-3-6" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 9h20" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Curated Curation</h3>
            <p>Sourcing elite tile and marble slab collections directly from leading global design houses.</p>
          </div>

          {/* Card 2: Custom Profiling */}
          <div className="stat-card reveal">
            <span className="border-line border-top"></span>
            <span className="border-line border-right"></span>
            <span className="border-line border-bottom"></span>
            <span className="border-line border-left"></span>

            <div className="stat-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M5 5a14 14 0 0 1 14 0M12 2a7 7 0 0 1 7 7M12 2A7 7 0 0 0 5 9" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="2" r="1" /><circle cx="5" cy="5" r="1" /><circle cx="19" cy="5" r="1" /></svg>
            </div>
            <h3>Custom Profiling</h3>
            <p>Advanced service center offering bespoke stone cutting, edge profiling, and mirror polishing.</p>
          </div>

          {/* Card 3: Interactive Studio */}
          <div className="stat-card reveal">
            <span className="border-line border-top"></span>
            <span className="border-line border-right"></span>
            <span className="border-line border-bottom"></span>
            <span className="border-line border-left"></span>

            <div className="stat-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M8 21h8M12 17v4M12 7v4M9 9h6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Interactive Studio</h3>
            <p>Visualize and explore full-scale mockups in real-time inside our virtual visualizer studio.</p>
          </div>

          {/* Card 4: Shade Consistency */}
          <div className="stat-card reveal">
            <span className="border-line border-top"></span>
            <span className="border-line border-right"></span>
            <span className="border-line border-bottom"></span>
            <span className="border-line border-left"></span>

            <div className="stat-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1" strokeLinecap="round" strokeLinejoin="round" /><rect x="14" y="3" width="7" height="7" rx="1" strokeLinecap="round" strokeLinejoin="round" /><rect x="3" y="14" width="7" height="7" rx="1" strokeLinecap="round" strokeLinejoin="round" /><rect x="14" y="14" width="7" height="7" rx="1" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 3v18M3 12h18" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Shade Consistency</h3>
            <p>Batch-tracked logistics that guarantee shade, calendar, and caliber consistency across runs.</p>
          </div>

          {/* Card 5: Seamless Delivery */}
          <div className="stat-card reveal">
            <span className="border-line border-top"></span>
            <span className="border-line border-right"></span>
            <span className="border-line border-bottom"></span>
            <span className="border-line border-left"></span>

            <div className="stat-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 8v8M8 12h8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Seamless Delivery</h3>
            <p>Damage-free transit and secure shipping to ensure materials arrive in pristine condition.</p>
          </div>

        </div>
      </section>

      {/* ============ SANITARYWARE BRANDS FLOWING MENU ============ */}
      <section className="flowing-menu-section" style={{ borderTop: '1px solid var(--line-dark)', borderBottom: '1px solid var(--line-dark)' }}>
        <FlowingMenu
          items={SANITARY_FLOWING_ITEMS}
          speed={30}
          textColor="var(--stone-950)"
          bgColor="var(--porcelain)"
          marqueeBgColor="var(--orange-brand)"
          marqueeTextColor="var(--porcelain)"
          borderColor="var(--line-dark)"
        />
      </section>

      {/* ============ CATALOGUE BANNER ============ */}
      <section className="catalogue-banner" id="categories">
        {/* SVG clipPath for the lotus petals */}
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
          <defs>
            <clipPath id="petal-clip" clipPathUnits="objectBoundingBox">
              <path d="M0.5 0C0.75 0.2 0.95 0.5 0.9 0.9C0.8 1 0.2 1 0.1 0.9C0.05 0.5 0.25 0.2 0.5 0Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="container">
          <div className="catalogue-wrapper">
            <div className="catalogue-visual reveal">
              <div className="banner">
                <video src={ganeshCeramicVideo} autoPlay muted loop playsInline type="video/mp4"></video>
                <p className="cel">Celebrating</p>
                <h1><span style={{ position: 'relative', top: '-0.05em' }}>1</span>5 <small className="sml">th</small></h1>
                <p className="ani">Anniversary</p>
              </div>
            </div>
            <div className="catalogue-content reveal">
              <span className="eyebrow">CATALOGUE / BY SURFACE</span>
              <h2>Every surface,<br />engineered with intent.</h2>
              <p>Nine categories spanning interior floors to exterior parking bays — each rated for its exact use.</p>
              <p>Ganesh Ceramics brings you an extensive range of premium tiles and sanitarywares sourced from world-class brands. With over 15 years of expertise and a network of 150+ dealers, we help transform every space into a masterpiece of style and durability.</p>
              <Link to="/products" className="btn btn--primary">Explore Collections</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ ABOUT SECTION (COLLAGE DESIGN) ============ */}
      <section className="section" id="about">
        <div className="container">
          <div className="home-about-wrapper">

            {/* LEFT COLUMN */}
            <div className="home-about-left reveal">
              <div className="section-head">
                <span className="eyebrow eyebrow--gold">OUR ABOUT US</span>
                <h2>Ganesh Ceramics &amp;<br />Premium Surfaces</h2>
              </div>

              <div className="home-about-content">
                <div className="home-about-split">
                  <div className="home-about-small-img">
                    <img src="/images/interactive-process-img-2-ChL3M9LW.jpg" alt="Premium Interior" loading="lazy" />
                  </div>
                  <div className="home-about-text-col">
                    <p>Ganesh Ceramics, established in 1996, is a leading provider of premium vitrified tiles, sanitaryware, and architectural surfaces from world-class brands. We offer you superior quality, batch consistency, and exceptional design consulting services.</p>
                    <ul className="home-about-list">
                      <li><span></span>High Gloss Finish for Added Shine</li>
                      <li><span></span>Durability Against Wear and Tear</li>
                      <li><span></span>Slip-Resistant When Honed</li>
                    </ul>
                    <Link to="/about" className="home-about-btn">MORE ABOUT US</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (Collage Layout) */}
            <div className="home-about-right reveal">
              {/* Large vertical background interior */}
              <div className="home-about-large-img">
                <img src="/images/cat-marble-BOIuN1G7.jpg" alt="Luxury Living Room" loading="lazy" />
              </div>

              {/* Floating Tile Grid */}
              <div className="home-about-tile-grid">
                <img src="/images/interactive-process-img-2-ChL3M9LW.jpg" alt="Tile texture 1" loading="lazy" />
                <img src="/images/cat-wall-DgJEtjjK.jpg" alt="Tile texture 2" loading="lazy" />
                <img src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="Tile texture 3" loading="lazy" />
                <img src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="Tile texture 4" loading="lazy" />
                <img src="/images/interactive-process-img-3-C8M8ywsP.jpg" alt="Tile texture 5" loading="lazy" />
                <img src="/images/interactive-process-img-4-CpBoqHgj.jpg" alt="Tile texture 6" loading="lazy" />
                <img src="/images/hero-1-CyejdLfP.jpg" alt="Tile texture 7" loading="lazy" />
                <img src="/images/tile_calacatta-DASUkj5q.png" alt="Tile texture 8" loading="lazy" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============ TRENDING PRODUCTS ============ */}
      <TrendingProducts />

      <div className="grout"></div>

      {/* ============ CURATED / FEATURED SLIDER ============ */}
      <section className="section" id="collections">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">CURATED / FEATURED</span>
            <h2>Our Products</h2>
          </div>

          <div
            className="curated-slider"
            ref={sliderRef}
            onMouseDown={handleSliderMouseDown}
            onMouseLeave={handleSliderMouseLeave}
            onMouseUp={handleSliderMouseUp}
            onMouseMove={handleSliderMouseMove}
            style={{ cursor: 'grab' }}
          >
            {CURATED_COLLECTIONS.map((col, idx) => (
              <div className="curated-card" key={idx}>
                <div className="curated-card-media">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="curated-card-icon">
                    {col.icon}
                  </div>
                </div>

                <div className="curated-card-body">
                  <div className="curated-card-header">
                    <h3 className="curated-card-title">{col.title}</h3>
                    <span className="curated-card-number">{col.num}</span>
                  </div>
                  <p className="curated-card-desc">{col.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ SECTION ============ */}
      <section className="section" id="faq">
        <div className="container">
          <div className="faq-wrapper">

            {/* LEFT COLUMN: Accordion list */}
            <div className="faq-left reveal">
              <div className="section-head">
                <span className="eyebrow">FAQ</span>
                <h2>Frequently Asked<br />Questions</h2>
                <p className="faq-head-desc">Here are standard queries regarding our logistics, materials batch-matching, custom profiling, and showroom galleries.</p>
              </div>

              <div className="faq-accordion">
                {FAQ_DATA.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`faq-item ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        className="faq-toggle"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                      >
                        <span className="faq-toggle-icon">
                          {isOpen ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                          )}
                        </span>
                        <span className="faq-question">{item.q}</span>
                      </button>

                      <div className={`faq-answer-wrapper ${isOpen ? 'is-open' : ''}`}>
                        <div className="faq-answer-inner">
                          <p className="faq-answer">{item.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Luxury tiles visual */}
            <div className="faq-right reveal">
              <div className="faq-visual-block">
                <div className="faq-visual-backdrop"></div>
                <div className="faq-visual-img">
                  <img src="/faq_tiles_visual.png" alt="Premium Tiles Gallery" loading="lazy" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============ ASSOCIATION BRANDS AUTO SLIDER ============ */}
      <section className="association-slider-section">
        <div className="container">
          <div className="section-head reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="eyebrow">PARTNERS / TRUSTED BY</span>
            <h2>Associated Brands</h2>
          </div>
        </div>
        <div className="association-marquee">
          <div className="association-marquee-track">
            {/* Set 1 */}
            {ASSOCIATION_BRANDS.map((brand, idx) => (
              <div className="association-brand-logo reveal" key={`s1-${idx}`}>
                <img src={brand.logo} alt={brand.name} className="brand-logo-img" loading="lazy" />
              </div>
            ))}
            {/* Set 2 */}
            {ASSOCIATION_BRANDS.map((brand, idx) => (
              <div className="association-brand-logo reveal" key={`s2-${idx}`}>
                <img src={brand.logo} alt={brand.name} className="brand-logo-img" loading="lazy" />
              </div>
            ))}
            {/* Set 3 */}
            {ASSOCIATION_BRANDS.map((brand, idx) => (
              <div className="association-brand-logo reveal" key={`s3-${idx}`}>
                <img src={brand.logo} alt={brand.name} className="brand-logo-img" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grout"></div>

      <TestimonialSlider />

      <div className="grout"></div>

      {/* ============ BLOG ============ */}
      <section className="section" id="blog">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">JOURNAL / GUIDES</span>
            <h2>Notes from the<br />showroom floor.</h2>
          </div>
          <div className="blog-grid">
            <Link className="blog-card reveal" to="/blog/1">
              <img loading="lazy" src="/images/featured_leafy_tiles-DIBmDmZg.png" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">12 JUL 2026</span>
                <h4>Vitrified vs Ceramic: What actually survives Indian summers</h4>
                <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4" /></svg></span>
              </div>
            </Link>
            <Link className="blog-card reveal" to="/blog/2">
              <img loading="lazy" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">02 JUL 2026</span>
                <h4>Choosing anti-skid ratings for parking & poolside areas</h4>
                <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4" /></svg></span>
              </div>
            </Link>
            <Link className="blog-card reveal" to="/blog/3">
              <img loading="lazy" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">24 JUN 2026</span>
                <h4>A buyer's guide to Italian marble grades before you order</h4>
                <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4" /></svg></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="section" id="contact" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner reveal">
            <CursorGrid
              cellSize={70}
              color="#ff7a00"
              radius={140}
              falloff="smooth"
              holdTime={400}
              fadeDuration={800}
              lineWidth={1.2}
              maxOpacity={1}
              fillOpacity={0}
              gridOpacity={0}
              cellRadius={0}
              clickPulse
              pulseSpeed={600}
            />
            <span className="eyebrow eyebrow--dark" style={{ justifyContent: 'center' }}>GET STARTED</span>
            <h2>Let's build something<br />beautiful together.</h2>
            <p>Talk to a design consultant or find your nearest TileHaus dealer today.</p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn--brass">Get a Free Quote</Link>
              <Link to="/dealer-locator" className="btn btn--outline">Find a Dealer Near You</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed scroll rotating logo on the left side */}
      <div className="scroll-logo-container">
        <img src={logoScroll} alt="Ganesh Ceramics Logo" className="scroll-logo-spin" />
      </div>
    </div>
  )
}
