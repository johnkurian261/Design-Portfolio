'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { Volume2, VolumeX, ArrowUp, RefreshCw } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

// Character sets for bead generation
const CODE_SYMBOLS = ['{ }', '< />', '[ ]', '( )', '=>', '//', '/*', '*/', '#', '&', '+', '=', 'λ', 'π', '∞', '∑', '∫', '√', '≈', '≠', '≤', '≥', '0', '1', '01', '10', '::', ';', '!', '?', '$', '@', '*'];
const TECH_TOKENS = ['AI', 'ML', 'DS', 'JS', 'TS', 'SQL', '<>', 'DEV', 'IOT', 'UI', 'UX', 'CSS', 'WEB', 'GIT'];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const JAPANESE_TOKENS = ['風', '鈴', '音', '響', '和', '静', '禅', '心', '光', '影', '月', '空', '道', '気', '夢', '波'];

// Hidden words to embed inside hanging strings
const HIDDEN_WORDS = ['CREATE', 'BUILD', 'AI', 'DATA', 'MODEL', 'VISION', 'DESIGN', 'FUTURE', 'KURIAN'];

// Japanese Hirajoshi / Insen pentatonic wind chime frequencies (Hz)
const CHIME_FREQUENCIES = [
  659.25, // E5
  783.99, // G5
  880.00, // A5
  987.77, // B5
  1046.50, // C6
  1318.51, // E6
  1567.98, // G6
  1760.00, // A6
  1975.53, // B6
  2093.00, // C7
  2637.02, // E7
];

interface Point {
  x: number;
  y: number;
}

// Single Hanging Bead on a Vertical String (Gentle & Restrained Physics)
class BeadNode {
  pos: Point;
  oldPos: Point;
  pinned: boolean;
  char: string;
  isAccent: boolean;
  isWordPart: boolean;
  isJapanese: boolean;
  restX: number;
  restY: number;

  constructor(
    x: number,
    y: number,
    pinned: boolean,
    char: string,
    isAccent = false,
    isWordPart = false,
    isJapanese = false
  ) {
    this.pos = { x, y };
    this.oldPos = { x, y };
    this.pinned = pinned;
    this.char = char;
    this.isAccent = isAccent;
    this.isWordPart = isWordPart;
    this.isJapanese = isJapanese;
    this.restX = x;
    this.restY = y;
  }

  integrate(gravity: number, damping: number, ambientX = 0) {
    if (this.pinned) return;

    const vx = (this.pos.x - this.oldPos.x) * damping;
    const vy = (this.pos.y - this.oldPos.y) * damping;

    this.oldPos.x = this.pos.x;
    this.oldPos.y = this.pos.y;

    this.pos.x += vx + ambientX;
    this.pos.y += vy + gravity;

    // Strict lateral excursion clamp: never sway too much (max ±22px from rest)
    const maxSway = 22;
    if (this.pos.x < this.restX - maxSway) {
      this.pos.x = this.restX - maxSway;
    } else if (this.pos.x > this.restX + maxSway) {
      this.pos.x = this.restX + maxSway;
    }
  }

  applyMouse(mx: number, my: number, mouseRadius: number, pushPower: number) {
    if (this.pinned) return 0;

    const dx = this.pos.x - mx;
    const dy = this.pos.y - my;
    const distSq = dx * dx + dy * dy;
    const radiusSq = mouseRadius * mouseRadius;

    if (distSq < radiusSq && distSq > 0.0001) {
      const dist = Math.sqrt(distSq);
      // Gentle, bounded displacement force
      const force = Math.min((1 - dist / mouseRadius) * pushPower, 3.5);
      const angle = Math.atan2(dy, dx);

      this.pos.x += Math.cos(angle) * force * 0.75;
      this.pos.y += Math.sin(angle) * force * 0.05; // keep vertical alignment straight

      return force;
    }
    return 0;
  }
}

// Single Vertical Hanging String of Beads
class LetterStrand {
  id: number;
  anchorX: number;
  anchorY: number;
  nodes: BeadNode[];
  segmentLength: number;
  ambientPhase: number;

