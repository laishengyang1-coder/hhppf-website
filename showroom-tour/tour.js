(() => {
  "use strict";

  const I18N = {
    en: {
      pageTitle: "H&H 3D Flagship Showroom | 360° Store Experience",
      back: "Website",
      appTitle: "3D Flagship Showroom",
      galleryBtn: "Store Renders (9)",
      applyBtn: "Apply for Store Kit",
      loading: "Loading 360° space…",
      guideDesktop: "Drag 360° to explore · Scroll to zoom · Click beacons for store specs",
      guideTouch: "Swipe 360° to explore · Pinch to zoom · Tap beacons for specs",
      photoFallback: "HD Preview · Select a showroom zone below",
      zone01Tag: "ZONE 01 · EXTERIOR",
      zone01Title: "Storefront",
      zone02Tag: "ZONE 02 · CLEANROOM",
      zone02Title: "Installation Bay",
      zone03Tag: "ZONE 03 · EXPERIENCE",
      zone03Title: "Customer Lounge",
      galleryKicker: "TURNKEY STORE DESIGN KIT",
      galleryTitle: "H&H Flagship Store Blueprint Renders (9 Views)",
      downloadZip: "Download HD Pack (ZIP · 10 MB)",
      toolOrbit: "Toggle auto-orbit",
      toolHotspots: "Toggle spatial beacons",
      toolReset: "Reset view",
      toolZoomIn: "Zoom in",
      toolZoomOut: "Zoom out",
      toolFsEnter: "Enter full screen",
      toolFsExit: "Exit full screen",
    },
    zh: {
      pageTitle: "H&H 旗舰门店 3D 全景展厅 | 360° 沉浸式建店标准",
      back: "返回官网",
      appTitle: "3D 旗舰门店全景展厅",
      galleryBtn: "建店效果图 (9)",
      applyBtn: "申请同款建店方案",
      loading: "正在进入 360° 空间…",
      guideDesktop: "按住拖拽 360° 环视 · 滚轮缩放细节 · 点击空间锚点查看建店标准",
      guideTouch: "单指滑动 360° 环视 · 双指缩放 · 点击锚点查看建店细节",
      photoFallback: "高清实景预览 · 请在下方切换门店功能分区",
      zone01Tag: "01区 · 品牌外立面",
      zone01Title: "标准门头形象",
      zone02Tag: "02区 · 双工位车间",
      zone02Title: "无尘施工车间",
      zone03Tag: "03区 · 选色与实测",
      zone03Title: "客休体验中心",
      galleryKicker: "H&H 整店输出标准视觉包",
      galleryTitle: "H&H 全球标准旗舰店高清渲染图册（9 大视角）",
      downloadZip: "下载全套高清图包 (ZIP · 10 MB)",
      toolOrbit: "开启/暂停自动环视",
      toolHotspots: "显示/隐藏空间讲解锚点",
      toolReset: "复位初始视角",
      toolZoomIn: "放大画面",
      toolZoomOut: "缩小画面",
      toolFsEnter: "进入全屏沉浸模式",
      toolFsExit: "退出全屏模式",
    },
  };

  const SCENES = {
    storefront: {
      yaw: 2,
      pitch: 4,
      hfov: 96,
      mobileFov: 78,
      subtitle: {
        en: "NO:0001 Standard Turnkey Store · Exterior Fascia",
        zh: "NO:0001 全球标准旗舰店 · 品牌门头外立面",
      },
      alt: {
        en: "H&H flagship automotive film store facade and double-bay entrance",
        zh: "H&H 汽车膜标准旗舰店门头外立面与双工位入口",
      },
      hotspots: [
        {
          id: "sf-enter-bay",
          kind: "portal",
          targetScene: "bay",
          pitch: -4,
          yaw: 8,
          label: { en: "Enter Cleanroom Bay", zh: "步入双工位无尘车间" },
        },
        {
          id: "sf-signage",
          kind: "info",
          pitch: 8,
          yaw: -4,
          label: { en: "NO:0001 Fascia Standard", zh: "标准化发光门头系统" },
          kicker: { en: "EXTERIOR VI STANDARD", zh: "终端门头识别规范" },
          title: { en: "3D Illuminated Storefront Fascia", zh: "H&H 标准化 3D 发光门头系统" },
          desc: {
            en: "High-contrast Leap Orange (#E9481A) acrylic illuminated emblem paired with brushed warm-gray architectural cladding and clear 4-category service signage (PPF · Window Tint · Color Wrap · Architectural).",
            zh: "采用跃进橙（#E9481A）立体发光标识搭配暖灰肌理门头铝板，清晰标注车衣、窗膜、改色与建筑膜四大主营业务及门店授权编号，总部提供全套门头 CAD 施工图按场地定制。",
          },
          specs: {
            en: ["3D LED Emblem", "CAD Elevation Kit", "Authorized Store No."],
            zh: ["3D 立体发光字", "定制门头 CAD 图纸", "官方授权门店编号"],
          },
          ctaType: "partner",
          ctaLabel: { en: "Request Store VI Package", zh: "申请门头与建店设计支持" },
        },
      ],
    },
    bay: {
      yaw: -14,
      pitch: -2,
      hfov: 94,
      mobileFov: 72,
      subtitle: {
        en: "NO:0001 Standard Turnkey Store · Double-Bay Cleanroom",
        zh: "NO:0001 全球标准旗舰店 · 双工位无尘施工车间",
      },
      alt: {
        en: "H&H cleanroom double wrapping bay with ceiling lightboxes and product display wall",
        zh: "H&H 双工位无尘贴膜车间、无影灯膜与产品参数墙",
      },
      hotspots: [
        {
          id: "bay-to-lounge",
          kind: "portal",
          targetScene: "lounge",
          pitch: -3,
          yaw: -26,
          label: { en: "Enter Customer & Color Lounge", zh: "进入客休与选色洽谈区" },
        },
        {
          id: "bay-to-storefront",
          kind: "portal",
          targetScene: "storefront",
          pitch: -4,
          yaw: -175,
          label: { en: "View Storefront Exterior", zh: "查看门店外立面" },
        },
        {
          id: "bay-cleanroom",
          kind: "info",
          pitch: 11,
          yaw: 10,
          label: { en: "Cleanroom Wet-Wrap Bay", zh: "无尘湿贴工位与顶置线鼓" },
          kicker: { en: "CLEANROOM ENGINEERING", zh: "专业无尘施工硬件标准" },
          title: { en: "Shadowless Softbox Ceiling & Overhead Boom", zh: "阵列无影灯膜 + 顶置水电气集成线鼓" },
          desc: {
            en: "Continuous H&H diffused ceiling lightboxes eliminate glare for micro-dust and orange-peel inspection, paired with recessed drainage floor grilles and overhead Leap Orange fluid/air/power reels.",
            zh: "顶部全覆盖 H&H 漫反射无影软膜灯箱，便于技师精准排查微尘与收边细节；地面配置嵌入式防滑排水格栅，配合顶置跃进橙水/气/热风枪电源集成线鼓，告别地面管线缠绕。",
          },
          specs: {
            en: ["6000K Diffused Light", "Overhead Multi-Reel", "Recessed Floor Drain"],
            zh: ["漫反射无影照明", "顶置水电气集成鼓", "全车位防滑排水格栅"],
          },
          ctaType: "partner",
          ctaLabel: { en: "Get Bay Layout Blueprint", zh: "获取标准工位施工图纸" },
        },
        {
          id: "bay-product-wall",
          kind: "info",
          pitch: 2,
          yaw: -88,
          label: { en: "Product Spec Matrix Wall", zh: "全系产品参数展示墙" },
          kicker: { en: "VISUAL MERCHANDISING", zh: "门店可视化助销系统" },
          title: { en: "Standardized Technical Spec Poster System", zh: "全梯度车衣与双银窗膜参数上墙系统" },
          desc: {
            en: "Visualizes thickness (7.5–9.5 mil), warranty tiers (5–15 years), VLT, and 95% IR rejection across Classic 190, Pro 210, Ultra 240, Matte, and DS70 right beside the vehicle.",
            zh: "在工位侧墙直观呈现 Classic 190、Pro 210（12年质保）、Ultra 240（9.5mil 路博润）、哑光车衣及 DS70 双银窗膜的厚度、透光与隔热实测数据，让车主在看车同时轻松完成选品升级。",
          },
          specs: {
            en: ["7.5–9.5 mil PPF", "95% IRR Dual Silver", "Clear Tier Pricing Aid"],
            zh: ["7.5–9.5mil 梯度清晰", "双银 95% 红外阻隔", "降低门店谈单门槛"],
          },
          ctaType: "specs",
          ctaLabel: { en: "Compare Full Specs on Website", zh: "查看官网完整性能参数表" },
        },
        {
          id: "bay-sop-wall",
          kind: "info",
          pitch: 4,
          yaw: 82,
          label: { en: "9-Step Certified SOP", zh: "9 步标准化施工看板" },
          kicker: { en: "INSTALLATION QUALITY", zh: "车规级交付流程管控" },
          title: { en: "9-Step Disciplined Installation Process", zh: "H&H 9 大标准化施工与质检流程" },
          desc: {
            en: "Covers pre-inspection, 360° electronics masking, micro-clay decontamination, precision pattern fitting, tension-balanced squeegeeing, heat edge-locking, and VIN e-warranty activation.",
            zh: "涵盖接车漆面检测、全车防水遮蔽、深度精洗去污、专车数据裁膜、恒张力刮水定型、热风无痕封边及最终 VIN 电子质保拍照上传，全面提升高端车主交付仪式感与信任度。",
          },
          specs: {
            en: ["01–09 SOP Checklist", "Edge-Seal QC", "VIN E-Warranty Sync"],
            zh: ["01–09 标准工序上墙", "包边封边双重自检", "联动 VIN 电子质保"],
          },
          ctaType: "warranty",
          ctaLabel: { en: "Explore E-Warranty System", zh: "查看电子质保与积分门户" },
        },
      ],
    },
    lounge: {
      yaw: 4,
      pitch: -2,
      hfov: 96,
      mobileFov: 74,
      subtitle: {
        en: "NO:0001 Standard Turnkey Store · Customer & Color Lounge",
        zh: "NO:0001 全球标准旗舰店 · 客户体验与选色中心",
      },
      alt: {
        en: "H&H glass-enclosed customer lounge with 3D TPU color swatch wall and testing bar",
        zh: "H&H 全景玻璃客休区、TPU 立体色卡墙与光学实测吧台",
      },
      hotspots: [
        {
          id: "lounge-to-bay",
          kind: "portal",
          targetScene: "bay",
          pitch: -5,
          yaw: 162,
          label: { en: "Step into Installation Bay", zh: "步入无尘施工车间" },
        },
        {
          id: "lounge-swatch-wall",
          kind: "info",
          pitch: 3,
          yaw: 22,
          label: { en: "AIOC™ TPU Color Wall", zh: "AIOC™ 立体改色色卡墙" },
          kicker: { en: "COLOR CUSTOMIZATION", zh: "真漆改色交互选品区" },
          title: { en: "Curved 3D TPU Swatch Wall + 117-Color Digital Studio", zh: "30 色弧面实体色板墙 + 117 色 3D 线上选色工坊" },
          desc: {
            en: "Curved physical speed-shapes showcase liquid crystal gloss, metallic flake, velvet satin, and aurora color-shift under gallery spotlights — paired seamlessly with H&H's 117-color 3D vehicle previewer.",
            zh: "墙面矩阵陈列高曲率弧面 TPU 实体色板，在射灯下真实呈现水晶镜面、金属珠光、丝绒哑光与变色龙折光层次；门店平板可直接联动官网 117 色 3D 选色工坊实时装车预览。",
          },
          specs: {
            en: ["30 Wall Speed-Shapes", "117 Digital Colors", "AIOC™ 7.5mil TPU"],
            zh: ["弧面高光实体色板", "联动 117 色 3D 装车", "AIOC™ 一体复合色层"],
          },
          ctaType: "studio",
          ctaLabel: { en: "Launch 117-Color 3D Studio", zh: "立即打开 117 色 3D 电子色卡" },
        },
        {
          id: "lounge-demo-bar",
          kind: "info",
          pitch: -11,
          yaw: -2,
          label: { en: "Live Optical & Heat Test Bar", zh: "隔热与秒修实测演示台" },
          kicker: { en: "RETAIL CLOSING TOOLS", zh: "终端高转化实测道具组" },
          title: { en: "7-Instrument Countertop Performance Demo Bar", zh: "7 件套光学隔热、UV400 与划痕自修复实测台" },
          desc: {
            en: "Equipped with infrared heat-lamp testers, UV400 full-band meters, hydrophobic water-drop ramps, and wire-brush self-healing stations so customers experience H&H film performance hands-on.",
            zh: "红色展台标配红外热感对比仪、UV400 全波段紫外测试仪、荷叶疏水滑落演示架、耐污抗渗透测试板与铜刷热修复体验器，用“眼见为实”的对比实验大幅提升高客单套餐成交率。",
          },
          specs: {
            en: ["IR Heat Lamp Box", "UV400 Spectrum Meter", "Self-Healing Tester"],
            zh: ["红外烤灯隔热仪", "UV400 护肤测试仪", "划痕秒修与疏水道具"],
          },
          ctaType: "partner",
          ctaLabel: { en: "Redeem or Order Demo Kit", zh: "咨询全套门店实测道具包" },
        },
        {
          id: "lounge-global-map",
          kind: "info",
          pitch: 7,
          yaw: -8,
          label: { en: "20-Yr Factory Capacity Wall", zh: "20年源头大厂实力文化墙" },
          kicker: { en: "FACTORY TRUST BACKING", zh: "上市公司源头品牌背书" },
          title: { en: "20+ Years Manufacturing & Global Supply Map", zh: "20+ 年高分子智造积淀与全球产能背书墙" },
          desc: {
            en: "Reinforces retail customer confidence with Hehe New Materials' global R&D network, 1,000+ weathering tests, 50+ QC procedures, and 830,000m+ monthly optical film capacity.",
            zh: "向进店车主直观传递和和新材（2004年创立 · 新三板 870328）上海/安徽/江苏研发制造网络、1000+ 耐候测试、50+ 检测工序及月产逾 83 万米光学膜的源头工厂底气。",
          },
          specs: {
            en: ["Founded 2004 · 870328", "109 Patents", "IATF 16949 Certified"],
            zh: ["始于2004 · 代码870328", "109 项授权专利", "IATF 16949 车规认证"],
          },
          ctaType: "strength",
          ctaLabel: { en: "View Factory & R&D Credentials", zh: "查看工厂实力与权威证书" },
        },
      ],
    },
  };

  const GALLERY_ITEMS = [
    {
      file: "01-storefront.jpg",
      title: { en: "01 · Standardized Storefront Facade", zh: "01 · 标准化门店外立面全景" },
      desc: {
        en: "Turnkey exterior elevation featuring H&H Leap Orange 3D illuminated signage and double-bay entrance.",
        zh: "H&H 跃进橙 3D 发光门头标识与双工位宽幅入口设计，视觉辨识度极强。",
      },
    },
    {
      file: "02-store-entrance.jpg",
      title: { en: "02 · Double-Bay Entrance Approach", zh: "02 · 双工位迎宾坡道与门头近景" },
      desc: {
        en: "Low-angle supercar ramp leading directly into the dust-free wet-wrapping bays.",
        zh: "低倾角大理石迎宾坡道直通无尘贴膜工位，兼顾超跑低底盘通行与高级通透感。",
      },
    },
    {
      file: "03-installation-bay.jpg",
      title: { en: "03 · Double-Bay Cleanroom Wrapping Area", zh: "03 · 双工位无尘贴膜车间主视角" },
      desc: {
        en: "Diffused H&H softbox ceiling array, recessed drainage grilles, and panoramic lounge glass partition.",
        zh: "顶部阵列式 H&H 漫反射无影灯膜、防滑排水地格栅与透明客休观察窗。",
      },
    },
    {
      file: "04-film-display-wall.jpg",
      title: { en: "04 · Technical Spec Poster Matrix Wall", zh: "04 · 全梯度车衣与窗膜参数文化墙" },
      desc: {
        en: "Clear side-by-side comparison posters for Matte, Plus 190, Pro 210, Ultra 240, Dual Silver DS70, and Chameleon films.",
        zh: "标准化上墙展示全系车衣与双银/炫彩窗膜核心指标，辅助门店快速完成梯度升单。",
      },
    },
    {
      file: "05-installation-process.jpg",
      title: { en: "05 · 9-Step Standard Installation SOP Wall", zh: "05 · 9 步标准化施工流程看板" },
      desc: {
        en: "Visualizes H&H's 9 disciplined installation & quality-inspection stages right beside the second bay.",
        zh: "清晰展示从全车检测、防护遮蔽、精准裁膜到封边质检的 9 道车规级标准施工工序。",
      },
    },
    {
      file: "06-front-view.jpg",
      title: { en: "06 · Dual Wrapping Bays & Overhead Booms", zh: "06 · 双工位对称布局与顶置集成线鼓" },
      desc: {
        en: "Ergonomic overhead Leap Orange multi-line reels keeping water, air, and heat-gun power off the floor.",
        zh: "双工位对称布局搭配顶置跃进橙水/气/电集成卷管器，保持车间地面整洁安全。",
      },
    },
    {
      file: "07-customer-lounge.jpg",
      title: { en: "07 · Customer Experience & Viewing Lounge", zh: "07 · 客户休息与透明观摩洽谈区" },
      desc: {
        en: "Comfortable consultation lounge with direct sightlines into the cleanroom bay while vehicles are wrapped.",
        zh: "通透舒适的客休洽谈空间，车主在休息选品的同时可透过全景玻璃实时观摩爱车施工。",
      },
    },
    {
      file: "08-company-showcase.jpg",
      title: { en: "08 · Manufacturing & Quality Credential Wall", zh: "08 · 源头工厂智造与品控实力墙" },
      desc: {
        en: "Showcases Anhui Hehe manufacturing scale, precision coating lines, and laboratory validation.",
        zh: "展示安徽和和现代化生产基地、精密涂布产线与严苛实验室检测体系，强化终端信任背书。",
      },
    },
    {
      file: "09-color-sample-wall.jpg",
      title: { en: "09 · 20-Year Global Map & TPU Swatch Wall", zh: "09 · 20年全球产能地图与 TPU 色卡实测吧台" },
      desc: {
        en: "Combines global production capacity metrics, 30 curved TPU color swatches, and the 7-tool live testing bar.",
        zh: "集结全球产能版图、30 色弧面立体 TPU 改色样板墙与 7 件套光学隔热/疏水实测吧台。",
      },
    },
  ];

  // DOM Elements
  const tour = document.getElementById("tour");
  const stage = document.getElementById("stage");
  const panorama = document.getElementById("panorama");
  const still = document.getElementById("still");
  const loaderPill = document.getElementById("loader-pill");
  const loaderText = document.getElementById("loader-text");
  const guide = document.getElementById("guide");
  const subtitleEl = document.getElementById("active-zone-subtitle");
  const backLink = document.getElementById("back-link");
  const applyStoreLink = document.getElementById("apply-store-link");
  const sceneCards = Array.from(document.querySelectorAll(".scene-card"));
  const langBtns = Array.from(document.querySelectorAll(".lang-btn"));

  const btnOrbit = document.getElementById("toggle-autorotate");
  const btnHotspots = document.getElementById("toggle-hotspots");
  const btnReset = document.getElementById("reset-view");
  const btnPlus = document.getElementById("zoom-in");
  const btnMinus = document.getElementById("zoom-out");
  const btnFullscreen = document.getElementById("fullscreen");

  const inspectorCard = document.getElementById("inspector-card");
  const inspectorClose = document.getElementById("inspector-close");
  const inspectorKicker = document.getElementById("inspector-kicker");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorDesc = document.getElementById("inspector-desc");
  const inspectorSpecs = document.getElementById("inspector-specs");
  const inspectorCta = document.getElementById("inspector-cta");
  const inspectorCtaText = document.getElementById("inspector-cta-text");

  const galleryModal = document.getElementById("gallery-modal");
  const btnOpenGallery = document.getElementById("open-gallery");
  const btnCloseGallery = document.getElementById("close-gallery");
  const galleryFeaturedImg = document.getElementById("gallery-featured-img");
  const galleryFeaturedTitle = document.getElementById("gallery-featured-title");
  const galleryFeaturedDesc = document.getElementById("gallery-featured-desc");
  const galleryThumbs = document.getElementById("gallery-thumbs");

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = matchMedia("(pointer: coarse)");

  // Initial URL / Storage State
  const params = new URLSearchParams(window.location.search);
  function resolveInitialLang() {
    const q = (params.get("lang") || "").toLowerCase();
    if (q === "zh" || q.startsWith("zh-")) return "zh";
    if (q === "en") return "en";
    try {
      const saved = localStorage.getItem("hhShowroomLang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    if (document.referrer && document.referrer.includes("index-zh")) return "zh";
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  let currentLang = resolveInitialLang();
  const requestedScene = params.get("scene");
  let sceneId = SCENES[requestedScene] ? requestedScene : "bay";
  let viewer = null;
  let rendererFailed = false;
  let isInteractive = false;
  let autoOrbitEnabled = !reducedMotion.matches;
  let hotspotsVisible = true;
  let activeHotspotData = null;
  let activeGalleryIndex = 2; // 03-installation-bay default
  let prewarmed = false;

  const ORBIT_SPEED = -1.35;
  const MIN_HFOV = 30;
  const MAX_HFOV = 115;

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function siteHref(hash, targetType) {
    if (targetType === "studio") {
      return `/color-studio/?lang=${currentLang}`;
    }
    if (targetType === "warranty") {
      return `/warranty/?lang=${currentLang}`;
    }
    const homeBase = currentLang === "zh" ? "/index-zh.html" : "/";
    return `${homeBase}${hash}`;
  }

  function syncUrlState() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      url.searchParams.set("scene", sceneId);
      window.history.replaceState(null, "", url.pathname + url.search);
    } catch (_) {}
  }

  function targetHfovForScene(scene) {
    const ratio = stage.clientWidth / Math.max(1, stage.clientHeight);
    const fit = Math.max(0, Math.min(1, (ratio - 0.58) / 0.92));
    return Math.round(scene.mobileFov + (scene.hfov - scene.mobileFov) * fit);
  }

  function updateZoomButtons() {
    if (!viewer || rendererFailed || !isInteractive) {
      btnPlus.disabled = true;
      btnMinus.disabled = true;
      return;
    }
    const hfov = viewer.getHfov();
    btnPlus.disabled = hfov <= MIN_HFOV + 1.5;
    btnMinus.disabled = hfov >= MAX_HFOV - 1.5;
  }

  function renderHotspotElement(hotSpotDiv, args) {
    const hs = args;
    hotSpotDiv.classList.add("hh-hotspot");
    hotSpotDiv.classList.add(hs.kind === "portal" ? "hh-hotspot-portal" : "hh-hotspot-info");
    hotSpotDiv.dataset.hsId = hs.id;

    const iconSvg =
      hs.kind === "portal"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>';

    hotSpotDiv.innerHTML = `
      <div class="hh-hotspot-inner" role="button" tabindex="0">
        <span class="hh-hotspot-dot">${iconSvg}</span>
        <span class="hh-hotspot-label">${hs.label[currentLang] || hs.label.en}</span>
      </div>
    `;

    const activate = (ev) => {
      ev.stopPropagation();
      if (hs.kind === "portal" && hs.targetScene) {
        closeInspector();
        if (viewer && isInteractive) {
          viewer.stopAutoRotate();
          viewer.lookAt(hs.pitch, hs.yaw, Math.max(MIN_HFOV, viewer.getHfov() * 0.84), reducedMotion.matches ? 0 : 280);
          setTimeout(() => selectScene(hs.targetScene), reducedMotion.matches ? 0 : 210);
        } else {
          selectScene(hs.targetScene);
        }
      } else if (hs.kind === "info") {
        if (viewer && isInteractive) {
          viewer.stopAutoRotate();
          btnOrbit.classList.remove("is-active");
          btnOrbit.setAttribute("aria-pressed", "false");
          autoOrbitEnabled = false;
          viewer.lookAt(hs.pitch, hs.yaw, Math.min(viewer.getHfov(), 84), reducedMotion.matches ? 0 : 420);
        }
        openInspector(hs);
      }
    };

    hotSpotDiv.addEventListener("click", activate);
    hotSpotDiv.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        activate(ev);
      }
    });
  }

  function refreshLiveHotspotLabels() {
    const scene = SCENES[sceneId];
    if (!scene) return;
    scene.hotspots.forEach((hs) => {
      const el = panorama.querySelector(`.hh-hotspot[data-hs-id="${hs.id}"] .hh-hotspot-label`);
      if (el) el.textContent = hs.label[currentLang] || hs.label.en;
    });
  }

  function openInspector(hs) {
    activeHotspotData = hs;
    inspectorKicker.textContent = hs.kicker[currentLang] || hs.kicker.en;
    inspectorTitle.textContent = hs.title[currentLang] || hs.title.en;
    inspectorDesc.textContent = hs.desc[currentLang] || hs.desc.en;

    const tags = hs.specs[currentLang] || hs.specs.en || [];
    inspectorSpecs.innerHTML = tags.map((tag) => `<span>${tag}</span>`).join("");

    if (hs.ctaType) {
      const hashMap = {
        partner: "#partner",
        specs: "#product-specs",
        strength: "#strength",
      };
      inspectorCta.href = siteHref(hashMap[hs.ctaType] || "#partner", hs.ctaType);
      inspectorCtaText.textContent = hs.ctaLabel[currentLang] || hs.ctaLabel.en;
      inspectorCta.hidden = false;
    } else {
      inspectorCta.hidden = true;
    }
    inspectorCard.hidden = false;
  }

  function closeInspector() {
    activeHotspotData = null;
    inspectorCard.hidden = true;
  }

  inspectorClose.addEventListener("click", closeInspector);

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    try {
      localStorage.setItem("hhShowroomLang", currentLang);
    } catch (_) {}

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t("pageTitle");

    langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    backLink.href = siteHref("#identity");
    applyStoreLink.href = siteHref("#partner");

    const activeScene = SCENES[sceneId];
    if (activeScene) {
      subtitleEl.textContent = activeScene.subtitle[currentLang];
      still.alt = activeScene.alt[currentLang];
    }

    loaderText.textContent = t("loading");
    guide.textContent = rendererFailed
      ? t("photoFallback")
      : coarsePointer.matches
        ? t("guideTouch")
        : t("guideDesktop");

    btnOrbit.title = t("toolOrbit");
    btnOrbit.setAttribute("aria-label", t("toolOrbit"));
    btnHotspots.title = t("toolHotspots");
    btnHotspots.setAttribute("aria-label", t("toolHotspots"));
    btnReset.title = t("toolReset");
    btnReset.setAttribute("aria-label", t("toolReset"));
    btnPlus.title = t("toolZoomIn");
    btnPlus.setAttribute("aria-label", t("toolZoomIn"));
    btnMinus.title = t("toolZoomOut");
    btnMinus.setAttribute("aria-label", t("toolZoomOut"));
    const fsLabel = document.fullscreenElement ? t("toolFsExit") : t("toolFsEnter");
    btnFullscreen.title = fsLabel;
    btnFullscreen.setAttribute("aria-label", fsLabel);

    sceneCards.forEach((card) => {
      const cid = card.dataset.id;
      card.href = `?lang=${currentLang}&scene=${cid}`;
    });

    refreshLiveHotspotLabels();
    if (activeHotspotData && !inspectorCard.hidden) {
      openInspector(activeHotspotData);
    }
    renderGalleryThumbs();
    updateGalleryFeatured(activeGalleryIndex);
    syncUrlState();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Prewarm other rooms' Level-1 base tiles + stills during idle time for <120ms room transitions
  function prewarmOtherRooms() {
    if (prewarmed) return;
    prewarmed = true;
    const conn = navigator.connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return;

    const faces = ["f", "l", "r", "b", "u", "d"];
    Object.keys(SCENES).forEach((id) => {
      const stillImg = new Image();
      stillImg.decoding = "async";
      stillImg.src = new URL(`stills/${id}.jpg`, document.baseURI).href;
      if (id === sceneId) return;
      faces.forEach((face) => {
        const tile = new Image();
        tile.decoding = "async";
        tile.src = new URL(`panos/${id}/1/${face}0_0.jpg`, document.baseURI).href;
      });
    });
  }

  function showPhotoFallback() {
    rendererFailed = true;
    isInteractive = false;
    stage.classList.remove("interactive");
    loaderPill.classList.add("is-done");
    guide.textContent = t("photoFallback");
    updateZoomButtons();
  }

  function buildPannellumScenes() {
    const isMobileOrConstrained =
      window.innerWidth <= 820 || Boolean(navigator.connection && navigator.connection.saveData);
    const maxLevel = isMobileOrConstrained ? 2 : 3;
    const cubeResolution = isMobileOrConstrained ? 2048 : 4096;

    const out = {};
    for (const [id, scene] of Object.entries(SCENES)) {
      out[id] = {
        type: "multires",
        pitch: scene.pitch,
        yaw: scene.yaw,
        hfov: targetHfovForScene(scene),
        multiRes: {
          basePath: new URL("panos/" + id, document.baseURI).href,
          path: "/%l/%s%y_%x",
          extension: "jpg",
          tileResolution: 1024,
          maxLevel,
          cubeResolution,
        },
        hotSpots: scene.hotspots.map((hs) => ({
          pitch: hs.pitch,
          yaw: hs.yaw,
          type: "info",
          createTooltipFunc: renderHotspotElement,
          createTooltipArgs: hs,
        })),
      };
    }
    return out;
  }

  function handleSceneLoaded() {
    if (rendererFailed || !viewer) return;
    isInteractive = true;
    stage.classList.add("interactive");
    loaderPill.classList.add("is-done");
    panorama.tabIndex = 0;
    guide.textContent = coarsePointer.matches ? t("guideTouch") : t("guideDesktop");
    refreshLiveHotspotLabels();
    updateZoomButtons();

    if (autoOrbitEnabled && !reducedMotion.matches) {
      viewer.startAutoRotate(ORBIT_SPEED);
    }

    const scheduleIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 550));
    scheduleIdle(prewarmOtherRooms);
  }

  function selectScene(id, isInitial = false) {
    if (!SCENES[id]) return;
    if (!isInitial && id === sceneId) return;

    sceneId = id;
    const scene = SCENES[id];
    closeInspector();

    sceneCards.forEach((card) => {
      if (card.dataset.id === id) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });

    subtitleEl.textContent = scene.subtitle[currentLang];
    syncUrlState();

    // Preload still before swapping src so stale scene photo never flashes
    const nextStillUrl = new URL(`stills/${id}.jpg`, document.baseURI).href;
    if (isInitial || !isInteractive || rendererFailed) {
      still.src = nextStillUrl;
      still.alt = scene.alt[currentLang];
    } else {
      const preloadStill = new Image();
      preloadStill.onload = () => {
        still.src = nextStillUrl;
        still.alt = scene.alt[currentLang];
      };
      preloadStill.src = nextStillUrl;
    }

    if (rendererFailed || !viewer) {
      showPhotoFallback();
      return;
    }

    loaderText.textContent = t("loading");
    if (!isInteractive) {
      loaderPill.classList.remove("is-done");
    }

    try {
      viewer.loadScene(id, scene.pitch, scene.yaw, targetHfovForScene(scene));
    } catch (_) {
      showPhotoFallback();
    }
  }

  sceneCards.forEach((card) => {
    card.addEventListener("click", (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      selectScene(card.dataset.id, false);
    });
  });

  // Camera & HUD Tool Controls
  btnOrbit.addEventListener("click", () => {
    if (!viewer || rendererFailed) return;
    autoOrbitEnabled = !autoOrbitEnabled;
    btnOrbit.classList.toggle("is-active", autoOrbitEnabled);
    btnOrbit.setAttribute("aria-pressed", String(autoOrbitEnabled));
    if (autoOrbitEnabled) viewer.startAutoRotate(ORBIT_SPEED);
    else viewer.stopAutoRotate();
  });

  btnHotspots.addEventListener("click", () => {
    hotspotsVisible = !hotspotsVisible;
    stage.classList.toggle("hotspots-hidden", !hotspotsVisible);
    btnHotspots.classList.toggle("is-active", hotspotsVisible);
    btnHotspots.setAttribute("aria-pressed", String(hotspotsVisible));
    if (!hotspotsVisible) closeInspector();
  });

  btnReset.addEventListener("click", () => {
    if (!viewer || rendererFailed) return;
    const scene = SCENES[sceneId];
    closeInspector();
    viewer.lookAt(scene.pitch, scene.yaw, targetHfovForScene(scene), reducedMotion.matches ? 0 : 480);
  });

  btnPlus.addEventListener("click", () => {
    if (!viewer || rendererFailed) return;
    const next = Math.max(MIN_HFOV, viewer.getHfov() / 1.24);
    viewer.setHfov(next, reducedMotion.matches ? 0 : 220);
    setTimeout(updateZoomButtons, 240);
  });

  btnMinus.addEventListener("click", () => {
    if (!viewer || rendererFailed) return;
    const next = Math.min(MAX_HFOV, viewer.getHfov() * 1.24);
    viewer.setHfov(next, reducedMotion.matches ? 0 : 220);
    setTimeout(updateZoomButtons, 240);
  });

  if (document.fullscreenEnabled && tour.requestFullscreen) {
    btnFullscreen.hidden = false;
    btnFullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await tour.requestFullscreen();
      } catch (_) {
        btnFullscreen.hidden = true;
      }
    });
    document.addEventListener("fullscreenchange", () => {
      const expanded = Boolean(document.fullscreenElement);
      const label = expanded ? t("toolFsExit") : t("toolFsEnter");
      btnFullscreen.title = label;
      btnFullscreen.setAttribute("aria-label", label);
      btnFullscreen.setAttribute("aria-pressed", String(expanded));
      btnFullscreen.classList.toggle("is-active", expanded);
      document.getElementById("full-icon").setAttribute(
        "d",
        expanded
          ? "M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"
          : "M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5",
      );
      if (viewer && !rendererFailed) viewer.resize();
    });
  }

  // 9-View Gallery Modal Logic
  function updateGalleryFeatured(idx) {
    activeGalleryIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[activeGalleryIndex];
    galleryFeaturedImg.src = `gallery/${item.file}`;
    galleryFeaturedImg.alt = item.title[currentLang];
    galleryFeaturedTitle.textContent = item.title[currentLang];
    galleryFeaturedDesc.textContent = item.desc[currentLang];

    Array.from(galleryThumbs.children).forEach((btn, i) => {
      btn.classList.toggle("is-active", i === activeGalleryIndex);
      btn.setAttribute("aria-selected", String(i === activeGalleryIndex));
    });
  }

  function renderGalleryThumbs() {
    galleryThumbs.innerHTML = GALLERY_ITEMS.map((item, idx) => {
      const thumbFile = item.file.replace(".jpg", "-thumb.jpg");
      const activeClass = idx === activeGalleryIndex ? "is-active" : "";
      return `
        <button type="button" class="gallery-thumb-btn ${activeClass}" role="option" aria-selected="${idx === activeGalleryIndex}" data-idx="${idx}">
          <img src="gallery/${thumbFile}" alt="" loading="lazy" decoding="async">
          <span>${item.title[currentLang]}</span>
        </button>
      `;
    }).join("");

    galleryThumbs.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateGalleryFeatured(Number(btn.dataset.idx));
      });
    });
  }

  function openGallery() {
    const defaultIdxByScene = { storefront: 0, bay: 2, lounge: 6 };
    updateGalleryFeatured(defaultIdxByScene[sceneId] ?? 2);
    galleryModal.hidden = false;
    if (viewer && !rendererFailed) viewer.stopAutoRotate();
  }

  function closeGallery() {
    galleryModal.hidden = true;
    if (viewer && !rendererFailed && autoOrbitEnabled && !reducedMotion.matches) {
      viewer.startAutoRotate(ORBIT_SPEED);
    }
  }

  btnOpenGallery.addEventListener("click", openGallery);
  btnCloseGallery.addEventListener("click", closeGallery);
  galleryModal.addEventListener("click", (ev) => {
    if (ev.target === galleryModal) closeGallery();
  });

  document.addEventListener("keydown", (ev) => {
    if (!galleryModal.hidden) {
      if (ev.key === "Escape") closeGallery();
      if (ev.key === "ArrowRight") updateGalleryFeatured(activeGalleryIndex + 1);
      if (ev.key === "ArrowLeft") updateGalleryFeatured(activeGalleryIndex - 1);
      return;
    }
    if (ev.key === "Escape" && !inspectorCard.hidden) {
      closeInspector();
    }
  });

  // Boot 360° Viewer
  still.src = new URL(`stills/${sceneId}.jpg`, document.baseURI).href;
  applyLanguage(currentLang);

  try {
    viewer = window.pannellum.viewer(panorama, {
      default: {
        firstScene: sceneId,
        autoLoad: false,
        compass: false,
        friction: 0.12,
        minHfov: MIN_HFOV,
        maxHfov: MAX_HFOV,
        multiResMinHfov: false,
        showControls: false,
        mouseZoom: true,
        keyboardZoom: true,
        autoRotate: autoOrbitEnabled ? ORBIT_SPEED : false,
        autoRotateInactivityDelay: 6000,
        sceneFadeDuration: reducedMotion.matches ? 0 : 520,
        escapeHTML: true,
      },
      scenes: buildPannellumScenes(),
    });

    viewer.on("load", handleSceneLoaded);
    viewer.on("zoomchange", updateZoomButtons);
    viewer.on("mouseup", updateZoomButtons);
    viewer.on("touchend", updateZoomButtons);
    viewer.on("mousedown", () => {
      btnOrbit.classList.remove("is-active");
      autoOrbitEnabled = false;
    });
    viewer.on("touchstart", () => {
      btnOrbit.classList.remove("is-active");
      autoOrbitEnabled = false;
    });
    viewer.on("error", showPhotoFallback);
    panorama.addEventListener("webglcontextlost", showPhotoFallback, true);
    selectScene(sceneId, true);
  } catch (_) {
    showPhotoFallback();
  }
})();
