import React, { useState, useCallback, useRef, useEffect } from "react";

interface CartBlastEffectProps {
  children?: React.ReactNode;
  onEffectComplete?: () => void;
  trigger?: { triggerId: number; x: number; y: number } | null;
  onComplete?: () => void;
}

const BURST_COUNT = 10;
const GOLD_DUST_COUNT = 14;
const DIAMOND_COUNT = 4;
const STAR_COUNT = 4;
const TRAIL_COUNT = 5;
const COLORS = ["#D9C7A0", "#AC9666", "#B8892A", "#F0E6D2"];
const DIAMOND_COLORS = ["#D9C7A0", "#FAF7F2", "#AC9666"];

interface Particle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  duration: number;
  size: number;
}

interface GoldDust {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  duration: number;
}

interface DiamondSparkle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  duration: number;
  delay: number;
}

interface StarSparkle {
  id: number;
  x: number;
  y: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
}

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  duration: number;
}

interface CartRipple {
  x: number;
  y: number;
}

export default function CartBlastEffect({ children, onEffectComplete, trigger, onComplete }: CartBlastEffectProps) {
  const [burstParticles, setBurstParticles] = useState<Particle[]>([]);
  const [goldDust, setGoldDust] = useState<GoldDust[]>([]);
  const [diamonds, setDiamonds] = useState<DiamondSparkle[]>([]);
  const [stars, setStars] = useState<StarSparkle[]>([]);
  const [buttonPulse, setButtonPulse] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [trails, setTrails] = useState<TrailParticle[]>([]);
  const [ripple, setRipple] = useState<CartRipple | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const getCartPosition = useCallback(() => {
    const cartButton = document.querySelector('[data-cart-button]') as HTMLButtonElement | null;
    if (cartButton) {
      const rect = cartButton.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    const navCart = document.querySelector('.faqs-cart-icon, [class*="cart"]') as HTMLElement | null;
    if (navCart) {
      const rect = navCart.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    return null;
  }, []);

  const getDirectionToCart = useCallback((startX: number, startY: number) => {
    const cartPos = getCartPosition();
    if (!cartPos) return null;

    const dx = cartPos.x - startX;
    const dy = cartPos.y - startY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const extension = 60;
    const extendedX = dx + (dx / distance) * extension;
    const extendedY = dy + (dy / distance) * extension;

    return { tx: extendedX, ty: extendedY };
  }, [getCartPosition]);

  const triggerBlastDirect = useCallback((centerX: number, centerY: number) => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      if (onEffectComplete) onEffectComplete();
      if (onComplete) onComplete();
      return;
    }

    const now = Date.now();

    // Burst particles - circular spread
    const newBurst: Particle[] = [];
    for (let i = 0; i < BURST_COUNT; i++) {
      const angle = (i / BURST_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const distance = 50 + Math.random() * 40;
      newBurst.push({
        id: now + i,
        x: centerX + (Math.random() - 0.5) * 6,
        y: centerY + (Math.random() - 0.5) * 6,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        duration: 350 + Math.random() * 250,
        size: 5 + Math.random() * 4,
      });
    }
    setBurstParticles(prev => [...prev, ...newBurst]);

    // Gold dust - small motes scattered randomly
    const newDust: GoldDust[] = [];
    for (let i = 0; i < GOLD_DUST_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 30 + Math.random() * 60;
      newDust.push({
        id: now + 100 + i,
        x: centerX + (Math.random() - 0.5) * 10,
        y: centerY + (Math.random() - 0.5) * 10,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: ["#D9C7A0", "#F0E6D2", "#FAF7F2"][Math.floor(Math.random() * 3)],
        duration: 400 + Math.random() * 300,
      });
    }
    setGoldDust(prev => [...prev, ...newDust]);

    // Diamond sparkles
    const newDiamonds: DiamondSparkle[] = [];
    for (let i = 0; i < DIAMOND_COUNT; i++) {
      const angle = (i / DIAMOND_COUNT) * Math.PI * 2 + Math.PI / 4;
      const distance = 35 + Math.random() * 40;
      newDiamonds.push({
        id: now + 200 + i,
        x: centerX + (Math.random() - 0.5) * 8,
        y: centerY + (Math.random() - 0.5) * 8,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: DIAMOND_COLORS[i % DIAMOND_COLORS.length],
        duration: 500 + Math.random() * 200,
        delay: Math.random() * 60,
      });
    }
    setDiamonds(prev => [...prev, ...newDiamonds]);

    // Star sparkles
    const newStars: StarSparkle[] = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      const angle = (i / STAR_COUNT) * Math.PI * 2 + Math.PI / 6;
      const distance = 30 + Math.random() * 50;
      newStars.push({
        id: now + 300 + i,
        x: centerX + Math.cos(angle) * 5,
        y: centerY + Math.sin(angle) * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        duration: 300 + Math.random() * 200,
        delay: Math.random() * 120,
        size: 8 + Math.random() * 6,
      });
    }
    setStars(prev => [...prev, ...newStars]);

    // Button pulse
    setButtonPulse(true);

    // Delayed effects
    const timerId = window.setTimeout(() => {
      setCartPulse(true);

      // Ripple at cart position
      const cartPos = getCartPosition();
      let rip: CartRipple | null = null;
      if (cartPos) {
        rip = { x: cartPos.x, y: cartPos.y };
        setRipple(rip);
      }

      // Trail particles toward cart
      const direction = getDirectionToCart(centerX, centerY);
      const newTrails: TrailParticle[] = [];
      if (direction) {
        for (let i = 0; i < TRAIL_COUNT; i++) {
          newTrails.push({
            id: now + 400 + i,
            x: centerX + (Math.random() - 0.5) * 16,
            y: centerY + (Math.random() - 0.5) * 16,
            tx: direction.tx + (Math.random() - 0.5) * 24,
            ty: direction.ty + (Math.random() - 0.5) * 24,
            color: ["#D9C7A0", "#F0E6D2"][i % 2],
            duration: 400 + i * 60,
          });
        }
        setTrails(prev => [...prev, ...newTrails]);
      }

      window.setTimeout(() => {
        if (newTrails.length > 0) {
          setTrails(prev => prev.filter(t => !newTrails.some(nt => nt.id === t.id)));
        }
        setRipple(prev => (prev === rip ? null : prev));
        setCartPulse(false);
      }, 600);

    }, 180);

    // Dynamic cleanups
    const cleanupTimer = window.setTimeout(() => {
      setBurstParticles(prev => prev.filter(p => !newBurst.some(nb => nb.id === p.id)));
      setGoldDust(prev => prev.filter(p => !newDust.some(nd => nd.id === p.id)));
      setDiamonds(prev => prev.filter(p => !newDiamonds.some(nd => nd.id === p.id)));
      setStars(prev => prev.filter(p => !newStars.some(ns => ns.id === p.id)));
      setButtonPulse(false);
      if (onEffectComplete) onEffectComplete();
      if (onComplete) onComplete();
    }, 750);

  }, [getDirectionToCart, getCartPosition, onEffectComplete, onComplete]);

  // Listen to external triggers
  useEffect(() => {
    if (trigger) {
      triggerBlastDirect(trigger.x, trigger.y);
    }
  }, [trigger, triggerBlastDirect]);

  const child = children ? (React.Children.only(children) as React.ReactElement<any>) : null;

  const enhancedChild = child ? React.cloneElement(child, {
    ref: (node: HTMLButtonElement | null) => {
      buttonRef.current = node;
      const childRef = (child as any).ref;
      if (typeof childRef === "function") {
        childRef(node);
      } else if (childRef && "current" in childRef) {
        (childRef as any).current = node;
      }
    },
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (child.props.onClick) {
        child.props.onClick(e);
      }
      const rect = e.currentTarget.getBoundingClientRect();
      triggerBlastDirect(rect.left + rect.width / 2, rect.top + rect.height / 2);
    },
    className: `${child.props.className || ""} ${buttonPulse ? "cart-blast-button-active" : ""}`.trim(),
  }) : null;

  return (
    <>
      {enhancedChild}

      {/* Burst particles */}
      {burstParticles.map((p) => (
        <div
          key={`burst-${p.id}`}
          className="cart-blast-particle"
          style={{
            left: p.x,
            top: p.y,
            color: p.color,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            "--tx": `${p.tx}px`,
            "--ty": `${p.ty}px`,
            "--duration": `${p.duration}ms`,
          } as React.CSSProperties}
        />
      ))}

      {/* Gold dust */}
      {goldDust.map((d) => (
        <div
          key={`dust-${d.id}`}
          className="cart-blast-gold-dust"
          style={{
            left: d.x,
            top: d.y,
            color: d.color,
            backgroundColor: d.color,
            "--tx": `${d.tx}px`,
            "--ty": `${d.ty}px`,
            "--duration": `${d.duration}ms`,
          } as React.CSSProperties}
        />
      ))}

      {/* Diamond sparkles */}
      {diamonds.map((d) => (
        <div
          key={`diamond-${d.id}`}
          className="cart-blast-diamond"
          style={{
            left: d.x,
            top: d.y,
            "--diamond-color": d.color,
            backgroundColor: d.color,
            "--tx": `${d.tx}px`,
            "--ty": `${d.ty}px`,
            "--duration": `${d.duration}ms`,
            "--delay": `${d.delay}ms`,
          } as React.CSSProperties}
        />
      ))}

      {/* Star sparkles */}
      {stars.map((s) => (
        <span
          key={`star-${s.id}`}
          className="cart-blast-star"
          style={{
            left: s.x,
            top: s.y,
            "--star-color": s.color,
            "--star-size": `${s.size}px`,
            "--duration": `${s.duration}ms`,
            "--delay": `${s.delay}ms`,
          } as React.CSSProperties}
        />
      ))}

      {/* Trail particles */}
      {trails.map((t) => (
        <div
          key={`trail-${t.id}`}
          className="cart-blast-particle-trail"
          style={{
            left: t.x,
            top: t.y,
            "--tx": `${t.tx}px`,
            "--ty": `${t.ty}px`,
            "--trail-color": t.color,
            "--duration": `${t.duration}ms`,
          } as React.CSSProperties}
        />
      ))}

      {/* Cart ripple */}
      {ripple && (
        <div
          className="cart-blast-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
        />
      )}

      {/* Cart pulse via injected style */}
      {cartPulse && (
        <style>{`
          [data-cart-button],
          button[class*="cart"] svg {
            animation: cart-pulse-glow 500ms cubic-bezier(0.34, 1.56, 0.64, 1) !important;
          }
          #nav-cart-btn .shopping-bag-icon {
            animation: cart-pulse-glow 500ms cubic-bezier(0.34, 1.56, 0.64, 1) !important;
          }
        `}</style>
      )}
    </>
  );
}

export function useCartBlast() {
  const [blastKey, setBlastKey] = useState(0);

  const triggerBlast = useCallback(() => {
    setBlastKey(prev => prev + 1);
  }, []);

  return { blastKey, triggerBlast };
}