  constructor(id: number, anchorX: number, anchorY: number, length: number, segmentLength = 20) {
    this.id = id;
    this.anchorX = anchorX;
    this.anchorY = anchorY;
    this.segmentLength = segmentLength;
    this.ambientPhase = id * 0.35 + Math.random() * 0.4;
    this.nodes = [];

    // Check for hidden word
    let wordToInsert: string[] | null = null;
    if (id % 4 === 1 && Math.random() > 0.25) {
      const word = HIDDEN_WORDS[Math.floor(Math.random() * HIDDEN_WORDS.length)];
      if (word.length <= length - 3) {
        wordToInsert = word.split('');
      }
    }
    const wordStartIndex = wordToInsert
      ? Math.floor(Math.random() * (length - wordToInsert.length - 2)) + 2
      : -1;

    for (let i = 0; i < length; i++) {
      const isPinned = i === 0;
      let char = '';
      let isAccent = false;
      let isWordPart = false;
      let isJapanese = false;

      if (wordToInsert && i >= wordStartIndex && i < wordStartIndex + wordToInsert.length) {
        char = wordToInsert[i - wordStartIndex];
        isWordPart = true;
        isAccent = Math.random() < 0.4;
      } else {
        const roll = Math.random();
        if (roll < 0.40) {
          char = CODE_SYMBOLS[Math.floor(Math.random() * CODE_SYMBOLS.length)];
        } else if (roll < 0.65) {
          char = LETTERS[Math.floor(Math.random() * LETTERS.length)];
        } else if (roll < 0.85) {
          char = TECH_TOKENS[Math.floor(Math.random() * TECH_TOKENS.length)];
        } else {
          char = JAPANESE_TOKENS[Math.floor(Math.random() * JAPANESE_TOKENS.length)];
          isJapanese = true;
          isAccent = Math.random() < 0.25;
        }

        if (!isAccent) {
          isAccent = char === '{' || char === '}' || char === '<' || char === '>' || char === 'λ' || char === '∞' || Math.random() < 0.04;
        }
      }

      const y = anchorY + i * segmentLength;
      this.nodes.push(new BeadNode(anchorX, y, isPinned, char, isAccent, isWordPart, isJapanese));
    }
  }

