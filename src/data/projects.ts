export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'digital-art' | 'posters' | 'ui-ux' | 'architecture';
  categoryLabel: string;
  imageUrl: string;
  colSpan: string; // Tailwind grid span classes
  year: string;
  description: string;
  tags: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'poli-theyyam',
    title: 'പൊലി (POLI) — Kerala Ritual Art',
    subtitle: 'Digital Folk Art & Typography',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVEk_vxH6QZtvrvGGICTMNfuW6uUuxltRuD2459OiE5lRlxw4n1g-jDopWSbPUvrgguMd-pHgFMvvOzS-aMWRw6073P5a9hD89sTn_FkQQU6xOecW2u2M8jemcxI2ihtQyiQwnB-BTIO5IRdN90p682iUAohPapuOKytzClS3p97G4DTdjwj_8K4r0ln4_n_N3wfDfQSkSttFt69UgHvpqLkzkC2ZyRDzLbVKdr7AU9dMGdKMczuZV4nMHLdWEhY71zSU',
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
    year: '2025',
    description: 'A striking visual expression celebrating traditional Theyyam ritual art of North Kerala. Features vibrant emerald botanical textures, crimson face paint motifs, and custom Malayalam typographic branding for "പൊലി" (Poli).',
    tags: ['Theyyam Art', 'Digital Painting', 'Malayalam Calligraphy', 'Folk Culture']
  },
  {
    id: 'cubist-portrait',
    title: 'Cubist Lineage',
    subtitle: 'Abstract Line Art & Monochromatic Composition',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR2Hl87gIW0I7F00JFT7aR-geKkubwFMivs7qClslkLU-EviljJulCGySo2tyc_P5C6dnRoCzkjZxUt-MMoPMVbg1bZrh5kGnWIeWWdORBF45pZsyeU8NSvmg0UeblJRRGwHRTf2JWSmp31lA7XjixXCYqF2bxjry_TWx8rI4vd_HTD3sj59lq6Eyfej5RC5dvkbHcCyuxvHKFayCEPh6ISag87hK6NvVUTpoKKYXgNs7bMVYVgc2vYsRgzB3GygNSaXc',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Analytical Cubism study exploring facial structures through strict geometric lines, pencil textures, and selective crimson highlights.',
    tags: ['Cubism', 'Line Art', 'Pencil Study', 'Illustration']
  },
  {
    id: 'hulk-watercolor',
    title: 'Rage Unbound — The Hulk',
    subtitle: 'Expressive Watercolor & Character Illustration',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTpFrvvimvSTaAzLnOUXEgTgy_TlmCV7rLFZEbPbpzKoW_O1PxqOeucCwt1Rzu7cI24MjnWX85oPV1RdnNCdcgvg8JRjirSU9fdmZJGSqV7EdyAXLLuV1Q13u7vP363J0e0DbAXOxTHIHR6rx1waNSgGM3dPGAHO9P4sLfDBEj_0NK4RPCWrCTTMx7kWVrpeC4MXVXSakAY_Xoq-j8B8BnYTW90p6nBcuazNAbjtTbkX5wTaXYtyQhU9BMrI0GfgvScVI',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Raw, visceral portrait of Marvel’s Incredible Hulk featuring intense green pigment splash textures, detailed teeth rendering, and emotional facial intensity.',
    tags: ['Watercolor', 'Character Art', 'Marvel', 'Expressionism']
  },
  {
    id: 'told-poster',
    title: 'TOLD! — Festival Poster',
    subtitle: 'Brutalist Emblem & Event Design',
    category: 'posters',
    categoryLabel: 'POSTERS & TYPOGRAPHY',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_evyulov5cevvo7MZsZyG1jWrGfut0ww0eTthUuulTMT6-kPkJg1_Naxu1wQguJ1s-J8nHX-GJTk4-TtrQ0amCopqs_PgRM2FYji4QF5TLp_ospXdlvPIup3zxqRP0qsIOGjZrxhXPZ8mcssmHslQs09sSVEgICGKxi1U5_Wee2-B7JyNhRgz_wDGolAJlIzyx-LvDql_QJJOeEGQ_FXTmQ0XzopeTDyn47Z7kFfyq9MAT8ci8jo61Ju92_0sjrNtCO0',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'High-concept promotional poster for TOLD! festival featuring metallic bronze claw emblems, copper typography, and dark atmospheric presentation.',
    tags: ['Event Poster', 'Bronze Emblem', 'Typography', 'Brutalism']
  },
  {
    id: 'bronze-logo-close',
    title: 'The Claw — Metallic Symbol',
    subtitle: '3D Emblem & Brand Identity Mark',
    category: 'posters',
    categoryLabel: 'POSTERS & TYPOGRAPHY',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbX3bpJDZq3Pvm3YQL9Xg3y3psB-KcQ3-9nQ6bbjrhZLy4dzeBMXGY3HzYnTPGc1NWs5-Vn1bzdE0VKDcZnM7PYzu8UM7NvtcVFLxL6YD8NM_ch47om2Towu3e3QumM80jSkqtAacuPOeoYbdGrgqjvhpeRUimnuNS1YcS9xKs6qWA4RJ17HtYvwQqOLOK81d7B476rEKK3Jn-SYryvOFmeTF-GodUQtqQunQl-Pcg5YQvu09Mj2nEg1ZN4XJfu8OZbmI',
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
    year: '2025',
    description: 'Close-up macro study of the copper-bronze "E" claw emblem, detailing metallic highlights, organic brush slash cuts, and specular reflections.',
    tags: ['Brand Identity', '3D Symbol', 'Metallic Texture', 'Logo Design']
  },
  {
    id: 'mobile-telemetry-ui',
    title: 'Velocity & Telemetry Mobile UI',
    subtitle: 'Automotive & Gaming App Interface',
    category: 'ui-ux',
    categoryLabel: 'UI/UX CONCEPTS',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtrIaO2PZLpV_QlwF2a6XGv5Lb1JRzZ4jSqj5UDQ_JNqKATEKfKcmwn7IpRPcDTBn08k-HuxTvq1meygSVb6glGX3fuxg9T3rDlx5NyMspNfkcRqpMDmGTLiON329iBMa2oCsiY73mSGdE_CtvY3QUDNnBsdp-aHIY-UsEglqJ37g5-twXf4xNgIXJQQTepcsC4iEp4Q97Mapwxydcf_NniVWPJBku-fN12Lh1xaUYYXzBp4cn2CqHEnBty2ZHtwMmQCo',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Futuristic mobile application dashboard for off-road vehicle telemetry, live speed metrics, dynamic sports car HUD elements, and dark mode interface.',
    tags: ['Mobile App', 'UI/UX', 'Telemetry HUD', 'Figma']
  },
  {
    id: 'blink-translator',
    title: 'Blinkly — Morse Code Translator',
    subtitle: 'AI-Powered Hands-Free Communication',
    category: 'ui-ux',
    categoryLabel: 'AI & ASSISTIVE APPS',
    imageUrl: '/images/projects/blinkly.png',
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
    year: '2025',
    description: 'AI-assisted hands-free communication app translating eye blinks and facial cues into Morse code sequences and live text with AI word predictions. Live on Vercel and open-source on GitHub.',
    tags: ['Computer Vision', 'Eye Blink Detection', 'Morse Code', 'Next.js', 'Vercel']
  },
  {
    id: 'vande-bharat-ui',
    title: 'Vande Bharat Express Booking UI',
    subtitle: 'Indian Railways Mobile Experience',
    category: 'ui-ux',
    categoryLabel: 'UI/UX CONCEPTS',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDN5g8pAJtCJZIT8RbHtqumk_7ZvB3rqtfdb35KA8OLhoutt0fPP0KprnwcdcxdJ9700EG2yQED7skjoysbFsSRzuUNOggs5wDINs381B4sM9hJBqylYTPSh75-a7o9S4hE0Eh8-8-iPeod6419tShJMN-UT_1gVE1pqKRlV-HlLy_MQo9IFEPTiT1dYV6N4WAqs58PSSCbbTFhDEvAjcyEMjzDRRR2iC1oKyeSRl71Y5ntn33UCf9SLoStIeSnOH4nGoM',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Modern, high-speed train reservation user interface concept featuring Vande Bharat train hero visuals, streamlined search, class selection, and instant booking cards.',
    tags: ['UI/UX', 'Railway App', 'Product Design', 'User Journey']
  },
  {
    id: 'stadium-sketch',
    title: 'Arena Form Study',
    subtitle: '3D Stadium Wireframe & Architectural Sketch',
    category: 'architecture',
    categoryLabel: 'ARCHITECTURAL & SKETCHES',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYQJS_QE9Z1vQKrs_hW49Cne34wS_CvkO7f8iueHQVE2kHCZQtWn0knKBeVmG9A3MDSZ_rVTJkKApyHNLSD94dm7SmH952dA9pbsPb5AuvXEGnWKCRO8zJK-R1dEY33-tAMkeyJZK10O2GhPxmHfHc8jpL2NBtataBDu2yLdIT9hMr0V-tGoLFtL1CpyiUo0z5L3RZy1ji3hHEIuEwXjbPBvGR9TkdRXLCe5YGTFDwsXE4mJ7c9LECqR6keQLZ6VTEpH0',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Parametric stadium roof contour concept, exploring elliptical seating bowls and skeletal architectural framing through fine pen-line drawing.',
    tags: ['Architecture', 'Parametric Design', '3D Sketch', 'Perspective']
  },
  {
    id: 'emotional-portrait',
    title: 'Sorrow in Carmine',
    subtitle: 'Character Emotion & Digital Painting',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8If3Ll1d0OkleybHcZF7X7TOod2myR4TQDPDrdZFRU5KPRY5KMhUecNEtqs6alYZsFFkQONDTzVg2ko7h8UghaPpk6C7xozJmbHV-2D8yvacrcwud0sG_pPr6GenrLwsbgbc6ZEXNy_19NL0oludpZjNoSIu0jF6d9UbX8lAtzHRRdQm_nVD_wZMuksmO5ZSCvXUMq7S9Vl3geXcv9WwTRUax4DHultKeOnRSknbXgC7q17JJ6GxCwbd6rOR2tWnwR_c',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Poignant digital illustration capturing raw emotion, tears, and melancholic mood with warm skin tones and hand-drawn line shading.',
    tags: ['Digital Portrait', 'Illustration', 'Mood Study', 'Procreate']
  },
  {
    id: 'w123-benz-poster',
    title: 'W123 Mercedes-Benz — Classic Edition',
    subtitle: 'Automotive Editorial & Swiss Layout',
    category: 'posters',
    categoryLabel: 'POSTERS & TYPOGRAPHY',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoBv1bwzUPj_lRNjG4VDXetEwCL0OK4o7WEqCxdu-zEEBXAtf7R-pBxj-Z4v7aHS05d0qyyNwt7DS_aP5idiiotqZnEy_5tlnSoqg3_zvg8m-6dE2NL1NQh-uWpmNB2xhpWuEjZCcuGRkXD1QRO6WnGyBj26pWTAUdWxWuCResC3rqDx3htAMpxmWkGNOW8koZKL-ySghtzvcBLyBqlhGB39OwPNFr4ofmSdHt0-IOCVHx9mzuMkSJ7Eq3uuuoo2I5dqA',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Monochromatic poster design paying homage to the iconic W123 Mercedes-Benz. Incorporates technical specifications, multi-view car photos, and heavy Swiss grid typography.',
    tags: ['Automotive Art', 'Mercedes W123', 'Swiss Poster', 'Editorial']
  },
  {
    id: 'willys-jeep-poster',
    title: 'WILLYS — 2 Days Left Festival Poster',
    subtitle: 'Brutalist Typography & Vintage Off-Road Graphics',
    category: 'posters',
    categoryLabel: 'POSTERS & TYPOGRAPHY',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJJLF7oMj53p1m6IMg5dmSsxBoIX7qV5GXHoAK-GfykA8H3j_LN6uoJeXM0XKnXtSTNAH4FFy0SDuwZUWUdyhv3I3VExN2TLUSCyJKTDVsbI0U1bN8I65SmkRH5jYmNDw4Gf69TYajfHZ6vro-d0qu3CwmYKIJRElvZdrLs954W2glFdFoUauEC_eaFBzOBVqJSaftMf5okL2uzrn8AcAMDBEXAh8fdfYlHMbRWy3KEY-6LcpSg65wRJljb2E5lMOD_rc',
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
    year: '2025',
    description: 'Monumental poster design for a 4x4 motor fest. Overlaid with high-vis neon yellow text "WILLYS" and "2 DAYS LEFT", halftone textures, and historical military Jeep illustration.',
    tags: ['Willys Jeep', 'Poster Design', 'Brutalism', 'Neon Typography']
  },
  {
    id: 'bearded-man-caricature',
    title: 'Caricature Series — Portrait I',
    subtitle: 'Pop Vector & Line Art Character',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGV-1yvjQPnJTdHYjVYFtIOcSiE3c_NRCirA5Nawd8mP2-m_xtKPjotZqMwiwZ_vGz1Np5Qxt1ZB3bbZLlxV-2XTleTAievPycQe8hK7BUKnAspWEDeUCkbB6UAKKq7z5cYBGxcggO1PO4ph9sriZ0-BspdJFfyEMqP1w9alyYz9UN66hT3pyEvwFr5BYc-JdOQV7d0_aWLZRXRnfuq6eO7Ovsjo6qFTk211Ol9QWWSTgNBJlKanpTcv47FnV5F-i1x6k',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Expressive comic-style digital portrait of a bearded man with stylized outlines and warm earth tones.',
    tags: ['Caricature', 'Vector Art', 'Pop Art', 'Character']
  },
  {
    id: 'sunglasses-cigarette-art',
    title: 'Rebel Noir',
    subtitle: 'Cyberpunk Red Silhouette Art',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART & FOLK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGe886EjD6O3Qu4z3Z7Hu_8qJPbUX4BS-JF_9KXKBazfV8T1AoH6xFlPxMFAjI8bxfFpRzZEn3snf3B70jQAL1IUb3i1zv-NNJTUyy6vaygnvy4iqiD28yaCoe6Ay7N8WD8QqOOiq2LACztbmJTrjd7j63M2NYai0AmXsYAs8KGWsNvLHMIxLleFe9oVqEPLoNQ0BZgKVH1Dg0RurWhtP6upkPchL37IutVR5zGUzmOOz9cTYjUmhACwiadA_hX5RBFr4',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'High-energy red halo portrait featuring stylish sunglasses, cigarette haze, and retro pop-art aesthetics.',
    tags: ['Pop Art', 'Red Halo', 'Stylized', 'Illustration']
  },
  {
    id: 'benz-6-days-poster',
    title: 'Benz W123 — 6 Days Left Poster',
    subtitle: 'Automotive Countdown Typography',
    category: 'posters',
    categoryLabel: 'POSTERS & TYPOGRAPHY',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzDgw0sRrHA85yuWyxSBu0uG3mRwCCHGxT-r9OEmE2Xv3C8cDv7LvY8xo98sotMv-XjBDF-xWlopRt-dnMTbiiuxzyW6QkbSehultFTLi9d_02Tw9XwPeGrTcuFn0PVwWrEi_DgZInVe-o5eC7uVTUODVk2NmzKCxAfaDj6WggcJcLXi0wmmp61YA0DXySE_STG_vzvwYUJfo7Hapgu38eRUQUz3vqEb9V8mgROr29CyLPeaUWXZADJVgKOFflCyakXOg',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2025',
    description: 'Dark-mode automobile launch poster with purple lens flare accents, Mercedes-Benz W123 silhouette, and bold 6 DAYS LEFT text.',
    tags: ['Automotive', 'Launch Poster', 'Grid Design', 'Benz']
  },
  {
    id: 'arch-isometric-green',
    title: 'Eco-Structure Site Plan',
    subtitle: 'Sustainable Architecture Diagram',
    category: 'architecture',
    categoryLabel: 'ARCHITECTURAL & SKETCHES',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-o2W2QsqvqzpSBWUUpGU5YYt0wKkbi0TD2EUNnQm47Cm5E-9jmYQWJdVIvxxF8PFO3l1MelncDtrW8Tznc22rVV6J-t707dBi2yLTTIEcde_Thy-9pDWTqzK7SnC2YT9z70hlV47yl0A3SqFCTxiFBQp0uTrsM0Xgv3Fl29_8QaWNiYOkmw4k8LIN7j6B-dr3ToHgB-EuQQMtLTIlaCv5KeSU5o1-H-gixSnTpGuNvPWnwg_BD7ON_Ig7IBRgp-JOlHA',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Architectural line drawing featuring vibrant lime-green landscape overlays, building massing diagrams, and urban garden concepts.',
    tags: ['Architecture Diagram', 'Sustainable Design', 'Site Plan', 'Green Roof']
  },
  {
    id: 'arch-conceptual-wireframe',
    title: 'Urban Canopy Concept',
    subtitle: 'Isometric Spatial Study',
    category: 'architecture',
    categoryLabel: 'ARCHITECTURAL & SKETCHES',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-_4bbCGYyFv8cysyhfmwm_rxGn3pjErb7ibAEVjxpbbFg1xVyd6bxawaX_kynBFZWzmVQEFj-aKBkenFqawc8ozrN_w_L0eokd9NQey7c-lusmMB_YkelXBteLrCk2tWHZ5FYxHhZv8-jVqiGcR6wKmCwFBYHt9QSAAW8Kyt31iMUMUCryyl0Zw9Mt4E28jmF5u51ITFi-tR0QiM-gqmgjOwIEJv8xNtvh6n1mzmdJVXf7xIoxAHVsqX0YNlgIv2XUpg',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Detailed hand-drawn architectural isometric breakdown showing terraced structure, circulation paths, and timber framework.',
    tags: ['Isometric', 'Architectural Sketch', 'Spatial Layout', 'Conceptual Art']
  },
  {
    id: 'arch-stadium-rings',
    title: 'Amphitheater Seating Bowl',
    subtitle: 'Concentric Structural Curves',
    category: 'architecture',
    categoryLabel: 'ARCHITECTURAL & SKETCHES',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4S4eQz_gh2YtX25LG7Z0D1jtmDYFTq_mDPRQpwEd0R6hV5KHrxFH2c7VPSc9Z5VUwjSqaZ9teuPw_COZ1Iu8Mr7ZPYV_50h1VnjcTj1TfUEh3C5LYKoVjIObKFhqxTLVnMxQZX6U2UtW1EDrFACpzDecSDyC-dKKHmZlDLccjgGcultwluMk3irOk1_ywgK35QWMFywEo7NUjMRQWWrQo8XiEhzWXikndnCB1lQa7BKV778fmidqQFWzyZUJBO3rxrRk',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Curvilinear seating geometry for an open-air amphitheater with lime green accent highlights mapping acoustic distribution.',
    tags: ['Amphitheater', 'Acoustic Lines', 'Structural Drawing', 'Stadium']
  },
  {
    id: 'arch-site-contour',
    title: 'Topographic Landscape Map',
    subtitle: 'Contour Line & Organic Form Study',
    category: 'architecture',
    categoryLabel: 'ARCHITECTURAL & SKETCHES',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQc2cqdjh0JpFz5g4JKKx_JvMaHa2gqWJEg2bDXuWqmDj-gvNWkdIumehpRPJC1nuGkYCPUbqNYWiF1fC1_bgqwE2gg4jhk4Q_hTvdlHBFjZ5Lt0lGnbdVJUAq2PAygTID_TEDRvinnacLAvCJq4yWh95zfjh3ZcJ2oi_3rzBG1cdPbaX-0ULTONxqktCcWea_gwQoreCU4bl5WTS3d4QnbAS4Qyx5UvcjWqF4zzhZBfqXf9J1JtytNc5EP3WDWuFO-T8',
    colSpan: 'col-span-1 lg:col-span-1',
    year: '2024',
    description: 'Organic terrain contour map with green zone highlights depicting micro-climate zones and natural water flow paths.',
    tags: ['Topography', 'Site Analysis', 'Landscape Architecture', 'Contours']
  }
];
