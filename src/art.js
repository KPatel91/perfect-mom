// Expressive, warm storybook-arcade SVG illustrations inspired by the film Her

/**
 * Renders Leo (7) or Maya (4) with expressive moods:
 * 'happy' | 'hungry' | 'picky' | 'hyper' | 'angel' | 'goblin' | 'blink' | 'nose' | 'away'
 */
export function kidSVG(who = 'leo', mood = 'happy', size = 96) {
  const isLeo = who === 'leo';
  const skin = isLeo ? '#F7C9A6' : '#F4BE9A';
  const hair = isLeo ? '#4A2E25' : '#6B3829';
  const shirt = isLeo ? '#5FA8D3' : '#E85D4A';
  const cheek = '#F78E8E';

  const hyperAura = mood === 'hyper'
    ? `
      <g stroke="#E85D4A" stroke-width="3" stroke-linecap="round">
        <path d="M12 24 L20 28 M88 22 L80 28 M14 54 L22 52 M86 54 L78 52" />
      </g>
      <text x="10" y="18" font-size="14">⚡</text>
      <text x="76" y="18" font-size="14">⚡</text>
    `
    : '';

  const angelHalo = mood === 'angel'
    ? `<ellipse cx="50" cy="10" rx="18" ry="5" fill="none" stroke="#FFD95A" stroke-width="3.5" />`
    : '';

  // Hair variations
  const hairMarkup = isLeo
    ? `<path d="M24 44 C22 22, 40 14, 52 17 C62 12, 78 22, 76 44 C70 32, 60 28, 50 30 C39 28, 30 34, 24 44 Z" fill="${hair}" stroke="#2C2125" stroke-width="2.6" stroke-linejoin="round"/>
       <path d="M46 18 L52 10 L56 19" fill="${hair}" stroke="#2C2125" stroke-width="2.4" stroke-linejoin="round"/>`
    : `<circle cx="20" cy="34" r="11" fill="${hair}" stroke="#2C2125" stroke-width="2.6"/>
       <circle cx="80" cy="34" r="11" fill="${hair}" stroke="#2C2125" stroke-width="2.6"/>
       <circle cx="25" cy="30" r="3.5" fill="#FFD95A" stroke="#2C2125" stroke-width="1.8"/>
       <circle cx="75" cy="30" r="3.5" fill="#FFD95A" stroke="#2C2125" stroke-width="1.8"/>
       <path d="M24 45 C24 21, 76 21, 76 45 C68 33, 32 33, 24 45 Z" fill="${hair}" stroke="#2C2125" stroke-width="2.6"/>`;

  // Eyes by mood
  let eyes = `
    <circle cx="39" cy="49" r="3.4" fill="#2C2125"/>
    <circle cx="61" cy="49" r="3.4" fill="#2C2125"/>
    <circle cx="40.2" cy="47.8" r="1.1" fill="#FFF"/>
    <circle cx="62.2" cy="47.8" r="1.1" fill="#FFF"/>
  `;

  if (mood === 'hyper') {
    eyes = `
      <circle cx="39" cy="49" r="7" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
      <circle cx="61" cy="49" r="7" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
      <circle cx="39" cy="49" r="2.6" fill="#E85D4A"/>
      <circle cx="61" cy="49" r="2.6" fill="#E85D4A"/>
      <path d="M31 40 L45 43 M69 40 L55 43" stroke="#2C2125" stroke-width="2.2" stroke-linecap="round"/>
    `;
  } else if (mood === 'blink') {
    eyes = `
      <path d="M33 49 Q39 53 45 49" fill="none" stroke="#2C2125" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M55 49 Q61 53 67 49" fill="none" stroke="#2C2125" stroke-width="2.8" stroke-linecap="round"/>
    `;
  } else if (mood === 'picky') {
    eyes = `
      <path d="M33 46 L44 50 L33 53" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M67 46 L56 50 L67 53" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  } else if (mood === 'goblin') {
    eyes = `
      <circle cx="39" cy="48" r="5.5" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
      <circle cx="61" cy="50" r="5.5" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
      <circle cx="41" cy="47" r="2.4" fill="#2C2125"/>
      <circle cx="59" cy="51" r="2.4" fill="#2C2125"/>
    `;
  } else if (mood === 'away') {
    eyes = `
      <circle cx="44" cy="49" r="3.2" fill="#2C2125"/>
      <circle cx="66" cy="49" r="3.2" fill="#2C2125"/>
    `;
  }

  // Mouth by mood
  let mouth = `<path d="M42 61 Q50 68 58 61" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round"/>`;
  if (mood === 'hungry') {
    mouth = `<ellipse cx="50" cy="63" rx="8" ry="6.5" fill="#C44130" stroke="#2C2125" stroke-width="2.4"/>
             <path d="M45 66 Q50 62 55 66" fill="#F87171"/>`;
  } else if (mood === 'picky') {
    mouth = `<path d="M41 64 Q45 59 50 64 Q55 59 59 64" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (mood === 'hyper') {
    mouth = `<path d="M38 60 Q50 75 62 60 Z" fill="#FFF" stroke="#2C2125" stroke-width="2.5" stroke-linejoin="round"/>
             <path d="M42 63 L58 63" stroke="#2C2125" stroke-width="1.8"/>`;
  } else if (mood === 'angel') {
    mouth = `<path d="M40 59 Q50 70 60 59 Z" fill="#FFF" stroke="#2C2125" stroke-width="2.4" stroke-linejoin="round"/>`;
  } else if (mood === 'goblin') {
    mouth = `<path d="M40 61 Q50 65 60 61" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round"/>
             <path d="M45 62 C45 74, 55 74, 55 62 Z" fill="#F472B6" stroke="#2C2125" stroke-width="2.2"/>`;
  } else if (mood === 'nose') {
    mouth = `<ellipse cx="50" cy="64" rx="4" ry="3" fill="#2C2125"/>
             <path d="M62 74 Q57 62 52 56" fill="none" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
             <path d="M62 74 Q57 62 52 56" fill="none" stroke="#2C2125" stroke-width="2.3" stroke-linecap="round"/>`;
  } else if (mood === 'away') {
    mouth = `<circle cx="56" cy="62" r="3" fill="#2C2125"/>`;
  }

  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      ${hyperAura}
      ${angelHalo}
      <!-- Shoulders -->
      <path d="M22 96 C24 77, 76 77, 78 96 Z" fill="${shirt}" stroke="#2C2125" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Ears -->
      <circle cx="24" cy="52" r="5.5" fill="${skin}" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="76" cy="52" r="5.5" fill="${skin}" stroke="#2C2125" stroke-width="2.4"/>
      <!-- Head -->
      <circle cx="50" cy="51" r="25" fill="${skin}" stroke="#2C2125" stroke-width="2.8"/>
      <!-- Rosy Cheeks -->
      <ellipse cx="33" cy="57" rx="4.5" ry="2.8" fill="${cheek}" opacity="0.55"/>
      <ellipse cx="67" cy="57" rx="4.5" ry="2.8" fill="${cheek}" opacity="0.55"/>
      ${hairMarkup}
      ${eyes}
      ${mouth}
    </svg>
  `;
}

export function momSVG(sanity = 80, size = 96) {
  const frazzled = sanity < 40;
  const tired = sanity < 68;
  const strayHair = frazzled
    ? `<path d="M22 32 C12 20, 18 10, 28 18 M78 30 C88 18, 84 8, 72 17 M46 12 C42 2, 56 2, 53 12" fill="none" stroke="#3B231E" stroke-width="2.4" stroke-linecap="round"/>`
    : tired
      ? `<path d="M74 26 C84 18, 82 10, 72 18" fill="none" stroke="#3B231E" stroke-width="2.2" stroke-linecap="round"/>`
      : '';

  const eyes = frazzled
    ? `<circle cx="39" cy="49" r="6" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
       <circle cx="61" cy="49" r="6" fill="#FFF" stroke="#2C2125" stroke-width="2.2"/>
       <circle cx="39" cy="49" r="2.2" fill="#2C2125"/>
       <circle cx="61" cy="49" r="2.2" fill="#2C2125"/>
       <path d="M33 57 Q39 60 45 57 M55 57 Q61 60 67 57" fill="none" stroke="#9B72CF" stroke-width="1.8" opacity="0.7"/>`
    : `<circle cx="39" cy="49" r="3.2" fill="#2C2125"/>
       <circle cx="61" cy="49" r="3.2" fill="#2C2125"/>
       <path d="M33 43 Q39 40 44 43 M56 43 Q61 40 67 43" fill="none" stroke="#2C2125" stroke-width="2.2" stroke-linecap="round"/>`;

  const mouth = frazzled
    ? `<path d="M42 63 Q50 58 58 63" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round"/>`
    : `<path d="M41 61 Q50 68 59 61" fill="none" stroke="#2C2125" stroke-width="2.6" stroke-linecap="round"/>`;

  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      <!-- Messy top bun -->
      <circle cx="50" cy="17" r="12" fill="#3B231E" stroke="#2C2125" stroke-width="2.6"/>
      ${strayHair}
      <!-- Sweater -->
      <path d="M20 96 C23 76, 77 76, 80 96 Z" fill="#58A885" stroke="#2C2125" stroke-width="2.6"/>
      <!-- Head -->
      <circle cx="50" cy="51" r="25" fill="#F6C5A2" stroke="#2C2125" stroke-width="2.8"/>
      <!-- Hair frame -->
      <path d="M24 52 C24 22, 76 22, 76 52 C70 35, 58 31, 50 32 C42 31, 30 35, 24 52 Z" fill="#3B231E" stroke="#2C2125" stroke-width="2.6"/>
      <!-- Earrings -->
      <circle cx="24" cy="56" r="3" fill="#FFD95A" stroke="#2C2125" stroke-width="1.8"/>
      <circle cx="76" cy="56" r="3" fill="#FFD95A" stroke="#2C2125" stroke-width="1.8"/>
      <ellipse cx="33" cy="56" rx="4.2" ry="2.5" fill="#F28C8C" opacity="0.45"/>
      <ellipse cx="67" cy="56" rx="4.2" ry="2.5" fill="#F28C8C" opacity="0.45"/>
      ${eyes}
      ${mouth}
      <!-- Coffee mug in corner -->
      <rect x="74" y="75" width="16" height="16" rx="3" fill="#FFFDF9" stroke="#2C2125" stroke-width="2.2"/>
      <path d="M90 79 C95 79, 95 87, 90 87" fill="none" stroke="#2C2125" stroke-width="2.2"/>
    </svg>
  `;
}

export function brendaSVG(size = 86) {
  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      <!-- Sleek blonde ponytail -->
      <path d="M72 28 C88 26, 92 50, 82 64" fill="none" stroke="#EAB308" stroke-width="11" stroke-linecap="round"/>
      <path d="M72 28 C88 26, 92 50, 82 64" fill="none" stroke="#2C2125" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Athleisure zip top -->
      <path d="M22 96 C25 76, 75 76, 78 96 Z" fill="#A78BFA" stroke="#2C2125" stroke-width="2.6"/>
      <line x1="50" y1="79" x2="50" y2="96" stroke="#2C2125" stroke-width="2.2"/>
      <!-- Head -->
      <circle cx="50" cy="51" r="24" fill="#FAD2B4" stroke="#2C2125" stroke-width="2.8"/>
      <path d="M25 46 C26 22, 74 22, 75 46 C64 33, 36 33, 25 46 Z" fill="#FACC15" stroke="#2C2125" stroke-width="2.6"/>
      <!-- Huge judgmental designer sunglasses -->
      <rect x="28" y="42" width="19" height="13" rx="5" fill="#2C2125"/>
      <rect x="53" y="42" width="19" height="13" rx="5" fill="#2C2125"/>
      <line x1="47" y1="47" x2="53" y2="47" stroke="#2C2125" stroke-width="2.6"/>
      <line x1="31" y1="45" x2="36" y2="45" stroke="#FFF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <line x1="56" y1="45" x2="61" y2="45" stroke="#FFF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <!-- Smug smirk -->
      <path d="M43 63 Q52 66 59 60" fill="none" stroke="#2C2125" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Iced Matcha cup -->
      <path d="M73 72 L87 72 L85 92 L75 92 Z" fill="#86EFAC" stroke="#2C2125" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="80" y1="63" x2="80" y2="72" stroke="#2C2125" stroke-width="2.2"/>
    </svg>
  `;
}

export function teacherSVG(size = 86) {
  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      <!-- Earthy linen cardigan -->
      <path d="M20 96 C23 76, 77 76, 80 96 Z" fill="#D97757" stroke="#2C2125" stroke-width="2.6"/>
      <path d="M40 78 L50 96 L60 78 Z" fill="#FFF7EE" stroke="#2C2125" stroke-width="2.2"/>
      <!-- Curly hair -->
      <circle cx="27" cy="40" r="11" fill="#7C4A33" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="73" cy="40" r="11" fill="#7C4A33" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="50" cy="28" r="14" fill="#7C4A33" stroke="#2C2125" stroke-width="2.4"/>
      <!-- Head -->
      <circle cx="50" cy="51" r="24" fill="#E8B28E" stroke="#2C2125" stroke-width="2.8"/>
      <!-- Round glasses -->
      <circle cx="39" cy="50" r="8" fill="rgba(255,255,255,0.55)" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="61" cy="50" r="8" fill="rgba(255,255,255,0.55)" stroke="#2C2125" stroke-width="2.4"/>
      <line x1="47" y1="50" x2="53" y2="50" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="39" cy="50" r="2.6" fill="#2C2125"/>
      <circle cx="61" cy="50" r="2.6" fill="#2C2125"/>
      <!-- Concerned gentle smile -->
      <path d="M43 64 Q50 67 57 63" fill="none" stroke="#2C2125" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `;
}

export function tobySVG(size = 64) {
  return `
    <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      <path d="M22 96 C25 76, 75 76, 78 96 Z" fill="#64748B" stroke="#2C2125" stroke-width="2.6"/>
      <circle cx="50" cy="50" r="24" fill="#F5C3A2" stroke="#2C2125" stroke-width="2.8"/>
      <path d="M26 44 C28 20, 72 20, 74 44 C64 34, 36 34, 26 44 Z" fill="#47322A" stroke="#2C2125" stroke-width="2.6"/>
      <!-- Confused eyebrows -->
      <path d="M33 41 Q39 38 44 42 M56 42 Q61 37 67 41" fill="none" stroke="#2C2125" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="39" cy="49" r="3" fill="#2C2125"/>
      <circle cx="61" cy="49" r="3" fill="#2C2125"/>
      <circle cx="50" cy="63" r="4" fill="#2C2125"/>
      <text x="72" y="32" font-size="22" font-weight="900" fill="#E85D4A">?</text>
    </svg>
  `;
}

export function cerealBoxSVG(kind = 'sugar', size = 54) {
  if (kind === 'sugar') {
    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="11" y="6" width="42" height="52" rx="7" fill="#FF4D6D" stroke="#2C2125" stroke-width="2.6"/>
        <rect x="16" y="13" width="32" height="20" rx="4" fill="#FFD95A" stroke="#2C2125" stroke-width="2"/>
        <text x="32" y="27" text-anchor="middle" font-size="13" font-weight="900" fill="#2C2125">DINO!</text>
        <circle cx="24" cy="44" r="4.5" fill="#FFD95A" stroke="#2C2125" stroke-width="1.6"/>
        <circle cx="34" cy="46" r="4.5" fill="#74C69D" stroke="#2C2125" stroke-width="1.6"/>
        <circle cx="42" cy="42" r="4.5" fill="#A78BFA" stroke="#2C2125" stroke-width="1.6"/>
      </svg>
    `;
  }
  if (kind === 'chia') {
    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <path d="M12 34 C14 52, 50 52, 52 34 Z" fill="#84A98C" stroke="#2C2125" stroke-width="2.6"/>
        <ellipse cx="32" cy="34" rx="20" ry="7" fill="#D8E2DC" stroke="#2C2125" stroke-width="2.4"/>
        <circle cx="24" cy="34" r="2" fill="#2C2125"/>
        <circle cx="31" cy="32" r="2" fill="#2C2125"/>
        <circle cx="39" cy="35" r="2" fill="#2C2125"/>
        <circle cx="34" cy="36" r="2" fill="#2C2125"/>
        <path d="M32 25 C34 15, 44 14, 44 22 C39 24, 34 25, 32 25 Z" fill="#58A885" stroke="#2C2125" stroke-width="2"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <path d="M14 22 C14 12, 50 12, 50 22 L47 52 C47 55, 17 55, 17 52 Z" fill="#F4C78D" stroke="#2C2125" stroke-width="2.6"/>
      <path d="M20 24 C20 18, 44 18, 44 24 L42 48 L22 48 Z" fill="#FFF2D6" stroke="#D49B54" stroke-width="1.8"/>
      <line x1="18" y1="50" x2="46" y2="20" stroke="#E85D4A" stroke-width="2.4" stroke-dasharray="4 3"/>
    </svg>
  `;
}

export function minivanSVG(size = 80) {
  return `
    <svg viewBox="0 0 80 104" width="${size}" height="${Math.round(size * 1.25)}" aria-hidden="true">
      <!-- Wheels -->
      <rect x="7" y="18" width="9" height="20" rx="4" fill="#2C2125"/>
      <rect x="64" y="18" width="9" height="20" rx="4" fill="#2C2125"/>
      <rect x="7" y="66" width="9" height="20" rx="4" fill="#2C2125"/>
      <rect x="64" y="66" width="9" height="20" rx="4" fill="#2C2125"/>
      <!-- SUV / Minivan body -->
      <rect x="13" y="8" width="54" height="88" rx="16" fill="#E85D4A" stroke="#2C2125" stroke-width="3"/>
      <!-- Windshield -->
      <rect x="19" y="21" width="42" height="19" rx="7" fill="#BAE6FD" stroke="#2C2125" stroke-width="2.4"/>
      <!-- Roof -->
      <rect x="21" y="44" width="38" height="31" rx="8" fill="#F47E6E" stroke="#2C2125" stroke-width="2.2"/>
      <!-- Rear window -->
      <rect x="22" y="79" width="36" height="10" rx="4" fill="#BAE6FD" stroke="#2C2125" stroke-width="2"/>
      <!-- Headlights -->
      <rect x="18" y="9" width="11" height="5" rx="2" fill="#FFD95A" stroke="#2C2125" stroke-width="1.6"/>
      <rect x="51" y="9" width="11" height="5" rx="2" fill="#FFD95A" stroke="#2C2125" stroke-width="1.6"/>
      <!-- Stick family decal on roof -->
      <text x="40" y="64" text-anchor="middle" font-size="14">👨‍👩‍👧‍👦</text>
    </svg>
  `;
}

export function titleDioramaSVG() {
  return `
    <div style="display:flex;align-items:flex-end;justify-content:center;gap:4px;width:100%;">
      <div style="transform:translateY(6px) rotate(-6deg);">${kidSVG('leo', 'hyper', 102)}</div>
      <div style="transform:translateY(2px);">${momSVG(62, 114)}</div>
      <div style="transform:translateY(8px) rotate(6deg);">${kidSVG('maya', 'goblin', 98)}</div>
    </div>
  `;
}

/**
 * Full-body miniature 2.5D Mom sprite for the Dollhouse floorplan
 */
export function momMiniSVG(sanity = 80, caffeinated = false, size = 54) {
  const frazzled = sanity < 40;
  const spark = caffeinated
    ? `<text x="2" y="18" font-size="15">⚡</text><text x="64" y="18" font-size="15">⚡</text>`
    : '';
  return `
    <svg viewBox="0 0 80 94" width="${size}" height="${Math.round(size * 1.15)}" aria-hidden="true">
      ${spark}
      <!-- Drop shadow on floor -->
      <ellipse cx="40" cy="88" rx="18" ry="5" fill="rgba(44,33,37,0.22)"/>
      <!-- Legs -->
      <line x1="33" y1="68" x2="31" y2="85" stroke="#2C2125" stroke-width="5" stroke-linecap="round"/>
      <line x1="47" y1="68" x2="49" y2="85" stroke="#2C2125" stroke-width="5" stroke-linecap="round"/>
      <!-- Cozy Sweater torso -->
      <path d="M23 68 C24 48, 56 48, 57 68 Z" fill="${caffeinated ? '#E85D4A' : '#58A885'}" stroke="#2C2125" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Messy Bun -->
      <circle cx="40" cy="11" r="9" fill="#3B231E" stroke="#2C2125" stroke-width="2.5"/>
      ${frazzled ? `<path d="M20 22 C12 14, 18 7, 25 14 M60 22 C68 14, 62 7, 55 14" fill="none" stroke="#3B231E" stroke-width="2.2" stroke-linecap="round"/>` : ''}
      <!-- Head -->
      <circle cx="40" cy="34" r="18" fill="#F6C5A2" stroke="#2C2125" stroke-width="2.8"/>
      <path d="M22 34 C22 14, 58 14, 58 34 C53 23, 27 23, 22 34 Z" fill="#3B231E" stroke="#2C2125" stroke-width="2.4"/>
      <circle cx="33" cy="34" r="2.6" fill="#2C2125"/>
      <circle cx="47" cy="34" r="2.6" fill="#2C2125"/>
      <path d="${frazzled ? 'M35 44 Q40 40 45 44' : 'M34 42 Q40 47 46 42'}" fill="none" stroke="#2C2125" stroke-width="2.3" stroke-linecap="round"/>
    </svg>
  `;
}

/**
 * Miniature 2.5D Dollhouse Kid sprite (with optional blue iPad glow!)
 */
export function kidMiniSVG(who = 'leo', mood = 'happy', hypnotized = false, size = 40) {
  const isLeo = who === 'leo';
  const hair = isLeo ? '#4A2E25' : '#6B3829';
  const shirt = isLeo ? '#5FA8D3' : '#E85D4A';
  const skin = isLeo ? '#F7C9A6' : '#F4BE9A';

  return `
    <svg viewBox="0 0 70 78" width="${size}" height="${Math.round(size * 1.1)}" aria-hidden="true">
      <ellipse cx="35" cy="72" rx="15" ry="4.5" fill="rgba(44,33,37,0.2)"/>
      <path d="M20 70 C22 52, 48 52, 50 70 Z" fill="${shirt}" stroke="#2C2125" stroke-width="2.6"/>
      <circle cx="35" cy="34" r="17" fill="${hypnotized ? '#DBEAFE' : skin}" stroke="#2C2125" stroke-width="2.6"/>
      ${
        isLeo
          ? `<path d="M18 33 C18 15, 52 15, 52 33 C45 23, 25 23, 18 33 Z" fill="${hair}" stroke="#2C2125" stroke-width="2.4"/>`
          : `<circle cx="15" cy="24" r="7" fill="${hair}" stroke="#2C2125" stroke-width="2.2"/>
             <circle cx="55" cy="24" r="7" fill="${hair}" stroke="#2C2125" stroke-width="2.2"/>
             <path d="M18 33 C19 16, 51 16, 52 33 C44 24, 26 24, 18 33 Z" fill="${hair}" stroke="#2C2125" stroke-width="2.4"/>`
      }
      ${
        hypnotized
          ? `<circle cx="29" cy="34" r="4" fill="#60A5FA" stroke="#2C2125" stroke-width="1.8"/>
             <circle cx="41" cy="34" r="4" fill="#60A5FA" stroke="#2C2125" stroke-width="1.8"/>
             <circle cx="35" cy="44" r="3" fill="#2C2125"/>`
          : mood === 'hyper'
            ? `<circle cx="29" cy="34" r="4.6" fill="#FFF" stroke="#2C2125" stroke-width="2"/>
               <circle cx="41" cy="34" r="4.6" fill="#FFF" stroke="#2C2125" stroke-width="2"/>
               <circle cx="29" cy="34" r="2" fill="#E85D4A"/>
               <circle cx="41" cy="34" r="2" fill="#E85D4A"/>
               <path d="M27 42 Q35 51 43 42 Z" fill="#FFF" stroke="#2C2125" stroke-width="2"/>`
            : `<circle cx="29" cy="34" r="2.5" fill="#2C2125"/>
               <circle cx="41" cy="34" r="2.5" fill="#2C2125"/>
               <path d="M29 43 Q35 48 41 43" fill="none" stroke="#2C2125" stroke-width="2.2" stroke-linecap="round"/>`
      }
    </svg>
  `;
}

/**
 * Cute architectural 2.5D furniture background accents for each room tile
 */
export function roomPropSVG(roomId) {
  switch (roomId) {
    case 'kitchen':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <rect x="6" y="14" width="108" height="24" rx="5" fill="#E7D8C9" stroke="#2C2125" stroke-width="2"/>
        <rect x="14" y="18" width="28" height="14" rx="3" fill="#374151" stroke="#2C2125" stroke-width="1.6"/>
        <circle cx="22" cy="25" r="4" fill="#E85D4A"/><circle cx="34" cy="25" r="4" fill="#FBBF24"/>
        <rect x="52" y="18" width="28" height="14" rx="3" fill="#FDE68A" stroke="#2C2125" stroke-width="1.6"/>
        <rect x="88" y="10" width="18" height="22" rx="4" fill="#FFFDF9" stroke="#2C2125" stroke-width="1.8"/>
        <circle cx="97" cy="21" r="4" fill="#6F4E37"/>
      </svg>`;
    case 'table':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="26" rx="40" ry="14" fill="#D4A373" stroke="#2C2125" stroke-width="2.2"/>
        <circle cx="42" cy="25" r="7" fill="#FFFDF9" stroke="#2C2125" stroke-width="1.6"/>
        <circle cx="78" cy="25" r="7" fill="#FFFDF9" stroke="#2C2125" stroke-width="1.6"/>
      </svg>`;
    case 'sofa':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <rect x="12" y="12" width="96" height="26" rx="9" fill="#F4A261" stroke="#2C2125" stroke-width="2.2"/>
        <rect x="18" y="20" width="84" height="14" rx="5" fill="#FFD166" stroke="#2C2125" stroke-width="1.8"/>
        <rect x="8" y="18" width="12" height="20" rx="5" fill="#E76F51" stroke="#2C2125" stroke-width="2"/>
        <rect x="100" y="18" width="12" height="20" rx="5" fill="#E76F51" stroke="#2C2125" stroke-width="2"/>
      </svg>`;
    case 'hallway':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <rect x="10" y="16" width="100" height="20" rx="5" fill="#B5838D" stroke="#2C2125" stroke-width="2"/>
        <line x1="22" y1="16" x2="22" y2="36" stroke="#FFF7EE" stroke-width="2.5" opacity="0.6"/>
        <line x1="98" y1="16" x2="98" y2="36" stroke="#FFF7EE" stroke-width="2.5" opacity="0.6"/>
        <rect x="34" y="10" width="52" height="12" rx="4" fill="#DDB892" stroke="#2C2125" stroke-width="2"/>
      </svg>`;
    case 'stairs':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <rect x="12" y="28" width="96" height="8" rx="2" fill="#E2C2A4" stroke="#2C2125" stroke-width="1.8"/>
        <rect x="20" y="20" width="80" height="8" rx="2" fill="#EAD0B7" stroke="#2C2125" stroke-width="1.8"/>
        <rect x="28" y="12" width="64" height="8" rx="2" fill="#F3DFCC" stroke="#2C2125" stroke-width="1.8"/>
      </svg>`;
    case 'door':
      return `<svg viewBox="0 0 120 44" class="room-prop-svg" aria-hidden="true">
        <rect x="34" y="6" width="52" height="28" rx="6" fill="#58A885" stroke="#2C2125" stroke-width="2.2"/>
        <circle cx="75" cy="21" r="3" fill="#FFD95A" stroke="#2C2125" stroke-width="1.4"/>
        <rect x="26" y="32" width="68" height="9" rx="3" fill="#C89F74" stroke="#2C2125" stroke-width="1.8"/>
      </svg>`;
    default:
      return '';
  }
}