  update(gravity: number, damping: number, time: number, prefersReducedMotion: boolean) {
    if (prefersReducedMotion) {
      this.nodes.forEach((n) => {
        n.pos.x = n.restX;
        n.pos.y = n.restY;
      });
      return;
    }

    // Gentle zen breeze
    const ambientBreeze = Math.sin(time * 1.2 + this.ambientPhase) * 0.025;

    // 1. Verlet integrate with calm damping
    const len = this.nodes.length;
    for (let idx = 0; idx < len; idx++) {
      const n = this.nodes[idx];
      const depthFactor = idx / len;
      n.integrate(gravity, damping, ambientBreeze * depthFactor);
    }

    // 2. Strict String Distance Constraints (Vertical integrity)
    for (let iter = 0; iter < 3; iter++) {
      this.nodes[0].pos.x = this.anchorX;
      this.nodes[0].pos.y = this.anchorY;

      for (let i = 0; i < len - 1; i++) {
        const p1 = this.nodes[i];
        const p2 = this.nodes[i + 1];

        const dx = p2.pos.x - p1.pos.x;
        const dy = p2.pos.y - p1.pos.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
        const diff = (this.segmentLength - dist) / dist;

        const offsetX = dx * diff * 0.5;
        const offsetY = dy * diff * 0.5;

        if (!p1.pinned) {
          p1.pos.x -= offsetX;
          p1.pos.y -= offsetY;
        }
        if (!p2.pinned) {
          p2.pos.x += offsetX;
          p2.pos.y += offsetY;
        }
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, defaultFont: string, jpFont: string, prefersReducedMotion: boolean) {
    const len = this.nodes.length;
    if (len === 0) return;

    // 1. Draw thread line
    ctx.beginPath();
    ctx.moveTo(this.nodes[0].pos.x, this.nodes[0].pos.y);
    for (let i = 1; i < len; i++) {
      ctx.lineTo(this.nodes[i].pos.x, this.nodes[i].pos.y);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Draw character beads
    for (let i = 0; i < len; i++) {
      const node = this.nodes[i];
      if (!node.char || node.char === ' ') continue;

      let angle = 0;
      if (!prefersReducedMotion) {
        if (i < len - 1) {
          const next = this.nodes[i + 1];
          angle = Math.atan2(next.pos.y - node.pos.y, next.pos.x - node.pos.x) - Math.PI / 2;
        } else if (i > 0) {
          const prev = this.nodes[i - 1];
          angle = Math.atan2(node.pos.y - prev.pos.y, node.pos.x - prev.pos.x) - Math.PI / 2;
        }
        // Clamp rotation angle to subtle range (max ±12 degrees)
        angle = Math.max(-0.21, Math.min(0.21, angle));
      }

      if (node.isJapanese) {
        ctx.font = jpFont;
      } else {
        ctx.font = defaultFont;
      }

      if (node.isAccent) {
        ctx.fillStyle = '#FF2E2E';
      } else if (node.isWordPart || node.isJapanese) {
        ctx.fillStyle = '#FFFFFF';
      } else {
        ctx.fillStyle = 'rgba(235, 235, 235, 0.85)';
      }

      if (Math.abs(angle) > 0.035) {
        ctx.save();
        ctx.translate(node.pos.x, node.pos.y);
        ctx.rotate(angle);
        ctx.fillText(node.char, 0, 0);
        ctx.restore();
      } else {
        ctx.fillText(node.char, node.pos.x, node.pos.y);
      }
    }
  }
}

export function InteractiveChimeCurtain() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roofCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isInView = useInView(containerRef, { amount: 0.10 });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Web Audio Context reference
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastSoundTimeRef = useRef<number>(0);

  // Strands collection
  const strandsRef = useRef<LetterStrand[]>([]);
  const roofMetricsRef = useRef({ centerX: 0, startY: 0, width: 0, eavesY: 0 });

  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    px: -9999,
    py: -9999,
    isDown: false,
    speed: 0,
    active: false,
  });

