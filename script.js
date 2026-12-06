  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const speedDisplay = document.getElementById('speedDisplay');
  const distDisplay = document.getElementById('distDisplay');
  const overtakeDisplay = document.getElementById('overtakeDisplay');
  const toastBanner = document.getElementById('toastBanner');
  const platformModal = document.getElementById('platformModal');
  const settingsModal = document.getElementById('settingsModal');
  const mapModal = document.getElementById('mapModal');
  const mapCardsGrid = document.getElementById('mapCardsGrid');
  const confirmMapBtn = document.getElementById('confirmMapBtn');
  const mapMenuOpenBtn = document.getElementById('mapMenuOpenBtn');
  const settingsMapBtn = document.getElementById('settingsMapBtn');
  const touchControls = document.getElementById('touchControls');
  const carToggleBtn = document.getElementById('carToggleBtn');
  const fullscreenToggle = document.getElementById('fullscreenToggle');
  const soundToggle = document.getElementById('soundToggle');
  const headlightsToggle = document.getElementById('headlightsToggle');
  const musicToggle = document.getElementById('musicToggle');
  const platformToggleBtn = document.getElementById('platformToggleBtn');
  const startCarLexus = document.getElementById('startCarLexus');

  const MAPS_CONFIG = {
    summer_day: {
      id: 'summer_day',
      season: 'summer',
      timeOfDay: 'День',
      lightingMode: 'day',
      theme: 'summer_day',
      themeColor: '#143220',
      name: 'ЛЕТО — ДЕНЬ',
      subtitle: 'День',
      shortInfo: 'Яркое небо · Солнце · Фонари выкл.',
      isWinter: false,
      seasonKind: 'summer',
      snowAccumulation: false,
      streetLightsOn: false,
      defaultHeadlights: false,
      hasStars: false,
      starAlpha: 0,
      hasSun: false,
      hasSummerSun: true,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 0,
      leafCount: 0,
      foliageMotion: 0.7,
      skyStops: [
        [0.0, '#1B6EC2'],
        [0.36, '#48A2EB'],
        [0.72, '#8AD0FA'],
        [1.0, '#DDF4FF']
      ],
      cloudDarkWarm: 'rgba(164, 206, 236, 0.72)',
      cloudDarkCool: 'rgba(136, 184, 222, 0.68)',
      cloudRim: 'rgba(255, 255, 255, 0.96)',
      mtnPalette: {
        farTop: '#6C9EB8',
        farBot: '#A8CDE0',
        farHaze: 'rgba(218, 240, 252, 0.34)',
        midLight: '#879199',
        midShadow: '#4C5661',
        midDark: '#333B44',
        midVegetation: '#4E9942',
        midVegetationDark: '#2E692A',
        nearLight: '#737B82',
        nearShadow: '#3E454D',
        nearCrevice: '#242930',
        nearScree: '#5B6269',
        nearMoss: '#468F3C',
        ridgeHighlight: 'rgba(244, 250, 255, 0.68)',
        snowLight: '#F4F9FF',
        snowMid: '#C5DDF0',
        snowShadow: '#789AB8',
        gorgeFill: '#242B33'
      },
      treeType: 'summer_forest',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 15, maxH: 20, dark: '#2E6F38', hi: '#4A9C52', trunk: '#523522', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 17, maxH: 31, dark: '#22592B', hi: '#3B8543', trunk: '#422A1A', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 14, maxH: 39, dark: '#18421F', hi: '#2C6B34', trunk: '#332013', snow: false }
      ],
      groundTop: '#4D9448',
      groundBot: '#2A5929',
      asphaltTop: '#535D66',
      asphaltMid: '#3D454D',
      asphaltBot: '#282E33',
      shoulderLine: 'rgba(255, 244, 184, 0.92)',
      laneDash: '#FFFFFF',
      railColor: '#66737E',
      railTop: '#DCE6EE',
      overscanFill: '#48A2EB'
    },
    sunset: {
      id: 'sunset',
      season: 'summer',
      timeOfDay: 'Вечер',
      lightingMode: 'evening',
      theme: 'sunset',
      themeColor: '#240B18',
      name: 'ЛЕТО — ВЕЧЕР',
      subtitle: 'Вечер',
      shortInfo: 'Закат · Тёплый свет · Фонари вкл.',
      isWinter: false,
      seasonKind: 'summer',
      snowAccumulation: false,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.7,
      hasSun: true,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 0,
      leafCount: 0,
      foliageMotion: 0.55,
      skyStops: [
        [0.0, '#2B0A1B'],
        [0.24, '#6E182B'],
        [0.52, '#C84628'],
        [0.80, '#FF8E36'],
        [1.0, '#FFD678']
      ],
      cloudDarkWarm: 'rgba(155, 38, 46, 0.62)',
      cloudDarkCool: 'rgba(92, 22, 38, 0.58)',
      cloudRim: 'rgba(255, 214, 102, 0.78)',
      mtnPalette: {
        farTop: '#7D354A',
        farBot: '#C9684B',
        farHaze: 'rgba(255, 162, 86, 0.25)',
        midLight: '#9C463B',
        midShadow: '#4A1926',
        midDark: '#2C0D18',
        midVegetation: '#6E472B',
        midVegetationDark: '#3E221D',
        nearLight: '#7D3632',
        nearShadow: '#3A131E',
        nearCrevice: '#1E0810',
        nearScree: '#5C2626',
        nearMoss: '#543825',
        ridgeHighlight: 'rgba(255, 216, 132, 0.62)',
        snowLight: '#FFF0C2',
        snowMid: '#F29B4B',
        snowShadow: '#8A343A',
        gorgeFill: '#1C0810'
      },
      treeType: 'conifer',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 14, maxH: 16, dark: '#5C1E2E', hi: '#7E2E3B', trunk: '#34101B', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 15, maxH: 27, dark: '#4A1826', hi: '#6E2532', trunk: '#2B0D16', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 12, maxH: 35, dark: '#2E0F19', hi: '#4A1A26', trunk: '#1C080E', snow: false }
      ],
      groundTop: '#33111C',
      groundBot: '#1A0810',
      asphaltTop: '#3D2234',
      asphaltMid: '#291826',
      asphaltBot: '#1A0F19',
      shoulderLine: 'rgba(255, 158, 59, 0.75)',
      laneDash: '#FFF3E0',
      railColor: '#5C2C3D',
      railTop: '#FF9E3B',
      overscanFill: '#4A1228'
    },
    summer_night: {
      id: 'summer_night',
      season: 'summer',
      timeOfDay: 'Ночь',
      lightingMode: 'night',
      theme: 'summer_night',
      themeColor: '#0A142A',
      name: 'ЛЕТО — НОЧЬ',
      subtitle: 'Ночь',
      shortInfo: 'Звёзды · Луна · Фонари вкл.',
      isWinter: false,
      seasonKind: 'summer',
      snowAccumulation: false,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.95,
      hasSun: false,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: true,
      snowfallCount: 0,
      leafCount: 0,
      foliageMotion: 0.45,
      skyStops: [
        [0.0, '#040917'],
        [0.34, '#0A1836'],
        [0.68, '#132A56'],
        [1.0, '#1F4278']
      ],
      cloudDarkWarm: 'rgba(18, 36, 72, 0.78)',
      cloudDarkCool: 'rgba(11, 23, 48, 0.82)',
      cloudRim: 'rgba(130, 178, 255, 0.42)',
      mtnPalette: {
        farTop: '#1A2F52',
        farBot: '#2A4A78',
        farHaze: 'rgba(32, 62, 108, 0.30)',
        midLight: '#334866',
        midShadow: '#182438',
        midDark: '#0E1624',
        midVegetation: '#204238',
        midVegetationDark: '#10241E',
        nearLight: '#283952',
        nearShadow: '#131C2B',
        nearCrevice: '#090E17',
        nearScree: '#1E2B3E',
        nearMoss: '#18362D',
        ridgeHighlight: 'rgba(154, 198, 255, 0.34)',
        snowLight: '#587CA8',
        snowMid: '#37557D',
        snowShadow: '#203452',
        gorgeFill: '#090E17'
      },
      treeType: 'summer_forest',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 15, maxH: 20, dark: '#0E2924', hi: '#19423A', trunk: '#091414', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 17, maxH: 31, dark: '#0A1E1A', hi: '#13332C', trunk: '#060F0F', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 14, maxH: 39, dark: '#061412', hi: '#0E2621', trunk: '#040A0A', snow: false }
      ],
      groundTop: '#132B24',
      groundBot: '#091713',
      asphaltTop: '#222D3D',
      asphaltMid: '#161E2B',
      asphaltBot: '#0D121A',
      shoulderLine: 'rgba(166, 204, 255, 0.80)',
      laneDash: '#DCEBFF',
      railColor: '#364A66',
      railTop: '#9EC2F5',
      overscanFill: '#0A1836'
    },
    snow_day: {
      id: 'snow_day',
      season: 'winter',
      timeOfDay: 'День',
      lightingMode: 'day',
      theme: 'snow_day',
      themeColor: '#1E3C5C',
      name: 'ЗИМА — ДЕНЬ',
      subtitle: 'День',
      shortInfo: 'Солнце · Снег · Фонари выкл.',
      isWinter: true,
      seasonKind: 'winter',
      snowAccumulation: true,
      streetLightsOn: false,
      defaultHeadlights: false,
      hasStars: false,
      starAlpha: 0,
      hasSun: false,
      hasSummerSun: false,
      hasWinterSun: true,
      hasMoon: false,
      snowfallCount: 44,
      leafCount: 0,
      foliageMotion: 0.3,
      skyStops: [
        [0.0, '#2F6FA8'],
        [0.34, '#5697CE'],
        [0.68, '#8EC2EA'],
        [1.0, '#D8EEFC']
      ],
      cloudDarkWarm: 'rgba(116, 158, 196, 0.62)',
      cloudDarkCool: 'rgba(142, 182, 218, 0.58)',
      cloudRim: 'rgba(255, 255, 255, 0.94)',
      mtnPalette: {
        farTop: '#7FA3C4',
        farBot: '#BFD8EC',
        farHaze: 'rgba(224, 242, 255, 0.36)',
        midLight: '#7A92AA',
        midShadow: '#465C73',
        midDark: '#2C3C4D',
        midVegetation: '#4E6E82',
        midVegetationDark: '#2E4554',
        nearLight: '#687E94',
        nearShadow: '#37495C',
        nearCrevice: '#1E2A38',
        nearScree: '#52677D',
        nearMoss: '#3E5B6E',
        ridgeHighlight: 'rgba(255, 255, 255, 0.85)',
        snowLight: '#FFFFFF',
        snowMid: '#DCECF9',
        snowShadow: '#84A8C7',
        gorgeFill: '#1D2936'
      },
      treeType: 'conifer',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 15, maxH: 20, dark: '#235942', hi: '#377D5E', trunk: '#2B2326', snow: true, snowTint: '#FFFFFF' },
        { groundOffset: 3, parallax: 0.24, spacing: 16, maxH: 32, dark: '#1B4734', hi: '#2C6B4F', trunk: '#211B1E', snow: true, snowTint: '#FFFFFF' },
        { groundOffset: 8, parallax: 0.42, spacing: 13, maxH: 42, dark: '#143828', hi: '#225740', trunk: '#181316', snow: true, snowTint: '#FFFFFF' }
      ],
      groundTop: '#E5F2FC',
      groundBot: '#A8CBE8',
      asphaltTop: '#4A627A',
      asphaltMid: '#364A5E',
      asphaltBot: '#243342',
      shoulderLine: 'rgba(255, 255, 255, 0.92)',
      laneDash: '#FFFFFF',
      railColor: '#6F89A3',
      railTop: '#EBF5FF',
      overscanFill: '#5E9ED4'
    },
    winter_evening: {
      id: 'winter_evening',
      season: 'winter',
      timeOfDay: 'Вечер',
      lightingMode: 'evening',
      theme: 'winter_evening',
      themeColor: '#1E1B3A',
      name: 'ЗИМА — ВЕЧЕР',
      subtitle: 'Вечер',
      shortInfo: 'Закат и сумерки · Снег · Фонари вкл.',
      isWinter: true,
      seasonKind: 'winter',
      snowAccumulation: true,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.45,
      hasSun: true,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 54,
      leafCount: 0,
      foliageMotion: 0.35,
      skyStops: [
        [0.0, '#161533'],
        [0.30, '#38295E'],
        [0.62, '#8C4468'],
        [0.85, '#E37E54'],
        [1.0, '#FFC58C']
      ],
      cloudDarkWarm: 'rgba(138, 66, 92, 0.68)',
      cloudDarkCool: 'rgba(54, 42, 92, 0.72)',
      cloudRim: 'rgba(255, 206, 158, 0.80)',
      mtnPalette: {
        farTop: '#4F4275',
        farBot: '#9E5B6E',
        farHaze: 'rgba(244, 154, 118, 0.24)',
        midLight: '#735882',
        midShadow: '#372B52',
        midDark: '#1F1833',
        midVegetation: '#3E4C6E',
        midVegetationDark: '#232B45',
        nearLight: '#5C4873',
        nearShadow: '#2B2040',
        nearCrevice: '#151024',
        nearScree: '#46375C',
        nearMoss: '#323E5E',
        ridgeHighlight: 'rgba(255, 214, 174, 0.68)',
        snowLight: '#FFF0E0',
        snowMid: '#D4BBE6',
        snowShadow: '#6A5E94',
        gorgeFill: '#151024'
      },
      treeType: 'conifer',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 15, maxH: 20, dark: '#213B4A', hi: '#355B6E', trunk: '#241B2E', snow: true, snowTint: '#FFEAD8' },
        { groundOffset: 3, parallax: 0.24, spacing: 16, maxH: 32, dark: '#192E3D', hi: '#29485C', trunk: '#1C1424', snow: true, snowTint: '#F4E4F8' },
        { groundOffset: 8, parallax: 0.42, spacing: 13, maxH: 42, dark: '#12212E', hi: '#1E3647', trunk: '#140E1A', snow: true, snowTint: '#E5DCF5' }
      ],
      groundTop: '#C4CCE8',
      groundBot: '#6871A3',
      asphaltTop: '#333B59',
      asphaltMid: '#232840',
      asphaltBot: '#16192B',
      shoulderLine: 'rgba(255, 224, 194, 0.88)',
      laneDash: '#FFF5EB',
      railColor: '#565A82',
      railTop: '#FFD4A8',
      overscanFill: '#291E47'
    },
    snow_night: {
      id: 'snow_night',
      season: 'winter',
      timeOfDay: 'Ночь',
      lightingMode: 'night',
      theme: 'snow_night',
      themeColor: '#111629',
      name: 'ЗИМА — НОЧЬ',
      subtitle: 'Ночь',
      shortInfo: 'Холодная ночь · Снегопад · Фонари вкл.',
      isWinter: true,
      seasonKind: 'winter',
      snowAccumulation: true,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.92,
      hasSun: false,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 66,
      leafCount: 0,
      foliageMotion: 0.35,
      skyStops: [
        [0.0, '#09091C'],
        [0.32, '#161638'],
        [0.65, '#262459'],
        [0.88, '#373C75'],
        [1.0, '#53629C']
      ],
      cloudDarkWarm: 'rgba(34, 34, 72, 0.78)',
      cloudDarkCool: 'rgba(20, 22, 48, 0.82)',
      cloudRim: 'rgba(196, 206, 255, 0.56)',
      mtnPalette: {
        farTop: '#292A54',
        farBot: '#464A7D',
        farHaze: 'rgba(72, 82, 136, 0.28)',
        midLight: '#43436E',
        midShadow: '#232342',
        midDark: '#131326',
        midVegetation: '#2A385C',
        midVegetationDark: '#161F36',
        nearLight: '#36375E',
        nearShadow: '#1B1B36',
        nearCrevice: '#0D0D1C',
        nearScree: '#292A4A',
        nearMoss: '#202B47',
        ridgeHighlight: 'rgba(214, 224, 255, 0.52)',
        snowLight: '#DCE3FF',
        snowMid: '#9DA8D9',
        snowShadow: '#4C5485',
        gorgeFill: '#0D0D1C'
      },
      treeType: 'conifer',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 15, maxH: 20, dark: '#173E34', hi: '#276152', trunk: '#0D1C2B', snow: true, snowTint: '#DCE4FF' },
        { groundOffset: 3, parallax: 0.24, spacing: 16, maxH: 32, dark: '#12332B', hi: '#205246', trunk: '#091420', snow: true, snowTint: '#EAEEFF' },
        { groundOffset: 8, parallax: 0.42, spacing: 13, maxH: 42, dark: '#0D2620', hi: '#184036', trunk: '#060D16', snow: true, snowTint: '#F5F7FF' }
      ],
      groundTop: '#A5C6E3',
      groundBot: '#46688A',
      asphaltTop: '#243547',
      asphaltMid: '#182433',
      asphaltBot: '#0F1722',
      shoulderLine: 'rgba(216, 238, 255, 0.85)',
      laneDash: '#E8F4FF',
      railColor: '#435D78',
      railTop: '#B8DCFA',
      overscanFill: '#12122B'
    },
    autumn_day: {
      id: 'autumn_day',
      season: 'autumn',
      timeOfDay: 'День',
      lightingMode: 'day',
      theme: 'autumn_day',
      themeColor: '#221810',
      name: 'ОСЕНЬ — ДЕНЬ',
      subtitle: 'День',
      shortInfo: 'Листопад · Облака · Фонари выкл.',
      isWinter: false,
      seasonKind: 'autumn',
      snowAccumulation: false,
      streetLightsOn: false,
      defaultHeadlights: false,
      hasStars: false,
      starAlpha: 0,
      hasSun: false,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 0,
      leafCount: 34,
      leafColors: ['#F2A922', '#E86A17', '#C93B2B', '#FFD15C'],
      foliageMotion: 0.9,
      skyStops: [
        [0.0, '#6B7D8C'],
        [0.36, '#8FA1AD'],
        [0.72, '#B9C4C9'],
        [1.0, '#E3DFD3']
      ],
      cloudDarkWarm: 'rgba(130, 128, 124, 0.72)',
      cloudDarkCool: 'rgba(104, 116, 126, 0.70)',
      cloudRim: 'rgba(248, 244, 232, 0.85)',
      mtnPalette: {
        farTop: '#7B7770',
        farBot: '#B8B0A2',
        farHaze: 'rgba(228, 222, 206, 0.30)',
        midLight: '#8F7759',
        midShadow: '#4F4032',
        midDark: '#30261E',
        midVegetation: '#B57B28',
        midVegetationDark: '#784A1B',
        nearLight: '#7A634A',
        nearShadow: '#423326',
        nearCrevice: '#241B14',
        nearScree: '#66523D',
        nearMoss: '#9C6322',
        ridgeHighlight: 'rgba(242, 232, 206, 0.62)',
        snowLight: '#E5B24C',
        snowMid: '#B86925',
        snowShadow: '#6E321C',
        gorgeFill: '#241B14'
      },
      treeType: 'autumn_deciduous',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 16, maxH: 21, dark: '#A85A1B', hi: '#E89B25', trunk: '#4A2E1B', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 18, maxH: 32, dark: '#8F3E1D', hi: '#D96B27', trunk: '#3B2314', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 15, maxH: 40, dark: '#6E2B19', hi: '#B84A23', trunk: '#2B180D', snow: false }
      ],
      groundTop: '#8C6227',
      groundBot: '#4D3314',
      asphaltTop: '#4A494D',
      asphaltMid: '#343338',
      asphaltBot: '#212024',
      shoulderLine: 'rgba(245, 206, 130, 0.86)',
      laneDash: '#F5EFE2',
      railColor: '#5E5348',
      railTop: '#D4B483',
      overscanFill: '#7D8E99'
    },
    autumn_evening: {
      id: 'autumn_evening',
      season: 'autumn',
      timeOfDay: 'Вечер',
      lightingMode: 'evening',
      theme: 'autumn_evening',
      themeColor: '#220F0E',
      name: 'ОСЕНЬ — ВЕЧЕР',
      subtitle: 'Вечер',
      shortInfo: 'Золотой закат · Листья · Фонари вкл.',
      isWinter: false,
      seasonKind: 'autumn',
      snowAccumulation: false,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.35,
      hasSun: true,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: false,
      snowfallCount: 0,
      leafCount: 40,
      leafColors: ['#FFB338', '#FF6E24', '#D63227', '#FFE07D'],
      foliageMotion: 1.05,
      skyStops: [
        [0.0, '#290E18'],
        [0.25, '#6E1E22'],
        [0.54, '#C94E22'],
        [0.82, '#FF9630'],
        [1.0, '#FFD470']
      ],
      cloudDarkWarm: 'rgba(148, 48, 32, 0.68)',
      cloudDarkCool: 'rgba(84, 24, 34, 0.66)',
      cloudRim: 'rgba(255, 212, 112, 0.86)',
      mtnPalette: {
        farTop: '#6E2E32',
        farBot: '#BD5E35',
        farHaze: 'rgba(255, 166, 78, 0.25)',
        midLight: '#944A29',
        midShadow: '#451C18',
        midDark: '#260E0D',
        midVegetation: '#B85C1E',
        midVegetationDark: '#692C12',
        nearLight: '#783922',
        nearShadow: '#381512',
        nearCrevice: '#1C0A09',
        nearScree: '#5C2919',
        nearMoss: '#964719',
        ridgeHighlight: 'rgba(255, 206, 118, 0.62)',
        snowLight: '#FFD27D',
        snowMid: '#E67A2E',
        snowShadow: '#8C2E1E',
        gorgeFill: '#1C0A09'
      },
      treeType: 'autumn_deciduous',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 16, maxH: 21, dark: '#9C4216', hi: '#F28E22', trunk: '#3B1D12', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 18, maxH: 32, dark: '#7D2C16', hi: '#D45B1E', trunk: '#2E150C', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 15, maxH: 40, dark: '#591C12', hi: '#A63A19', trunk: '#210E08', snow: false }
      ],
      groundTop: '#5E2E14',
      groundBot: '#2E1508',
      asphaltTop: '#3D2729',
      asphaltMid: '#29191B',
      asphaltBot: '#180E10',
      shoulderLine: 'rgba(255, 174, 76, 0.84)',
      laneDash: '#FFF0D6',
      railColor: '#5E3228',
      railTop: '#FFAE4C',
      overscanFill: '#45151E'
    },
    autumn_night: {
      id: 'autumn_night',
      season: 'autumn',
      timeOfDay: 'Ночь',
      lightingMode: 'night',
      theme: 'autumn_night',
      themeColor: '#140E1A',
      name: 'ОСЕНЬ — НОЧЬ',
      subtitle: 'Ночь',
      shortInfo: 'Силуэты крон · Листья · Фонари вкл.',
      isWinter: false,
      seasonKind: 'autumn',
      snowAccumulation: false,
      streetLightsOn: true,
      defaultHeadlights: true,
      hasStars: true,
      starAlpha: 0.82,
      hasSun: false,
      hasSummerSun: false,
      hasWinterSun: false,
      hasMoon: true,
      snowfallCount: 0,
      leafCount: 24,
      leafColors: ['#C97B24', '#A64B1E', '#7D3022', '#E0A138'],
      foliageMotion: 0.65,
      skyStops: [
        [0.0, '#070612'],
        [0.34, '#130F26'],
        [0.68, '#23193B'],
        [1.0, '#38254F']
      ],
      cloudDarkWarm: 'rgba(38, 24, 54, 0.78)',
      cloudDarkCool: 'rgba(20, 15, 34, 0.82)',
      cloudRim: 'rgba(186, 148, 224, 0.44)',
      mtnPalette: {
        farTop: '#261D3B',
        farBot: '#3E2E59',
        farHaze: 'rgba(64, 46, 92, 0.28)',
        midLight: '#3D304F',
        midShadow: '#20182E',
        midDark: '#120D1C',
        midVegetation: '#472E24',
        midVegetationDark: '#261714',
        nearLight: '#332642',
        nearShadow: '#191224',
        nearCrevice: '#0D0914',
        nearScree: '#291E36',
        nearMoss: '#38241D',
        ridgeHighlight: 'rgba(196, 162, 232, 0.36)',
        snowLight: '#66527D',
        snowMid: '#443557',
        snowShadow: '#261D33',
        gorgeFill: '#0D0914'
      },
      treeType: 'autumn_deciduous',
      treeLayers: [
        { groundOffset: 1, parallax: 0.14, spacing: 16, maxH: 21, dark: '#24181E', hi: '#4A2B26', trunk: '#120C10', snow: false },
        { groundOffset: 3, parallax: 0.24, spacing: 18, maxH: 32, dark: '#1B1218', hi: '#38201E', trunk: '#0D090C', snow: false },
        { groundOffset: 8, parallax: 0.42, spacing: 15, maxH: 40, dark: '#120C12', hi: '#261516', trunk: '#080608', snow: false }
      ],
      groundTop: '#241918',
      groundBot: '#120C0C',
      asphaltTop: '#26212E',
      asphaltMid: '#18151F',
      asphaltBot: '#0E0C12',
      shoulderLine: 'rgba(218, 178, 134, 0.78)',
      laneDash: '#EFE6F5',
      railColor: '#3E334A',
      railTop: '#C49BE0',
      overscanFill: '#120D21'
    }
  };

  const MAP_CATEGORIES = [
    { id: 'summer', title: 'ЛЕТНИЕ ТРАССЫ', maps: ['summer_day', 'sunset', 'summer_night'] },
    { id: 'winter', title: 'ЗИМНИЕ ТРАССЫ', maps: ['snow_day', 'winter_evening', 'snow_night'] },
    { id: 'autumn', title: 'ОСЕННИЕ ТРАССЫ', maps: ['autumn_day', 'autumn_evening', 'autumn_night'] }
  ];

  const MAP_ORDER = MAP_CATEGORIES.flatMap(c => c.maps);
  const MAP_STORAGE_KEY = 'synth_drive_map_v1';
  let currentMapId = localStorage.getItem(MAP_STORAGE_KEY);
  if (!MAPS_CONFIG[currentMapId]) {
    currentMapId = 'sunset';
  }
  let pendingMapId = currentMapId;

  function getActiveMap() {
    return MAPS_CONFIG[currentMapId] || MAPS_CONFIG.sunset;
  }

  function applyMapTheme(mapCfg) {
    document.body.setAttribute('data-theme', mapCfg.theme || mapCfg.id || 'sunset');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && mapCfg.themeColor) {
      metaTheme.setAttribute('content', mapCfg.themeColor);
    }
  }

  const SNOW_DIRT_THRESHOLDS = {
    lightKm: 0.50,
    heavyKm: 2.0
  };

  const carDirtState = {
    level: 0,
    label: 'ЧИСТО',
    snowProgress: 0
  };

  const PIXEL_SCALE = 3;
  let width = 0;
  let height = 0;

  function getViewportSize() {
    if (window.visualViewport) {
      return {
        w: Math.round(window.visualViewport.width),
        h: Math.round(window.visualViewport.height)
      };
    }
    return {
      w: Math.round(window.innerWidth || document.documentElement.clientWidth),
      h: Math.round(window.innerHeight || document.documentElement.clientHeight)
    };
  }

  function resize() {
    const vp = getViewportSize();
    width = Math.max(1, Math.floor(vp.w / PIXEL_SCALE));
    height = Math.max(1, Math.floor(vp.h / PIXEL_SCALE));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  resize();

  /* =========================================================================
     1. ПОЛНАЯ ПЕРЕРАБОТКА ГОР — КЭШИРОВАННЫЕ МНОГОСЛОЙНЫЕ ПИКСЕЛЬНЫЕ МАССИВЫ
     - Дальний план (0.035x): высокие массивы, атмосферная дымка, мягкий контраст
     - Средний план (0.075x): хребты, освещённые и затенённые склоны, сезонный покров
     - Ближний план (0.13x): скальные выступы, трещины, осыпи, ущелья
     - Дополнительные детали (0.19x): одиночные скалы и малые холмы для глубины
     ========================================================================= */

  const mountainCache = new Map();

  function pseudoNoise1D(x, seed) {
    const n = Math.sin(x * 12.9898 + seed * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  function smoothNoise1D(x, seed) {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return pseudoNoise1D(i, seed) * (1 - u) + pseudoNoise1D(i + 1, seed) * u;
  }

  function fbm1D(x, seed, octaves = 4) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      val += smoothNoise1D(x * freq, seed + o * 19.31) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.07;
    }
    return val / norm;
  }

  function ridgedFbm1D(x, seed, octaves = 4) {
    let val = 0;
    let amp = 0.52;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      const n = smoothNoise1D(x * freq, seed + o * 31.7);
      const ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
      val += ridge * ridge * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.13;
    }
    return val / norm;
  }

  // Несимметричный многомасштабный профиль горного массива с пиками, хребтами и ущельями
  function sampleMountainProfile(worldCoord, layerKind, seed) {
    if (layerKind === 'far') {
      const macro = fbm1D(worldCoord * 0.0042, seed + 1.1, 4);
      const ridge = ridgedFbm1D(worldCoord * 0.0085, seed + 4.7, 4);
      const detail = smoothNoise1D(worldCoord * 0.024, seed + 9.2);
      // Чередование высоких массивов и глубоких седловин/ущелий
      const valleyMod = 0.58 + 0.42 * Math.sin(worldCoord * 0.0023 + seed);
      const h = (macro * 0.42 + ridge * 0.48 + detail * 0.10) * valleyMod;
      return Math.max(0.14, Math.min(1.0, h));
    }

    if (layerKind === 'mid') {
      const macro = fbm1D(worldCoord * 0.0068, seed + 11.3, 4);
      const crag = ridgedFbm1D(worldCoord * 0.0145, seed + 17.9, 4);
      const terrace = Math.sin(worldCoord * 0.019 + macro * 3.4) * 0.07;
      const notch = Math.pow(Math.abs(Math.sin(worldCoord * 0.0052 + seed * 0.7)), 0.65);
      const h = (macro * 0.36 + crag * 0.54 + terrace + 0.06) * (0.65 + 0.35 * notch);
      return Math.max(0.12, Math.min(1.0, h));
    }

    if (layerKind === 'near') {
      const ridge = ridgedFbm1D(worldCoord * 0.019, seed + 23.4, 4);
      const rockStep = Math.floor(smoothNoise1D(worldCoord * 0.045, seed + 29.1) * 5) / 5;
      const micro = smoothNoise1D(worldCoord * 0.085, seed + 37.8);
      // Естественные провалы / ущелья между скальными отрогами
      const gorgeWave = Math.sin(worldCoord * 0.0082 + seed * 1.4);
      const gorgeCut = gorgeWave < -0.68 ? (gorgeWave + 0.68) * 0.55 : 0;
      const h = (ridge * 0.62 + rockStep * 0.24 + micro * 0.14) + gorgeCut;
      return Math.max(0.06, Math.min(1.0, h));
    }

    // 'detail' — дополнительные скальные выступы и малые вершины
    const spur = ridgedFbm1D(worldCoord * 0.028, seed + 43.2, 3);
    const cluster = smoothNoise1D(worldCoord * 0.011, seed + 51.6);
    const mask = cluster > 0.46 ? Math.min(1, (cluster - 0.46) * 2.6) : 0.15;
    return Math.max(0.03, Math.min(1.0, spur * mask));
  }

  function buildMountainStripCanvas(mapCfg, layerKind, maxHeightPx, tileWidthPx) {
    const stripCanvas = document.createElement('canvas');
    const padTop = 10;
    stripCanvas.width = tileWidthPx;
    stripCanvas.height = maxHeightPx + padTop;
    const sCtx = stripCanvas.getContext('2d');
    const baseY = stripCanvas.height - 1;
    const pal = mapCfg.mtnPalette;

    const seedMap = { far: 101, mid: 202, near: 303, detail: 404 };
    const seed = seedMap[layerKind] || 101;

    const heights = new Array(tileWidthPx);
    for (let x = 0; x < tileWidthPx; x++) {
      const normH = sampleMountainProfile(x, layerKind, seed);
      heights[x] = Math.max(4, Math.round(normH * maxHeightPx));
    }

    if (layerKind === 'far') {
      const farGrad = sCtx.createLinearGradient(0, baseY - maxHeightPx, 0, baseY);
      farGrad.addColorStop(0, pal.farTop);
      farGrad.addColorStop(1, pal.farBot);

      sCtx.beginPath();
      sCtx.moveTo(0, baseY);
      for (let x = 0; x < tileWidthPx; x++) {
        sCtx.lineTo(x, baseY - heights[x]);
      }
      sCtx.lineTo(tileWidthPx, baseY);
      sCtx.closePath();
      sCtx.fillStyle = farGrad;
      sCtx.fill();

      // Мягкие теневые склоны дальнего хребта для глубины без визуального шума
      for (let x = 1; x < tileWidthPx - 1; x++) {
        const slope = heights[x + 1] - heights[x - 1];
        const topY = baseY - heights[x];
        if (slope < -0.6) {
          sCtx.fillStyle = 'rgba(18, 26, 46, 0.14)';
          sCtx.fillRect(x, topY + 2, 1, Math.max(2, Math.floor(heights[x] * 0.65)));
        } else if (slope > 0.7) {
          sCtx.fillStyle = 'rgba(255, 245, 220, 0.09)';
          sCtx.fillRect(x, topY + 1, 1, Math.max(2, Math.floor(heights[x] * 0.45)));
        }
      }

      // Атмосферная дымка у основания дальних гор
      const hazeGrad = sCtx.createLinearGradient(0, baseY - Math.floor(maxHeightPx * 0.45), 0, baseY);
      hazeGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      hazeGrad.addColorStop(1, pal.farHaze);
      sCtx.fillStyle = hazeGrad;
      sCtx.fillRect(0, baseY - Math.floor(maxHeightPx * 0.45), tileWidthPx, Math.floor(maxHeightPx * 0.45));
      return stripCanvas;
    }

    // Для средних и ближних гор строим структурированные склоны, уступы и сезонные материалы
    for (let x = 0; x < tileWidthPx; x++) {
      const h = heights[x];
      const topY = baseY - h;
      const prevH = heights[(x - 1 + tileWidthPx) % tileWidthPx];
      const nextH = heights[(x + 1) % tileWidthPx];
      const slope = nextH - prevH;

      // Освещённый склон (слева/вверх) против затенённого склона
      const litRatio = Math.max(0.15, Math.min(0.85, 0.5 + slope * 0.14));
      const litH = Math.floor(h * litRatio);

      const lightCol = layerKind === 'mid' ? pal.midLight : (layerKind === 'near' ? pal.nearLight : pal.midLight);
      const shadowCol = layerKind === 'mid' ? pal.midShadow : (layerKind === 'near' ? pal.nearShadow : pal.midShadow);
      const darkCol = layerKind === 'mid' ? pal.midDark : (layerKind === 'near' ? pal.nearCrevice : pal.midDark);

      // Затенённая база и склон
      sCtx.fillStyle = shadowCol;
      sCtx.fillRect(x, topY, 1, h);

      // Нижняя тёмная скальная осыпь/ущелье
      const baseBandH = Math.max(3, Math.floor(h * 0.24));
      sCtx.fillStyle = darkCol;
      sCtx.fillRect(x, baseY - baseBandH, 1, baseBandH);

      // Освещённый склон
      if (litH > 1) {
        sCtx.fillStyle = lightCol;
        sCtx.fillRect(x, topY, 1, litH);
      }

      // Ступенчатые скальные уступы (террасы) по склону
      const ledgePhase = Math.abs(Math.sin(x * 0.055 + seed));
      if (h > 14 && ledgePhase > 0.72) {
        const ledgeY = topY + Math.floor(h * (0.28 + 0.35 * ((x % 7) / 6)));
        sCtx.fillStyle = darkCol;
        sCtx.fillRect(x, ledgeY, 1, 2);
        if (slope >= -0.2) {
          sCtx.fillStyle = pal.ridgeHighlight;
          sCtx.fillRect(x, ledgeY - 1, 1, 1);
        }
      }

      // Сезонная обработка: Зима (снег на гребнях и полках), Осень (охристая/оранжевая растительность), Лето (зелёные склоны)
      if (mapCfg.isWinter) {
        const isGentleRidge = Math.abs(slope) < 2.2;
        const snowDepth = isGentleRidge
          ? Math.max(3, Math.floor(h * (0.28 + 0.18 * smoothNoise1D(x * 0.03, seed + 5))))
          : Math.max(1, Math.floor(h * 0.14));
        const cappedSnow = Math.min(h - 4, snowDepth);

        if (cappedSnow > 0) {
          sCtx.fillStyle = slope >= -0.4 ? pal.snowLight : pal.snowMid;
          sCtx.fillRect(x, topY, 1, Math.max(1, Math.floor(cappedSnow * 0.65)));
          if (cappedSnow > 2) {
            sCtx.fillStyle = pal.snowShadow;
            sCtx.fillRect(x, topY + Math.floor(cappedSnow * 0.65), 1, Math.max(1, Math.floor(cappedSnow * 0.35)));
          }
        }

        // Снежные карманы на пологих участках средней высоты
        const shelfNoise = smoothNoise1D(x * 0.04, seed + 88);
        if (h > 18 && shelfNoise > 0.66 && Math.abs(slope) < 1.5) {
          const shelfY = topY + Math.floor(h * 0.45);
          sCtx.fillStyle = pal.snowMid;
          sCtx.fillRect(x, shelfY, 1, 2);
          sCtx.fillStyle = pal.snowLight;
          sCtx.fillRect(x, shelfY - 1, 1, 1);
        }
      } else if (mapCfg.seasonKind === 'autumn') {
        const vegWave = smoothNoise1D(x * 0.025, seed + 61);
        const vegZone = vegWave > 0.36 ? Math.floor(h * Math.min(0.55, (vegWave - 0.36) * 1.4)) : 0;
        if (vegZone > 2 && Math.abs(slope) < 2.6) {
          const vegStart = Math.max(topY + 2, baseY - vegZone);
          sCtx.fillStyle = slope >= 0 ? pal.midVegetation : pal.midVegetationDark;
          sCtx.fillRect(x, vegStart, 1, baseY - vegStart);
        }
      } else {
        // Летние горы: растительность на пологих склонах и у подножия, камни на крутых обрывах
        const grassWave = smoothNoise1D(x * 0.028, seed + 71);
        const isCliff = Math.abs(slope) > 2.2;
        if (!isCliff && grassWave > 0.42) {
          const grassH = Math.max(2, Math.floor(h * Math.min(0.46, (grassWave - 0.42) * 1.25)));
          const grassTop = Math.max(topY + 3, baseY - grassH);
          sCtx.fillStyle = slope >= 0 ? pal.midVegetation : pal.midVegetationDark;
          sCtx.fillRect(x, grassTop, 1, baseY - grassTop);
        }
      }

      // Чёткая линия гребня
      sCtx.fillStyle = pal.ridgeHighlight;
      sCtx.fillRect(x, topY, 1, 1);
    }

    // Естественные трещины и ущелья на ближнем и среднем планах
    if (layerKind === 'near' || layerKind === 'mid') {
      const crackStep = layerKind === 'near' ? 19 : 29;
      for (let cx = 8; cx < tileWidthPx - 4; cx += crackStep) {
        const n = pseudoNoise1D(cx, seed + 131);
        if (n < 0.32) continue;
        const hAtX = heights[cx];
        if (hAtX < 14) continue;
        const startY = baseY - Math.floor(hAtX * (0.55 + n * 0.25));
        const len = Math.min(hAtX - 4, 6 + Math.floor(n * 11));
        const drift = n > 0.65 ? 1 : -1;

        for (let step = 0; step < len; step++) {
          const px = (cx + Math.floor(step * 0.25 * drift) + tileWidthPx) % tileWidthPx;
          const py = startY + step;
          if (py < baseY - 1) {
            sCtx.fillStyle = pal.nearCrevice;
            sCtx.fillRect(px, py, 1, 1);
            const hiX = (px + 1) % tileWidthPx;
            sCtx.fillStyle = 'rgba(255, 245, 225, 0.14)';
            sCtx.fillRect(hiX, py, 1, 1);
          }
        }
      }
    }

    return stripCanvas;
  }

  function getCachedMountainLayer(mapCfg, layerKind, maxHeightPx) {
    const clampedH = Math.max(18, Math.min(130, Math.round(maxHeightPx)));
    const tileW = 512;
    const key = `${mapCfg.id}:${layerKind}:${clampedH}:${tileW}`;
    if (!mountainCache.has(key)) {
      const built = buildMountainStripCanvas(mapCfg, layerKind, clampedH, tileW);
      mountainCache.set(key, { canvas: built, tileW });
    }
    return mountainCache.get(key);
  }

  function drawTiledMountainLayer(layerEntry, horizonY, parallaxScroll, yLift = 0) {
    const { canvas: strip, tileW } = layerEntry;
    const drawBaseY = horizonY - yLift;
    const drawTopY = drawBaseY - strip.height;
    const offset = ((parallaxScroll % tileW) + tileW) % tileW;

    for (let x = -offset; x < width + tileW; x += tileW) {
      ctx.drawImage(strip, Math.floor(x), Math.floor(drawTopY));
    }
  }

  function drawMountains(horizonY, sunX, mapCfg) {
    const farMaxH = Math.max(26, Math.min(66, Math.floor(horizonY * 0.56)));
    const midMaxH = Math.max(32, Math.min(78, Math.floor(horizonY * 0.68)));
    const nearMaxH = Math.max(22, Math.min(54, Math.floor(horizonY * 0.46)));
    const detailMaxH = Math.max(16, Math.min(36, Math.floor(horizonY * 0.30)));

    // 1. Дальний план — массивные горные хребты с низкой контрастностью
    const farLayer = getCachedMountainLayer(mapCfg, 'far', farMaxH);
    drawTiledMountainLayer(farLayer, horizonY, worldX * 0.035, 2);

    // 2. Средний план — выраженные склоны, пики и сезонные детали
    const midLayer = getCachedMountainLayer(mapCfg, 'mid', midMaxH);
    drawTiledMountainLayer(midLayer, horizonY, worldX * 0.075, 0);

    // Лёгкий световой акцент со стороны солнца/заката/рассвета на горной гряде
    if (mapCfg.hasSun || mapCfg.hasSummerSun || mapCfg.hasWinterSun) {
      const sunTint = ctx.createRadialGradient(sunX, horizonY - midMaxH * 0.55, 8, sunX, horizonY - midMaxH * 0.35, width * 0.42);
      if (mapCfg.lightingMode === 'evening') {
        sunTint.addColorStop(0, 'rgba(255, 178, 86, 0.14)');
        sunTint.addColorStop(1, 'rgba(255, 120, 40, 0)');
      } else {
        sunTint.addColorStop(0, 'rgba(255, 252, 224, 0.12)');
        sunTint.addColorStop(1, 'rgba(255, 252, 224, 0)');
      }
      ctx.fillStyle = sunTint;
      ctx.fillRect(0, horizonY - midMaxH - 12, width, midMaxH + 14);
    }

    // 3. Ближний план — скалы, выступы и рельеф у горизонта
    const nearLayer = getCachedMountainLayer(mapCfg, 'near', nearMaxH);
    drawTiledMountainLayer(nearLayer, horizonY + 1, worldX * 0.13, 0);

    // 4. Дополнительные скальные выступы для глубины сцены
    const detailLayer = getCachedMountainLayer(mapCfg, 'detail', detailMaxH);
    drawTiledMountainLayer(detailLayer, horizonY + 2, worldX * 0.19, 0);
  }

  /* =========================================================================
     ПРЕВЬЮ КАРТ В МЕНЮ (БЕЗ ВОДОПАДОВ, С НОВЫМИ ГОРАМИ)
     ========================================================================= */

  function renderSingleMapThumbnail(thumbCanvas, mapId) {
    if (!thumbCanvas) return;
    const mCfg = MAPS_CONFIG[mapId] || MAPS_CONFIG.sunset;
    const tCtx = thumbCanvas.getContext('2d');
    const tw = thumbCanvas.width;
    const th = thumbCanvas.height;
    const hY = Math.floor(th * 0.56);

    const g = tCtx.createLinearGradient(0, 0, 0, hY);
    mCfg.skyStops.forEach(([stop, col]) => g.addColorStop(stop, col));
    tCtx.fillStyle = g;
    tCtx.fillRect(0, 0, tw, hY);

    if (mCfg.hasSun) {
      tCtx.fillStyle = '#FFE066';
      tCtx.beginPath();
      tCtx.arc(Math.floor(tw * 0.72), Math.floor(hY * 0.42), 10, 0, Math.PI * 2);
      tCtx.fill();
    } else if (mCfg.hasWinterSun || mCfg.hasSummerSun) {
      tCtx.fillStyle = mCfg.hasSummerSun ? '#FFF3A8' : '#FFFDF5';
      tCtx.beginPath();
      tCtx.arc(Math.floor(tw * 0.80), Math.floor(hY * 0.28), 6, 0, Math.PI * 2);
      tCtx.fill();
    } else if (mCfg.hasMoon) {
      tCtx.fillStyle = '#E6F0FF';
      tCtx.beginPath();
      tCtx.arc(Math.floor(tw * 0.78), Math.floor(hY * 0.30), 6, 0, Math.PI * 2);
      tCtx.fill();
    }

    if (mCfg.hasStars) {
      tCtx.fillStyle = '#E6F4FF';
      tCtx.fillRect(14, 7, 2, 2);
      tCtx.fillRect(42, 12, 1, 1);
      tCtx.fillRect(78, 6, 2, 2);
      tCtx.fillRect(105, 14, 1, 1);
    }

    const pal = mCfg.mtnPalette;
    tCtx.fillStyle = pal.farTop;
    tCtx.beginPath();
    tCtx.moveTo(0, hY);
    tCtx.lineTo(24, hY - 17);
    tCtx.lineTo(54, hY - 9);
    tCtx.lineTo(88, hY - 21);
    tCtx.lineTo(124, hY - 11);
    tCtx.lineTo(tw, hY - 16);
    tCtx.lineTo(tw, hY);
    tCtx.closePath();
    tCtx.fill();

    tCtx.fillStyle = pal.midShadow;
    tCtx.beginPath();
    tCtx.moveTo(0, hY);
    tCtx.lineTo(18, hY - 11);
    tCtx.lineTo(42, hY - 15);
    tCtx.lineTo(68, hY - 6);
    tCtx.lineTo(102, hY - 18);
    tCtx.lineTo(136, hY - 8);
    tCtx.lineTo(tw, hY - 12);
    tCtx.lineTo(tw, hY);
    tCtx.closePath();
    tCtx.fill();

    if (mCfg.isWinter) {
      tCtx.fillStyle = pal.snowLight;
      tCtx.fillRect(16, hY - 12, 5, 2);
      tCtx.fillRect(40, hY - 15, 6, 2);
      tCtx.fillRect(99, hY - 18, 6, 2);
    } else if (mCfg.seasonKind === 'autumn') {
      tCtx.fillStyle = pal.midVegetation;
      tCtx.fillRect(0, hY - 4, tw, 4);
    } else {
      tCtx.fillStyle = pal.midVegetation;
      tCtx.fillRect(0, hY - 3, tw, 3);
    }

    for (let x = 4; x < tw; x += 12) {
      const tCol = mCfg.treeType === 'autumn_deciduous'
        ? mCfg.treeLayers[2].hi
        : mCfg.treeLayers[2].dark;
      tCtx.fillStyle = tCol;
      if ((mCfg.treeType === 'summer_forest' || mCfg.treeType === 'autumn_deciduous') && x % 24 === 4) {
        tCtx.beginPath();
        tCtx.arc(x, hY - 4, 4.5, 0, Math.PI * 2);
        tCtx.fill();
      } else {
        tCtx.beginPath();
        tCtx.moveTo(x - 5, hY + 2);
        tCtx.lineTo(x, hY - 10);
        tCtx.lineTo(x + 5, hY + 2);
        tCtx.closePath();
        tCtx.fill();
        if (mCfg.isWinter) {
          tCtx.fillStyle = mCfg.treeLayers[2].snowTint || '#FFFFFF';
          tCtx.fillRect(x - 2, hY - 7, 4, 2);
        }
      }
    }

    tCtx.fillStyle = mCfg.groundTop;
    tCtx.fillRect(0, hY + 2, tw, th - hY - 2);

    const rTop = hY + Math.floor((th - hY) * 0.25);
    tCtx.fillStyle = mCfg.asphaltMid;
    tCtx.fillRect(0, rTop, tw, th - rTop);

    tCtx.fillStyle = mCfg.laneDash;
    const midLine = rTop + Math.floor((th - rTop) * 0.48);
    for (let dx = 4; dx < tw; dx += 18) {
      tCtx.fillRect(dx, midLine, 9, 2);
    }

    const lampX = Math.floor(tw * 0.35);
    tCtx.fillStyle = '#2B3A4A';
    tCtx.fillRect(lampX, rTop - 22, 2, 22);
    tCtx.fillStyle = mCfg.streetLightsOn ? '#FFE680' : '#7D92A6';
    tCtx.fillRect(lampX - 1, rTop - 23, 5, 2);
    if (mCfg.streetLightsOn) {
      tCtx.fillStyle = 'rgba(255, 214, 102, 0.28)';
      tCtx.fillRect(lampX - 8, rTop - 6, 18, 12);
    }
  }

  function updateMapPreviewBanner(mapId) {
    const cfg = MAPS_CONFIG[mapId] || MAPS_CONFIG.sunset;
    const nameEl = document.getElementById('mapPreviewName');
    const infoEl = document.getElementById('mapPreviewInfo');
    const prevCanvas = document.getElementById('mapPreviewCanvas');
    if (nameEl) nameEl.textContent = cfg.name;
    if (infoEl) infoEl.textContent = cfg.shortInfo || `${cfg.timeOfDay} · Фонари: ${cfg.streetLightsOn ? 'ВКЛ' : 'ВЫКЛ'}`;
    renderSingleMapThumbnail(prevCanvas, mapId);
  }

  function renderMapThumbnails() {
    MAP_ORDER.forEach(mapId => {
      renderSingleMapThumbnail(document.getElementById(`mapThumb_${mapId}`), mapId);
    });
    updateMapPreviewBanner(pendingMapId);
  }

  function buildMapCardsUI() {
    if (!mapCardsGrid) return;
    mapCardsGrid.innerHTML = '';
    MAP_CATEGORIES.forEach(cat => {
      const block = document.createElement('div');
      block.className = 'map-category-block';
      block.dataset.season = cat.id;

      const header = document.createElement('div');
      header.className = 'map-category-header';
      header.innerHTML = `
        <span class="map-category-title">${cat.title}</span>
        <span class="map-category-count">3 КАРТЫ</span>
      `;
      block.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'map-grid';

      cat.maps.forEach(mapId => {
        const cfg = MAPS_CONFIG[mapId];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'map-select-card' + (pendingMapId === mapId ? ' selected' : '');
        card.dataset.mapId = mapId;
        card.innerHTML = `
          <canvas class="map-thumb" id="mapThumb_${mapId}" width="160" height="76"></canvas>
          <div class="map-card-title">${cfg.name}</div>
          <span class="map-card-sub">${cfg.subtitle}</span>
        `;
        card.addEventListener('click', () => {
          initAudio();
          pendingMapId = mapId;
          document.querySelectorAll('.map-select-card').forEach(el => {
            el.classList.toggle('selected', el.dataset.mapId === pendingMapId);
          });
          updateMapPreviewBanner(pendingMapId);
        });
        grid.appendChild(card);
      });

      block.appendChild(grid);
      mapCardsGrid.appendChild(block);
    });
    renderMapThumbnails();
  }

  function openMapMenu() {
    initAudio();
    pendingMapId = currentMapId;
    buildMapCardsUI();
    mapModal.classList.remove('hidden');
  }

  if (mapMenuOpenBtn) {
    mapMenuOpenBtn.addEventListener('click', openMapMenu);
  }

  if (settingsMapBtn) {
    settingsMapBtn.addEventListener('click', () => {
      settingsModal.classList.add('hidden');
      openMapMenu();
    });
  }

  /* =========================================================================
     6. СЛЕДЫ ТОРМОЖЕНИЯ, СЛЕДЫ ШИН И СНЕГ ИЗ-ПОД КОЛЁС
     ========================================================================= */

  const tireMarks = []; // { worldX, lanePos, length, kind: 'brake'|'maneuver'|'snow_rut', season, alpha }
  let lastMarkWorldX = null;
  let lastMarkLane = null;
  let wheelSnowSpawnTimer = 0;
  const wheelSnowParticles = [];

  function resetTrackEffects() {
    tireMarks.length = 0;
    lastMarkWorldX = null;
    lastMarkLane = null;
    wheelSnowParticles.length = 0;
    wheelSnowSpawnTimer = 0;
  }

  const CAR_SPRITE_CONFIG = {
    src: './images/lexuslc500.png',
    snowLightSrc: './images/lexuslc500_snow_light.png',
    snowHeavySrc: './images/lexuslc500_snow_heavy.png',
    drawW: 124,
    offsetX: -62,
    offsetY: -36,
    rimColor: '#D8DEE6',
    wheels: [
      { x: -36, y: 35, cutoutR: 12, wheelR: 10 },
      { x: 36, y: 35, cutoutR: 12, wheelR: 10 }
    ]
  };

  const carSprites = {
    0: { image: null, ready: false, drawH: 76, key: 'clean' },
    1: { image: null, ready: false, drawH: 76, key: 'snow_light' },
    2: { image: null, ready: false, drawH: 76, key: 'snow_heavy' }
  };

  function loadSingleCarSprite(levelIndex, primarySrc, fallbackSrc) {
    const cfg = CAR_SPRITE_CONFIG;
    const img = new Image();
    let triedFallback = false;
    img.onload = () => {
      const natW = img.naturalWidth || img.width || 512;
      const natH = img.naturalHeight || img.height || 512;
      const aspect = natH / natW;
      carSprites[levelIndex].drawH = Math.max(24, Math.round(cfg.drawW * aspect));
      carSprites[levelIndex].image = img;
      carSprites[levelIndex].ready = true;
    };
    img.onerror = () => {
      if (!triedFallback && fallbackSrc) {
        triedFallback = true;
        img.src = fallbackSrc;
      }
    };
    img.src = primarySrc;
  }

  function loadCarSprite() {
    loadSingleCarSprite(0, CAR_SPRITE_CONFIG.src, null);
    loadSingleCarSprite(1, CAR_SPRITE_CONFIG.snowLightSrc, CAR_SPRITE_CONFIG.src);
    loadSingleCarSprite(2, CAR_SPRITE_CONFIG.snowHeavySrc, CAR_SPRITE_CONFIG.snowLightSrc || CAR_SPRITE_CONFIG.src);
  }

  loadCarSprite();

  function getActivePlayerSprite() {
    const activeMap = getActiveMap();
    if (!activeMap.snowAccumulation) {
      return carSprites[0];
    }
    const preferred = carSprites[carDirtState.level];
    if (preferred && preferred.ready && preferred.image) {
      return preferred;
    }
    if (carDirtState.level === 2 && carSprites[1] && carSprites[1].ready) {
      return carSprites[1];
    }
    return carSprites[0];
  }

  const laneCamera = {
    offsetY: 0,
    targetOffsetY: 0,
    maxOffsetPx: 7
  };

  let maxSessionKmh = 0;

  const car = {
    velocity: 0,
    kmh: 0,
    maxKmh: 350,
    maxReverseKmh: -80,
    maxForward: 19.45,
    maxReverse: -4.5,
    wheelAngle: 0,
    lanePos: 1,
    targetLane: 1,
    originLane: 1,
    recoilOffsetX: 0,
    gear: 1,
    shiftTimer: 0,
    shiftDuration: 0.22,
    pitch: 0,
    rollTilt: 0,
    crashFlash: 0
  };

  function getPlayerScreenX() {
    return Math.floor(width * 0.5 + car.recoilOffsetX);
  }

  let worldX = 0;
  let distanceMeters = 0;
  let overtakes = 0;
  let currentKmh = 0;
  let time = 0;
  let lastFrameTime = performance.now();
  const trafficCars = [];
  let spawnCooldown = 0;
  let toastTimeout = null;
  let headlightsEnabled = getActiveMap().defaultHeadlights !== false;

  function syncHeadlightsButton() {
    if (!headlightsToggle) return;
    headlightsToggle.textContent = headlightsEnabled ? 'ВКЛ' : 'ВЫКЛ';
    headlightsToggle.classList.toggle('active', headlightsEnabled);
  }

  function resetSnowDirtState() {
    carDirtState.level = 0;
    carDirtState.label = 'ЧИСТО';
    carDirtState.snowProgress = 0;
  }

  function updateSnowDirtState() {
    const activeMap = getActiveMap();
    if (!activeMap.snowAccumulation) {
      carDirtState.level = 0;
      carDirtState.label = 'ЧИСТО';
      carDirtState.snowProgress = 0;
      return;
    }

    const kmDriven = distanceMeters / 1000;
    carDirtState.snowProgress = Math.min(1, kmDriven / SNOW_DIRT_THRESHOLDS.heavyKm);

    let nextLevel = 0;
    if (kmDriven >= SNOW_DIRT_THRESHOLDS.heavyKm) {
      nextLevel = 2;
    } else if (kmDriven >= SNOW_DIRT_THRESHOLDS.lightKm) {
      nextLevel = 1;
    }

    if (nextLevel !== carDirtState.level) {
      const prevLevel = carDirtState.level;
      carDirtState.level = nextLevel;
      if (nextLevel === 1) {
        carDirtState.label = 'ЛЁГКИЙ СНЕГ';
        if (prevLevel < 1) showToast('КУЗОВ ПОКРЫЛСЯ ЛЁГКИМ СНЕГОМ');
      } else if (nextLevel === 2) {
        carDirtState.label = 'СИЛЬНЫЙ СНЕГ';
        if (prevLevel < 2) showToast('АВТОМОБИЛЬ СИЛЬНО ЗАСНЕЖЕНЁН');
      } else {
        carDirtState.label = 'ЧИСТО';
      }
    }
  }

  function resetRunForMap(newMapId) {
    currentMapId = MAPS_CONFIG[newMapId] ? newMapId : 'sunset';
    pendingMapId = currentMapId;
    localStorage.setItem(MAP_STORAGE_KEY, currentMapId);
    const mapCfg = getActiveMap();
    applyMapTheme(mapCfg);

    worldX = 0;
    distanceMeters = 0;
    overtakes = 0;
    currentKmh = 0;
    spawnCooldown = 0;
    trafficCars.length = 0;
    resetTrackEffects();

    car.velocity = 0;
    car.kmh = 0;
    car.wheelAngle = 0;
    car.lanePos = 1;
    car.targetLane = 1;
    car.originLane = 1;
    car.recoilOffsetX = 0;
    car.gear = 1;
    car.shiftTimer = 0;
    car.pitch = 0;
    car.rollTilt = 0;
    car.crashFlash = 0;
    laneCamera.offsetY = 0;
    laneCamera.targetOffsetY = 0;
    maxSessionKmh = 0;

    headlightsEnabled = mapCfg.defaultHeadlights !== false;
    syncHeadlightsButton();

    resetSnowDirtState();
    updateSnowDirtState();

    speedDisplay.textContent = '0 км/ч';
    speedDisplay.classList.remove('hyper');
    distDisplay.textContent = '0.00 км';
    overtakeDisplay.textContent = '0';

    if (settingsMapBtn) {
      settingsMapBtn.textContent = mapCfg.name;
    }
  }

  applyMapTheme(getActiveMap());
  syncHeadlightsButton();

  if (confirmMapBtn) {
    confirmMapBtn.addEventListener('click', () => {
      initAudio();
      const chosen = pendingMapId || currentMapId;
      resetRunForMap(chosen);
      mapModal.classList.add('hidden');
      showToast(`КАРТА: ${getActiveMap().name}`);
    });
  }

  buildMapCardsUI();
  resetSnowDirtState();
  updateSnowDirtState();
  if (settingsMapBtn) settingsMapBtn.textContent = getActiveMap().name;

  startCarLexus.addEventListener('click', () => {
    initAudio();
    startCarLexus.classList.add('selected');
  });

  carToggleBtn.addEventListener('click', () => {
    carToggleBtn.textContent = 'LEXUS LC 500';
    carToggleBtn.classList.add('active');
  });

  let pseudoFullscreen = false;

  function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isFullscreenActive() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement ||
      pseudoFullscreen
    );
  }

  function syncFullscreenButton() {
    const active = isFullscreenActive();
    fullscreenToggle.textContent = active ? 'ВКЛ' : 'ВЫКЛ';
    fullscreenToggle.classList.toggle('active', active);
  }

  async function toggleFullscreen() {
    const el = document.documentElement;
    const canNativeFullscreen = Boolean(
      el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen
    );

    try {
      if (!isFullscreenActive()) {
        if (canNativeFullscreen && !isIOSDevice()) {
          if (el.requestFullscreen) {
            await el.requestFullscreen();
          } else if (el.webkitRequestFullscreen) {
            await el.webkitRequestFullscreen();
          } else if (el.msRequestFullscreen) {
            await el.msRequestFullscreen();
          }
        } else {
          pseudoFullscreen = true;
          if (window.scrollTo) window.scrollTo(0, 0);
          showToast('IOS: ПОДЕЛИТЬСЯ -> НА ЭКРАН «ДОМОЙ»');
        }
      } else {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        } else if (document.msFullscreenElement && document.msExitFullscreen) {
          await document.msExitFullscreen();
        }
        pseudoFullscreen = false;
      }
    } catch (err) {
      pseudoFullscreen = !pseudoFullscreen;
    } finally {
      syncFullscreenButton();
      setTimeout(resize, 80);
    }
  }

  fullscreenToggle.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) pseudoFullscreen = false;
    syncFullscreenButton();
    resize();
  });
  document.addEventListener('webkitfullscreenchange', () => {
    if (!document.webkitFullscreenElement) pseudoFullscreen = false;
    syncFullscreenButton();
    resize();
  });

  const PLATFORM_STORAGE_KEY = 'synth_drive_platform_v1';
  let currentPlatform = localStorage.getItem(PLATFORM_STORAGE_KEY);

  function applyPlatform(platform) {
    currentPlatform = platform;
    localStorage.setItem(PLATFORM_STORAGE_KEY, platform);
    platformModal.classList.add('hidden');
    const guidePC = document.getElementById('guidePC');
    const guideMobile = document.getElementById('guideMobile');
    if (platform === 'mobile') {
      touchControls.classList.remove('hidden');
      platformToggleBtn.textContent = 'СМАРТФОН';
      if (guidePC) guidePC.style.display = 'none';
      if (guideMobile) guideMobile.style.display = 'block';
    } else {
      touchControls.classList.add('hidden');
      platformToggleBtn.textContent = 'ПК';
      if (guidePC) guidePC.style.display = 'block';
      if (guideMobile) guideMobile.style.display = 'none';
    }
    resize();
  }

  if (currentPlatform === 'pc' || currentPlatform === 'mobile') {
    applyPlatform(currentPlatform);
    platformModal.classList.add('hidden');
  } else {
    currentPlatform = 'pc';
    applyPlatform('pc');
    platformModal.classList.add('hidden');
  }
  syncMainMenuUI();

  document.getElementById('selectPC').addEventListener('click', () => {
    initAudio();
    applyPlatform('pc');
  });
  document.getElementById('selectMobile').addEventListener('click', () => {
    initAudio();
    applyPlatform('mobile');
  });

  document.getElementById('settingsOpenBtn').addEventListener('click', () => {
    initAudio();
    if (settingsMapBtn) settingsMapBtn.textContent = getActiveMap().name;
    syncFullscreenButton();
    syncHeadlightsButton();
    settingsModal.classList.remove('hidden');
  });
  document.getElementById('settingsCloseBtn').addEventListener('click', () => {
    settingsModal.classList.add('hidden');
  });
  platformToggleBtn.addEventListener('click', () => {
    applyPlatform(currentPlatform === 'pc' ? 'mobile' : 'pc');
  });

  /* =========================================================================
     7. ОРИГИНАЛЬНЫЙ SYNTHWAVE / OUTRUN САУНДТРЕК (WEB AUDIO API)
     - Длинный бесшовный луп (~108 секунд / 240 шагов на 133 BPM)
     - Глубокий бас, арпеджио, аналоговый лид, пэд, кик, снейр и хай-хэт
     ========================================================================= */

  let audioCtx = null;
  let engineOsc1 = null;
  let engineOsc2 = null;
  let engineGain = null;
  let soundEnabled = true;
  let musicEnabled = false;
  let sfxVolume = 0.8;
  let musicVolume = 0.75;
  let musicTimer = null;
  let musicStep = 0;

  function unlockIOSAudioBuffer() {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    try {
      const buffer = audioCtx.createBuffer(1, 1, 22050);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
    } catch (e) {}
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioCtx = new AudioCtor();

      engineOsc1 = audioCtx.createOscillator();
      engineOsc2 = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      engineGain = audioCtx.createGain();
      engineOsc1.type = 'sawtooth';
      engineOsc2.type = 'triangle';
      engineOsc1.frequency.value = 45;
      engineOsc2.frequency.value = 90;
      filter.type = 'lowpass';
      filter.frequency.value = 190;
      engineGain.gain.value = 0;
      engineOsc1.connect(filter);
      engineOsc2.connect(filter);
      filter.connect(engineGain);
      engineGain.connect(audioCtx.destination);
      engineOsc1.start();
      engineOsc2.start();
    }
    unlockIOSAudioBuffer();
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && audioCtx && (soundEnabled || musicEnabled)) {
      unlockIOSAudioBuffer();
    }
  });

  // Полноценная композиция Outrun (240 шагов = 15 тактов по 16 шестнадцатых, ~108 сек при 166 мс/шаг)
  const MUSIC_STEPS = 240;
  const CHORD_ROOTS_HZ = [
    55.00, 55.00, 55.00, 55.00,   // Am
    43.65, 43.65, 43.65, 43.65,   // F
    65.41, 65.41, 65.41, 65.41,   // C
    49.00, 49.00, 73.42, 73.42    // G -> Dm
  ];

  const OUTRUN_ARP_POOL = [
    [220.00, 261.63, 329.63, 440.00, 329.63, 261.63, 392.00, 440.00],
    [174.61, 220.00, 261.63, 349.23, 261.63, 220.00, 329.63, 349.23],
    [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 493.88, 523.25],
    [196.00, 246.94, 293.66, 392.00, 293.66, 246.94, 220.00, 293.66]
  ];

  const OUTRUN_MELODY_A = [
    440.00, 0, 523.25, 0, 659.25, 587.33, 523.25, 0,
    493.88, 0, 523.25, 659.25, 587.33, 0, 440.00, 0
  ];
  const OUTRUN_MELODY_B = [
    659.25, 0, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25,
    587.33, 659.25, 523.25, 493.88, 523.25, 0, 440.00, 0
  ];

  function playKick(now, vol = 0.14) {
    if (musicVolume <= 0.001) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(132, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.12);
    gain.gain.setValueAtTime(vol * musicVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.135);
  }

  function playSnare(now, vol = 0.065) {
    if (musicVolume <= 0.001) return;
    const dur = 0.11;
    const bufferSize = Math.floor(audioCtx.sampleRate * dur);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const band = audioCtx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1850;
    band.Q.value = 0.9;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(vol * musicVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(band);
    band.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
  }

  function playHat(now, openHat = false) {
    const dur = openHat ? 0.095 : 0.035;
    const bufferSize = Math.floor(audioCtx.sampleRate * dur);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = openHat ? 5200 : 7600;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime((openHat ? 0.032 : 0.02) * musicVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
  }

  function playPadChord(now, rootHz) {
    if (musicVolume <= 0.001) return;
    const ratios = [1, 1.498, 1.782];
    ratios.forEach(r => {
      const osc = audioCtx.createOscillator();
      const lp = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(rootHz * 2 * r, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(780, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.015 * musicVolume, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.98);
    });
  }

  function playMusicTick() {
    if (!audioCtx || !musicEnabled || document.hidden) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const idx = musicStep % MUSIC_STEPS;
    const bar = Math.floor(idx / 16);
    const stepInBar = idx % 16;
    const chordIdx = bar % CHORD_ROOTS_HZ.length;
    const rootHz = CHORD_ROOTS_HZ[chordIdx];

    // Атмосферный пэд в начале каждого такта
    if (stepInBar === 0 && bar >= 2) {
      playPadChord(now, rootHz);
    }

    // Пульсирующий аналоговый бас в восьмых долях
    if (stepInBar % 2 === 0) {
      const octaveBoost = (stepInBar === 6 || stepInBar === 14) ? 2.0 : 1.0;
      const bassOsc = audioCtx.createOscillator();
      const bassFilter = audioCtx.createBiquadFilter();
      const bassGain = audioCtx.createGain();
      bassOsc.type = 'sawtooth';
      bassOsc.frequency.setValueAtTime(rootHz * octaveBoost, now);
      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(bar >= 4 ? 540 : 380, now);
      bassGain.gain.setValueAtTime(0.068 * musicVolume, now);
      bassGain.gain.exponentialRampToValueAtTime(0.002, now + 0.16);
      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(audioCtx.destination);
      bassOsc.start(now);
      bassOsc.stop(now + 0.17);
    }

    // Синтезаторное арпеджио
    const arpSeq = OUTRUN_ARP_POOL[chordIdx % OUTRUN_ARP_POOL.length];
    const arpFreq = arpSeq[stepInBar % arpSeq.length];
    const arpOsc = audioCtx.createOscillator();
    const arpGain = audioCtx.createGain();
    arpOsc.type = 'triangle';
    arpOsc.frequency.setValueAtTime(arpFreq, now);
    arpGain.gain.setValueAtTime(0.030 * musicVolume, now);
    arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    arpOsc.connect(arpGain);
    arpGain.connect(audioCtx.destination);
    arpOsc.start(now);
    arpOsc.stop(now + 0.14);

    // Мелодический лид появляется после разогрева и чередует две фразы
    if (bar >= 2) {
      const phrase = (bar % 4 === 3) ? OUTRUN_MELODY_B : OUTRUN_MELODY_A;
      const leadFreq = phrase[stepInBar];
      if (leadFreq > 0) {
        const leadOsc = audioCtx.createOscillator();
        const leadFilter = audioCtx.createBiquadFilter();
        const leadGain = audioCtx.createGain();
        leadOsc.type = 'sawtooth';
        leadOsc.frequency.setValueAtTime(leadFreq, now);
        leadFilter.type = 'lowpass';
        leadFilter.frequency.setValueAtTime(2200, now);
        leadGain.gain.setValueAtTime(0.025 * musicVolume, now);
        leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
        leadOsc.connect(leadFilter);
        leadFilter.connect(leadGain);
        leadGain.connect(audioCtx.destination);
        leadOsc.start(now);
        leadOsc.stop(now + 0.22);
      }
    }

    // Электронные ударные
    if (stepInBar % 4 === 0 || (bar >= 4 && stepInBar === 10)) {
      playKick(now, bar >= 1 ? 0.13 : 0.08);
    }
    if (bar >= 1 && (stepInBar === 4 || stepInBar === 12)) {
      playSnare(now, 0.058);
    }
    if (stepInBar % 2 === 1) {
      playHat(now, stepInBar === 7 || stepInBar === 15);
    }

    musicStep++;
  }

  function updateMusicState() {
    if (musicEnabled) {
      if (!musicTimer) {
        musicTimer = setInterval(playMusicTick, 166);
      }
    } else {
      if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
    }
  }

  soundToggle.addEventListener('click', () => {
    initAudio();
    soundEnabled = !soundEnabled;
    soundToggle.textContent = soundEnabled ? 'ВКЛ' : 'ВЫКЛ';
    soundToggle.classList.toggle('active', soundEnabled);
    if (!soundEnabled && engineGain && audioCtx) {
      engineGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
    }
  });

  musicToggle.addEventListener('click', () => {
    initAudio();
    musicEnabled = !musicEnabled;
    musicToggle.textContent = musicEnabled ? 'ВКЛ' : 'ВЫКЛ';
    musicToggle.classList.toggle('active', musicEnabled);
    updateMusicState();
  });

  const sfxVolumeSlider = document.getElementById('sfxVolumeSlider');
  const sfxVolumeLabel = document.getElementById('sfxVolumeLabel');
  const musicVolumeSlider = document.getElementById('musicVolumeSlider');
  const musicVolumeLabel = document.getElementById('musicVolumeLabel');

  if (sfxVolumeSlider) {
    sfxVolumeSlider.addEventListener('input', () => {
      const pct = Math.max(0, Math.min(100, Number(sfxVolumeSlider.value) || 0));
      sfxVolume = pct / 100;
      if (sfxVolumeLabel) sfxVolumeLabel.textContent = `${pct}%`;
      if (sfxVolume === 0 && engineGain && audioCtx) {
        engineGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.03);
      }
    });
  }

  if (musicVolumeSlider) {
    musicVolumeSlider.addEventListener('input', () => {
      const pct = Math.max(0, Math.min(100, Number(musicVolumeSlider.value) || 0));
      musicVolume = pct / 100;
      if (musicVolumeLabel) musicVolumeLabel.textContent = `${pct}%`;
    });
  }

  function playCrashSound() {
    if (!audioCtx || !soundEnabled || audioCtx.state === 'suspended') return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.28);
    if (sfxVolume <= 0.001) return;
    gain.gain.setValueAtTime(0.24 * sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  function playShiftSound() {
    if (!audioCtx || !soundEnabled || audioCtx.state === 'suspended') return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.12);
    if (sfxVolume <= 0.001) return;
    gain.gain.setValueAtTime(0.28 * sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.135);
  }

  function playHornSound() {
    if (!audioCtx || !soundEnabled || audioCtx.state === 'suspended') return;
    const now = audioCtx.currentTime;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(392, now);
    osc2.frequency.setValueAtTime(493.88, now);
    if (sfxVolume <= 0.001) return;
    gain.gain.setValueAtTime(0.16 * sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.25);
    osc2.stop(now + 0.25);
  }

  function updateEngineSound(speedRatio, isShifting = false) {
    if (!audioCtx || !soundEnabled || sfxVolume <= 0.001 || audioCtx.state === 'suspended') return;
    const absRatio = Math.abs(speedRatio);
    const gearCount = 6;
    const gearProgress = (absRatio * gearCount) % 1;
    const shiftDrop = isShifting ? 0.68 : 1.0;
    const loadBoost = input.right ? 1.12 : (input.left ? 0.85 : 1.0);
    const baseFreq = (46 + absRatio * 84 + gearProgress * 44) * shiftDrop * loadBoost;
    const activeFloor = soundEnabled ? (input.right ? 0.42 : 0.24) : 0.0;
    const rawGain = absRatio > 0.008
      ? Math.min(0.88, (0.40 + absRatio * 0.40) * (isShifting ? 0.62 : 1.0))
      : activeFloor;
    const targetGain = rawGain * sfxVolume;
    engineOsc1.frequency.setTargetAtTime(baseFreq, audioCtx.currentTime, 0.035);
    engineOsc2.frequency.setTargetAtTime(baseFreq * 1.98, audioCtx.currentTime, 0.035);
    engineGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.035);
  }

  const input = { left: false, right: false };
  let hornPulseTime = 0;
  let hornCooldown = 0;
  const HORN_COOLDOWN_DURATION = 1.5;

  function triggerHorn() {
    initAudio();
    if (hornCooldown > 0) return;
    hornCooldown = HORN_COOLDOWN_DURATION;
    hornPulseTime = 0.55;
    playHornSound();
    showToast('БИ-БИП!');

    const playerX = getPlayerScreenX();
    const playerLane = Math.round(car.lanePos);
    trafficCars.forEach(t => {
      if (t.lane === playerLane && t.x > playerX - 60 && t.x < playerX + 360) {
        t.targetLane = playerLane === 0 ? 1 : 0;
        t.yielding = true;
        t.speed = Math.max(t.speed, car.velocity * 0.65 + 2.2);
      }
    });
  }

  function changeLane(dir) {
    const nextLane = Math.max(0, Math.min(1, car.targetLane + dir));
    if (nextLane !== car.targetLane) {
      if (Math.abs(car.lanePos - car.targetLane) < 0.15) {
        car.originLane = Math.round(car.lanePos);
      }
      car.targetLane = nextLane;
    }
  }

  function toggleHeadlights() {
    headlightsEnabled = !headlightsEnabled;
    syncHeadlightsButton();
    showToast(headlightsEnabled ? 'ФАРЫ: ВКЛ' : 'ФАРЫ: ВЫКЛ');
  }

  if (headlightsToggle) {
    headlightsToggle.addEventListener('click', () => {
      initAudio();
      toggleHeadlights();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyF' && !e.repeat) {
      toggleFullscreen();
      return;
    }
    if (e.code === 'KeyL' && !e.repeat) {
      toggleHeadlights();
      return;
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
    if ((e.code === 'KeyW' || e.code === 'ArrowUp') && !e.repeat) {
      changeLane(-1);
    }
    if ((e.code === 'KeyS' || e.code === 'ArrowDown') && !e.repeat) {
      changeLane(1);
    }
    if ((e.code === 'KeyH' || e.code === 'Space') && !e.repeat) {
      e.preventDefault();
      triggerHorn();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
  });

  const btnLeft = document.getElementById('btnLeft');
  const btnRight = document.getElementById('btnRight');
  const btnUp = document.getElementById('btnUp');
  const btnDown = document.getElementById('btnDown');

  function bindHoldButton(btn, key) {
    const start = (e) => {
      e.preventDefault();
      initAudio();
      input[key] = true;
      btn.classList.add('active');
    };
    const end = (e) => {
      e.preventDefault();
      input[key] = false;
      btn.classList.remove('active');
    };
    btn.addEventListener('touchstart', start, { passive: false });
    btn.addEventListener('touchend', end, { passive: false });
    btn.addEventListener('touchcancel', end, { passive: false });
    btn.addEventListener('mousedown', start);
    btn.addEventListener('mouseup', end);
    btn.addEventListener('mouseleave', end);
  }

  function bindTapButton(btn, action) {
    const trigger = (e) => {
      e.preventDefault();
      initAudio();
      action();
      btn.classList.add('active');
      setTimeout(() => btn.classList.remove('active'), 120);
    };
    btn.addEventListener('touchstart', trigger, { passive: false });
    btn.addEventListener('mousedown', trigger);
  }

  const btnHorn = document.getElementById('btnHorn');
  bindHoldButton(btnLeft, 'left');
  bindHoldButton(btnRight, 'right');
  bindTapButton(btnUp, () => changeLane(-1));
  bindTapButton(btnDown, () => changeLane(1));
  if (btnHorn) {
    bindTapButton(btnHorn, triggerHorn);
  }

  const MAX_KMH = 350;
  const GEAR_THRESHOLDS = [0, 58, 112, 168, 225, 285, 351];

  function getAccelRateKmhPerSec(kmh) {
    if (kmh < 100) {
      return 40.0;
    } else if (kmh < 200) {
      return 26.0;
    } else if (kmh < 300) {
      return 16.0;
    } else {
      return 8.47;
    }
  }

  const speedLines = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    len: 22 + Math.random() * 42,
    speedMult: 0.75 + Math.random() * 0.85,
    bright: Math.random() > 0.45
  }));

  const snowFlakes = Array.from({ length: 66 }, (_, i) => {
    const layer = i % 3;
    const sizeMap = [1.0, 1.4, 2.0];
    const baseFallMap = [10, 17, 26];
    const speedFactorMap = [0.55, 1.0, 1.55];
    return {
      x: ((i * 41) % 100) / 100,
      y: ((i * 29) % 100) / 100,
      layer,
      r: sizeMap[layer],
      baseFall: baseFallMap[layer],
      speedFactor: speedFactorMap[layer],
      driftPhase: i * 0.9,
      currentVx: 0,
      currentVy: baseFallMap[layer]
    };
  });

  const autumnLeaves = Array.from({ length: 40 }, (_, i) => {
    const layer = i % 3;
    const sizeMap = [1.5, 2.0, 2.5];
    const baseFallMap = [13, 21, 30];
    const speedFactorMap = [0.65, 1.1, 1.65];
    return {
      x: ((i * 53) % 100) / 100,
      y: ((i * 31) % 100) / 100,
      layer,
      r: sizeMap[layer],
      baseFall: baseFallMap[layer],
      speedFactor: speedFactorMap[layer],
      driftPhase: i * 1.25,
      colorIdx: i % 4,
      currentVx: 0,
      currentVy: baseFallMap[layer]
    };
  });

  function showToast(text) {
    toastBanner.textContent = text;
    toastBanner.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastBanner.classList.remove('show'), 1200);
  }

  const NPC_SCALE = 1.15;

  const NPC_ARCHETYPES = [
    {
      type: 'sedan',
      weight: 26,
      halfLen: 45,
      palettes: [
        { top: '#E8EEF2', mid: '#A8B8C4', dark: '#52606D', glass: '#1F2933' },
        { top: '#E07A5F', mid: '#9E3B2B', dark: '#4A1814', glass: '#1E0C0B' },
        { top: '#B8C4D0', mid: '#788896', dark: '#384452', glass: '#141B24' },
        { top: '#D8C3A5', mid: '#9E8566', dark: '#52402B', glass: '#1F1810' }
      ]
    },
    {
      type: 'hatch',
      weight: 22,
      halfLen: 42,
      palettes: [
        { top: '#4EA8DE', mid: '#1D6FA5', dark: '#0E3B5C', glass: '#102A43' },
        { top: '#B8B8D1', mid: '#747496', dark: '#3A3A52', glass: '#161624' },
        { top: '#95D5B2', mid: '#40916C', dark: '#1B4332', glass: '#081C15' }
      ]
    },
    {
      type: 'wagon',
      weight: 16,
      halfLen: 48,
      palettes: [
        { top: '#F4A261', mid: '#C86D2D', dark: '#6E3510', glass: '#2B1608' },
        { top: '#8D99AE', mid: '#586478', dark: '#2B323D', glass: '#12161C' },
        { top: '#A3B18A', mid: '#687852', dark: '#344027', glass: '#141A0F' }
      ]
    },
    {
      type: 'sport',
      weight: 10,
      halfLen: 46,
      palettes: [
        { top: '#FF4D6D', mid: '#C9184A', dark: '#590D22', glass: '#19050B' },
        { top: '#FFD166', mid: '#E09F1F', dark: '#6E4906', glass: '#1F1503' },
        { top: '#64DFDF', mid: '#219EBC', dark: '#0B4657', glass: '#051E26' }
      ]
    },
    {
      type: 'taxi',
      weight: 8,
      halfLen: 45,
      palettes: [
        { top: '#FFE047', mid: '#E5AE12', dark: '#7A5404', glass: '#1E1A0C' }
      ]
    },
    {
      type: 'police',
      weight: 6,
      halfLen: 46,
      palettes: [
        { top: '#F8FAFC', mid: '#1E293B', dark: '#0F172A', glass: '#09111E' }
      ]
    },
    {
      type: 'van',
      weight: 7,
      halfLen: 50,
      palettes: [
        { top: '#F1F5F9', mid: '#CBD5E1', dark: '#64748B', glass: '#1E293B' },
        { top: '#60A5FA', mid: '#2563EB', dark: '#1E3A8A', glass: '#0F172A' },
        { top: '#FBBF24', mid: '#D97706', dark: '#78350F', glass: '#1C1917' }
      ]
    },
    {
      type: 'truck',
      weight: 5,
      halfLen: 64,
      palettes: [
        { top: '#E2E8F0', mid: '#94A3B8', dark: '#475569', glass: '#1E293B', cargo: '#3B526B' },
        { top: '#FCA5A5', mid: '#DC2626', dark: '#7F1D1D', glass: '#1F1010', cargo: '#CBD5E1' },
        { top: '#93C5FD', mid: '#2563EB', dark: '#1E3A8A', glass: '#0F172A', cargo: '#E2E8F0' }
      ]
    }
  ];

  let lastSpawnedArchetype = '';

  function pickBalancedArchetype() {
    const candidates = NPC_ARCHETYPES.filter(a => a.type !== lastSpawnedArchetype);
    const pool = candidates.length > 0 ? candidates : NPC_ARCHETYPES;
    const totalWeight = pool.reduce((sum, a) => sum + a.weight, 0);
    let roll = Math.random() * totalWeight;
    for (const item of pool) {
      roll -= item.weight;
      if (roll <= 0) {
        lastSpawnedArchetype = item.type;
        return item;
      }
    }
    lastSpawnedArchetype = pool[0].type;
    return pool[0];
  }

  function spawnTrafficCar() {
    const archetype = pickBalancedArchetype();
    const lane = Math.random() < 0.5 ? 0 : 1;
    const spawnHalfLen = Math.ceil(archetype.halfLen * NPC_SCALE);
    const minGap = spawnHalfLen + 135;

    const tooClose = trafficCars.some(t => {
      const tHalf = Math.ceil((t.halfLen || 45) * NPC_SCALE);
      return t.lane === lane && t.x > width - (minGap + tHalf);
    });
    if (tooClose) return;

    const palette = archetype.palettes[Math.floor(Math.random() * archetype.palettes.length)];
    let baseSpeed = 4.2 + Math.random() * 3.6;
    if (archetype.type === 'sport') baseSpeed += 2.2;
    if (archetype.type === 'police') baseSpeed += 1.4;
    if (archetype.type === 'truck') baseSpeed -= 1.0;

    trafficCars.push({
      x: width + spawnHalfLen + 70,
      lane,
      lanePos: lane,
      targetLane: lane,
      yielding: false,
      speed: Math.max(3.0, baseSpeed),
      palette,
      bodyStyle: archetype.type,
      halfLen: archetype.halfLen,
      wheelAngle: 0,
      passed: false,
      dirtSeed: Math.random(),
      sirenPhase: Math.random() * Math.PI * 2
    });
  }

  const clouds = Array.from({ length: 8 }, (_, i) => ({
    x: i * 0.16,
    y: 0.10 + (i % 4) * 0.055,
    w: 48 + (i % 4) * 22,
    speed: 0.025 + (i % 3) * 0.014,
    warmth: i % 2 === 0
  }));

  const skyStars = Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 37) % 44) / 100,
    size: i % 5 === 0 ? 2 : 1,
    phase: i * 1.15
  }));

  function drawSkyAndSun(horizonY, mapCfg) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    mapCfg.skyStops.forEach(([stop, col]) => skyGrad.addColorStop(stop, col));
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY);

    if (mapCfg.hasStars) {
      skyStars.forEach(st => {
        const sx = Math.floor(st.x * width);
        const sy = Math.floor(st.y * horizonY);
        const twinkle = (0.28 + 0.48 * (0.5 + 0.5 * Math.sin(time * 2.2 + st.phase))) * mapCfg.starAlpha;
        ctx.fillStyle = mapCfg.id === 'summer_night'
          ? `rgba(222, 236, 255, ${twinkle.toFixed(2)})`
          : (mapCfg.isWinter
            ? `rgba(215, 240, 255, ${twinkle.toFixed(2)})`
            : `rgba(255, 235, 200, ${twinkle.toFixed(2)})`);
        ctx.fillRect(sx, sy, st.size, st.size);
      });
    }

    for (let b = 0; b < 5; b++) {
      const bandY = Math.floor(horizonY * (0.48 + b * 0.10));
      ctx.fillStyle = mapCfg.id === 'summer_day'
        ? (b % 2 === 0 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(92, 168, 224, 0.07)')
        : (mapCfg.isWinter
          ? (b % 2 === 0 ? 'rgba(205, 232, 255, 0.07)' : 'rgba(14, 30, 52, 0.08)')
          : (b % 2 === 0 ? 'rgba(255, 178, 92, 0.07)' : 'rgba(20, 32, 62, 0.08)'));
      ctx.fillRect(0, bandY, width, 2);
    }

    const sunX = Math.floor(width * 0.70);
    const sunY = Math.floor(horizonY * 0.40);

    if (mapCfg.hasSun) {
      const sunRadius = Math.max(24, Math.floor(Math.min(width, height) * 0.12));

      const glowGrad = ctx.createRadialGradient(sunX, sunY, sunRadius * 0.3, sunX, sunY, sunRadius * 4.8);
      glowGrad.addColorStop(0, 'rgba(255, 246, 195, 0.82)');
      glowGrad.addColorStop(0.32, 'rgba(255, 148, 56, 0.42)');
      glowGrad.addColorStop(0.68, 'rgba(224, 58, 43, 0.16)');
      glowGrad.addColorStop(1, 'rgba(74, 18, 40, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, horizonY);

      ctx.save();
      for (let r = -3; r <= 3; r++) {
        const angle = r * 0.14;
        ctx.strokeStyle = 'rgba(255, 224, 130, 0.09)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(sunX + Math.sin(angle) * width * 0.75, sunY - Math.cos(angle) * horizonY * 0.85);
        ctx.stroke();
      }
      ctx.restore();

      const sunGrad = ctx.createLinearGradient(0, sunY - sunRadius, 0, sunY + sunRadius);
      sunGrad.addColorStop(0, '#FFFDF0');
      sunGrad.addColorStop(0.5, '#FFE066');
      sunGrad.addColorStop(1, '#FF6B35');
      ctx.save();
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.fill();

      ctx.fillStyle = '#E86A2C';
      for (let i = 1; i <= 4; i++) {
        const stripeY = sunY + sunRadius * (0.35 + i * 0.14);
        const stripeH = Math.max(1, Math.floor(i * 0.65));
        ctx.fillRect(sunX - sunRadius, Math.floor(stripeY), sunRadius * 2, stripeH);
      }
      ctx.restore();
    } else if (mapCfg.hasSummerSun) {
      const sSunX = Math.floor(width * 0.80);
      const sSunY = Math.max(22, Math.floor(horizonY * 0.24));
      const sSunR = Math.max(13, Math.floor(Math.min(width, height) * 0.052));

      const haloGrad = ctx.createRadialGradient(sSunX, sSunY, sSunR * 0.4, sSunX, sSunY, sSunR * 5.8);
      haloGrad.addColorStop(0, 'rgba(255, 250, 210, 0.92)');
      haloGrad.addColorStop(0.28, 'rgba(255, 226, 128, 0.44)');
      haloGrad.addColorStop(0.65, 'rgba(255, 210, 110, 0.14)');
      haloGrad.addColorStop(1, 'rgba(255, 210, 110, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(sSunX - sSunR * 6, 0, sSunR * 12, horizonY);

      const discGrad = ctx.createRadialGradient(sSunX - sSunR * 0.2, sSunY - sSunR * 0.2, 1, sSunX, sSunY, sSunR);
      discGrad.addColorStop(0, '#FFFFFF');
      discGrad.addColorStop(0.7, '#FFF2A6');
      discGrad.addColorStop(1, '#FFD15C');
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(sSunX, sSunY, sSunR, 0, Math.PI * 2);
      ctx.fill();
    } else if (mapCfg.hasWinterSun) {
      const wSunX = Math.floor(width * 0.82);
      const wSunY = Math.max(22, Math.floor(horizonY * 0.25));
      const wSunR = Math.max(11, Math.floor(Math.min(width, height) * 0.045));

      const haloGrad = ctx.createRadialGradient(wSunX, wSunY, wSunR * 0.4, wSunX, wSunY, wSunR * 5.2);
      haloGrad.addColorStop(0, 'rgba(255, 252, 232, 0.88)');
      haloGrad.addColorStop(0.28, 'rgba(232, 246, 255, 0.36)');
      haloGrad.addColorStop(0.65, 'rgba(182, 222, 250, 0.12)');
      haloGrad.addColorStop(1, 'rgba(182, 222, 250, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(wSunX - wSunR * 5.5, 0, wSunR * 11, horizonY);

      ctx.strokeStyle = 'rgba(255, 254, 242, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(wSunX, wSunY, wSunR * 1.9, 0, Math.PI * 2);
      ctx.stroke();

      const discGrad = ctx.createRadialGradient(wSunX - wSunR * 0.25, wSunY - wSunR * 0.25, 1, wSunX, wSunY, wSunR);
      discGrad.addColorStop(0, '#FFFFFF');
      discGrad.addColorStop(0.75, '#FFF8DC');
      discGrad.addColorStop(1, '#FFE8A3');
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(wSunX, wSunY, wSunR, 0, Math.PI * 2);
      ctx.fill();
    } else if (mapCfg.hasMoon) {
      const mX = Math.floor(width * 0.78);
      const mY = Math.max(24, Math.floor(horizonY * 0.26));
      const mR = Math.max(10, Math.floor(Math.min(width, height) * 0.042));

      const moonHalo = ctx.createRadialGradient(mX, mY, mR * 0.4, mX, mY, mR * 4.5);
      moonHalo.addColorStop(0, 'rgba(218, 236, 255, 0.42)');
      moonHalo.addColorStop(0.5, 'rgba(120, 168, 240, 0.14)');
      moonHalo.addColorStop(1, 'rgba(120, 168, 240, 0)');
      ctx.fillStyle = moonHalo;
      ctx.fillRect(mX - mR * 5, 0, mR * 10, horizonY);

      ctx.fillStyle = '#EAF3FF';
      ctx.beginPath();
      ctx.arc(mX, mY, mR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(148, 174, 212, 0.45)';
      drawCircle(mX - 3, mY - 2, 2);
      drawCircle(mX + 2, mY + 2, 1.5);
    }

    clouds.forEach(c => {
      const cx = Math.floor(((c.x * width + time * c.speed * 20) % (width + 140)) - 70);
      const cy = Math.floor(c.y * horizonY);
      ctx.fillStyle = c.warmth ? mapCfg.cloudDarkWarm : mapCfg.cloudDarkCool;
      ctx.fillRect(cx, cy, c.w, 6);
      ctx.fillRect(cx + 8, cy - 4, c.w - 16, 5);
      ctx.fillRect(cx + 16, cy - 7, Math.max(10, c.w - 32), 3);
      ctx.fillStyle = mapCfg.cloudRim;
      ctx.fillRect(cx + 2, cy + 5, c.w - 4, 2);
    });

    return { sunX, sunY };
  }

  function drawForest(horizonY, mapCfg) {
    mapCfg.treeLayers.forEach(layer => {
      drawTreeLayer(
        horizonY + layer.groundOffset,
        layer.parallax,
        layer.spacing,
        layer.maxH,
        layer.dark,
        layer.hi,
        layer.trunk,
        layer.snow,
        layer.snowTint,
        mapCfg.treeType || 'conifer'
      );
    });
  }

  function drawTreeLayer(groundY, parallaxFactor, spacing, maxH, darkColor, highlightColor, trunkColor, hasSnow, snowTint, treeType) {
    const scroll = worldX * parallaxFactor;
    const startIdx = Math.floor(scroll / spacing) - 2;
    const count = Math.ceil(width / spacing) + 4;

    for (let i = startIdx; i < startIdx + count; i++) {
      const seedA = Math.abs(Math.sin(i * 19.37));
      const seedB = Math.abs(Math.cos(i * 11.13));
      const seedC = Math.abs(Math.sin(i * 7.91));
      const tx = Math.floor(i * spacing - scroll + (seedA - 0.5) * 7);
      const sizeScale = 0.62 + seedA * 0.64;
      const th = Math.max(11, Math.floor(maxH * sizeScale));
      const tw = Math.max(5, Math.floor(th * (0.48 + seedB * 0.22)));

      const trunkH = Math.max(4, Math.floor(th * 0.28));
      const trunkW = Math.max(2, Math.floor(tw * 0.20));
      ctx.fillStyle = trunkColor;
      ctx.fillRect(tx - Math.floor(trunkW / 2), groundY - trunkH, trunkW, trunkH + 2);

      if ((treeType === 'summer_forest' || treeType === 'autumn_deciduous') && seedC > 0.28) {
        const crownH = Math.max(7, th - trunkH);
        const crownTop = groundY - trunkH - crownH;

        ctx.fillStyle = trunkColor;
        ctx.fillRect(tx - 2, groundY - trunkH - 3, 2, 3);
        ctx.fillRect(tx + 1, groundY - trunkH - 4, 2, 4);

        const boughs = 3;
        for (let b = 0; b < boughs; b++) {
          const frac = b / boughs;
          const by = crownTop + Math.floor(crownH * (0.35 + frac * 0.65));
          const bw = Math.max(3, Math.floor(tw * (0.55 + frac * 0.55)));
          const bh = Math.max(4, Math.floor(crownH * 0.44));
          const bxShift = ((b % 2 === 0) ? -1 : 1) * Math.floor(tw * 0.14);

          ctx.beginPath();
          ctx.moveTo(tx + bxShift - bw, by);
          ctx.lineTo(tx + bxShift, by - bh);
          ctx.lineTo(tx + bxShift + bw, by);
          ctx.lineTo(tx + bxShift + Math.floor(bw * 0.72), by + 2);
          ctx.lineTo(tx + bxShift - Math.floor(bw * 0.72), by + 2);
          ctx.closePath();
          ctx.fillStyle = darkColor;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(tx + bxShift, by - bh);
          ctx.lineTo(tx + bxShift + bw, by);
          ctx.lineTo(tx + bxShift + 1, by - 1);
          ctx.closePath();
          ctx.fillStyle = highlightColor;
          ctx.fill();
        }

        ctx.fillStyle = highlightColor;
        ctx.fillRect(tx - 1, crownTop, 2, Math.max(2, Math.floor(crownH * 0.35)));

        if (treeType === 'autumn_deciduous') {
          ctx.fillStyle = darkColor;
          ctx.fillRect(tx + 1, crownTop + Math.floor(crownH * 0.25), 2, Math.max(3, Math.floor(crownH * 0.4)));
          if (seedA > 0.5) {
            ctx.fillStyle = '#E8A838';
            ctx.fillRect(tx - Math.floor(tw * 0.5), crownTop + 2, 2, 2);
          }
        }
        continue;
      }

      const tiers = seedA > 0.65 ? 4 : (seedB < 0.3 ? 2 : 3);
      const crownBaseY = groundY - trunkH + 1;
      const crownH = th - trunkH;

      for (let tier = 0; tier < tiers; tier++) {
        const frac = tier / Math.max(1, tiers);
        const tierY = crownBaseY - Math.floor(crownH * frac);
        const tierTop = tierY - Math.floor(crownH * (0.50 / Math.max(1, tiers * 0.45)));
        const tierW = Math.max(2, Math.floor(tw * (1 - frac * 0.68)));

        ctx.beginPath();
        ctx.moveTo(tx - tierW, tierY);
        ctx.lineTo(tx, tierTop);
        ctx.lineTo(tx + tierW, tierY);
        ctx.closePath();
        ctx.fillStyle = darkColor;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(tx, tierTop);
        ctx.lineTo(tx + tierW, tierY);
        ctx.lineTo(tx + 1, tierY);
        ctx.closePath();
        ctx.fillStyle = highlightColor;
        ctx.fill();

        if (hasSnow) {
          const tierSpan = Math.max(2, tierY - tierTop);
          const snowCoverage = 0.34 + seedC * 0.16;
          const snowBottomY = Math.min(tierY - 1, Math.floor(tierTop + tierSpan * snowCoverage));
          const patchRatio = (snowBottomY - tierTop) / tierSpan;
          const capW = Math.max(1, Math.floor(tierW * patchRatio));

          ctx.fillStyle = snowTint || '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(tx, tierTop);
          ctx.lineTo(tx + capW, snowBottomY);
          ctx.lineTo(tx + Math.max(0, Math.floor(capW * 0.35)), snowBottomY - 1);
          ctx.lineTo(tx - Math.max(0, Math.floor(capW * 0.2)), snowBottomY + 1);
          ctx.lineTo(tx - capW, snowBottomY);
          ctx.closePath();
          ctx.fill();

          if (seedB > 0.42 && tier < tiers - 1) {
            const sideSign = ((i + tier) % 2 === 0) ? 1 : -1;
            const edgeX = tx + sideSign * Math.max(2, Math.floor(tierW * 0.72));
            ctx.fillRect(Math.min(tx, edgeX), tierY - 2, Math.max(2, Math.floor(tierW * 0.36)), 1);
          }
        }
      }
    }
  }

  function drawStreetLights(railY, roadTop, mapCfg) {
    const postSpacing = 128;
    const postScroll = worldX * 1.05;
    const firstPost = Math.floor(postScroll / postSpacing) - 1;
    const count = Math.ceil(width / postSpacing) + 3;
    const poleHeight = 64;

    for (let i = firstPost; i < firstPost + count; i++) {
      const lx = Math.floor(i * postSpacing - postScroll);
      const poleTopY = railY - poleHeight;

      if (mapCfg.streetLightsOn) {
        const glowR = 46;
        const lampGlow = ctx.createRadialGradient(lx + 6, poleTopY + 1, 1, lx + 6, poleTopY + 14, glowR);
        lampGlow.addColorStop(0, 'rgba(255, 228, 138, 0.76)');
        lampGlow.addColorStop(0.45, 'rgba(255, 182, 78, 0.24)');
        lampGlow.addColorStop(1, 'rgba(255, 150, 50, 0)');
        ctx.fillStyle = lampGlow;
        ctx.fillRect(lx - glowR + 6, poleTopY - glowR + 6, glowR * 2, glowR * 2);

        const poolGlow = ctx.createRadialGradient(lx + 6, roadTop + 9, 2, lx + 6, roadTop + 13, 34);
        poolGlow.addColorStop(0, 'rgba(255, 216, 118, 0.30)');
        poolGlow.addColorStop(1, 'rgba(255, 216, 118, 0)');
        ctx.fillStyle = poolGlow;
        ctx.fillRect(lx - 28, roadTop - 2, 68, 26);
      }

      const poleDark = mapCfg.id === 'summer_day' || mapCfg.id === 'snow_day' ? '#364654' : '#182433';
      const poleMid = mapCfg.id === 'summer_day' || mapCfg.id === 'snow_day' ? '#516678' : '#28394F';

      ctx.fillStyle = poleDark;
      ctx.fillRect(lx - 1, railY - 6, 4, 8);
      ctx.fillRect(lx, poleTopY, 2, poleHeight);
      ctx.fillStyle = poleMid;
      ctx.fillRect(lx + 1, poleTopY + 2, 1, poleHeight - 8);

      ctx.fillStyle = poleDark;
      ctx.fillRect(lx, poleTopY, 9, 2);
      ctx.fillRect(lx + 7, poleTopY + 1, 2, 2);

      ctx.fillStyle = mapCfg.streetLightsOn ? '#FFF5BD' : '#8598AB';
      ctx.fillRect(lx + 5, poleTopY + 2, 5, 2);
    }
  }

  function drawTireMarksOnRoad(upperLaneY, lowerLaneY, mapCfg) {
    if (tireMarks.length === 0) return;
    for (let i = 0; i < tireMarks.length; i++) {
      const m = tireMarks[i];
      const screenX = Math.floor(m.worldX - worldX);
      if (screenX < -120 || screenX > width + 120) continue;

      const baseY = Math.round(upperLaneY + (lowerLaneY - upperLaneY) * m.lanePos + 11);
      const len = Math.max(4, Math.round(m.length));
      const a = Math.max(0, Math.min(1, m.alpha));

      if (m.kind === 'snow_rut') {
        ctx.fillStyle = `rgba(34, 56, 82, ${(0.42 * a).toFixed(2)})`;
        ctx.fillRect(screenX, baseY - 2, len, 2);
        ctx.fillRect(screenX, baseY + 6, len, 2);
        ctx.fillStyle = `rgba(236, 248, 255, ${(0.52 * a).toFixed(2)})`;
        ctx.fillRect(screenX, baseY - 3, len, 1);
        ctx.fillRect(screenX, baseY + 5, len, 1);
      } else if (m.kind === 'brake') {
        ctx.fillStyle = `rgba(12, 10, 14, ${(0.62 * a).toFixed(2)})`;
        ctx.fillRect(screenX, baseY - 1, len, 2);
        ctx.fillRect(screenX, baseY + 6, len, 2);
      } else {
        // Следы шин при интенсивных манёврах
        if (mapCfg.seasonKind === 'autumn') {
          ctx.fillStyle = `rgba(38, 24, 14, ${(0.48 * a).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(16, 14, 18, ${(0.46 * a).toFixed(2)})`;
        }
        ctx.fillRect(screenX, baseY - 1, len, 2);
        ctx.fillRect(screenX, baseY + 6, len, 2);
      }
    }
  }

  function drawRoad(horizonY, mapCfg) {
    const roadHeight = height - horizonY;

    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    groundGrad.addColorStop(0, mapCfg.groundTop);
    groundGrad.addColorStop(1, mapCfg.groundBot);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, width, roadHeight);

    // Мелкие детали у обочины: камни, кустики, отражатели, заплатки и неровности
    const roadsideSpacing = 28;
    const roadsideScroll = worldX * 0.72;
    const firstRock = Math.floor(roadsideScroll / roadsideSpacing) - 1;
    const rockBandY = horizonY + Math.floor(roadHeight * 0.08);
    for (let i = firstRock; i < firstRock + Math.ceil(width / roadsideSpacing) + 2; i++) {
      const rx = Math.floor(i * roadsideSpacing - roadsideScroll);
      const rSeed = Math.abs(Math.cos(i * 11.73));
      const rSeed2 = Math.abs(Math.sin(i * 19.31));
      if (mapCfg.isWinter) {
        ctx.fillStyle = mapCfg.id === 'snow_day'
          ? 'rgba(255, 255, 255, 0.52)'
          : 'rgba(210, 236, 255, 0.24)';
        ctx.fillRect(rx, rockBandY + Math.floor(rSeed * 5), 6 + Math.floor(rSeed * 5), 2);
        ctx.fillStyle = mapCfg.id === 'snow_day'
          ? 'rgba(72, 108, 144, 0.34)'
          : 'rgba(12, 24, 42, 0.55)';
        ctx.fillRect(rx + 1, rockBandY + Math.floor(rSeed * 5) + 2, 5 + Math.floor(rSeed * 4), 2);
      } else if (mapCfg.id === 'summer_day') {
        ctx.fillStyle = 'rgba(148, 224, 114, 0.42)';
        ctx.fillRect(rx, rockBandY + Math.floor(rSeed * 5), 5 + Math.floor(rSeed * 5), 2);
        ctx.fillStyle = 'rgba(28, 66, 28, 0.45)';
        ctx.fillRect(rx + 1, rockBandY + Math.floor(rSeed * 5) + 2, 4 + Math.floor(rSeed * 4), 2);
      } else if (mapCfg.id === 'summer_night') {
        ctx.fillStyle = 'rgba(56, 104, 148, 0.24)';
        ctx.fillRect(rx, rockBandY + Math.floor(rSeed * 5), 5 + Math.floor(rSeed * 4), 2);
        ctx.fillStyle = 'rgba(6, 14, 24, 0.62)';
        ctx.fillRect(rx + 1, rockBandY + Math.floor(rSeed * 5) + 2, 4 + Math.floor(rSeed * 3), 2);
      } else {
        ctx.fillStyle = 'rgba(255, 178, 120, 0.18)';
        ctx.fillRect(rx, rockBandY + Math.floor(rSeed * 5), 4 + Math.floor(rSeed * 4), 2);
        ctx.fillStyle = 'rgba(22, 7, 13, 0.55)';
        ctx.fillRect(rx + 1, rockBandY + Math.floor(rSeed * 5) + 2, 4 + Math.floor(rSeed * 3), 2);
      }

      if (!mapCfg.isWinter && rSeed2 > 0.56) {
        const bushX = rx + 10;
        const bushY = rockBandY + 1 + Math.floor(rSeed2 * 4);
        const sway = Math.floor(Math.sin(time * 2.4 + i) * (mapCfg.foliageMotion || 0.5));
        ctx.fillStyle = mapCfg.seasonKind === 'autumn' ? '#C45A1C' : '#2D7A36';
        ctx.fillRect(bushX + sway, bushY - 2, 5, 3);
        ctx.fillStyle = mapCfg.seasonKind === 'autumn' ? '#F2A922' : '#58B552';
        ctx.fillRect(bushX + 1 + sway, bushY - 3, 3, 2);
      }
    }

    const roadTop = horizonY + Math.floor(roadHeight * 0.16);
    const roadBottom = height;
    const asphaltGrad = ctx.createLinearGradient(0, roadTop, 0, roadBottom);
    asphaltGrad.addColorStop(0, mapCfg.asphaltTop);
    asphaltGrad.addColorStop(0.45, mapCfg.asphaltMid);
    asphaltGrad.addColorStop(1, mapCfg.asphaltBot);
    ctx.fillStyle = asphaltGrad;
    ctx.fillRect(0, roadTop, width, roadBottom - roadTop);

    // Зернистость асфальта, трещины и небольшие заплатки
    const grainSpacing = 24;
    const grainScroll = worldX * 1.15;
    const firstGrain = Math.floor(grainScroll / grainSpacing) - 1;
    for (let i = firstGrain; i < firstGrain + Math.ceil(width / grainSpacing) + 2; i++) {
      const gx = Math.floor(i * grainSpacing - grainScroll);
      const gSeed = Math.abs(Math.sin(i * 7.19));
      const gy = roadTop + 6 + Math.floor(gSeed * Math.max(8, roadBottom - roadTop - 16));
      ctx.fillStyle = mapCfg.isWinter
        ? 'rgba(225, 244, 255, 0.08)'
        : 'rgba(255, 235, 210, 0.05)';
      ctx.fillRect(gx, gy, 10 + Math.floor(gSeed * 12), 1);

      // Заплатка или микротрещина на полотне
      if (i % 5 === 0) {
        ctx.fillStyle = 'rgba(15, 16, 22, 0.22)';
        ctx.fillRect(gx + 3, gy + 5, 7, 3);
      } else if (i % 7 === 0) {
        ctx.fillStyle = 'rgba(10, 10, 14, 0.35)';
        ctx.fillRect(gx + 1, gy - 2, 5, 1);
        ctx.fillRect(gx + 4, gy - 1, 3, 1);
      }
    }

    if (mapCfg.hasSun) {
      const glareGrad = ctx.createRadialGradient(width * 0.70, roadTop + 12, 6, width * 0.70, roadTop + 22, width * 0.38);
      glareGrad.addColorStop(0, 'rgba(255, 190, 90, 0.34)');
      glareGrad.addColorStop(0.55, 'rgba(255, 95, 50, 0.14)');
      glareGrad.addColorStop(1, 'rgba(41, 24, 38, 0)');
      ctx.fillStyle = glareGrad;
      ctx.fillRect(0, roadTop, width, roadBottom - roadTop);
    }

    const railY = roadTop - 4;
    ctx.fillStyle = mapCfg.railColor;
    ctx.fillRect(0, railY, width, 3);
    ctx.fillStyle = mapCfg.railTop;
    ctx.fillRect(0, railY, width, 1);

    // Стойки отбойников с креплениями и светоотражателями
    const postSpacing = 36;
    const postScroll = worldX * 0.85;
    const firstPost = Math.floor(postScroll / postSpacing) - 1;
    for (let i = firstPost; i < firstPost + Math.ceil(width / postSpacing) + 2; i++) {
      const px = Math.floor(i * postSpacing - postScroll);
      ctx.fillStyle = mapCfg.isWinter ? '#23364A' : '#2A333D';
      ctx.fillRect(px, railY - 1, 3, 6);
      // Крепление балки к стойке
      ctx.fillStyle = '#8C9BA8';
      ctx.fillRect(px, railY, 3, 2);
      // Светоотражатель
      ctx.fillStyle = mapCfg.isWinter ? '#E8F6FF' : (mapCfg.id === 'summer_night' ? '#A6C8FF' : '#FFD166');
      ctx.fillRect(px + 1, railY + 1, 1, 1);
    }

    drawStreetLights(railY, roadTop, mapCfg);

    ctx.fillStyle = mapCfg.shoulderLine;
    ctx.fillRect(0, roadTop + 2, width, 2);
    ctx.fillRect(0, roadBottom - 7, width, 2);

    if (mapCfg.isWinter) {
      const patchSpacing = 44;
      const patchScroll = worldX * 1.25;
      const firstPatch = Math.floor(patchScroll / patchSpacing) - 1;
      for (let i = firstPatch; i < firstPatch + Math.ceil(width / patchSpacing) + 2; i++) {
        const sx = Math.floor(i * patchSpacing - patchScroll);
        const sSeed = Math.abs(Math.sin(i * 13.41));
        ctx.fillStyle = mapCfg.id === 'snow_day'
          ? 'rgba(255, 255, 255, 0.24)'
          : 'rgba(206, 234, 255, 0.12)';
        ctx.fillRect(sx, roadTop + 4, 14 + Math.floor(sSeed * 12), 2);
        ctx.fillRect(sx + 8, roadBottom - 10, 12 + Math.floor(sSeed * 10), 2);
      }
    }

    ctx.fillStyle = mapCfg.groundBot;
    ctx.fillRect(-20, roadBottom - 5, width + 40, 30);

    const dashY = roadTop + Math.floor((roadBottom - roadTop) * 0.48);
    const dashW = 28;
    const dashGap = 26;
    const totalDash = dashW + dashGap;
    const dashScroll = worldX * 1.35;
    const firstDash = Math.floor(dashScroll / totalDash) - 1;
    ctx.fillStyle = mapCfg.laneDash;
    for (let i = firstDash; i < firstDash + Math.ceil(width / totalDash) + 2; i++) {
      const dx = Math.floor(i * totalDash - dashScroll);
      ctx.fillRect(dx, dashY, dashW, 3);
    }

    const upperLaneY = roadTop + Math.floor((dashY - roadTop) * 0.62);
    const lowerLaneY = dashY + Math.floor((roadBottom - dashY) * 0.56);

    drawTireMarksOnRoad(upperLaneY, lowerLaneY, mapCfg);

    return { upperLaneY, lowerLaneY };
  }

  function drawTrafficVehicle(t, laneY, mapCfg) {
    const x = Math.floor(t.x);
    const y = Math.floor(laneY - 21);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(NPC_SCALE, NPC_SCALE);

    if (t.bodyStyle === 'truck') {
      ctx.fillStyle = 'rgba(10, 3, 7, 0.78)';
      ctx.fillRect(-64, 15, 128, 6);

      if (mapCfg.streetLightsOn) {
        const beam = ctx.createLinearGradient(60, 5, 130, 10);
        beam.addColorStop(0, 'rgba(255, 244, 210, 0.34)');
        beam.addColorStop(1, 'rgba(255, 244, 210, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(60, 4);
        ctx.lineTo(130, 1);
        ctx.lineTo(130, 13);
        ctx.lineTo(60, 8);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#1E252D';
      ctx.fillRect(-60, 7, 120, 4);

      ctx.fillStyle = t.palette.cargo || '#CBD5E1';
      ctx.fillRect(-62, -19, 86, 26);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(-62, -19, 86, 3);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      for (let rib = -54; rib <= 14; rib += 12) {
        ctx.fillRect(rib, -16, 2, 22);
      }

      const cabGrad = ctx.createLinearGradient(0, -16, 0, 11);
      cabGrad.addColorStop(0, t.palette.top);
      cabGrad.addColorStop(0.55, t.palette.mid);
      cabGrad.addColorStop(1, t.palette.dark);
      ctx.fillStyle = cabGrad;
      ctx.beginPath();
      ctx.moveTo(26, 10);
      ctx.lineTo(26, -16);
      ctx.lineTo(48, -16);
      ctx.lineTo(59, -4);
      ctx.lineTo(62, 10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = t.palette.glass;
      ctx.beginPath();
      ctx.moveTo(39, -13);
      ctx.lineTo(47, -13);
      ctx.lineTo(56, -4);
      ctx.lineTo(39, -4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FF2A2A';
      ctx.fillRect(-63, 4, 3, 4);
      ctx.fillStyle = '#FFF6C8';
      ctx.fillRect(59, 4, 4, 3);

      if (mapCfg.isWinter) {
        ctx.fillStyle = 'rgba(242, 249, 255, 0.88)';
        ctx.fillRect(-60, -20, 82, 2);
        ctx.fillRect(28, -17, 18, 2);
      }

      const truckWheels = [-46, -26, 44];
      truckWheels.forEach((wx, idx) => {
        ctx.fillStyle = '#12080C';
        drawCircle(wx, 11, 9.5);
        drawNpcWheel(wx, 11, 7.5, t.wheelAngle, mapCfg.isWinter, (t.dirtSeed || 0.2) + idx * 0.3);
      });

      ctx.restore();
      return;
    }

    if (t.bodyStyle === 'van') {
      ctx.fillStyle = 'rgba(10, 3, 7, 0.78)';
      ctx.fillRect(-50, 15, 100, 6);

      if (mapCfg.streetLightsOn) {
        const beam = ctx.createLinearGradient(46, 5, 116, 10);
        beam.addColorStop(0, 'rgba(255, 244, 210, 0.34)');
        beam.addColorStop(1, 'rgba(255, 244, 210, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(46, 4);
        ctx.lineTo(116, 1);
        ctx.lineTo(116, 13);
        ctx.lineTo(46, 8);
        ctx.closePath();
        ctx.fill();
      }

      const bodyGrad = ctx.createLinearGradient(0, -15, 0, 11);
      bodyGrad.addColorStop(0, t.palette.top);
      bodyGrad.addColorStop(0.55, t.palette.mid);
      bodyGrad.addColorStop(1, t.palette.dark);
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-48, 11);
      ctx.lineTo(-49, -13);
      ctx.lineTo(-45, -15);
      ctx.lineTo(24, -15);
      ctx.lineTo(39, -4);
      ctx.lineTo(49, 0);
      ctx.lineTo(49, 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = t.palette.glass;
      ctx.fillRect(-43, -12, 16, 7);
      ctx.fillRect(-23, -12, 18, 7);
      ctx.fillRect(-1, -12, 18, 7);
      ctx.beginPath();
      ctx.moveTo(21, -12);
      ctx.lineTo(24, -12);
      ctx.lineTo(36, -4);
      ctx.lineTo(21, -4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#180B12';
      ctx.fillRect(-48, 9, 96, 2);
      ctx.fillStyle = '#FF2A2A';
      ctx.fillRect(-50, 1, 3, 5);
      ctx.fillStyle = '#FFF6C8';
      ctx.fillRect(46, 2, 4, 3);

      if (mapCfg.isWinter) {
        ctx.fillStyle = 'rgba(242, 249, 255, 0.88)';
        ctx.fillRect(-44, -16, 66, 2);
      }

      ctx.fillStyle = '#12080C';
      drawCircle(-30, 11, 9);
      drawCircle(30, 11, 9);
      drawNpcWheel(-30, 11, 7, t.wheelAngle, mapCfg.isWinter, (t.dirtSeed || 0.2) + 0.1);
      drawNpcWheel(30, 11, 7, t.wheelAngle, mapCfg.isWinter, (t.dirtSeed || 0.2) + 0.7);

      ctx.restore();
      return;
    }

    ctx.fillStyle = 'rgba(10, 3, 7, 0.78)';
    ctx.fillRect(-46, 15, 92, 6);

    if (mapCfg.streetLightsOn) {
      const beam = ctx.createLinearGradient(42, 5, 112, 10);
      beam.addColorStop(0, 'rgba(255, 244, 210, 0.34)');
      beam.addColorStop(1, 'rgba(255, 244, 210, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(42, 4);
      ctx.lineTo(112, 1);
      ctx.lineTo(112, 13);
      ctx.lineTo(42, 8);
      ctx.closePath();
      ctx.fill();
    }

    const bodyGrad = ctx.createLinearGradient(0, -13, 0, 12);
    bodyGrad.addColorStop(0, t.palette.top);
    bodyGrad.addColorStop(0.55, t.palette.mid);
    bodyGrad.addColorStop(1, t.palette.dark);

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    if (t.bodyStyle === 'hatch') {
      ctx.moveTo(-42, 11);
      ctx.lineTo(-43, 1);
      ctx.lineTo(-34, -12);
      ctx.lineTo(-29, -13);
      ctx.lineTo(9, -12);
      ctx.lineTo(24, -3);
      ctx.lineTo(42, 1);
      ctx.lineTo(43, 11);
    } else if (t.bodyStyle === 'wagon') {
      ctx.moveTo(-47, 11);
      ctx.lineTo(-48, -10);
      ctx.lineTo(-44, -12);
      ctx.lineTo(12, -12);
      ctx.lineTo(26, -3);
      ctx.lineTo(46, 0);
      ctx.lineTo(47, 11);
    } else if (t.bodyStyle === 'sport') {
      ctx.moveTo(-46, 11);
      ctx.lineTo(-47, 3);
      ctx.lineTo(-36, -1);
      ctx.lineTo(-18, -8);
      ctx.lineTo(12, -8);
      ctx.lineTo(29, 0);
      ctx.lineTo(47, 3);
      ctx.lineTo(47, 11);
    } else {
      ctx.moveTo(-45, 11);
      ctx.lineTo(-46, 2);
      ctx.lineTo(-36, -2);
      ctx.lineTo(-22, -11);
      ctx.lineTo(12, -11);
      ctx.lineTo(26, -2);
      ctx.lineTo(45, 1);
      ctx.lineTo(45, 11);
    }
    ctx.closePath();
    ctx.fill();

    if (t.bodyStyle === 'sport') {
      ctx.fillStyle = t.palette.dark;
      ctx.fillRect(-45, -5, 3, 4);
      ctx.fillRect(-48, -6, 8, 2);
    }

    if (t.bodyStyle === 'taxi') {
      ctx.fillStyle = '#18181B';
      for (let cx = -34; cx <= 32; cx += 6) {
        ctx.fillRect(cx, 2, 3, 2);
        ctx.fillRect(cx + 3, 4, 3, 2);
      }
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(-10, -14, 14, 3);
      ctx.fillStyle = '#18181B';
      ctx.fillRect(-8, -13, 10, 1);
    }

    if (t.bodyStyle === 'police') {
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-45, 1, 90, 5);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(-18, 1, 32, 6);
      const flashA = Math.sin(time * 16 + (t.sirenPhase || 0)) > 0;
      ctx.fillStyle = flashA ? '#EF4444' : '#7F1D1D';
      ctx.fillRect(-9, -14, 6, 3);
      ctx.fillStyle = !flashA ? '#3B82F6' : '#1E3A8A';
      ctx.fillRect(-3, -14, 6, 3);
      if (flashA) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
        drawCircle(-6, -13, 8);
      } else {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.28)';
        drawCircle(0, -13, 8);
      }
    }

    ctx.fillStyle = '#180B12';
    ctx.fillRect(-44, 9, 88, 2);

    ctx.fillStyle = t.palette.top;
    ctx.fillRect(-38, -1, 74, 1);

    const glassGrad = ctx.createLinearGradient(0, -11, 0, -1);
    glassGrad.addColorStop(0, t.palette.glass);
    glassGrad.addColorStop(1, '#0A0E14');
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    if (t.bodyStyle === 'wagon') {
      ctx.moveTo(-43, -2);
      ctx.lineTo(-42, -9);
      ctx.lineTo(10, -10);
      ctx.lineTo(22, -2);
    } else if (t.bodyStyle === 'hatch') {
      ctx.moveTo(-34, -2);
      ctx.lineTo(-28, -10);
      ctx.lineTo(8, -10);
      ctx.lineTo(20, -2);
    } else if (t.bodyStyle === 'sport') {
      ctx.moveTo(-29, -1);
      ctx.lineTo(-17, -7);
      ctx.lineTo(10, -7);
      ctx.lineTo(24, -1);
    } else {
      ctx.moveTo(-30, -2);
      ctx.lineTo(-20, -9);
      ctx.lineTo(10, -9);
      ctx.lineTo(22, -2);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 248, 230, 0.22)';
    ctx.beginPath();
    ctx.moveTo(-14, -8);
    ctx.lineTo(-9, -8);
    ctx.lineTo(-16, -2);
    ctx.lineTo(-21, -2);
    ctx.closePath();
    ctx.fill();

    const tailX = t.bodyStyle === 'wagon' ? -48 : -46;
    ctx.fillStyle = 'rgba(255, 45, 45, 0.28)';
    ctx.fillRect(tailX - 4, 0, 7, 7);
    ctx.fillStyle = '#FF2A2A';
    ctx.fillRect(tailX, 1, 4, 4);

    const headX = t.bodyStyle === 'wagon' ? 43 : 41;
    ctx.fillStyle = '#FFF6C8';
    ctx.fillRect(headX, 1, 4, 3);

    if (mapCfg.isWinter) {
      const sShift = Math.floor((t.dirtSeed || 0.5) * 6);
      ctx.fillStyle = 'rgba(242, 249, 255, 0.88)';
      if (t.bodyStyle === 'wagon') {
        ctx.fillRect(-44 + sShift, -13, 18, 2);
        ctx.fillRect(-14, -12, 14, 1);
      } else if (t.bodyStyle !== 'taxi' && t.bodyStyle !== 'police') {
        ctx.fillRect(-20 + sShift, -12, 16, 2);
        ctx.fillRect(15, -3, 8, 1);
      }
      ctx.fillStyle = 'rgba(222, 238, 252, 0.52)';
      ctx.fillRect(-40, 8, 14, 1);
      ctx.fillRect(10, 8, 18, 1);
    }

    ctx.fillStyle = '#12080C';
    drawCircle(-26, 11, 9);
    drawCircle(26, 11, 9);
    drawNpcWheel(-26, 11, 7, t.wheelAngle, mapCfg.isWinter, (t.dirtSeed || 0.2) + 0.1);
    drawNpcWheel(26, 11, 7, t.wheelAngle, mapCfg.isWinter, (t.dirtSeed || 0.2) + 0.7);

    ctx.restore();
  }

  function drawFallbackBody(cfg) {
    ctx.fillStyle = '#B52238';
    ctx.beginPath();
    ctx.moveTo(-54, 23);
    ctx.lineTo(-56, 14);
    ctx.lineTo(-50, 8);
    ctx.lineTo(-28, 7);
    ctx.lineTo(-14, -3);
    ctx.lineTo(6, -3);
    ctx.lineTo(22, 7);
    ctx.lineTo(52, 11);
    ctx.lineTo(57, 17);
    ctx.lineTo(55, 24);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    cfg.wheels.forEach(wc => {
      drawCircle(wc.x, wc.y, wc.cutoutR);
    });
    ctx.restore();
  }

  function drawTireSnowSpeckles(wx, wy, tireR, level, seedOffset) {
    if (!level || level <= 0) return;
    const speckCount = level === 2 ? 18 : 9;
    const alpha = level === 2 ? 0.72 : 0.44;
    ctx.save();
    for (let s = 0; s < speckCount; s++) {
      const a1 = Math.sin((s + 1) * 12.9898 + seedOffset * 78.233) * 43758.5453;
      const f1 = a1 - Math.floor(a1);
      const a2 = Math.sin((s + 1) * 39.346 + seedOffset * 19.173) * 24634.6345;
      const f2 = a2 - Math.floor(a2);
      const angle = f1 * Math.PI * 2;
      const dist = tireR * (0.58 + f2 * 0.36);
      const px = Math.round(wx + Math.cos(angle) * dist);
      const py = Math.round(wy + Math.sin(angle) * dist);
      const sz = (s % 3 === 0 && level === 2) ? 2 : 1;
      ctx.fillStyle = s % 4 === 0
        ? `rgba(214, 234, 250, ${(alpha * 0.85).toFixed(2)})`
        : `rgba(248, 252, 255, ${alpha.toFixed(2)})`;
      ctx.fillRect(px, py, sz, sz);
    }
    ctx.restore();
  }

  function drawRotatingWheels(cfg, isWinter) {
    cfg.wheels.forEach((wc, idx) => {
      ctx.fillStyle = '#120408';
      drawCircle(wc.x, wc.y, wc.wheelR + 2);
      drawWheel(wc.x, wc.y, wc.wheelR, car.wheelAngle, cfg.rimColor);
      if (isWinter && carDirtState.level > 0) {
        drawTireSnowSpeckles(wc.x, wc.y, wc.wheelR, carDirtState.level, idx + 1.3);
      }
    });
  }

  function drawWheelSnowSpray(mapCfg) {
    if (!mapCfg.isWinter || wheelSnowParticles.length === 0) return;
    for (let i = 0; i < wheelSnowParticles.length; i++) {
      const p = wheelSnowParticles[i];
      const lifeRatio = Math.max(0, Math.min(1, p.life / p.maxLife));
      const alpha = p.alpha * lifeRatio;
      if (alpha <= 0.02) continue;
      ctx.fillStyle = p.tint === 1
        ? `rgba(216, 238, 252, ${alpha.toFixed(2)})`
        : `rgba(250, 253, 255, ${alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
  }

  function drawPlayerCar(roadY, mapCfg) {
    const cfg = CAR_SPRITE_CONFIG;
    const carX = getPlayerScreenX();
    const smoothVibe = Math.abs(car.velocity) > 1 ? Math.sin(time * 28) * 0.35 : 0;
    const carY = Math.round(roadY - 33 + smoothVibe);
    const hyperRatio = Math.max(0, Math.min(1, (currentKmh - 250) / 100));

    ctx.save();
    ctx.translate(carX - 4, Math.round(roadY + 11));
    ctx.fillStyle = 'rgba(10, 3, 7, 0.52)';
    ctx.beginPath();
    ctx.ellipse(-2, 0, 62, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(8, 2, 6, 0.78)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 50, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(carX, carY);

    ctx.rotate(car.pitch);

    if (hyperRatio > 0) {
      ctx.fillStyle = `rgba(255, 209, 102, ${0.14 + hyperRatio * 0.22})`;
      for (let i = 0; i < 4; i++) {
        const offset = Math.floor((time * 190 + i * 23) % 44);
        ctx.fillRect(56 + offset, 5 + i * 7, 14 + Math.floor(hyperRatio * 14), 1);
      }
    }

    if (headlightsEnabled) {
      const beamGrad = ctx.createLinearGradient(34, 24, 148, 32);
      beamGrad.addColorStop(0, 'rgba(255, 248, 220, 0.52)');
      beamGrad.addColorStop(0.5, 'rgba(255, 190, 110, 0.18)');
      beamGrad.addColorStop(1, 'rgba(255, 190, 110, 0)');
      ctx.beginPath();
      ctx.moveTo(34, 25);
      ctx.lineTo(148, 20);
      ctx.lineTo(148, 39);
      ctx.lineTo(34, 27);
      ctx.closePath();
      ctx.fillStyle = beamGrad;
      ctx.fill();
    }

    const activeSprite = getActivePlayerSprite();
    if (activeSprite && activeSprite.ready && activeSprite.image) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        activeSprite.image,
        cfg.offsetX,
        cfg.offsetY,
        cfg.drawW,
        activeSprite.drawH
      );
    } else {
      drawFallbackBody(cfg);
    }

    const isBrakingOrReverse = input.left || car.velocity < -0.1;
    if (headlightsEnabled || isBrakingOrReverse) {
      const tailAlpha = isBrakingOrReverse ? 0.62 : (headlightsEnabled ? 0.28 : 0);
      if (tailAlpha > 0) {
        const tailGrad = ctx.createRadialGradient(-56, 26, 1.5, -56, 26, isBrakingOrReverse ? 17 : 12);
        tailGrad.addColorStop(0, `rgba(255, 45, 45, ${tailAlpha})`);
        tailGrad.addColorStop(1, 'rgba(255, 45, 45, 0)');
        ctx.fillStyle = tailGrad;
        ctx.fillRect(-74, 10, 34, 32);
      }
    }

    drawRotatingWheels(cfg, Boolean(mapCfg.snowAccumulation));

    ctx.restore();
  }

  function drawSnowfall(mapCfg) {
    if (!mapCfg.isWinter || !mapCfg.snowfallCount) return;
    const count = Math.min(snowFlakes.length, mapCfg.snowfallCount);
    for (let i = 0; i < count; i++) {
      const sf = snowFlakes[i];
      const sx = Math.floor(sf.x * width);
      const sy = Math.floor(sf.y * height);
      const alpha = sf.layer === 2 ? 0.9 : (sf.layer === 1 ? 0.72 : 0.48);
      ctx.fillStyle = mapCfg.id === 'snow_day'
        ? `rgba(255, 255, 255, ${alpha.toFixed(2)})`
        : `rgba(226, 244, 255, ${alpha.toFixed(2)})`;
      const pxSize = Math.max(1, Math.round(sf.r));
      ctx.fillRect(sx, sy, pxSize, pxSize);
    }
  }

  function drawAutumnLeaves(mapCfg) {
    const count = mapCfg.leafCount || 0;
    if (count <= 0) return;
    const pal = mapCfg.leafColors || ['#F2A922', '#E86A17', '#C93B2B', '#FFD15C'];
    const n = Math.min(autumnLeaves.length, count);
    for (let i = 0; i < n; i++) {
      const lf = autumnLeaves[i];
      const lx = Math.floor(lf.x * width);
      const ly = Math.floor(lf.y * height);
      const w = Math.max(2, Math.round(lf.r));
      const h = Math.max(1, Math.round(lf.r * 0.75));
      ctx.fillStyle = pal[lf.colorIdx % pal.length];
      ctx.fillRect(lx, ly, w, h);
    }
  }

  function drawHighSpeedEffects() {
    if (currentKmh < 250) return;

    const intensity = Math.min(1, (currentKmh - 250) / 100);

    speedLines.forEach(line => {
      const lx = Math.floor(line.x * width);
      const ly = Math.floor(line.y * height);
      const len = Math.floor(line.len * (0.7 + intensity * 0.7));
      ctx.fillStyle = line.bright
        ? `rgba(255, 243, 224, ${0.22 + intensity * 0.35})`
        : `rgba(255, 158, 59, ${0.18 + intensity * 0.3})`;
      ctx.fillRect(lx, ly, len, 1);
    });

    const edgeGlow = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.34,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72
    );
    edgeGlow.addColorStop(0, 'rgba(255, 94, 58, 0)');
    edgeGlow.addColorStop(1, `rgba(255, 78, 38, ${0.12 + intensity * 0.18})`);
    ctx.fillStyle = edgeGlow;
    ctx.fillRect(0, 0, width, height);
  }

  function drawCircle(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawWheel(x, y, r, angle, rimColor = '#D8DEE6') {
    const tireR = Math.max(4, r);
    const outerLipR = Math.max(2.5, tireR - 1.5);
    const innerBarrelR = Math.max(1.8, outerLipR - 1.4);
    const hubR = Math.max(1.5, tireR * 0.32);

    ctx.fillStyle = '#140F14';
    drawCircle(x, y, tireR);

    ctx.fillStyle = rimColor;
    drawCircle(x, y, outerLipR);

    ctx.fillStyle = '#1B191E';
    drawCircle(x, y, innerBarrelR);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    const spokes = 5;
    for (let i = 0; i < spokes; i++) {
      const baseAngle = (i * Math.PI * 2) / spokes;
      const spread = 0.24;

      ctx.fillStyle = '#151318';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(baseAngle - spread * 1.15) * innerBarrelR, Math.sin(baseAngle - spread * 1.15) * innerBarrelR);
      ctx.lineTo(Math.cos(baseAngle) * innerBarrelR, Math.sin(baseAngle) * innerBarrelR);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = rimColor;
      ctx.beginPath();
      ctx.moveTo(Math.cos(baseAngle - 0.14) * hubR, Math.sin(baseAngle - 0.14) * hubR);
      ctx.lineTo(Math.cos(baseAngle - spread) * outerLipR, Math.sin(baseAngle - spread) * outerLipR);
      ctx.lineTo(Math.cos(baseAngle - spread * 0.42) * outerLipR, Math.sin(baseAngle - spread * 0.42) * outerLipR);
      ctx.lineTo(Math.cos(baseAngle) * (hubR + 1.2), Math.sin(baseAngle) * (hubR + 1.2));
      ctx.lineTo(Math.cos(baseAngle + spread * 0.42) * outerLipR, Math.sin(baseAngle + spread * 0.42) * outerLipR);
      ctx.lineTo(Math.cos(baseAngle + spread) * outerLipR, Math.sin(baseAngle + spread) * outerLipR);
      ctx.lineTo(Math.cos(baseAngle + 0.14) * hubR, Math.sin(baseAngle + 0.14) * hubR);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#FFF7E8';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(baseAngle) * hubR, Math.sin(baseAngle) * hubR);
      ctx.lineTo(Math.cos(baseAngle) * (outerLipR - 0.5), Math.sin(baseAngle) * (outerLipR - 0.5));
      ctx.stroke();
    }

    ctx.fillStyle = '#1B181E';
    drawCircle(0, 0, hubR);
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1.2, hubR - 0.6), 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#F2F5F8';
    drawCircle(0, 0, Math.max(1, hubR * 0.35));

    ctx.restore();
  }

  function drawNpcWheel(x, y, r, angle, isWinter, seedOffset = 0.3) {
    const tireR = Math.max(4, r);
    const capR = Math.max(2, tireR - 1.5);
    ctx.fillStyle = '#140F14';
    drawCircle(x, y, tireR);
    ctx.fillStyle = '#6E7278';
    drawCircle(x, y, capR);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#4B4E54';
    const holeOffset = Math.max(1.2, capR * 0.45);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      drawCircle(Math.cos(a) * holeOffset, Math.sin(a) * holeOffset, 1);
    }
    ctx.fillStyle = '#383A3F';
    drawCircle(0, 0, 1.3);
    ctx.restore();
    if (isWinter) {
      drawTireSnowSpeckles(x, y, tireR, 1, seedOffset);
    }
  }

  function updateWheelSnowParticles(dt, mapCfg) {
    const horizonY = Math.floor(height * 0.55);
    const roadHeight = height - horizonY;
    const roadTop = horizonY + Math.floor(roadHeight * 0.16);
    const dashY = roadTop + Math.floor((height - roadTop) * 0.48);
    const upperLaneY = roadTop + Math.floor((dashY - roadTop) * 0.62);
    const lowerLaneY = dashY + Math.floor((height - dashY) * 0.56);
    const playerY = upperLaneY + (lowerLaneY - upperLaneY) * car.lanePos;
    const playerX = getPlayerScreenX();

    const absKmh = Math.abs(car.kmh);
    if (mapCfg.isWinter && absKmh > 6) {
      const speedNorm = Math.min(1, absKmh / MAX_KMH);
      const spawnInterval = Math.max(0.014, 0.085 - speedNorm * 0.071);
      wheelSnowSpawnTimer += dt;
      const dirSign = car.kmh >= 0 ? 1 : -1;

      while (wheelSnowSpawnTimer >= spawnInterval && wheelSnowParticles.length < 75) {
        wheelSnowSpawnTimer -= spawnInterval;
        const burstCount = speedNorm > 0.55 ? 2 : 1;
        for (let b = 0; b < burstCount; b++) {
          const isRearWheel = Math.random() < 0.65;
          const wheelOffsetX = isRearWheel ? -36 : 36;
          const spawnX = playerX + wheelOffsetX - dirSign * (4 + Math.random() * 5);
          const spawnY = playerY + 7 + (Math.random() - 0.35) * 4;
          const backSpeed = (34 + speedNorm * 145 + Math.random() * 35) * dirSign;
          const sideVy = -14 - Math.random() * (14 + speedNorm * 22);
          const maxLife = 0.24 + Math.random() * (0.22 + speedNorm * 0.18);

          wheelSnowParticles.push({
            x: spawnX,
            y: spawnY,
            vx: -backSpeed,
            vy: sideVy,
            gravity: 48 + Math.random() * 26,
            life: maxLife,
            maxLife,
            size: (speedNorm > 0.45 && Math.random() > 0.5) ? 2 : 1,
            alpha: 0.48 + speedNorm * 0.38,
            tint: Math.random() > 0.55 ? 1 : 0
          });
        }
      }
    } else {
      wheelSnowSpawnTimer = 0;
    }

    for (let i = wheelSnowParticles.length - 1; i >= 0; i--) {
      const p = wheelSnowParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        wheelSnowParticles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.vx *= Math.max(0.75, 1 - 1.8 * dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  function updateTireMarks(dt, mapCfg) {
    const isHardBraking = input.left && car.kmh > 18;
    const isLaneManeuver = Math.abs(car.lanePos - car.targetLane) > 0.08 && Math.abs(car.kmh) > 25;
    const isSnowDriving = mapCfg.isWinter && Math.abs(car.kmh) > 35;

    if (isHardBraking || isLaneManeuver || isSnowDriving) {
      const shouldEmit = lastMarkWorldX === null || Math.abs(worldX - lastMarkWorldX) >= 4 || Math.abs(car.lanePos - lastMarkLane) > 0.03;
      if (shouldEmit && tireMarks.length < 240) {
        let kind = 'maneuver';
        if (isHardBraking) kind = 'brake';
        else if (mapCfg.isWinter && !isLaneManeuver) kind = 'snow_rut';

        const segLen = isHardBraking
          ? Math.max(6, Math.min(22, Math.floor(5 + (car.kmh / MAX_KMH) * 16)))
          : 8;

        tireMarks.push({
          worldX: worldX - 36,
          lanePos: car.lanePos,
          length: segLen,
          kind,
          alpha: isHardBraking ? 0.95 : (isLaneManeuver ? 0.78 : 0.52)
        });
        lastMarkWorldX = worldX;
        lastMarkLane = car.lanePos;
      }
    } else {
      lastMarkWorldX = null;
    }

    for (let i = tireMarks.length - 1; i >= 0; i--) {
      const m = tireMarks[i];
      m.alpha -= dt * (m.kind === 'snow_rut' ? 0.14 : 0.085);
      if (m.alpha <= 0.02 || (worldX - m.worldX) > 480) {
        tireMarks.splice(i, 1);
      }
    }
  }

  function update() {
    const nowMs = performance.now();
    const rawDt = (nowMs - lastFrameTime) / 1000;
    lastFrameTime = nowMs;
    const dt = Math.max(0.001, Math.min(0.05, rawDt || 0.016));
    const frameScale = dt * 60;

    time += dt;

    if (hornPulseTime > 0) {
      hornPulseTime = Math.max(0, hornPulseTime - dt);
    }
    if (hornCooldown > 0) {
      hornCooldown = Math.max(0, hornCooldown - dt);
    }

    let upshiftGear = 1;
    for (let g = 1; g < GEAR_THRESHOLDS.length - 1; g++) {
      if (car.kmh >= GEAR_THRESHOLDS[g]) upshiftGear = g + 1;
    }

    if (car.kmh <= 2) {
      car.gear = 1;
    } else if (upshiftGear > car.gear && car.shiftTimer <= 0) {
      car.gear = upshiftGear;
      car.shiftTimer = 0.16;
      playShiftSound();
    } else if (car.gear > 1 && car.kmh < GEAR_THRESHOLDS[car.gear - 1] - 8 && car.shiftTimer <= 0) {
      car.gear -= 1;
    }

    const isShifting = car.shiftTimer > 0;
    if (isShifting) {
      car.shiftTimer = Math.max(0, car.shiftTimer - dt);
    }

    let targetPitch = 0;
    if (isShifting) {
      car.kmh = Math.max(0, car.kmh - 3.5 * dt);
      targetPitch = 0.012;
    } else if (input.right) {
      if (car.kmh < 0) {
        car.kmh = Math.min(0, car.kmh + 95 * dt);
      } else {
        const rate = getAccelRateKmhPerSec(car.kmh);
        car.kmh = Math.min(car.maxKmh, car.kmh + rate * dt);
      }
      if (car.kmh < car.maxKmh - 8) targetPitch = -0.015;
    } else if (input.left) {
      if (car.kmh > 0) {
        car.kmh = Math.max(0, car.kmh - 145 * dt);
        if (car.kmh > 8) targetPitch = 0.019;
      } else {
        car.kmh = Math.max(car.maxReverseKmh, car.kmh - 45 * dt);
      }
    } else {
      if (car.kmh > 0) {
        const engineBrakeRate = 1.4 + (car.kmh / car.maxKmh) * 2.2;
        car.kmh = Math.max(0, car.kmh - engineBrakeRate * dt);
        if (car.kmh < 0.15) car.kmh = 0;
      } else if (car.kmh < 0) {
        car.kmh = Math.min(0, car.kmh + 3.0 * dt);
        if (Math.abs(car.kmh) < 0.15) car.kmh = 0;
      }
    }

    const signedKmhRatio = car.kmh / car.maxKmh;
    car.velocity = signedKmhRatio * car.maxForward;

    car.pitch += (targetPitch - car.pitch) * Math.min(1, 0.14 * frameScale);

    const prevLanePos = car.lanePos;
    car.lanePos += (car.targetLane - car.lanePos) * Math.min(1, 0.18 * frameScale);
    if (Math.abs(car.lanePos - car.targetLane) < 0.04) {
      car.lanePos = car.targetLane;
      car.originLane = car.targetLane;
    }
    const laneVel = (car.lanePos - prevLanePos) / Math.max(0.001, dt);
    car.rollTilt += (Math.max(-0.045, Math.min(0.045, laneVel * 0.012)) - car.rollTilt) * Math.min(1, 0.2 * frameScale);

    // Динамическое смещение камеры по вертикали при перестроении между полосами
    const speedNormCam = Math.min(1, Math.abs(car.kmh) / MAX_KMH);
    const speedScaleCam = 0.45 + 0.55 * speedNormCam;
    const laneDeltaCam = car.targetLane - car.lanePos;
    const isSettledCam = Math.abs(laneDeltaCam) < 0.015 && Math.abs(laneVel) < 0.08;
    if (isSettledCam) {
      laneCamera.targetOffsetY = 0;
    } else {
      const normVelCam = Math.max(-1, Math.min(1, laneVel * 0.24));
      const clampedDeltaCam = Math.max(-1, Math.min(1, laneDeltaCam));
      const rawCamY = (-normVelCam * 0.65 - clampedDeltaCam * 0.35) * laneCamera.maxOffsetPx * speedScaleCam;
      laneCamera.targetOffsetY = Math.max(-laneCamera.maxOffsetPx, Math.min(laneCamera.maxOffsetPx, rawCamY));
    }
    const camLerp = isSettledCam ? Math.min(1, 0.14 * frameScale) : Math.min(1, 0.20 * frameScale);
    laneCamera.offsetY += (laneCamera.targetOffsetY - laneCamera.offsetY) * camLerp;
    if (isSettledCam && Math.abs(laneCamera.offsetY) < 0.04) {
      laneCamera.offsetY = 0;
    }

    car.recoilOffsetX += (0 - car.recoilOffsetX) * Math.min(1, 0.14 * frameScale);
    if (Math.abs(car.recoilOffsetX) < 0.2) car.recoilOffsetX = 0;

    worldX += car.velocity * frameScale;
    distanceMeters += (Math.abs(car.kmh) / 3.6) * dt;
    car.wheelAngle += car.velocity * 0.14 * frameScale;

    currentKmh = Math.min(350, Math.round(Math.abs(car.kmh)));
    if (currentKmh > maxSessionKmh) maxSessionKmh = currentKmh;

    updateSnowDirtState();

    const activeMap = getActiveMap();
    updateWheelSnowParticles(dt, activeMap);
    updateTireMarks(dt, activeMap);

    if (activeMap.isWinter && activeMap.snowfallCount > 0) {
      const count = Math.min(snowFlakes.length, activeMap.snowfallCount);
      const speedNorm = Math.min(1, currentKmh / MAX_KMH);
      const smoothBlend = Math.min(1, 6.5 * dt);
      for (let i = 0; i < count; i++) {
        const sf = snowFlakes[i];
        const targetVy = sf.baseFall * (1 + speedNorm * 2.8 * sf.speedFactor);
        const targetVx = Math.sin(time * (1.5 + sf.layer * 0.4) + sf.driftPhase) * (8 + sf.layer * 4)
          - (car.velocity * (4.2 + sf.speedFactor * 7.5) + speedNorm * 38 * sf.speedFactor);
        sf.currentVy += (targetVy - sf.currentVy) * smoothBlend;
        sf.currentVx += (targetVx - sf.currentVx) * smoothBlend;

        sf.y += (sf.currentVy * dt) / Math.max(1, height);
        sf.x += (sf.currentVx * dt) / Math.max(1, width);
        if (sf.y > 1.02) {
          sf.y = -0.02;
          sf.x = Math.random();
        }
        if (sf.x < -0.04) sf.x = 1.02;
        if (sf.x > 1.04) sf.x = -0.02;
      }
    }

    if ((activeMap.leafCount || 0) > 0) {
      const lCount = Math.min(autumnLeaves.length, activeMap.leafCount);
      const speedNorm = Math.min(1, currentKmh / MAX_KMH);
      const smoothBlend = Math.min(1, 6.0 * dt);
      const windSign = activeMap.id === 'autumn_evening' ? -1.4 : (activeMap.id === 'autumn_night' ? -0.6 : 0.4);
      for (let i = 0; i < lCount; i++) {
        const lf = autumnLeaves[i];
        const targetVy = lf.baseFall * (1 + speedNorm * 2.2 * lf.speedFactor);
        const targetVx = Math.sin(time * (2.2 + lf.layer * 0.55) + lf.driftPhase) * (14 + lf.layer * 5)
          + windSign * 10
          - (car.velocity * (4.8 + lf.speedFactor * 8.2) + speedNorm * 44 * lf.speedFactor);
        lf.currentVy += (targetVy - lf.currentVy) * smoothBlend;
        lf.currentVx += (targetVx - lf.currentVx) * smoothBlend;

        lf.y += (lf.currentVy * dt) / Math.max(1, height);
        lf.x += (lf.currentVx * dt) / Math.max(1, width);
        if (lf.y > 1.02) {
          lf.y = -0.02;
          lf.x = Math.random();
        }
        if (lf.x < -0.05) lf.x = 1.03;
        if (lf.x > 1.05) lf.x = -0.03;
      }
    }

    if (currentKmh >= 250) {
      const boost = 0.04 + ((currentKmh - 250) / 100) * 0.05;
      speedLines.forEach(line => {
        line.x -= line.speedMult * boost;
        if (line.x < -0.15) {
          line.x = 1.05;
          line.y = Math.random();
        }
      });
    }

    spawnCooldown -= Math.max(0.4, car.velocity * 0.12) * frameScale;
    if (spawnCooldown <= 0) {
      spawnTrafficCar();
      spawnCooldown = 105 + Math.random() * 90;
    }

    const playerX = getPlayerScreenX();
    const playerHalfW = 54;

    for (let i = trafficCars.length - 1; i >= 0; i--) {
      const t = trafficCars[i];
      t.lanePos += (t.targetLane - t.lanePos) * Math.min(1, 0.12 * frameScale);
      if (Math.abs(t.lanePos - t.targetLane) < 0.05) {
        t.lane = t.targetLane;
      }
      t.x += (t.speed - car.velocity) * 1.35 * frameScale;
      t.wheelAngle += t.speed * 0.14 * frameScale;

      const npcHalfW = Math.round((t.halfLen || 45) * NPC_SCALE * 0.88);
      const hitHalfSpan = playerHalfW + npcHalfW;
      const isSideManeuver = Math.abs(car.targetLane - car.originLane) > 0 || Math.abs(car.lanePos - car.targetLane) > 0.12;
      const vertOverlap = Math.abs(t.lanePos - car.lanePos) < (isSideManeuver ? 0.56 : 0.42);
      const horizOverlap = Math.abs(t.x - playerX) < hitHalfSpan;

      if (vertOverlap && horizOverlap && !t.collided) {
        t.collided = true;
        car.crashFlash = 1.0;
        playCrashSound();

        const isRearHit = !isSideManeuver && t.x <= playerX + 12;

        if (isSideManeuver) {
          car.kmh = Math.min(car.kmh, 120);
          car.velocity = (car.kmh / car.maxKmh) * car.maxForward;
          car.targetLane = car.originLane;
          car.recoilOffsetX = -18;
          t.speed = Math.max(2.5, t.speed * 0.85);
          showToast('БОКОВОЙ УДАР! 120 КМ/Ч');
        } else if (isRearHit) {
          const slowKmh = Math.max(0, Math.min(car.kmh, Math.max(45, car.kmh * 0.72)));
          car.kmh = slowKmh;
          car.velocity = (car.kmh / car.maxKmh) * car.maxForward;
          t.speed = Math.max(1.8, Math.min(t.speed * 0.7, car.velocity * 0.92));
          if (t.x > playerX - hitHalfSpan - 2) {
            t.x = playerX - hitHalfSpan - 2;
          }
          showToast('УДАР СЗАДИ!');
        } else {
          const impactVelocity = Math.max(2.0, t.speed * 0.65);
          car.velocity = impactVelocity;
          car.kmh = Math.min(car.kmh, (impactVelocity / car.maxForward) * car.maxKmh);
          t.speed = Math.max(2.0, t.speed * 0.75);
          showToast('СТОЛКНОВЕНИЕ!');
        }
        t.passed = false;
      } else if (!horizOverlap || !vertOverlap) {
        t.collided = false;
      }

      if (!t.passed && t.x < playerX - hitHalfSpan && car.velocity > t.speed) {
        t.passed = true;
        overtakes++;
        overtakeDisplay.textContent = overtakes;
        showToast(`ОБГОН! #${overtakes}`);
      }

      if (t.x < -240 || t.x > width + 360) {
        trafficCars.splice(i, 1);
      }
    }

    if (car.crashFlash > 0) {
      car.crashFlash = Math.max(0, car.crashFlash - 0.08 * frameScale);
    }

    updateEngineSound(signedKmhRatio, isShifting);

    if (car.kmh < -0.5) {
      speedDisplay.textContent = `R ${Math.abs(Math.round(car.kmh))} км/ч`;
    } else {
      speedDisplay.textContent = `${currentKmh} км/ч`;
    }
    speedDisplay.classList.toggle('hyper', currentKmh >= 250);
    distDisplay.textContent = `${(distanceMeters / 1000).toFixed(2)} км`;
  }

  function draw() {
    const mapCfg = getActiveMap();
    ctx.fillStyle = mapCfg.overscanFill || '#140912';
    ctx.fillRect(0, 0, width, height);

    const camOffsetY = Math.round(laneCamera.offsetY);
    const horizonY = Math.floor(height * 0.55);

    ctx.save();
    ctx.translate(0, camOffsetY);

    if (camOffsetY !== 0) {
      const pad = Math.abs(camOffsetY) + 6;
      ctx.fillStyle = mapCfg.overscanFill || '#140912';
      ctx.fillRect(0, -pad, width, pad);
      ctx.fillStyle = mapCfg.groundBot;
      ctx.fillRect(0, height - 4, width, pad + 4);
    }

    const { sunX } = drawSkyAndSun(horizonY, mapCfg);
    drawMountains(horizonY, sunX, mapCfg);
    drawForest(horizonY, mapCfg);
    const { upperLaneY, lowerLaneY } = drawRoad(horizonY, mapCfg);

    const playerY = upperLaneY + (lowerLaneY - upperLaneY) * car.lanePos;

    const renderItems = [];
    trafficCars.forEach(t => {
      const npcY = upperLaneY + (lowerLaneY - upperLaneY) * t.lanePos;
      renderItems.push({ kind: 'npc', y: npcY, npc: t });
    });
    renderItems.push({ kind: 'player', y: playerY });

    renderItems.sort((a, b) => a.y - b.y);

    renderItems.forEach(item => {
      if (item.kind === 'npc') {
        drawTrafficVehicle(item.npc, item.y, mapCfg);
      } else {
        drawPlayerCar(item.y, mapCfg);
      }
    });

    drawWheelSnowSpray(mapCfg);
    drawSnowfall(mapCfg);
    drawAutumnLeaves(mapCfg);

    if (hornPulseTime > 0) {
      const carX = getPlayerScreenX();
      const carY = Math.round(playerY - 12);
      const progress = 1 - (hornPulseTime / 0.55);
      const pulseAlpha = Math.max(0, (1 - progress) * 0.72);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 224, 102, ${pulseAlpha.toFixed(2)})`;
      ctx.lineWidth = 2;
      for (let r = 0; r < 2; r++) {
        const rad = 16 + progress * 34 + r * 12;
        ctx.beginPath();
        ctx.arc(carX + 46, carY, rad, -0.55, 0.55);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();

    drawHighSpeedEffects();

    if (car.crashFlash > 0) {
      ctx.fillStyle = `rgba(255, 70, 50, ${car.crashFlash * 0.35})`;
      ctx.fillRect(0, 0, width, height);
    }
  }


  const mainMenuOverlay = document.getElementById('mainMenuOverlay');
  const statsModal = document.getElementById('statsModal');
  const infoModal = document.getElementById('infoModal');
  let menuReturnToMapAfterClose = false;

  function syncMainMenuUI() {
    const cfg = getActiveMap();
    const badgeEl = document.getElementById('menuActiveMapBadge');
    if (badgeEl) badgeEl.textContent = `КАРТА: ${cfg.name}`;

    const dirtEl = document.getElementById('menuDirtStatusText');
    if (dirtEl) {
      dirtEl.textContent = cfg.snowAccumulation ? `Снег на кузове: ${carDirtState.label}` : 'Кузов: ЧИСТО';
    }

    const pDist = document.getElementById('menuPillDist');
    const pOv = document.getElementById('menuPillOvertakes');
    const pTop = document.getElementById('menuPillTopSpeed');
    if (pDist) pDist.textContent = `${(distanceMeters / 1000).toFixed(2)} км`;
    if (pOv) pOv.textContent = String(overtakes);
    if (pTop) pTop.textContent = `${maxSessionKmh} км/ч`;

  }

  function syncStatsModalUI() {
    const sSpeed = document.getElementById('statsCurrentSpeed');
    const sMax = document.getElementById('statsMaxSpeed');
    const sDist = document.getElementById('statsDistance');
    const sOv = document.getElementById('statsOvertakes');
    const sGear = document.getElementById('statsGear');
    const sDirt = document.getElementById('statsDirt');
    if (sSpeed) sSpeed.textContent = `${currentKmh} км/ч`;
    if (sMax) sMax.textContent = `${maxSessionKmh} км/ч`;
    if (sDist) sDist.textContent = `${(distanceMeters / 1000).toFixed(2)} км`;
    if (sOv) sOv.textContent = String(overtakes);
    if (sGear) sGear.textContent = `${car.gear} / 6`;
    if (sDirt) sDirt.textContent = getActiveMap().snowAccumulation ? carDirtState.label : 'ЧИСТО';
  }

  function openMainMenu() {
    initAudio();
    input.left = false;
    input.right = false;
    syncMainMenuUI();
    if (mainMenuOverlay) mainMenuOverlay.classList.remove('hidden');
  }

  function closeMainMenuAndPlay() {
    initAudio();
    if (mainMenuOverlay) mainMenuOverlay.classList.add('hidden');
    mapModal.classList.add('hidden');
    settingsModal.classList.add('hidden');
    platformModal.classList.add('hidden');
    if (statsModal) statsModal.classList.add('hidden');
    if (infoModal) infoModal.classList.add('hidden');
    showToast(`SYNTH DRIVE · ${getActiveMap().name}`);
  }

  const mainMenuPlayBtn = document.getElementById('mainMenuPlayBtn');
  if (mainMenuPlayBtn) mainMenuPlayBtn.addEventListener('click', closeMainMenuAndPlay);

  const menuSelectMapHeroBtn = document.getElementById('menuSelectMapHeroBtn');
  if (menuSelectMapHeroBtn) {
    menuSelectMapHeroBtn.addEventListener('click', () => {
      menuReturnToMapAfterClose = true;
      openMapMenu();
    });
  }

  const menuOpenMapBtn = document.getElementById('menuOpenMapBtn');
  if (menuOpenMapBtn) {
    menuOpenMapBtn.addEventListener('click', () => {
      menuReturnToMapAfterClose = true;
      openMapMenu();
    });
  }

  const cancelMapBtn = document.getElementById('cancelMapBtn');
  if (cancelMapBtn) {
    cancelMapBtn.addEventListener('click', () => {
      mapModal.classList.add('hidden');
      syncMainMenuUI();
    });
  }

  const origConfirmHandler = confirmMapBtn ? confirmMapBtn.onclick : null;
  if (confirmMapBtn) {
    confirmMapBtn.addEventListener('click', () => {
      syncMainMenuUI();
      if (menuReturnToMapAfterClose && mainMenuOverlay && !mainMenuOverlay.classList.contains('hidden')) {
        // Stay ready in main menu or start if started from HUD
      }
    });
  }

  const hudMainMenuBtn = document.getElementById('hudMainMenuBtn');
  if (hudMainMenuBtn) hudMainMenuBtn.addEventListener('click', openMainMenu);

  const settingsToMenuBtn = document.getElementById('settingsToMenuBtn');
  if (settingsToMenuBtn) {
    settingsToMenuBtn.addEventListener('click', () => {
      settingsModal.classList.add('hidden');
      openMainMenu();
    });
  }

  const menuOpenSettingsBtn = document.getElementById('menuOpenSettingsBtn');
  if (menuOpenSettingsBtn) {
    menuOpenSettingsBtn.addEventListener('click', () => {
      initAudio();
      if (settingsMapBtn) settingsMapBtn.textContent = getActiveMap().name;
      syncFullscreenButton();
      syncHeadlightsButton();
      settingsModal.classList.remove('hidden');
    });
  }

  const menuControlModeBtn = document.getElementById('menuControlModeBtn');
  if (menuControlModeBtn) {
    menuControlModeBtn.addEventListener('click', () => {
      initAudio();
      platformModal.classList.remove('hidden');
    });
  }

  const platformCloseBtn = document.getElementById('platformCloseBtn');
  if (platformCloseBtn) {
    platformCloseBtn.addEventListener('click', () => {
      platformModal.classList.add('hidden');
      syncMainMenuUI();
    });
  }

  const menuOpenStatsBtn = document.getElementById('menuOpenStatsBtn');
  if (menuOpenStatsBtn && statsModal) {
    menuOpenStatsBtn.addEventListener('click', () => {
      initAudio();
      syncStatsModalUI();
      statsModal.classList.remove('hidden');
    });
  }

  const statsCloseBtn = document.getElementById('statsCloseBtn');
  if (statsCloseBtn && statsModal) {
    statsCloseBtn.addEventListener('click', () => statsModal.classList.add('hidden'));
  }

  const menuOpenInfoBtn = document.getElementById('menuOpenInfoBtn');
  if (menuOpenInfoBtn && infoModal) {
    menuOpenInfoBtn.addEventListener('click', () => {
      initAudio();
      infoModal.classList.remove('hidden');
    });
  }

  const infoCloseBtn = document.getElementById('infoCloseBtn');
  if (infoCloseBtn && infoModal) {
    infoCloseBtn.addEventListener('click', () => infoModal.classList.add('hidden'));
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  loop();
