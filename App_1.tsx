import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Flame, Droplets, Sparkles, ChevronDown, Plus, Minus, X, Trash2 } from 'lucide-react';

import logoImg from "container:///mnt/data/src/assets/fbe6aa6c86285750-pickbarr_3d_transparent.png";
import pickbarrBlueImg from "container:///mnt/data/src/assets/650f2641e15ab78d-photo5503600559567760843.jpeg";
import clamatoImg from "container:///mnt/data/src/assets/1a90435ea3e6933c-clamato_michelada_studio.webp";
import clamatoImg2 from "container:///mnt/data/src/assets/4a76becd9b8daa46-clamato_michelada_studio.webp";
import chamoyImg from "container:///mnt/data/src/assets/125be1a14cd8876b-chamoy_chela_cocktail.webp";
import chamoyImg2 from "container:///mnt/data/src/assets/4c1e42546cc7f494-chamoy_chela_cocktail.webp";
import tequilaImg from "container:///mnt/data/src/assets/cff2418a3fb0bbf2-cocktails_black_background.webp";
import tequilaImg2 from "container:///mnt/data/src/assets/d197cd2c46d9c07f-cocktails_black_background.webp";
import azulitoImg from "container:///mnt/data/src/assets/0bf5e9f0fbdd636c-azulito_cocktail_blueberry.webp";
import azulitoImg2 from "container:///mnt/data/src/assets/94a674265de7bc9c-azulito_cocktail_blueberry.webp";
import ronImg from "container:///mnt/data/src/assets/80922991babfcd14-pina_colada_hurricane_glass.webp";
import ronImg2 from "container:///mnt/data/src/assets/77d1662601fbbd25-pina_colada_hurricane_glass.webp";
import ginImg from "container:///mnt/data/src/assets/c85bbcd490a82d9d-gin_mojito_cocktail.webp";
import ginImg2 from "container:///mnt/data/src/assets/bc6ef2f55c87def4-gin_mojito_cocktail.webp";
import jmLogoImg from "container:///mnt/data/src/assets/ba3b5ed9daa2aeb5-photo8834363247117826286.jpeg";

type CategoryId = 'clamatos'|'chamoy'|'tequila'|'vodka'|'ron'|'gin'|'mojitos'|'micheladas'|'whisky';

interface Category { id: CategoryId; label: string; color: string; glow: string; image: string; description: string; }
interface Drink { id: string; cat: CategoryId; name: string; ingredients: string; tag?: string; }
interface CartItem { drink: Drink; qty: number; }

const getPrice = (cat: CategoryId) => cat === 'whisky' ? 150 : 120;

const DrinkCupIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3h8L13.5 12.5a4 4 0 0 1-3 0L8 3Z" stroke="currentColor" />
    <path d="M12 12.5V20" stroke="currentColor" />
    <path d="M9 20h6" stroke="currentColor" />
    <path d="M7.5 7h9" stroke="currentColor" opacity={0.9} />
  </svg>
);

const NeonHappyIcon = ({ size = 22, glowColor = "#FFD93D" }: { size?: number; glowColor?: string }) => (
  <div style={{ filter: `drop-shadow(0 0 6px ${glowColor}) drop-shadow(0 0 14px ${glowColor}90)` }}>
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="11.5" stroke={glowColor} strokeWidth="1.8" />
      <circle cx="11.5" cy="13.5" r="1.6" fill={glowColor} />
      <circle cx="20.5" cy="13.5" r="1.6" fill={glowColor} />
      <path d="M10 19c1.8 3 4.2 4.6 6 4.6s4.2-1.6 6-4.6" stroke={glowColor} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  </div>
);

// UN SOLO LOGO PNG TRANSPARENTE - TODOS LOS LUGARES USAN ESTE
const PickbarrLogo = ({ className = "", style = {}, widthPx, size, ...props }: any) => (
  <img
    src={logoImg}
    alt="PICKBARR"
    className={`select-none object-contain ${className}`}
    style={{ width: widthPx ? `${widthPx}px` : size ? `${size}px` : undefined, height: 'auto', ...style }}
    {...props}
  />
);
// compatibilidad: redefinimos los antiguos para que no rompan build pero usan PNG transparente
const PickbarrLogoBlue3D = PickbarrLogo;
const PickbarrLogoTrans3D = PickbarrLogo;
const PickbarrWatermark = ({ size = 40, opacity = 0.85, style = {}, className = "" }: any) => (
  <img src={logoImg} alt="PICKBARR" className={`select-none object-contain ${className}`} style={{ width: size, height: 'auto', opacity, ...style }} />
);