  // Initialize Web Audio Synthesizer
  const initAudio = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, []);

  // Play delicate Japanese glass wind chime sound
  const playChime = useCallback((pitchRatio: number = 0.5, panX: number = 0) => {
    if (!soundEnabled || prefersReducedMotion) return;
    initAudio();

    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    if (now - lastSoundTimeRef.current < 0.060) return;
    lastSoundTimeRef.current = now;

    try {
      const baseIndex = Math.floor(pitchRatio * CHIME_FREQUENCIES.length);
      const safeIndex = Math.max(0, Math.min(CHIME_FREQUENCIES.length - 1, baseIndex));
      const freq = CHIME_FREQUENCIES[safeIndex] * (0.992 + Math.random() * 0.016);

      const osc = ctx.createOscillator();
      const overtoneOsc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      const duration = 0.55 + Math.random() * 0.35;
      const volume = 0.028 + Math.random() * 0.018; // soft and gentle

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtoneOsc.type = 'sine';
      overtoneOsc.frequency.setValueAtTime(freq * 2.756, now);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volume, now + 0.006);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gainNode);
      overtoneOsc.connect(gainNode);

      if (ctx.createStereoPanner) {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, panX)), now);
        gainNode.connect(panner);
        panner.connect(ctx.destination);
      } else {
        gainNode.connect(ctx.destination);
      }

      osc.start(now);
      overtoneOsc.start(now);
      osc.stop(now + duration + 0.04);
      overtoneOsc.stop(now + duration + 0.04);
    } catch {
      // Audio safety catch
    }
  }, [soundEnabled, prefersReducedMotion, initAudio]);

  // iOS Safari AudioContext Unlock on first user touch anywhere
  useEffect(() => {
    const unlockAudio = () => {
      initAudio();
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('pointerdown', unlockAudio);
    };

    window.addEventListener('touchstart', unlockAudio, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockAudio, { passive: true, once: true });

    return () => {
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('pointerdown', unlockAudio);
    };
  }, [initAudio]);

  // Reduced motion detection
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
  }, []);

  // Pre-render the Japanese Character Pagoda Roof to an Offscreen Canvas
  const renderRoofToOffscreenCanvas = useCallback((width: number, height: number, dpr: number) => {
    const isMobile = width < 768;
    const { centerX, startY, width: roofWidth, eavesY } = roofMetricsRef.current;
    if (roofWidth === 0) return;

    if (!roofCanvasRef.current) {
      roofCanvasRef.current = document.createElement('canvas');
    }
    const offCanvas = roofCanvasRef.current;
    offCanvas.width = width * dpr;
    offCanvas.height = height * dpr;

    const ctx = offCanvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 1. Top Ridge Finial (Torii Crest / 天頂)
    ctx.font = `700 ${isMobile ? 13 : 16}px 'Noto Sans JP', 'Hiragino Kaku Gothic Pro', monospace`;
    ctx.fillStyle = '#FF2E2E';
    ctx.fillText('⛩  天  頂  ⛩', centerX, startY);

    // 2. Ridge Beam (棟木)
    const ridgeChars = '━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━ ━';
    ctx.font = `600 ${isMobile ? 10 : 12}px monospace`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.40)';
    ctx.fillText(ridgeChars, centerX, startY + (isMobile ? 14 : 18));

    // 3. Curved Japanese Pagoda Eaves
    const numTiles = isMobile ? 18 : 34;
    const halfWidth = roofWidth / 2;

    for (let i = 0; i <= numTiles; i++) {
      const t = i / numTiles;
      const x = centerX - halfWidth + t * roofWidth;
      const distFromCenter = Math.abs(x - centerX) / halfWidth;

      const curve = Math.pow(distFromCenter, 2.0) * (isMobile ? -16 : -24);
      const tier1Y = startY + (isMobile ? 32 : 42) + distFromCenter * (isMobile ? 22 : 30) + curve * 0.5;
      const tier2Y = eavesY + curve;

      // Tier 1 Tiles
      ctx.font = `600 ${isMobile ? 10 : 12}px 'Noto Sans JP', monospace`;
      const tileChar1 = i === 0 ? 'ノ' : i === numTiles ? 'ヘ' : i % 2 === 0 ? '瓦' : '寺';
      ctx.fillStyle = 'rgba(200, 200, 200, 0.60)';
      ctx.fillText(tileChar1, x, tier1Y);

      // Tier 2 Eaves Beam
      const kanjiPool = ['風', '鈴', '音', '響', '和', '静', '禅', '心', '光', '影', '月', '空', '道', '気', '夢', '波', '木', '竹'];
      const kanjiChar = i === 0 ? '「' : i === numTiles ? '」' : kanjiPool[i % kanjiPool.length];
      
      const isRedAccent = i === Math.floor(numTiles / 2) || i === 0 || i === numTiles;
      ctx.fillStyle = isRedAccent ? '#FF2E2E' : 'rgba(240, 240, 240, 0.85)';
      ctx.font = `700 ${isMobile ? 11 : 13}px 'Noto Sans JP', 'Hiragino Kaku Gothic Pro', monospace`;
      ctx.fillText(kanjiChar, x, tier2Y);

      // Hanging Bell Hooks
      if (i > 0 && i < numTiles && i % 2 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.font = `600 ${isMobile ? 9 : 10}px monospace`;
        ctx.fillText('•', x, tier2Y + (isMobile ? 10 : 12));
      }
    }

    ctx.restore();
  }, []);

  // Build the Japanese Roof & Hanging Strands
  const buildInstallation = useCallback((width: number, height: number) => {
    const isMobile = width < 768;
    const roofWidth = Math.min(width * 0.90, isMobile ? 380 : 820);
    
    const roofTopY = isMobile ? 130 : 160;
    const eavesY = roofTopY + (isMobile ? 70 : 85);

    roofMetricsRef.current = {
      centerX: width / 2,
      startY: roofTopY,
      width: roofWidth,
      eavesY,
    };

    const strandSpacing = isMobile ? 18 : 22;
    const numStrands = Math.max(14, Math.floor(roofWidth / strandSpacing));
    const actualStartX = (width - (numStrands - 1) * strandSpacing) / 2;

    const segmentLength = isMobile ? 15 : 18;
    const maxAvailableHeight = height - eavesY - (isMobile ? 120 : 145);

    const strands: LetterStrand[] = [];

    for (let i = 0; i < numStrands; i++) {
      const anchorX = actualStartX + i * strandSpacing;

      // Curved eaves anchor Y
      const distFromCenter = Math.abs(anchorX - width / 2) / (roofWidth / 2);
      const eavesCurveOffset = Math.pow(distFromCenter, 1.8) * (isMobile ? -14 : -20);
      const anchorY = eavesY + eavesCurveOffset;

      const strandLenFactor = 0.52 + Math.random() * 0.32;
      const strandPixelLength = maxAvailableHeight * strandLenFactor;
      const numNodes = Math.max(7, Math.floor(strandPixelLength / segmentLength));

      strands.push(new LetterStrand(i, anchorX, anchorY, numNodes, segmentLength));
    }

    strandsRef.current = strands;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderRoofToOffscreenCanvas(width, height, dpr);
  }, [renderRoofToOffscreenCanvas]);

  // Handle Resize
  const resetInstallation = useCallback(() => {
    if (!canvasRef.current || !containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasRef.current.width = width * dpr;
    canvasRef.current.height = height * dpr;

    buildInstallation(width, height);
  }, [buildInstallation]);

  useEffect(() => {
    resetInstallation();
    window.addEventListener('resize', resetInstallation);
    return () => window.removeEventListener('resize', resetInstallation);
  }, [resetInstallation]);

  // Mouse & Touch Tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = x - mouseRef.current.px;
    const dy = y - mouseRef.current.py;
    const speed = Math.sqrt(dx * dx + dy * dy);

    mouseRef.current = {
      x,
      y,
      px: x,
      py: y,
      isDown: e.buttons === 1,
      speed: Math.min(speed, 35),
      active: true,
    };

    if (!hasInteracted) {
      setHasInteracted(true);
      initAudio();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    mouseRef.current.isDown = true;
    handleMouseMove(e);
  };

  const handleMouseUp = () => {
    mouseRef.current.isDown = false;
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    mouseRef.current.isDown = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || e.touches.length === 0) return;

    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    const dx = x - mouseRef.current.px;
    const dy = y - mouseRef.current.py;
    const speed = Math.sqrt(dx * dx + dy * dy);

    mouseRef.current = {
      x,
      y,
      px: x,
      py: y,
      isDown: true,
      speed: Math.min(speed, 30),
      active: true,
    };

    if (!hasInteracted) {
      setHasInteracted(true);
      initAudio();
    }
  };

  const handleTouchEnd = () => {
    mouseRef.current.active = false;
    mouseRef.current.isDown = false;
  };

  // 60-120 FPS High-Performance Canvas Render Loop with Subtle & Restrained Sway
  useEffect(() => {
    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      const canvas = canvasRef.current;
      if (!canvas || !isInView) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Dark Background (#050505)
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // 2. Soft Ambient Center Glow
      const ambientGlow = ctx.createRadialGradient(
        width / 2,
        height * 0.48,
        20,
        width / 2,
        height * 0.48,
        width * 0.55
      );
      ambientGlow.addColorStop(0, 'rgba(10, 132, 255, 0.035)');
      ambientGlow.addColorStop(0.6, 'rgba(0, 90, 255, 0.008)');
      ambientGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. Draw Pre-rendered Offscreen Roof Layer
      if (roofCanvasRef.current) {
        ctx.drawImage(roofCanvasRef.current, 0, 0, width, height);
      }

      const isMobile = width < 768;
      const fontSize = isMobile ? 10.5 : 12;
      const defaultFont = `600 ${fontSize}px 'JetBrains Mono', 'IBM Plex Mono', monospace`;
      const jpFont = `600 ${fontSize + 1}px 'Noto Sans JP', 'Hiragino Kaku Gothic Pro', monospace`;
      
      // Calibrated calm physics parameters
      const gravity = 0.32; // keeps strings hanging naturally taut
      const damping = 0.92; // smooth, graceful settling without wild bouncing

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const strands = strandsRef.current;
      const mouse = mouseRef.current;

      // 4. Update Physics & Subtle Mouse Interaction
      strands.forEach((strand) => {
        strand.update(gravity, damping, time, prefersReducedMotion);

        if (mouse.active && !prefersReducedMotion) {
          const mouseRadius = mouse.isDown ? 90 : 75;
          // Soft, gentle impulse power
          const pushPower = mouse.isDown ? 4.5 : 2.5 + mouse.speed * 0.06;

          let maxDisturbance = 0;
          let chimeX = 0;

          strand.nodes.forEach((node) => {
            const force = node.applyMouse(mouse.x, mouse.y, mouseRadius, pushPower);
            if (force > maxDisturbance) {
              maxDisturbance = force;
              chimeX = node.pos.x;
            }
          });

          // Play wind chime on subtle brush
          if (maxDisturbance > 0.8 && Math.random() < 0.20) {
            const pitchRatio = Math.max(0, Math.min(1, 1 - (mouse.y - strand.anchorY) / (height * 0.65)));
            const panX = (chimeX / width) * 2 - 1;
            playChime(pitchRatio, panX);
          }
        }

        // Draw strand
        strand.draw(ctx, defaultFont, jpFont, prefersReducedMotion);
      });

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, prefersReducedMotion, playChime]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={containerRef}
      className="relative w-full h-[100vh] min-h-[750px] max-h-[1100px] bg-[#050505] text-[#F5F5F5] overflow-hidden select-none flex flex-col justify-between z-30 font-mono transform-gpu"
    >
      {/* 1. Hanging Interactive Japanese Roof & Letter Strings Canvas */}
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0 transform-gpu"
      />

      {/* 2. Top Header Controls Overlay (Premium & Minimal) */}
      <div className="w-full flex items-center justify-between px-6 sm:px-12 pt-28 sm:pt-32 z-10 pointer-events-none">
        {/* Left: Section Moniker */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-widest text-[#777777] uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E2E]" />
          <span>FŪRIN & LETTER STRINGS</span>
        </motion.div>

        {/* Right: Audio Chimes Toggle & Reset */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={resetInstallation}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 text-[10px] sm:text-xs tracking-wider text-[#999999] hover:text-white transition-all cursor-pointer shadow-sm active:scale-95"
            title="Reset strings physics"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">RESET</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 text-[10px] sm:text-xs tracking-wider text-[#999999] hover:text-white transition-all cursor-pointer shadow-sm active:scale-95"
            aria-label={soundEnabled ? 'Disable wind chime sounds' : 'Enable wind chime sounds'}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3 h-3 text-[#FF2E2E]" />
                <span>CHIMES ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3 h-3 text-[#555555]" />
                <span>MUTED</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3. Bottom Colophon & Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="w-full max-w-7xl mx-auto px-6 sm:px-12 pb-[max(24px,env(safe-area-inset-bottom))] pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-[#777777] tracking-widest uppercase z-10"
      >
        {/* Left: Quick Jump Links */}
        <div className="flex items-center gap-4 sm:gap-6 text-[#999999]">
          <a href="#projects" className="hover:text-white transition-colors">
            [ PROJECTS ]
          </a>
          <a href="#gallery" className="hover:text-white transition-colors">
            [ SPECIMENS ]
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            [ CONTACT ]
          </a>
        </div>

        {/* Center: Direct Transmit */}
        <div>
          <a
            href={`mailto:${DESIGNER_DATA.email}`}
            className="hover:text-white transition-colors text-[#aaaaaa]"
          >
            {DESIGNER_DATA.email}
          </a>
        </div>

        {/* Right: Scroll to top & Copyright */}
        <div className="flex items-center gap-5">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#999999] hover:text-white transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3" />
          </button>
          <span className="text-[#555555]">© 2026 JOHN KURIAN</span>
        </div>
      </motion.div>
    </footer>
  );
}

export default InteractiveChimeCurtain;
