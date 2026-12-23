import { useState } from 'react'
import CircularGallery from './CircularGallery'
import tileWhite from '../assets/tile-white.png'
import tileDark from '../assets/tile-dark.png'
import tileBlueMarble from '../assets/tile-blue-marble.png'
import tileConcreteGray from '../assets/tile-concrete-gray.png'
import tileGreyMarble from '../assets/tile-grey-marble.png'
import tileSandMatte from '../assets/tile-sand-matte.png'
import tileBeigeMarble from '../assets/tile-beige-marble.png'

const TRENDING_PRODUCTS = [
  {
    id: 1,
    name: 'Omega Cotto',
    category: 'Vitrified Tiles',
    size: '200 x 200 mm',
    finish: 'Matte Finish',
    image: tileDark,
    desc: 'Premium dark brown marble-finish floor tiles featuring rich crystalline patterns, ideal for luxurious and high-traffic spaces.'
  },
  {
    id: 2,
    name: 'Spectral German Blue',
    category: 'Premium Polished',
    size: '200 x 200 mm',
    finish: 'Polished Finish',
    image: tileBlueMarble,
    desc: 'Stunning deep slate-blue marble tiles displaying fine fractures and mirror-like glossy reflections that enrich modern interiors.'
  },
  {
    id: 3,
    name: 'Vintage Copper',
    category: 'Double Charge',
    size: '200 x 200 mm',
    finish: 'Carved Ceramic',
    image: tileConcreteGray,
    desc: 'Structured grey concrete tiles with unique weathered textures, perfect for contemporary minimalist walls and bathrooms.'
  },
  {
    id: 4,
    name: 'Statuario Royal',
    category: 'Slab Surfaces',
    size: '1200 x 1200 mm',
    finish: 'Satin Finish',
    image: tileWhite,
    desc: 'Richly veined white statuario slabs with satin feel, evoking classical Italian marble design for premium spaces.'
  },
  {
    id: 5,
    name: 'Oakwood Natural',
    category: 'Vitrified Slate',
    size: '600 x 300 mm',
    finish: 'Textured Matte',
    image: tileSandMatte,
    desc: 'Vitrified tiles replicating the organic grain, warmth, and fine sand matte textures of natural wood planks.'
  },
  {
    id: 6,
    name: 'Classic Alabaster',
    category: 'Mirror Polished',
    size: '1200 x 600 mm',
    finish: 'Mirror Polished',
    image: tileBeigeMarble,
    desc: 'Gleaming beige mirror-polished marble tiles with gold veins that amplify light and space across luxurious residential layouts.'
  }
];

const TrendingProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(null)

  const galleryItems = TRENDING_PRODUCTS.map(p => ({
    image: p.image,
    text: p.name
  }))

  const handleItemClick = (index) => {
    if (index >= 0 && index < TRENDING_PRODUCTS.length) {
      setSelectedProduct(TRENDING_PRODUCTS[index])
    }
  }

  return (
    <>
      <section className="trending-products" id="trending" style={{ overflow: 'hidden' }}>
        <div className="container">
          <div className="section-head reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="eyebrow">TRENDING / POPULAR</span>
            <h2>Trending Products</h2>
          </div>
        </div>

        {/* 3D WebGL Gallery Container */}
        <div style={{ height: 'clamp(400px, 45vw, 550px)', position: 'relative', width: '100%', marginBottom: '40px' }}>
          <CircularGallery
            items={galleryItems}
            bend={1.2}
            textColor="var(--stone-800)"
            borderRadius={0.04}
            scrollEase={0.06}
            fontUrl="https://fonts.googleapis.com/css2?family=Outfit:wght@600&display=swap"
            font="bold 22px Outfit"
            scrollSpeed={2.5}
            onItemClick={handleItemClick}
          />
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal-content" onClick={e => e.stopPropagation()}>
            <button className="product-modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close modal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="product-modal-grid">
              <div className="product-modal-media">
                <div className="product-modal-zoom-container">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="product-modal-img" />
                </div>
              </div>
              <div className="product-modal-details">
                <span className="product-modal-category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <p className="product-modal-desc">{selectedProduct.desc}</p>
                <div className="product-modal-specs">
                  <div className="spec-item">
                    <span className="spec-label">Dimensions</span>
                    <span className="spec-val">{selectedProduct.size}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Surface Finish</span>
                    <span className="spec-val">{selectedProduct.finish}</span>
                  </div>
                </div>
                <button
                  className="btn btn--brass btn--full"
                  style={{ marginTop: '28px' }}
                  onClick={() => {
                    window.location.href = `/contact?inquiry=${encodeURIComponent(selectedProduct.name)}`;
                  }}
                >
                  Request Quote / Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TrendingProducts