// COMPONENTE GRABADO EN VIDRIO PROFESIONAL - 40-50% ancho vaso, centrado
const EngravedGlassLogo = ({ pct = 46, opacity = 0.78, mouseX = 0, mouseY = 0, smooth = false }: { pct?: number; opacity?: number; mouseX?: number; mouseY?: number; smooth?: boolean }) => (
  <div
    className="absolute pointer-events-none select-none"
    style={{
      left: '50%',
      top: '50%',
      width: `${pct}%`,
      transform: `translate(-50%, -50%) translate3d(${mouseX}px, ${mouseY}px, 0)`,
      transition: smooth ? 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' : undefined,
      zIndex: 12,
    }}
  >
    <div
      className="relative"
      style={{
        border: '1px solid rgba(255,255,255,0.18)',
        borderRadius: '6px',
        backdropFilter: 'blur(0.5px)',
        background: 'rgba(255,255,255,0.02)',
        padding: '2px',
      }}
    >
      <img
        src={logoImg}
        alt="PICKBARR grabado"
        className="w-full h-auto object-contain"
        style={{
          mixBlendMode: 'overlay' as any,
          filter: 'contrast(1.2) brightness(0.92) drop-shadow(0 1px 1px rgba(0,0,0,0.35)) drop-shadow(0 0 6px rgba(255,255,255,0.15))',
          opacity: opacity,
        }}
      />
      {/* brillo interior grabado laser */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[4px]"
        style={{
          background: 'linear-gradient(110deg, rgba(255,255,255,0.08) 0%, transparent 45%, rgba(255,255,255,0.04) 100%)',
          mixBlendMode: 'soft-light' as any,
        }}
      />
    </div>
  </div>
);

const categories: Category[] = [
  { id: 'clamatos', label: 'Clamatos', color: '#FF2D2D', glow: 'rgba(255,45,45,0.5)', image: clamatoImg, description: 'Cerveza + clamato artesanal, limón y salsas negras' },
  { id: 'chamoy', label: 'Chamoy Drinks', color: '#FF4A7A', glow: 'rgba(255,74,122,0.5)', image: chamoyImg, description: 'Frappe dulce-picosito con pulpa natural' },
  { id: 'tequila', label: 'Tequila', color: '#FFD93D', glow: 'rgba(255,217,61,0.5)', image: tequilaImg, description: 'Margaritas y sunrise 100% tequila blanco' },
  { id: 'vodka', label: 'Vodka', color: '#4DD0E1', glow: 'rgba(77,208,225,0.5)', image: azulitoImg, description: 'Azulitos y destornilladores bien fríos' },
  { id: 'ron', label: 'Ron', color: '#FF8C42', glow: 'rgba(255,140,66,0.5)', image: ronImg, description: 'Tropical, cremoso, huracán style' },
  { id: 'gin', label: 'Gin', color: '#FF1493', glow: 'rgba(255,20,147,0.5)', image: ginImg, description: 'Gin tonic con frutos y pepino fresh' },
  { id: 'mojitos', label: 'Mojitos', color: '#4CAF50', glow: 'rgba(76,175,80,0.5)', image: ginImg2, description: 'Hierbabuena machacada al momento' },
  { id: 'micheladas', label: 'Micheladas', color: '#FF6B6B', glow: 'rgba(255,107,107,0.5)', image: clamatoImg2, description: 'Clásica, cubana, mango y tamarindo' },
  { id: 'whisky', label: 'Whisky', color: '#AB47BC', glow: 'rgba(171,71,188,0.5)', image: tequilaImg2, description: 'Bourbon premium, mezcla corta' },
];

const drinks: Drink[] = [
  { id:'c1', cat:'clamatos', name:'Clamato Natural', ingredients:'Cerveza clara bien fría, clamato artesanal, jugo de limón fresco, salsas negras, sal de mar y hielos. Escarchado clásico con limón.' },
  { id:'c2', cat:'clamatos', name:'Clamato Cubano', ingredients:'Clamato, cerveza, limón, salsas negras, chamoy líquido, miguelito, pulpa de tamarindo, gomita y escarchado de tamarindo.', tag:'Top Ventas' },
  { id:'c3', cat:'clamatos', name:'Clamato Mango', ingredients:'Cerveza clara, clamato, pulpa natural de mango, chamoy, limón, tajín y escarchado de mango enchilado.' },
  { id:'c4', cat:'clamatos', name:'Clamato Chelada Power', ingredients:'Cerveza, clamato concentrado, limón, sal, toque de habanero y mix de salsas picositas PICKBARR.' },
  { id:'ch1', cat:'chamoy', name:'Mangoyada Chela', ingredients:'Cerveza clara, pulpa de mango natural, chamoy, limón, tajín, gomitas de mango y escarchado de miguelito.', tag:'Viral' },
  { id:'ch2', cat:'chamoy', name:'Chamoyada Mango', ingredients:'Pulpa de mango, chamoy, miguelito, vodka, limón exprimido y hielo frappe. Dulce, ácido y picosito.' },
  { id:'ch3', cat:'chamoy', name:'Chamoyada Tamarindo', ingredients:'Tamarindo natural, chamoy, vodka, limón, escarchado tajín-chamoy y paleta de tamarindo.' },
  { id:'ch4', cat:'chamoy', name:'Chamoy Chela Fresa', ingredients:'Cerveza, fresa natural molida, chamoy, limón, jarabe de fresa y escarchado rosa con tajín.' },
  { id:'t1', cat:'tequila', name:'Margarita Clásica', ingredients:'Tequila blanco 100% agave, triple sec, jugo de limón fresco, jarabe natural y escarchado de sal de mar.', tag:'Clásica' },
  { id:'t2', cat:'tequila', name:'Margarita Mango', ingredients:'Tequila, triple sec, pulpa de mango, jugo de limón, escarchado de chamoy y tajín.' },
  { id:'t3', cat:'tequila', name:'Tequila Sunrise', ingredients:'Tequila blanco, jugo de naranja natural, granadina, hielo en roca y cereza maraschino.' },
  { id:'t4', cat:'tequila', name:'Paloma PICKBARR', ingredients:'Tequila, refresco de toronja, jugo de limón, sal de grano y toque de toronja fresca.' },
  { id:'t5', cat:'tequila', name:'Cantarito Factory', ingredients:'Tequila, jugo de naranja, limón, toronja, sal y refresco de toronja. Servido en cantarito de barro escarchado.' },
  { id:'v1', cat:'vodka', name:'Azulito Original', ingredients:'Vodka, curaçao azul, limonada natural, gomitas de tiburón, hielo y escarchado azul dulce.', tag:'Icono PICKBARR' },
  { id:'v2', cat:'vodka', name:'Azulito Blueberry', ingredients:'Vodka, curaçao azul, mora azul, limonada mineral, blueberries frescas y gomita azul.' },
  { id:'v3', cat:'vodka', name:'Vodka Fresa Smash', ingredients:'Vodka, fresa natural, limón, jarabe natural y top de soda. Fresco y frutal.' },
  { id:'v4', cat:'vodka', name:'Destornillador', ingredients:'Vodka premium, jugo de naranja 100% natural, hielo y rodaja de naranja.' },
  { id:'r1', cat:'ron', name:'Piña Colada', ingredients:'Ron blanco, crema de coco, jugo de piña natural, hielo frappe, cereza y sombrillita. En copa huracán.', tag:'Cremosa' },
  { id:'r2', cat:'ron', name:'Daiquiri Fresa', ingredients:'Ron blanco, fresa natural, jugo de limón, azúcar y hielo frappe.' },
  { id:'r3', cat:'ron', name:'Mojito Coco', ingredients:'Ron, crema de coco, hierbabuena fresca, limón, azúcar y soda.' },
  { id:'r4', cat:'ron', name:'Ron Sunrise', ingredients:'Ron especiado, jugo de naranja, granadina y hielo. Atardecer en vaso.' },
  { id:'g1', cat:'gin', name:'Pink Gin Tonic', ingredients:'Gin rosa, agua tónica, frutos rojos, hielo grande, romero y limón.' },
  { id:'g2', cat:'gin', name:'Gin Pepino Fresh', ingredients:'Gin, pepino laminado, tónica premium, limón, hierbabuena y pimienta rosa.' },
  { id:'g3', cat:'gin', name:'Gin Mango Picoso', ingredients:'Gin, pulpa de mango, tónica, limón, escarchado de tajín y chamoy.' },
  { id:'m1', cat:'mojitos', name:'Mojito Clásico', ingredients:'Ron blanco, hierbabuena machacada al momento, jugo de limón, azúcar morena, soda y hielo picado.', tag:'Refrescante' },
  { id:'m2', cat:'mojitos', name:'Mojito Mango', ingredients:'Ron, mango natural, hierbabuena, limón, azúcar y soda mineral.' },
  { id:'m3', cat:'mojitos', name:'Mojito Fresa', ingredients:'Ron, fresa natural macerada, hierbabuena, limón, azúcar morena y soda.' },
  { id:'m4', cat:'mojitos', name:'Mojito Coco Verde', ingredients:'Ron, crema de coco, hierbabuena, limón, soda y toque de albahaca.' },
  { id:'mi1', cat:'micheladas', name:'Michelada Clásica', ingredients:'Cerveza clara, jugo de limón, mix de salsas negras, sal de mar, chile piquín y escarchado tradicional.' },
  { id:'mi2', cat:'micheladas', name:'Michelada Cubana', ingredients:'Cerveza, clamato, limón, salsas negras, chamoy, pulpa de tamarindo, gomita y escarchado de tamarindo.', tag:'La Favorita' },
  { id:'mi3', cat:'micheladas', name:'Michelada Mango', ingredients:'Cerveza, pulpa de mango natural, chamoy, limón, miguelito, tajín y escarchado enchilado.' },
  { id:'mi4', cat:'micheladas', name:'Michelada Tamarindo', ingredients:'Cerveza, concentrado de tamarindo natural, chamoy, limón, tajín y paleta de tamarindo.' },
  { id:'w1', cat:'whisky', name:'Whisky Cola', ingredients:'Whisky bourbon, coca cola bien fría, toque de limón y hielo en roca.' },
  { id:'w2', cat:'whisky', name:'Whisky Ginger', ingredients:'Whisky, ginger ale, limón fresco y dash de angostura.' },
  { id:'w3', cat:'whisky', name:'Whisky Sour Factory', ingredients:'Whisky, jugo de limón fresco, jarabe de azúcar, clara opcional y angostura bitters.' },
  { id:'w4', cat:'whisky', name:'Old Fashioned PICKBARR', ingredients:'Whisky premium, azúcar morena, angostura, rodaja de naranja y cereza. Ahumado suave.', tag:'Premium' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('todos');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ clamatos: true, chamoy: true, tequila: true, vodka: true, ron: true, gin: true, mojitos: true, micheladas: true, whisky: true });
  const [hoverDrink, setHoverDrink] = useState<Drink | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // CART STATE - WhatsApp Pedido
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mesaInput, setMesaInput] = useState('');
  const [notasInput, setNotasInput] = useState('');
  const [addedAnim, setAddedAnim] = useState<string | null>(null);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketId, setTicketId] = useState<string>('');
  const [jpgPreviewUrl, setJpgPreviewUrl] = useState<string | null>(null);
  const [isSharingJpg, setIsSharingJpg] = useState(false);

  // SPLASH JM
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashFadeOut, setSplashFadeOut] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [toast, setToast] = useState<string | null>(null);

  const activeCategory = categories.find(c => c.id === activeTab) || null;

  // SPLASH - ambos logos mismo tiempo 0->100% en 1s, barra en medio 0-100% en 2.8s
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('jm_splash_seen');
      if (seen === '1') {
        setShowSplash(false);
        return;
      }
    } catch {}
    const start = Date.now();
    const duration = 2800;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setLoadProgress(pct);
      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setSplashFadeOut(true);
          setTimeout(() => {
            setShowSplash(false);
            try { sessionStorage.setItem('jm_splash_seen', '1'); } catch {}
          }, 500);
        }, 200);
      }
    };
    requestAnimationFrame(tick);
  }, []);

  // auto hide toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  // parallax mouse MUCHO MAS SUAVE - 5-8px intensidad, transicion 0.6s cubic-bezier
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 7, y: (e.clientY / window.innerHeight - 0.5) * 6 });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // cart helpers
  const getQty = (id: string) => cart.find(c => c.drink.id === id)?.qty || 0;
  const totalItems = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((s, i) => s + i.qty * getPrice(i.drink.cat), 0), [cart]);

  // Ticket ID generator
  useEffect(() => {
    if (!ticketId) {
      setTicketId(`PB-${Math.floor(1000 + Math.random()*9000)}-${new Date().getDate()}${new Date().getMonth()+1}`);
    }
  }, []);

  const addToCart = (drink: Drink) => {
    setCart(prev => {
      const exists = prev.find(p => p.drink.id === drink.id);
      if (exists) return prev.map(p => p.drink.id === drink.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { drink, qty: 1 }];
    });
    setAddedAnim(drink.id);
    setTimeout(() => setAddedAnim(null), 400);
  };
  const incQty = (id: string) => setCart(prev => prev.map(p => p.drink.id === id ? { ...p, qty: p.qty + 1 } : p));
  const decQty = (id: string) => setCart(prev => {
    const item = prev.find(p => p.drink.id === id);
    if (!item) return prev;
    if (item.qty <= 1) return prev.filter(p => p.drink.id !== id);
    return prev.map(p => p.drink.id === id ? { ...p, qty: p.qty - 1 } : p);
  });
  const removeItem = (id: string) => setCart(prev => prev.filter(p => p.drink.id !== id));

  const handleGenerateTicket = () => {
    if (cart.length===0) return;
    const newId = `PB-${Math.floor(1000 + Math.random()*9000)}-${new Date().getHours()}${new Date().getMinutes()}`;
    setTicketId(newId);
    setShowTicket(true);
  };

  // Cargar jsPDF desde CDN de forma robusta
  const ensureJsPdfLoaded = (): Promise<any> => {
    return new Promise((resolve, reject) => {
      const w = window as any;
      if (w.jspdf && w.jspdf.jsPDF) {
        resolve(w.jspdf.jsPDF);
        return;
      }
      const existing = document.querySelector('script[data-jspdf]') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('load', () => resolve((window as any).jspdf?.jsPDF));
        existing.addEventListener('error', () => reject(new Error('jsPDF load error')));
        return;
      }
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      s.setAttribute('data-jspdf', 'true');
      s.async = true;
      s.onload = () => {
        const pdfLib = (window as any).jspdf?.jsPDF;
        if (pdfLib) resolve(pdfLib);
        else reject(new Error('jsPDF not found after load'));
      };
      s.onerror = () => reject(new Error('jsPDF CDN failed'));
      document.head.appendChild(s);
    });
  };

  const handleExportPdf = async () => {
    if (cart.length === 0) return;
    const folioSafe = ticketId || `PB-${Math.floor(1000 + Math.random()*9000)}`;
    try {
      const JsPDFClass = await ensureJsPdfLoaded();
      const doc = new JsPDFClass('p', 'mm', 'a4');
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 14;
      let y = 18;

      // === Hoja membretada minimalista - Top bar color ===
      const colors = ['#FF4A7A', '#4CAF50', '#4DD0E1', '#FFD93D', '#FF1493'];
      const barH = 3;
      const segW = pageW / colors.length;
      colors.forEach((c, i) => {
        doc.setFillColor(c);
        doc.rect(i * segW, 0, segW, barH, 'F');
      });

      // Header title - azul #2EB3E8
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor('#2EB3E8');
      doc.text('PICKBARR DRINKS FACTORY', pageW / 2, y, { align: 'center' });
      y += 7;
      doc.setFontSize(9);
      doc.setTextColor('#111111');
      doc.setFont('helvetica', 'normal');
      doc.text('DRINKS FACTORY • HOJA MEMBRETADA', pageW / 2, y, { align: 'center' });

      y += 8;
      // Línea sutil
      doc.setDrawColor('#E5E5E5');
      doc.setLineWidth(0.3);
      doc.line(margin, y, pageW - margin, y);
      y += 6;

      // Folio + Fecha
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor('#000000');
      doc.text(`Folio: ${folioSafe}`, margin, y);
      const fechaStr = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' } as any);
      const fechaLabel = `Fecha: ${fechaStr}`;
      doc.setFont('helvetica', 'normal');
      doc.text(fechaLabel, pageW - margin, y, { align: 'right' });
      y += 6;

      // Cliente / Mesa
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text('Cliente / Mesa:', margin, y);
      doc.setFont('helvetica', 'normal');
      const cliente = (mesaInput.trim() || 'Consumo en barra').toUpperCase();
      doc.text(cliente, margin + 28, y);
      y += 6;

      doc.setFontSize(9);
      doc.setTextColor('#666666');
      doc.text('Sucursal: PICKBARR FACTORY • Saltillo, Coah. • WhatsApp: 844-297-7011', margin, y);
      doc.setTextColor('#000000');
      y += 8;

      // Separador
      doc.setDrawColor('#000000');
      doc.setLineWidth(0.4);
      doc.line(margin, y, pageW - margin, y);
      y += 6;

      // Tabla header
      const colX = [margin, margin + 14, margin + 24, pageW - margin - 28, pageW - margin];
      // Fondo header negro
      doc.setFillColor('#000000');
      doc.rect(margin, y - 5, pageW - margin * 2, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor('#FFFFFF');
      doc.text('CANT', colX[0] + 1, y);
      doc.text('BEBIDA', colX[1] + 2, y);
      doc.text('P. UNIT', colX[3] - 2, y, { align: 'right' });
      doc.text('SUBTOTAL', colX[4], y, { align: 'right' });
      doc.setTextColor('#000000');
      y += 6;

      // Filas
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      cart.forEach((ci) => {
        // salto de página si se acaba espacio
        if (y > 265) {
          doc.addPage();
          y = 20;
        }
        const price = getPrice(ci.drink.cat);
        const sub = price * ci.qty;
        // Cant
        doc.setFont('helvetica', 'bold');
        doc.text(`${ci.qty}x`, colX[0] + 1, y);
        doc.setFont('helvetica', 'normal');
        // Bebida - truncate
        let name = ci.drink.name.toUpperCase();
        if (name.length > 32) name = name.slice(0, 32) + '…';
        doc.text(name, colX[1] + 2, y);
        // Cat mini
        doc.setFontSize(7);
        doc.setTextColor('#8A8A8A');
        doc.text(ci.drink.cat.toUpperCase(), colX[1] + 2, y + 3.2);
        doc.setFontSize(10);
        doc.setTextColor('#000000');
        // Precios
        doc.text(`$${price}`, colX[3] - 2, y, { align: 'right' });
        doc.setFont('helvetica', 'bold');
        doc.text(`$${sub}`, colX[4], y, { align: 'right' });
        doc.setFont('helvetica', 'normal');
        // linea sutil
        doc.setDrawColor('#EEEEEE');
        doc.setLineWidth(0.2);
        doc.line(margin, y + 4.5, pageW - margin, y + 4.5);
        y += 9;
      });

      y += 2;
      // Total box
      if (y > 240) {
        doc.addPage();
        y = 20;
      }
      doc.setFillColor('#000000');
      doc.rect(margin, y, pageW - margin * 2, 12, 'F');
      doc.setTextColor('#FFFFFF');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('TOTAL A PAGAR', margin + 4, y + 7.5);
      doc.setFontSize(14);
      doc.text(`$${totalPrice}.00`, pageW - margin - 4, y + 7.8, { align: 'right' });
      doc.setTextColor('#000000');
      y += 18;

      // Notas
      if (notasInput.trim()) {
        doc.setFillColor('#FFF9C4');
        doc.setDrawColor('#FFD93D');
        doc.setLineWidth(0.3);
        const notasLines = doc.splitTextToSize(`Notas: ${notasInput.trim()}`, pageW - margin * 2 - 8);
        const boxH = Math.max(10, notasLines.length * 4.5 + 8);
        if (y + boxH > 270) {
          doc.addPage();
          y = 20;
        }
        doc.rect(margin, y, pageW - margin * 2, boxH, 'FD');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor('#333333');
        doc.text(notasLines, margin + 4, y + 6);
        doc.setTextColor('#000000');
        y += boxH + 8;
      }

      // Footer gracias
      if (y > 255) {
        doc.addPage();
        y = 25;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor('#111111');
      doc.text('¡GRACIAS POR TU VISITA!', pageW / 2, y, { align: 'center' });
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor('#666666');
      doc.text('Presenta este ticket en barra. Todas las bebidas con pulpa natural y limón fresco.', pageW / 2, y, { align: 'center' });
      y += 5;
      doc.setFontSize(9);
      doc.text('WhatsApp: 844-297-7011 • No se vende alcohol a menores', pageW / 2, y, { align: 'center' });
      y += 10;
      // linea final
      doc.setDrawColor('#E5E5E5');
      doc.line(margin, y, pageW - margin, y);
      y += 6;
      // Design by JM
      doc.setFontSize(8);
      doc.setTextColor('#999999');
      doc.setFont('helvetica', 'bold');
      doc.text('Design by JM • Powered by Pickbarr', pageW / 2, y, { align: 'center' });

      // Bottom bar color again
      colors.forEach((c, i) => {
        doc.setFillColor(c);
        doc.rect(i * segW, 294, segW, barH, 'F');
      });

      // Guardar - ESTA es la clave, doc.save no blob corrupto
      doc.save(`ticket-${folioSafe}.pdf`);
      console.log('[Pickbarr] PDF generado correctamente:', folioSafe);
    } catch (err) {
      console.error('[Pickbarr] Error generando PDF con jsPDF:', err);
      // FALLBACK: txt para que nunca falle
      try {
        const fallback = [
          `PICKBARR DRINKS FACTORY - TICKET ${folioSafe}`,
          `Fecha: ${new Date().toLocaleString('es-MX')}`,
          `Mesa/Nombre: ${mesaInput.trim() || 'Consumo en barra'}`,
          '----------------------------------------',
          ...cart.map(ci => {
            const price = getPrice(ci.drink.cat);
            return `${ci.qty}x ${ci.drink.name.toUpperCase()} - $${ci.qty * price}`;
          }),
          '----------------------------------------',
          `TOTAL: $${totalPrice}.00`,
          `Notas: ${notasInput || 'N/A'}`,
          'WhatsApp: 844-297-7011',
          '¡GRACIAS POR TU VISITA!',
          'Design by JM • Powered by Pickbarr',
        ].join('\n');
        const blob = new Blob([fallback], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ticket-${folioSafe}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (e2) {
        console.error('Fallback txt también falló', e2);
        alert('No se pudo generar el PDF. Revisa la consola.');
      }
    }
  };

  // --- CANVAS TICKET JPG HOJA MEMBRETADA ---
  const buildTicketCanvas = (folio: string): HTMLCanvasElement => {
    const canvas = document.createElement('canvas');
    const W = 720;
    const padding = 32;
    const rows = cart.length;
    const extraForNotas = notasInput.trim() ? 90 : 0;
    const H = 260 + rows * 34 + extraForNotas + 170;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    // bg white
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    const topColors = ['#FF4A7A', '#4CAF50', '#4DD0E1', '#FFD93D', '#FF1493'];
    const segW = W / topColors.length;
    topColors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * segW, 0, segW, 4);
    });
    ctx.textAlign = 'center';
    // Logo 3D azul - intento dibujar imagen si está cacheada, fallback texto
    ctx.fillStyle = '#2EB3E8';
    ctx.font = '900 26px Poppins, Inter, sans-serif';
    try {
      const imgEl = document.querySelector('img[alt="PICKBARR"]') as HTMLImageElement | null;
      if (imgEl && imgEl.complete) {
        const logoW = 160;
        const logoH = 46;
        ctx.drawImage(imgEl, W / 2 - logoW / 2, 18, logoW, logoH);
      } else {
        // fallback sin texto PICKBARR, solo icono
        ctx.fillText('●', W / 2, 48);
      }
    } catch {
      ctx.fillText('●', W / 2, 48);
    }
    ctx.fillStyle = '#111';
    ctx.font = '700 10px Inter, sans-serif';
    (ctx as any).letterSpacing = '0.28em';
    ctx.fillText('DRINKS FACTORY', W / 2, 66);
    ctx.strokeStyle = '#E5E5E5';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, 82);
    ctx.lineTo(W - padding, 82);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#000';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.fillText(`Folio: ${folio}`, padding, 108);
    const fecha = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' } as any);
    ctx.textAlign = 'right';
    ctx.font = '400 11px Inter, sans-serif';
    ctx.fillStyle = '#555';
    ctx.fillText(`Fecha: ${fecha}`, W - padding, 108);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#000';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.fillText('Cliente / Mesa:', padding, 132);
    ctx.font = '700 12px Inter, sans-serif';
    ctx.fillText((mesaInput.trim() || 'Consumo en barra').toUpperCase(), padding + 110, 132);
    ctx.font = '400 10px Inter, sans-serif';
    ctx.fillStyle = '#777';
    ctx.fillText('Sucursal: FACTORY • Saltillo, Coah. • WhatsApp: 844-297-7011', padding, 150);
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padding, 164);
    ctx.lineTo(W - padding, 164);
    ctx.stroke();
    let y = 188;
    ctx.fillStyle = '#000000';
    ctx.fillRect(padding, y - 16, W - padding * 2, 24);
    ctx.fillStyle = '#FFF';
    ctx.font = '700 10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CANT', padding + 8, y);
    ctx.fillText('CONCEPTO', padding + 60, y);
    ctx.textAlign = 'right';
    ctx.fillText('P. UNIT', W - padding - 90, y);
    ctx.fillText('SUBTOTAL', W - padding - 10, y);
    y += 18;
    ctx.textAlign = 'left';
    cart.forEach((ci) => {
      const price = getPrice(ci.drink.cat);
      const sub = price * ci.qty;
      ctx.fillStyle = '#000';
      ctx.font = '700 12px Inter, sans-serif';
      ctx.fillText(`${ci.qty}x`, padding + 8, y);
      ctx.font = '600 11px Inter, sans-serif';
      let name = ci.drink.name.toUpperCase();
      if (name.length > 34) name = name.slice(0, 34) + '…';
      ctx.fillText(name, padding + 60, y);
      ctx.font = '400 11px Inter, sans-serif';
      ctx.fillStyle = '#444';
      ctx.textAlign = 'right';
      ctx.fillText(`$${price}`, W - padding - 90, y);
      ctx.fillStyle = '#000';
      ctx.font = '700 12px Inter, sans-serif';
      ctx.fillText(`$${sub}`, W - padding - 10, y);
      ctx.strokeStyle = '#EEEEEE';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(padding, y + 10);
      ctx.lineTo(W - padding, y + 10);
      ctx.stroke();
      ctx.textAlign = 'left';
      y += 34;
    });
    y += 8;
    ctx.fillStyle = '#000';
    ctx.fillRect(padding, y, W - padding * 2, 40);
    ctx.fillStyle = '#FFF';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('TOTAL A PAGAR', padding + 14, y + 24);
    ctx.textAlign = 'right';
    ctx.font = '900 18px Inter, sans-serif';
    ctx.fillText(`$${totalPrice}.00`, W - padding - 14, y + 26);
    y += 60;
    if (notasInput.trim()) {
      ctx.fillStyle = '#FFF9C4';
      ctx.strokeStyle = '#FFD93D';
      ctx.lineWidth = 1;
      const boxH = 56;
      ctx.fillRect(padding, y, W - padding * 2, boxH);
      ctx.strokeRect(padding, y, W - padding * 2, boxH);
      ctx.fillStyle = '#333';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('NOTAS:', padding + 12, y + 18);
      ctx.font = '400 11px Inter, sans-serif';
      const maxChars = 72;
      let txt = notasInput.trim();
      let line1 = txt.slice(0, maxChars);
      let line2 = txt.length > maxChars ? txt.slice(maxChars, maxChars * 2) : '';
      ctx.fillText(line1, padding + 12, y + 34);
      if (line2) ctx.fillText(line2, padding + 12, y + 48);
      y += boxH + 18;
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#111';
    ctx.font = '800 13px Poppins, sans-serif';
    ctx.fillText('¡GRACIAS POR TU VISITA!', W / 2, y + 12);
    ctx.font = '400 10px Inter, sans-serif';
    ctx.fillStyle = '#666';
    ctx.fillText('Presenta este ticket en barra. Pulpa natural y limón fresco.', W / 2, y + 30);
    ctx.fillText('WhatsApp: 844-297-7011 • pickbarr.com/carta • No se vende alcohol a menores', W / 2, y + 46);
    y += 66;
    ctx.strokeStyle = '#E5E5E5';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(W - padding, y);
    ctx.stroke();
    y += 18;
    ctx.fillStyle = '#999';
    ctx.font = '700 9px Inter, sans-serif';
    ctx.fillText('Design by JM • Powered by Pickbarr • Hoja membretada minimalista', W / 2, y);
    topColors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * segW, H - 4, segW, 4);
    });
    return canvas;
  };

  const generateJpgTicket = async (folio: string): Promise<string> => {
    const canvas = buildTicketCanvas(folio);
    return canvas.toDataURL('image/jpeg', 0.92);
  };

  const generateJpgTicketBlob = (folio: string): Promise<{ blob: Blob; file: File; dataUrl: string }> => {
    return new Promise((resolve, reject) => {
      const canvas = buildTicketCanvas(folio);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('blob null'));
          return;
        }
        const file = new File([blob], `ticket-${folio}.jpg`, { type: 'image/jpeg' });
        resolve({ blob, file, dataUrl });
      }, 'image/jpeg', 0.9);
    });
  };

  // Generar preview JPG cuando se abre el ticket modal
  useEffect(() => {
    if (!showTicket || cart.length === 0) {
      setJpgPreviewUrl(null);
      return;
    }
    const folio = ticketId || `PB-${Math.floor(1000 + Math.random()*9000)}`;
    generateJpgTicket(folio).then(setJpgPreviewUrl).catch(()=>{});
  }, [showTicket, ticketId]);

  const handleWhatsApp = async () => {
    if (cart.length === 0) return;
    const folioSafe = ticketId || `PB-${Math.floor(1000 + Math.random()*9000)}`;
    const lines = cart.map(ci => {
      const price = getPrice(ci.drink.cat);
      const sub = price * ci.qty;
      return `${ci.qty}x ${ci.drink.name} - $${sub}`;
    }).join('\n');
    const mesa = mesaInput.trim() || 'Sin especificar';
    const totalStr = `$${totalPrice}`;
    let msg = `Hola PickBarr! Te envío mi pedido:\n\n${lines}\n\nMesa: ${mesa}\nTotal: ${totalStr}\nTicket: ${folioSafe}\n`;
    if (notasInput.trim()) msg += `Notas: ${notasInput.trim()}\n`;
    msg += `\nTicket JPG generado: ticket-${folioSafe}.jpg\n*Adjunta el ticket JPG*`;

    setIsSharingJpg(true);
    try {
      const { blob, file, dataUrl } = await generateJpgTicketBlob(folioSafe);
      // preview + localStorage (best effort, small preview flag)
      setJpgPreviewUrl(dataUrl);
      try { sessionStorage.setItem('pickbarr_last_ticket', dataUrl.slice(0, 5000)); } catch {}
      const nav: any = navigator;
      // Intenta Web Share API con archivos - ideal para enviar directo al WhatsApp empresa
      if (nav.canShare && nav.canShare({ files: [file] }) && nav.share) {
        try {
          await nav.share({ files: [file], title: `Ticket Pickbarr ${folioSafe}`, text: msg });
          setToast('Ticket JPG compartido en WhatsApp empresa 844-297-7011');
          setIsSharingJpg(false);
          return;
        } catch (shareErr: any) {
          // si cancela o falla, sigue a fallback
          if (shareErr?.name === 'AbortError') {
            setIsSharingJpg(false);
            return;
          }
          console.warn('share files failed', shareErr);
        }
      }
      // Fallback: descarga + wa.me
      const urlBlob = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = urlBlob;
      a.download = `ticket-${folioSafe}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(()=> URL.revokeObjectURL(urlBlob), 2000);
      setToast('Ticket JPG descargado. Se abrirá WhatsApp empresa 844-297-7011 - adjunta el JPG');
      const url = `https://wa.me/528442977011?text=${encodeURIComponent(msg)}`;
      setTimeout(() => window.open(url, '_blank'), 700);
    } catch (e) {
      console.error('JPG gen error', e);
      setToast('No se pudo generar JPG, se enviará texto');
      const url = `https://wa.me/528442977011?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
    } finally {
      setIsSharingJpg(false);
    }
  };

  const filtered = useMemo(() => {
    let list = drinks;
    if (activeTab !== 'todos') list = list.filter(d => d.cat === activeTab);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(d => d.name.toLowerCase().includes(q) || d.ingredients.toLowerCase().includes(q) || d.cat.includes(q));
    }
    return list;
  }, [activeTab, search]);

  const grouped = useMemo(() => {
    const map: Record<string, Drink[]> = {};
    filtered.forEach(d => {
      if (!map[d.cat]) map[d.cat] = [];
      map[d.cat].push(d);
    });
    return map;
  }, [filtered]);

  const currentImage = hoverDrink ? categories.find(c => c.id === hoverDrink.cat)?.image : activeCategory ? activeCategory.image : clamatoImg;
  const currentColor = hoverDrink ? categories.find(c => c.id === hoverDrink.cat)?.color : activeCategory ? activeCategory.color : '#FF4A7A';

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#FF4A7A]/30 font-[Inter] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&family=Poppins:wght@600;800&display=swap');
        * { font-family: Inter, sans-serif; }
        h1,h2,h3,.poppins { font-family: Poppins, Inter, sans-serif; }
        @keyframes float { 0%,100% { transform: translateY(0px) rotate(-1deg); } 50% { transform: translateY(-14px) rotate(1deg); } }
        @keyframes neonPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.6; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes pop { 0% { transform: scale(1); } 50% { transform: scale(1.15); } 100% { transform: scale(1); } }
        @keyframes neonBorderPulse { 0%,100% { box-shadow: 0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.6), 0 0 0 1px #2EB3E8 inset; } 50% { box-shadow: 0 0 14px #2EB3E8, 0 0 28px rgba(46,179,232,0.9), 0 0 0 1px #2EB3E8 inset, 0 0 36px rgba(46,179,232,0.4); } }
        @keyframes neonBorderPulseGreen { 0%,100% { box-shadow: 0 0 8px #4CAF50, 0 0 16px rgba(76,175,80,0.6), 0 0 0 1px #4CAF50 inset; } 50% { box-shadow: 0 0 14px #4CAF50, 0 0 28px rgba(76,175,80,0.9), 0 0 0 1px #4CAF50 inset, 0 0 36px rgba(76,175,80,0.4); } }
        @keyframes jmFadeScale { 0% { transform: scale(0.8); opacity:0; filter: blur(8px); } 30% { opacity:1; filter: blur(0px);} 60% { transform: scale(1.2); } 100% { transform: scale(1); opacity:1; } }
        @keyframes silverPulse { 0%,100% { box-shadow: 0 0 18px rgba(220,220,220,0.8), 0 0 36px rgba(192,192,192,0.5), 0 0 0 2px rgba(255,255,255,0.9) inset; } 50% { box-shadow: 0 0 28px rgba(255,255,255,1), 0 0 64px rgba(192,192,192,0.9), 0 0 0 2px rgba(255,255,255,1) inset; } }
        @keyframes rotateShine { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes jmFadeOut { from { opacity:1; } to { opacity:0; } }
        @keyframes progressShine { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes bothFadeIn { 0% { opacity:0; transform: scale(0.97); } 100% { opacity:1; transform: scale(1); } }
        @keyframes pickbarrFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-3px); } }
        @keyframes neonHeaderPulse {
          0% { filter: drop-shadow(0 0 8px rgba(46,179,232,0.8)) drop-shadow(0 0 16px rgba(46,179,232,0.5)) drop-shadow(0 0 32px rgba(46,179,232,0.3)); }
          100% { filter: drop-shadow(0 0 10px rgba(46,179,232,1)) drop-shadow(0 0 20px rgba(46,179,232,0.7)) drop-shadow(0 0 40px rgba(46,179,232,0.45)); }
        }
        @keyframes engravedGlow {
          0%,100% { opacity: 0.78; }
          50% { opacity: 0.85; }
        }
        .smooth-parallax { transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1); will-change: transform; }
        .glass { background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); }
        .hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style:none; scrollbar-width:none; }
        @media print {
          body * { visibility: hidden !important; }
          #printable-ticket, #printable-ticket * { visibility: visible !important; }
          #printable-ticket { position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; max-width: 100% !important; margin: 0 !important; box-shadow: none !important; }
          @page { margin: 10mm; }
        }
      `}</style>

      {/* SPLASH - AMBOS LOGOS SIMULTÁNEOS 0-100% EN 1s - PNG transparente único */}
      {showSplash && (
        <div className="fixed inset-0 z-[9999] bg-[#000000] flex items-center justify-center" style={{ animation: splashFadeOut ? 'jmFadeOut 0.5s ease forwards' : undefined }}>
          <div className="flex flex-col items-center justify-center" style={{ gap: '26px' }}>
            {/* Logo Pickbarr arriba 320/260 - fade 0->100 en 1s - PNG transparente profesional */}
            <div className="relative w-[260px] md:w-[320px]" style={{ opacity: 0, animation: 'bothFadeIn 1s ease forwards' }}>
              <div className="w-full flex items-center justify-center" style={{ animation: 'bothFadeIn 1s ease forwards' }}>
                <img src={logoImg} alt="PICKBARR" className="w-full h-auto object-contain select-none" style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.4)) drop-shadow(0 2px 8px rgba(0,0,0,0.3))', background: 'transparent' }} />
              </div>
            </div>

            {/* Barra de carga en medio 280x4 + porcentaje */}
            <div className="flex flex-col items-center gap-2.5" style={{ opacity: 0, animation: 'bothFadeIn 1s ease forwards' }}>
              <span className="text-[12px] font-bold tracking-[0.2em] text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>{loadProgress}%</span>
              <div className="relative rounded-full overflow-hidden" style={{ width: '280px', height: '4px', background: '#222' }}>
                <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${loadProgress}%`, background: 'linear-gradient(90deg, #2EB3E8 0%, #4DD0E1 100%)', boxShadow: '0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.6)', transition: 'width 0.08s linear' }} />
                <div className="absolute inset-0 rounded-full opacity-60" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)', backgroundSize: '200% 100%', animation: 'progressShine 1.2s linear infinite', mixBlendMode: 'overlay' as any }} />
                <div className="absolute -inset-2 -z-10 blur-[12px] opacity-30 pointer-events-none" style={{ background: 'linear-gradient(90deg, #2EB3E8, #4DD0E1)', filter: 'blur(10px)' }} />
              </div>
            </div>

            {/* Logo JM debajo 1/3 tamaño - MISMO TIEMPO MISMA ANIMACIÓN 0-100% 1s */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative flex items-center justify-center w-[86px] md:w-[106px]" style={{ opacity: 0, animation: 'bothFadeIn 1s ease forwards' }}>
                <img src={jmLogoImg} alt="JM Design" className="w-full h-auto object-contain rounded-[12px] select-none" style={{ opacity: 0.92 }} />
              </div>
              <span className="uppercase text-[10px] tracking-[0.3em] font-bold" style={{ color: '#888', opacity: 0, animation: 'bothFadeIn 1s ease forwards', fontFamily: 'Inter, sans-serif' }}>JM Design</span>
            </div>
          </div>
        </div>
      )}

      {/* TOAST JPG */}
      {toast && (
        <div className="fixed bottom-[88px] left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-full bg-black border text-white text-[12px] font-bold tracking-wide flex items-center gap-2 shadow-[0_12px_40px_rgba(0,0,0,0.6)]" style={{ borderColor:'#2EB3E8', boxShadow:'0 0 12px #2EB3E8, 0 0 24px rgba(46,179,232,0.4)' }}>
          <span className="w-2 h-2 rounded-full bg-[#2EB3E8] animate-pulse" />
          {toast}
        </div>
      )}

      {/* BG effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#080808]" />
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[60%] bg-[radial-gradient(circle_at_center,rgba(255,74,122,0.15),transparent_60%)]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[60%] bg-[radial-gradient(circle_at_center,rgba(77,208,225,0.12),transparent_60%)]" />
        <div className="absolute top-[30%] left-[40%] w-[40%] h-[40%] bg-[radial-gradient(circle_at_center,rgba(255,217,61,0.08),transparent_60%)]" />
      </div>

      {/* HEADER - LOGO PRINCIPAL CENTRADO PNG TRANSPARENTE - UN SOLO LOGO */}
      <header className="relative z-20 flex flex-col items-center justify-center px-4 md:px-8 pt-8 md:pt-10 pb-6">
        <div className="flex flex-col items-center">
          <img
            src={logoImg}
            alt="PICKBARR"
            className="select-none object-contain w-[160px] md:w-[200px] h-auto"
            style={{
              background: 'transparent',
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.35)) drop-shadow(0 2px 6px rgba(0,0,0,0.25))',
            }}
          />
          <p className="text-[11px] md:text-[12px] tracking-[0.42em] text-white/60 font-bold uppercase mt-3">DRINKS FACTORY</p>
          <div className="flex gap-1.5 mt-3">
            <span className="h-[2px] w-7 rounded-full bg-[#FF4A7A] opacity-80" />
            <span className="h-[2px] w-7 rounded-full bg-[#4CAF50] opacity-80" />
            <span className="h-[2px] w-7 rounded-full bg-[#4DD0E1] opacity-80" />
            <span className="h-[2px] w-7 rounded-full bg-[#FFD93D] opacity-80" />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <div className="glass rounded-full px-4 py-2 border border-white/10 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse"/>
            <span className="text-[11px] font-bold tracking-widest text-white/70">ABIERTO HOY · 2PM - 2AM</span>
          </div>
          <div className="glass rounded-full px-4 py-2 border border-white/10">
            <span className="text-[12px] font-black">TODO $120</span>
            <span className="text-[11px] text-white/50 mx-2">|</span>
            <span className="text-[12px] font-black text-[#AB47BC]">WHISKY $150</span>
          </div>
        </div>
      </header>

      {/* NAV TABS + SEARCH */}
      <div className="relative z-20 px-4 md:px-8 sticky top-0 backdrop-blur-xl bg-[#080808]/70 border-y border-white/5 py-3">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1 lg:pb-0">
            <button onClick={()=>{setActiveTab('todos'); setSearch(''); setExpanded({ clamatos:true, chamoy:true, tequila:true, vodka:true, ron:true, gin:true, mojitos:true, micheladas:true, whisky:true }); setToast(`Mostrando ${drinks.length} bebidas • Carta completa`);}} className={`whitespace-nowrap px-4 py-2.5 rounded-full text-[13px] font-bold border transition-all ${activeTab==='todos' ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]' : 'glass border-white/10 text-white/70 hover:text-white hover:border-white/20'}`}>Todos • {drinks.length}</button>
            {categories.map(cat => {
              const isActive = activeTab===cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={()=>{setActiveTab(cat.id); setExpanded(prev=>({ ...prev, [cat.id]: true }))}}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-full text-[13px] font-bold border transition-all flex items-center gap-2 ${isActive ? 'text-black shadow-[0_0_20px_var(--glow)]' : 'glass text-white/70 hover:text-white'}`}
                  style={{ 
                    background: isActive ? cat.color : undefined,
                    borderColor: isActive ? cat.color : 'rgba(255,255,255,0.1)',
                    ['--glow' as any]: cat.glow,
                    boxShadow: isActive ? `0 0 28px ${cat.glow}` : undefined
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: isActive ? 'black' : cat.color }} />
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2 lg:ml-auto">
            <div className="relative flex-1 lg:w-[320px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                value={search}
                onChange={e=>setSearch(e.target.value)}
                placeholder="Busca por bebida o ingrediente..."
                className="w-full bg-white/[0.06] border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-[13px] outline-none focus:border-white/20 focus:bg-white/[0.08] placeholder:text-white/30 transition-all"
              />
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-[11px] text-white/40">
              <Sparkles className="w-3.5 h-3.5"/>
              <span>{filtered.length} bebidas</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 md:gap-8">
        {/* LEFT - LIST */}
        <div className="space-y-6">
          {Object.keys(grouped).length===0 ? (
            <div className="glass rounded-[24px] border border-white/10 p-12 text-center">
              <Droplets className="w-10 h-10 mx-auto text-white/20 mb-4"/>
              <p className="font-bold">No encontramos esa bebida</p>
              <p className="text-sm text-white/50 mt-1">Prueba con "mango", "clamato", "azulito"</p>
            </div>
          ) : (
            categories
              .filter(cat => activeTab==='todos' ? grouped[cat.id] : cat.id===activeTab)
              .map(cat => {
                const list = grouped[cat.id] || [];
                if (list.length===0) return null;
                const isExpanded = expanded[cat.id];
                return (
                  <div key={cat.id} className="space-y-3">
                    {/* Category header */}
                    <button
                      onClick={()=>setExpanded(prev=>({ ...prev, [cat.id]: !prev[cat.id] }))}
                      className="w-full group flex items-center justify-between glass rounded-[16px] border px-4 py-3 text-left transition-all hover:bg-white/[0.08]"
                      style={{ borderColor: `${cat.color}40`, boxShadow: `0 0 0 1px ${cat.color}10 inset` }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border" style={{ background:`${cat.color}15`, borderColor:`${cat.color}40` }}>
                          <img src={cat.image} alt={cat.label} className="w-[140%] h-[140%] object-cover" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="poppins font-extrabold text-[16px] tracking-tight">{cat.label}</h2>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background:`${cat.color}20`, color:cat.color, border:`1px solid ${cat.color}30` }}>{list.length}</span>
                          </div>
                          <p className="text-[11px] text-white/50 -mt-0.5">{cat.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="hidden md:block h-[2px] w-12 rounded-full" style={{ background: cat.color, opacity:0.6 }} />
                        <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${isExpanded?'rotate-180':''}`} />
                      </div>
                    </button>

                   {/* Cards */}
                   {isExpanded && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                       {list.map(drink => {
                         const catMeta = categories.find(c=>c.id===drink.cat)!;
                         const isHover = hoverDrink?.id===drink.id;
                          const qty = getQty(drink.id);
                          const isAdded = qty>0;
                          const price = getPrice(drink.cat);
                          return (
                            <div
                              key={drink.id}
                              onMouseEnter={()=>setHoverDrink(drink)}
                              onMouseLeave={()=>setHoverDrink(null)}
                              className="group relative glass rounded-[20px] border p-4 md:p-[18px] transition-all duration-300"
                              style={{
                                borderColor: isHover ? catMeta.color : `${catMeta.color}30`,
                                boxShadow: isHover ? `0 18px 50px ${catMeta.glow}, 0 0 0 1px ${catMeta.color}40 inset` : `0 8px 24px rgba(0,0,0,0.5), 0 0 0 1px ${catMeta.color}15 inset`,
                                transform: isHover ? 'translateY(-4px) perspective(800px) rotateX(2deg)' : 'translateY(0) perspective(800px) rotateX(0)',
                                transformStyle: 'preserve-3d'
                              }}
                            >
                              {/* top */}
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="poppins font-extrabold text-[14px] md:text-[15px] leading-tight tracking-tight uppercase">{drink.name}</h3>
                                <div className="flex flex-col items-end gap-1 shrink-0">
                                  <span className="px-2.5 py-1 rounded-full text-[11px] font-black tracking-widest border" style={{ background: catMeta.id==='whisky'?'#AB47BC':'white', color: catMeta.id==='whisky'?'white':'black', borderColor: catMeta.id==='whisky'?'#AB47BC':'white', boxShadow: `0 0 12px ${catMeta.glow}` }}>
                                    ${price}
                                  </span>
                                  {drink.tag && <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border" style={{ background:`${catMeta.color}20`, color:catMeta.color, borderColor:`${catMeta.color}40` }}>{drink.tag}</span>}
                                </div>
                              </div>

                              <p className="mt-2.5 text-[12.5px] leading-[1.5] text-white/60 group-hover:text-white/80 transition-colors">
                                {drink.ingredients}
                              </p>

                              {/* color line */}
                              <div className="mt-3 h-[2px] w-full rounded-full overflow-hidden bg-white/10">
                                <div className="h-full w-0 group-hover:w-full transition-all duration-700 ease-out" style={{ background: catMeta.color }} />
                              </div>

                              {/* Add to cart */}
                              <div className="mt-3.5 flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: catMeta.color }} />
                                  <span className="text-[10px] font-bold tracking-widest text-white/40">{catMeta.label.toUpperCase()}</span>
                                </div>
                                {isAdded ? (
                                  <div className="flex items-center gap-1 rounded-full p-1 border" style={{ background: `${catMeta.color}18`, borderColor: `${catMeta.color}40`, animation: addedAnim===drink.id ? 'pop 0.4s ease' : undefined }}>
                                    <button onClick={()=>decQty(drink.id)} className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform">
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="min-w-[28px] text-center text-[13px] font-black" style={{ color: catMeta.color }}>{qty}</span>
                                    <button onClick={()=>incQty(drink.id)} className="w-7 h-7 rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform" style={{ background: catMeta.color }}>
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={()=>addToCart(drink)}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-black tracking-wide transition-all hover:scale-[1.03] active:scale-[0.97] border"
                                    style={{ background: catMeta.color, color: catMeta.id==='tequila' ? 'black' : catMeta.id==='vodka' ? 'black' : 'white', borderColor: catMeta.color, boxShadow:`0 8px 20px ${catMeta.glow}`, animation: addedAnim===drink.id ? 'pop 0.4s ease' : undefined }}
                                  >
                                    <span className="text-[14px] leading-none">🍹</span>
                                    Agregar +
                                  </button>
                                )}
                              </div>

                              {/* 3d shine */}
                              <div className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background:`linear-gradient(110deg, transparent 0%, ${catMeta.color}08 40%, transparent 70%)`, backgroundSize:'200% 100%', animation:'shimmer 1.2s ease' }} />
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
          )}
        </div>

        {/* RIGHT - HERO STICKY */}
        <div className="lg:sticky lg:top-[96px] h-fit space-y-4">
          <div
            ref={heroRef}
            className="relative rounded-[28px] overflow-hidden border border-white/10 glass p-2 md:p-3"
            style={{ boxShadow:`0 20px 80px rgba(0,0,0,0.6), 0 0 0 1px ${currentColor}20 inset, 0 0 40px ${currentColor}15` }}
          >
            {/* parallax image - TODOS LOS VASOS CON LOGO GRABADO 40-50% */}
            {/* parallax image - bebidas originales sin logo en vaso */}
            <div className="relative rounded-[20px] overflow-hidden aspect-[4/5] md:aspect-[4/4.6] bg-black">
              <div className="absolute inset-0 z-10" style={{ background:`radial-gradient(600px circle at 50% 0%, ${currentColor}18, transparent 60%), linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)` }} />
              <img
                src={currentImage}
                alt="Drink preview"
                className="absolute inset-0 w-full h-full object-cover smooth-parallax"
                style={{ transform:`translate3d(${mousePos.x}px, ${mousePos.y}px, 0) scale(1.1)`, filter:`saturate(1.1) contrast(1.05)`, transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' }}
              />
              {/* floating glass info */}
              <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 z-20">
                <div className="glass rounded-[16px] border border-white/10 p-3.5 md:p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: currentColor }} />
                    <span className="text-[10px] font-black tracking-[0.2em] text-white/60 uppercase">
                      {hoverDrink ? categories.find(c=>c.id===hoverDrink.cat)?.label : activeCategory?.label || 'Carta Completa'}
                    </span>
                  </div>
                  <h3 className="poppins font-black text-[18px] leading-tight">
                    {hoverDrink ? hoverDrink.name : activeCategory ? activeCategory.label : 'DRINKS FACTORY'}
                  </h3>
                  <p className="text-[12px] text-white/60 mt-1 leading-snug line-clamp-2">
                    {hoverDrink ? hoverDrink.ingredients.slice(0,110)+'…' : activeCategory?.description || 'Explora 36 bebidas artesanales con efecto 3D, glassmorphism y sabores 100% factory.'}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <div className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: hoverDrink ? '92%' : '68%', background: currentColor }} />
                    </div>
                    <span className="text-[10px] font-bold text-white/40">{hoverDrink ? 'HOVER ACTIVO' : 'PARALLAX 3D'}</span>
                  </div>
                </div>
              </div>

              {/* top badges */}
              <div className="absolute top-4 left-4 right-4 z-20 flex justify-between">
                <div className="glass rounded-full px-3 py-1.5 border border-white/10 flex items-center gap-2">
                  <Flame className="w-3 h-3" style={{ color: currentColor }} />
                  <span className="text-[10px] font-black tracking-widest">FACTORY MODE</span>
                </div>
                <div className="glass rounded-full px-3 py-1.5 border border-white/10">
                  <span className="text-[11px] font-black">{hoverDrink ? (hoverDrink.cat==='whisky'?'$150':'$120') : '$120'}</span>
                </div>
              </div>
            </div>

            {/* thumbs - bebidas originales sin logo */}
            <div className="mt-3 grid grid-cols-4 gap-2">
              {categories.slice(0,4).map(cat => (
                <button key={cat.id} onClick={()=>setActiveTab(cat.id)} className={`relative rounded-[12px] overflow-hidden aspect-square border transition-all smooth-parallax ${activeTab===cat.id?'scale-[0.96] border-white/30':'border-white/10 opacity-70 hover:opacity-100'}`} style={{ transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)' }}>
                  <img src={cat.image} alt={cat.label} className="w-full h-full object-cover smooth-parallax" style={{ transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' }} />
                  <div className="absolute inset-0" style={{ background:`linear-gradient(to top, ${cat.color}75, transparent 65%)` }} />
                  <span className="absolute bottom-1 left-1 right-1 text-[8px] font-black tracking-widest text-white text-center z-10">{cat.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* extra info card - CENTRADO + LOGO en vez de DRINKS FACTORY texto - per request */}
          <div className="glass rounded-[20px] border border-white/10 p-6 md:p-8 flex flex-col items-center justify-center text-center">
            <img
              src={logoImg}
              alt="PICKBARR"
              className="w-[180px] md:w-[200px] h-auto object-contain select-none"
              style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.35)) drop-shadow(0 1px 4px rgba(0,0,0,0.25))' }}
            />
            <p className="mt-4 text-[12px] md:text-[13px] text-white/60 leading-[1.7] text-center max-w-[600px] mx-auto">
              Todos nuestros preparados son con pulpa natural, limón fresco y hielo frappe. Escarchados artesanales con chamoy, tajín y miguelito.
            </p>
            <div className="mt-5 flex gap-1.5 justify-center items-center">
              <span className="h-[2px] w-6 rounded-full bg-[#FF4A7A]" />
              <span className="h-[2px] w-6 rounded-full bg-[#4CAF50]" />
              <span className="h-[2px] w-6 rounded-full bg-[#4DD0E1]" />
              <span className="h-[2px] w-6 rounded-full bg-[#FFD93D]" />
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER - DISEÑO ANTERIOR + JM ÚNICO */}
      <footer className="relative z-10 mt-8 border-t border-white/5">
        <div className="h-[3px] w-full flex">
          <div className="flex-1 bg-[#FF4A7A] shadow-[0_0_12px_#FF4A7A]" />
          <div className="flex-1 bg-[#4CAF50] shadow-[0_0_12px_#4CAF50]" />
          <div className="flex-1 bg-[#4DD0E1] shadow-[0_0_12px_#4DD0E1]" />
          <div className="flex-1 bg-[#FFD93D] shadow-[0_0_12px_#FFD93D]" />
          <div className="flex-1 bg-[#FF1493] shadow-[0_0_12px_#FF1493]" />
        </div>
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10 flex flex-col md:flex-row items-center gap-8 justify-between">
          {/* FOOTER LOGO ÚNICO - 280-320px ancho centrado sobre DRINKS FACTORY - reemplaza los 2 logos marcados con X */}
          <div className="flex flex-col items-center justify-center text-center">
            <img
              src={logoImg}
              alt="PICKBARR"
              className="w-[280px] md:w-[320px] h-auto object-contain select-none"
              style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.4)) drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}
            />
            <p className="text-[11px] md:text-[12px] tracking-[0.42em] text-white/60 font-bold uppercase mt-3 text-center">DRINKS FACTORY</p>
            <div className="flex gap-1.5 mt-3 justify-center">
              <span className="h-[2px] w-7 rounded-full bg-[#FF4A7A] opacity-80" />
              <span className="h-[2px] w-7 rounded-full bg-[#4CAF50] opacity-80" />
              <span className="h-[2px] w-7 rounded-full bg-[#4DD0E1] opacity-80" />
              <span className="h-[2px] w-7 rounded-full bg-[#FFD93D] opacity-80" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass rounded-full px-5 py-2.5 border border-white/10 flex items-center gap-3">
              <span className="text-[13px] font-black">$120</span>
              <span className="w-px h-4 bg-white/10" />
              <span className="text-[12px] text-white/60">TODAS LAS BEBIDAS</span>
            </div>
            <div className="glass rounded-full px-5 py-2.5 border border-[#AB47BC]/30 bg-[#AB47BC]/10">
              <span className="text-[13px] font-black text-[#D88FE6]">$150 WHISKY</span>
            </div>
          </div>
        </div>
        <div className="px-4 md:px-8 pb-8 text-center">
          <p className="text-[10px] tracking-[0.2em] text-white/20">HECHO PARA TOMAR FRÍO • NO SE VENDE ALCOHOL A MENORES • DRINKS FACTORY</p>
        </div>
        {/* JM DESIGN Sello - ÚNICO */}
        <div className="w-full bg-black border-t border-white/5">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-10 flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src={jmLogoImg}
                alt="JM Design"
                className="w-[120px] h-auto object-contain rounded-[8px]"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-[11px] tracking-[0.22em] font-bold text-white/50 uppercase">
              <span>Design by JM • Powered by Pickbarr</span>
            </div>
            <div className="mt-3 flex gap-1.5 justify-center">
              <span className="h-[1px] w-8 rounded-full bg-white/15" />
              <span className="h-[1px] w-8 rounded-full bg-white/15" />
              <span className="h-[1px] w-8 rounded-full bg-white/15" />
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING CART BUTTON - CARITA FELIZ NEON */}
      <button
        onClick={()=>setIsCartOpen(true)}
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-3 pl-4 pr-2 py-2.5 rounded-full border backdrop-blur-xl transition-all duration-300 ${totalItems>0 ? 'scale-100 opacity-100' : 'scale-90 opacity-80'}`}
        style={{
          background: totalItems>0 ? 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' : 'rgba(255,255,255,0.08)',
          borderColor: totalItems>0 ? '#25D366' : 'rgba(255,255,255,0.15)',
          boxShadow: totalItems>0 ? '0 12px 40px rgba(37,211,102,0.35), 0 0 0 1px rgba(37,211,102,0.3) inset' : '0 8px 30px rgba(0,0,0,0.5)'
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <NeonHappyIcon size={28} glowColor="#FFD93D" />
            {totalItems>0 && <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-black text-white text-[10px] font-black flex items-center justify-center border border-white/20">{totalItems}</span>}
          </div>
          <div className="hidden sm:block text-left leading-none">
            <p className="text-[11px] font-black tracking-widest text-white/90">{totalItems===0 ? 'CARRITO VACÍO' : `${totalItems} BEBIDAS`}</p>
            <p className="text-[13px] font-black text-white">${totalPrice}</p>
          </div>
          <div className="sm:hidden text-[13px] font-black text-white">${totalPrice}</div>
        </div>
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-black/10">
          <NeonHappyIcon size={20} glowColor="#4DD0E1" />
        </div>
      </button>

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[6px]" onClick={()=>setIsCartOpen(false)} />
          {/* panel */}
          <div className="relative w-full max-w-[420px] h-full bg-[#0F0F0F] border-l border-white/10 flex flex-col shadow-[-20px_0_80px_rgba(0,0,0,0.8)]">
            {/* header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black border flex items-center justify-center" style={{ borderColor:'#FFD93D', boxShadow:'0 0 10px #FFD93D, 0 0 18px rgba(255,217,61,0.5)' }}>
                  <NeonHappyIcon size={22} glowColor="#FFD93D" />
                </div>
                <div>
                  <h3 className="poppins font-black text-[16px] leading-none">TU PEDIDO</h3>
                  <p className="text-[11px] text-white/50 mt-1 tracking-widest font-bold">{totalItems} {totalItems===1 ? 'BEBIDA' : 'BEBIDAS'} • ${totalPrice}</p>
                </div>
              </div>
              <button onClick={()=>setIsCartOpen(false)} className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
              {cart.length===0 ? (
                <div className="mt-12 text-center px-6">
                  <div className="w-20 h-20 mx-auto rounded-[20px] glass border border-white/10 flex items-center justify-center mb-4">
                    <NeonHappyIcon size={36} glowColor="#4DD0E1" />
                  </div>
                  <p className="poppins font-bold">Tu carrito está vacío</p>
                  <p className="text-[13px] text-white/50 mt-2 leading-snug">Agrega tus bebidas favoritas con el botón Agregar de cada card. Todas a $120 excepto Whisky $150</p>
                  <button onClick={()=>setIsCartOpen(false)} className="mt-6 px-6 py-2.5 rounded-full bg-white text-black text-[12px] font-black tracking-widest">EXPLORAR CARTA</button>
                </div>
              ) : (
                cart.map(ci => {
                  const catMeta = categories.find(c=>c.id===ci.drink.cat)!;
                  const price = getPrice(ci.drink.cat);
                  return (
                    <div key={ci.drink.id} className="glass rounded-[16px] border p-3 flex gap-3" style={{ borderColor:`${catMeta.color}30` }}>
                      <div className="w-12 h-12 rounded-[12px] overflow-hidden border shrink-0" style={{ borderColor:`${catMeta.color}40` }}>
                        <img src={catMeta.image} alt={catMeta.label} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="poppins font-extrabold text-[12px] uppercase leading-tight truncate">{ci.drink.name}</h4>
                          <button onClick={()=>removeItem(ci.drink.id)} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15">
                            <Trash2 className="w-3 h-3 text-white/60" />
                          </button>
                        </div>
                        <p className="text-[10px] text-white/40 mt-0.5">${price} c/u • {catMeta.label}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border p-0.5" style={{ borderColor:`${catMeta.color}30`, background:`${catMeta.color}10` }}>
                            <button onClick={()=>decQty(ci.drink.id)} className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                            <span className="w-6 text-center text-[12px] font-black">{ci.qty}</span>
                            <button onClick={()=>incQty(ci.drink.id)} className="w-7 h-7 rounded-full flex items-center justify-center text-white" style={{ background: catMeta.color }}><Plus className="w-3 h-3" /></button>
                          </div>
                          <span className="text-[13px] font-black" style={{ color: catMeta.color }}>${ci.qty*price}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* form */}
            {cart.length>0 && (
              <div className="p-4 border-t border-white/10 bg-[#0A0A0A] space-y-3">
                <div className="grid grid-cols-1 gap-2">
                  <input
                    value={mesaInput}
                    onChange={e=>setMesaInput(e.target.value)}
                    placeholder="Mesa / Nombre (opcional)"
                    className="w-full bg-white/[0.06] border border-white/10 rounded-full px-4 py-3 text-[13px] outline-none focus:border-white/20 placeholder:text-white/30"
                  />
                  <textarea
                    value={notasInput}
                    onChange={e=>setNotasInput(e.target.value)}
                    placeholder="Notas: sin hielo, extra chamoy, etc."
                    rows={2}
                    className="w-full bg-white/[0.06] border border-white/10 rounded-[16px] px-4 py-3 text-[13px] outline-none focus:border-white/20 placeholder:text-white/30 resize-none"
                  />
                </div>

                <div className="glass rounded-[14px] border border-white/10 p-3 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-widest text-white/50">TOTAL</span>
                  <span className="text-[20px] font-black">${totalPrice}</span>
                </div>

                {/* TICKET BUTTON - minúsculas negro borde neón */}
                <button
                  onClick={handleGenerateTicket}
                  className="w-full flex items-center justify-center py-3 rounded-full bg-black text-white font-medium text-[13px] tracking-wide border-[2px] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    borderColor: '#2EB3E8',
                    boxShadow: '0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.5), 0 0 28px rgba(46,179,232,0.2)',
                  }}
                >
                  generar ticket
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center py-4 rounded-full bg-black text-white font-black text-[14px] tracking-wide border-[2px] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    borderColor: '#2EB3E8',
                    boxShadow: '0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.6), 0 0 28px rgba(46,179,232,0.25)',
                    animation: 'neonBorderPulse 2.2s ease-in-out infinite'
                  }}
                  onMouseEnter={(e)=>{
                    e.currentTarget.style.boxShadow='0 0 12px #2EB3E8, 0 0 24px rgba(46,179,232,0.9), 0 0 40px rgba(46,179,232,0.6), 0 0 0 1px #2EB3E8 inset';
                  }}
                  onMouseLeave={(e)=>{
                    e.currentTarget.style.boxShadow='0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.6), 0 0 28px rgba(46,179,232,0.25)';
                  }}
                >
                  enviar pedido
                </button>
                <p className="text-[10px] text-center text-white/30 tracking-wide">Ticket #{ticketId} • Se abrirá WhatsApp al 844-297-7011</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TICKET MEMBRETADO MODAL */}
      {showTicket && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-[8px]" onClick={()=>setShowTicket(false)} />
          <div className="relative w-full max-w-[380px] max-h-[90vh] overflow-y-auto hide-scrollbar">
            {/* Ticket paper */}
            <div id="printable-ticket" className="bg-[#FEFEFE] text-black rounded-[20px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.2)]">
              {/* Top neon bar */}
              <div className="h-[4px] w-full flex">
                <div className="flex-1 bg-[#FF4A7A]" />
                <div className="flex-1 bg-[#4CAF50]" />
                <div className="flex-1 bg-[#4DD0E1]" />
                <div className="flex-1 bg-[#FFD93D]" />
                <div className="flex-1 bg-[#FF1493]" />
              </div>
              {/* Header membretado */}
              <div className="p-5 pb-4 bg-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/[0.08] to-transparent rounded-full blur-xl" />
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-14 h-14 rounded-[12px] bg-white/10 border border-white/15 flex items-center justify-center backdrop-blur overflow-hidden">
                    <PickbarrLogoBlue3D className="w-[92%] h-auto rounded-[6px]" />
                  </div>
                  <div className="flex flex-col">
                    <PickbarrLogoBlue3D className="h-[18px] w-auto rounded-[5px]" />
                    <p className="text-[9px] tracking-[0.28em] font-bold text-white/60 mt-1">DRINKS FACTORY</p>
                    <div className="flex gap-1 mt-1.5">
                      <span className="h-[2px] w-5 rounded-full bg-[#FF4A7A]" />
                      <span className="h-[2px] w-5 rounded-full bg-[#4CAF50]" />
                      <span className="h-[2px] w-5 rounded-full bg-[#4DD0E1]" />
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="w-8 h-8 rounded-full bg-[#111] border flex items-center justify-center" style={{ borderColor:'#FFD93D', boxShadow:'0 0 8px #FFD93D' }}>
                      <span style={{ filter:'drop-shadow(0 0 6px #FFD93D)' }}>😊</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-end relative z-10">
                  <div>
                    <p className="text-[10px] text-white/40 tracking-widest font-bold">TICKET OFICIAL</p>
                    <p className="text-[13px] font-black tracking-wide mt-0.5">{ticketId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/40 font-bold">{new Date().toLocaleDateString('es-MX')} • {new Date().toLocaleTimeString('es-MX', {hour:'2-digit', minute:'2-digit'})}</p>
                    <p className="text-[10px] text-white/60 mt-0.5">Folio: #{Math.floor(Math.random()*900000)}</p>
                  </div>
                </div>
              </div>

              {/* perforated edge */}
              <div className="h-[12px] w-full bg-[#FEFEFE] relative -mt-[1px]">
                <div className="absolute inset-x-0 top-1/2 h-px bg-[repeating-linear-gradient(90deg,black_0_8px,transparent_8px_16px)] opacity-15" />
              </div>

              {/* Client data */}
              <div className="px-5 py-4 bg-[#FEFEFE]">
                <div className="flex justify-between gap-4 text-[11px]">
                  <div>
                    <p className="text-black/40 font-bold tracking-widest text-[9px]">CLIENTE / MESA</p>
                    <p className="font-black text-[13px] mt-1 uppercase">{mesaInput.trim() || 'Consumo en barra'}</p>
                    <p className="text-black/60 text-[10px] mt-0.5">WhatsApp: 844-297-7011</p>
                  </div>
                  <div className="text-right">
                    <p className="text-black/40 font-bold tracking-widest text-[9px]">SUCURSAL</p>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <PickbarrLogoBlue3D className="h-[12px] w-auto rounded-[3px]" />
                      <span className="font-bold text-[11px]">FACTORY</span>
                    </div>
                    <p className="text-black/60 text-[10px]">Saltillo, Coah.</p>
                  </div>
                </div>

                <div className="mt-4 border border-black/10 rounded-[12px] overflow-hidden">
                  <div className="bg-black text-white px-3 py-2 flex justify-between text-[10px] font-black tracking-widest">
                    <span>CANT • BEBIDA</span>
                    <span>IMPORTE</span>
                  </div>
                  <div className="divide-y divide-black/10">
                    {cart.map(ci=>{
                      const price = getPrice(ci.drink.cat);
                      const catMeta = categories.find(c=>c.id===ci.drink.cat)!;
                      return (
                        <div key={ci.drink.id} className="px-3 py-2.5 flex justify-between items-start gap-2">
                          <div className="flex gap-2 min-w-0">
                            <span className="font-black text-[12px] mt-0.5" style={{ color: catMeta.color }}>{ci.qty}x</span>
                            <div className="min-w-0">
                              <p className="font-bold text-[11px] leading-tight uppercase truncate">{ci.drink.name}</p>
                              <p className="text-[9px] text-black/50 leading-tight mt-0.5 line-clamp-1">{ci.drink.ingredients.slice(0,42)}…</p>
                              <p className="text-[9px] font-bold mt-1 px-1.5 py-0.5 rounded-full inline-block" style={{ background:`${catMeta.color}15`, color:catMeta.color }}>{catMeta.label}</p>
                            </div>
                          </div>
                          <span className="font-black text-[12px] shrink-0">${ci.qty*price}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Totals */}
                <div className="mt-4 space-y-2 text-[11px]">
                  <div className="flex justify-between"><span className="text-black/60">Subtotal {totalItems} bebidas</span><span className="font-bold">${totalPrice}</span></div>
                  <div className="flex justify-between"><span className="text-black/60">Servicio Factory</span><span className="font-bold text-[#4CAF50]">INCLUIDO</span></div>
                  <div className="h-px bg-black/10 my-2" />
                  <div className="flex justify-between items-center bg-black text-white rounded-[12px] px-4 py-3">
                    <span className="font-black tracking-widest text-[11px]">TOTAL A PAGAR</span>
                    <span className="font-black text-[20px]">${totalPrice}.00</span>
                  </div>
                </div>

                {notasInput.trim() && (
                  <div className="mt-4 p-3 rounded-[12px] bg-[#FFF9C4] border border-[#FFD93D]/30">
                    <p className="text-[9px] font-black tracking-widest text-black/50">NOTAS ESPECIALES</p>
                    <p className="text-[11px] font-medium mt-1 leading-snug">{notasInput}</p>
                  </div>
                )}

                {/* QR / Thank you */}
                <div className="mt-5 text-center">
                  <div className="mx-auto w-20 h-20 rounded-[12px] bg-black flex items-center justify-center border-2 border-dashed border-black/20">
                    <span className="text-[28px]">🥂</span>
                  </div>
                  <p className="poppins font-black text-[12px] mt-3">¡GRACIAS POR TU VISITA!</p>
                  <p className="text-[10px] text-black/60 mt-1 leading-snug px-6">Presenta este ticket en barra. <br/> Todas nuestras bebidas con pulpa natural y limón fresco.</p>
                  <div className="mt-3 flex justify-center gap-1.5">
                    <span className="h-[2px] w-6 rounded-full bg-[#FF4A7A]" />
                    <span className="h-[2px] w-6 rounded-full bg-[#4CAF50]" />
                    <span className="h-[2px] w-6 rounded-full bg-[#4DD0E1]" />
                    <span className="h-[2px] w-6 rounded-full bg-[#FFD93D]" />
                  </div>
                  <p className="text-[8px] tracking-[0.2em] text-black/30 mt-3">DRINKS FACTORY • NO SE VENDE ALCOHOL A MENORES</p>
                  <div className="mt-1 flex items-center justify-center gap-1 text-[8px] text-black/30">
                    <span>Ticket #{ticketId} •</span>
                    <PickbarrLogoBlue3D className="h-[10px] w-auto rounded-[2px]" />
                    <span>.com</span>
                  </div>
                </div>
              </div>

            {/* bottom neon */}
              <div className="h-[4px] w-full flex">
                <div className="flex-1 bg-[#FF4A7A]" />
                <div className="flex-1 bg-[#4CAF50]" />
                <div className="flex-1 bg-[#4DD0E1]" />
                <div className="flex-1 bg-[#FFD93D]" />
                <div className="flex-1 bg-[#FF1493]" />
              </div>
            </div>

            {/* Preview JPG Ticket para WhatsApp Empresa */}
            {jpgPreviewUrl && (
              <div className="mt-4 rounded-[16px] overflow-hidden border border-white/15 bg-black/40 backdrop-blur p-2">
                <p className="text-[10px] font-bold tracking-widest text-white/60 px-2 py-1.5">VISTA PREVIA JPG PARA WHATSAPP EMPRESA 844-297-7011</p>
                <img src={jpgPreviewUrl} alt="Ticket JPG preview" className="w-full h-auto rounded-[10px] bg-white" />
              </div>
            )}

            {/* Actions under ticket - 3 botones */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={handleWhatsApp}
                disabled={isSharingJpg}
                className="py-3.5 rounded-full bg-black text-white font-medium text-[12px] tracking-wide border-[2px] flex items-center justify-center transition-all hover:scale-[1.02] disabled:opacity-50"
                style={{
                  borderColor: '#2EB3E8',
                  boxShadow: '0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.5)',
                  animation: 'neonBorderPulse 2.2s ease-in-out infinite'
                }}
              >
                {isSharingJpg ? 'generando jpg...' : 'compartir ticket en whatsapp'}
              </button>
              <button
                onClick={handleExportPdf}
                className="py-3.5 rounded-full bg-black text-white font-medium text-[12px] tracking-wide border-[2px] flex items-center justify-center transition-all hover:scale-[1.02]"
                style={{
                  borderColor: '#4CAF50',
                  boxShadow: '0 0 8px #4CAF50, 0 0 16px rgba(76,175,80,0.5)',
                  animation: 'neonBorderPulseGreen 2.2s ease-in-out infinite'
                }}
              >
                exportar en pdf
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                onClick={handleWhatsApp}
                disabled={isSharingJpg}
                className="py-3 rounded-full bg-black text-white font-medium text-[11px] tracking-wide border-[2px] flex items-center justify-center disabled:opacity-50"
                style={{ borderColor: '#2EB3E8', boxShadow: '0 0 8px #2EB3E8, 0 0 16px rgba(46,179,232,0.4)' }}
              >
                enviar pedido
              </button>
              <button onClick={()=>setShowTicket(false)} className="py-3 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bold tracking-widest backdrop-blur hover:bg-white/15 transition-colors">
                cerrar
              </button>
            </div>
            <div className="mt-3 w-full py-3 rounded-full bg-black text-white font-medium text-[12px] tracking-wide border-[2px] flex items-center justify-center text-center opacity-80" style={{ borderColor:'#2EB3E8', boxShadow:'0 0 12px #2EB3E8, 0 0 24px rgba(46,179,232,0.4)' }}>
              ticket jpg listo para whatsapp empresa 844-297-7011
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
