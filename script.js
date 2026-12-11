

const navLinks = document.getElementById("navLinks");

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});
}

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});


// =================================
// INTERACTIVE EXPERTISE SECTION
// =================================

(() => {

  // =================================
  // EXPERTISE DATA
  // =================================

  const expertiseData = [

    {
      title: "WordPress & CMS",
      icon: "wordpress",
      label: "CORE SPECIALISATION",

      description:
        "Building scalable, responsive and easy-to-manage websites tailored to business requirements. From initial design concepts to fully functional WordPress websites.",

      capabilities: [
        "Custom website development",
        "Figma to WordPress implementation",
        "Theme and page builder customisation",
        "Dynamic content and custom fields",
        "Website maintenance and troubleshooting"
      ],

      tools: [
        "WordPress",
        "Elementor",
        "Avada",
        "Divi",
        "ACF",
        "WPBakery"
      ]
    },

    {
      title: "Frontend Development",
      icon: "code",
      label: "WEB DEVELOPMENT",

      description:
        "Creating clean, responsive and interactive website interfaces with a focus on usability, accessibility and cross-device compatibility.",

      capabilities: [
        "Responsive and mobile-first development",
        "Custom HTML and CSS implementation",
        "JavaScript interactions",
        "Cross-browser compatibility",
        "Basic version control and collaboration"
      ],

      tools: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Git",
        "GitHub"
      ]
    },

    {
      title: "E-commerce Development",
      icon: "cart",
      label: "ONLINE COMMERCE",

      description:
        "Developing functional online stores and product catalogues that combine intuitive shopping experiences with efficient content and product management.",

      capabilities: [
        "Online store setup and customisation",
        "Product and catalogue management",
        "Payment gateway integration",
        "Shipping and delivery configuration",
        "Custom product and checkout layouts"
      ],

      tools: [
        "WooCommerce",
        "Shopify",
        "Payment Gateways",
        "Product Management"
      ]
    },

    {
      title: "Hosting & Domains",
      icon: "server",
      label: "WEBSITE INFRASTRUCTURE",

      description:
        "Managing website infrastructure, hosting environments and domain configurations to ensure a smooth transition from development to live production.",

      capabilities: [
        "Web hosting setup and configuration",
        "Domain and subdomain management",
        "DNS configuration and domain pointing",
        "SSL certificate setup",
        "Website deployment"
      ],

      tools: [
        "Hostinger",
        "DNS",
        "SSL",
        "Domain Management",
        "GitHub Pages"
      ]
    },

    {
      title: "Performance & SEO",
      icon: "speed",
      label: "WEBSITE OPTIMISATION",

      description:
        "Improving website loading speed, technical performance and search visibility to create better experiences for users and search engines.",

      capabilities: [
        "Website speed optimisation",
        "Core Web Vitals improvements",
        "On-page SEO implementation",
        "Image and asset optimisation",
        "Caching and performance configuration"
      ],

      tools: [
        "PageSpeed Insights",
        "Rank Math",
        "Yoast SEO",
        "Caching",
        "Core Web Vitals"
      ]
    },

    {
      title: "Design & Prototyping",
      icon: "design",
      label: "VISUAL DESIGN & PROTOTYPING",

      description:
        "Creating visually engaging website concepts, layouts and digital assets that align with brand identity, business requirements and user experience.",

      capabilities: [
        "Website mockups and prototyping",
        "Visual assets and graphic design",
        "Website layout and interface design",
        "Brand-aligned visual design",
        "Design-to-development implementation"
      ],

      tools: [
        "Figma",
        "Photoshop",
        "Illustrator",
        "Canva"
      ]
    },

    {
      title: "Other Platforms",
      icon: "platforms",
      label: "MULTI-PLATFORM DEVELOPMENT",

      description:
        "Building, customising and maintaining websites across multiple platforms, selecting the right ecosystem based on business requirements and functionality.",

      capabilities: [
        "Platform-specific website development",
        "Template and layout customisation",
        "Responsive website design",
        "Third-party integrations",
        "Content management and website maintenance"
      ],

      tools: [
        "Wix",
        "Squarespace",
        "Canva Sites",
        "Mailchimp"
      ]
    }

  ];


  // =================================
  // SVG ICONS
  // =================================

  const icons = {

    wordpress: `
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M3 9h18M9 9v12"/>
    `,

    code: `
      <path d="m8 6-6 6 6 6"/>
      <path d="m16 6 6 6-6 6"/>
      <path d="m14 4-4 16"/>
    `,

    cart: `
      <path d="M2 3h2l3.6 12h11.8l3-9H5"/>
      <circle cx="9" cy="20" r="1.5"/>
      <circle cx="19" cy="20" r="1.5"/>
    `,

    server: `
      <rect x="3" y="3" width="18" height="7" rx="2"/>
      <rect x="3" y="14" width="18" height="7" rx="2"/>
      <path d="M7 6.5h.01M7 17.5h.01"/>
      <path d="M11 6.5h6M11 17.5h6"/>
    `,

    speed: `
      <path d="M4.9 19a10 10 0 1 1 14.2 0"/>
      <path d="m12 14 5-5"/>
      <circle cx="12" cy="14" r="2"/>
    `,

    design: `
      <path d="m12 19 7-7 3 3-7 7-3-3Z"/>
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18"/>
      <path d="m2 2 7.6 7.6"/>
      <circle cx="11" cy="11" r="2"/>
    `,

    platforms: `
      <rect x="3" y="3" width="7" height="7" rx="1.5"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      <rect x="14" y="14" width="7" height="7" rx="1.5"/>
    `,

    arrow: `
      <path d="m9 18 6-6-6-6"/>
    `,

    chevron: `
      <path d="m6 9 6 6 6-6"/>
    `,

    check: `
      <path d="m5 12 4 4L19 6"/>
    `

  };


  // =================================
  // ICON GENERATOR
  // =================================

  function getIcon(name) {

    return `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.7"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">
        ${icons[name] || ""}
      </svg>
    `;

  }


  // =================================
  // INITIALISE EXPERTISE INTERFACE
  // =================================

  function initializeExpertise() {

    const navigation = document.getElementById(
      "expertise-navigation"
    );

    const content = document.getElementById(
      "expertise-content"
    );

    const accordion = document.getElementById(
      "expertise-accordion"
    );

    // Prevent errors on other pages

    if (!navigation || !content || !accordion) return;

    let activeIndex = 0;


    // =================================
    // GENERATE CONTENT PANEL
    // =================================

    function createContent(item) {

      return `

        <div class="expertise-panel-top">

          <div class="expertise-panel-icon">
            ${getIcon(item.icon)}
          </div>

          <span class="expertise-label">
            ${item.label}
          </span>

        </div>

        <h3>${item.title}</h3>

        <p class="expertise-panel-description">
          ${item.description}
        </p>

        <div class="expertise-panel-capabilities">

          <h4>What I can do</h4>

          <ul>

            ${item.capabilities.map(capability => `

              <li>
                ${getIcon("check")}
                <span>${capability}</span>
              </li>

            `).join("")}

          </ul>

        </div>

        <div class="expertise-panel-tools">

          <h4>Tools & Technologies</h4>

          <div class="expertise-tool-list">

            ${item.tools.map(tool => `

              <span>${tool}</span>

            `).join("")}

          </div>

        </div>

      `;

    }


    // =================================
    // GENERATE DESKTOP NAVIGATION
    // =================================

    navigation.innerHTML = expertiseData.map(
      (item, index) => `

        <button
          type="button"
          class="expertise-tab"
          id="expertise-tab-${index}"
          role="tab"
          aria-selected="${index === 0}"
          aria-controls="expertise-panel-${index}"
          tabindex="${index === 0 ? 0 : -1}"
          data-index="${index}">

          <span class="expertise-tab-icon">
            ${getIcon(item.icon)}
          </span>

          <span class="expertise-tab-title">
            ${item.title}
          </span>

          <span class="expertise-tab-arrow">
            ${getIcon("arrow")}
          </span>

        </button>

      `
    ).join("");


    // =================================
    // GENERATE DESKTOP CONTENT PANELS
    // =================================

    content.innerHTML = expertiseData.map(
      (item, index) => `

        <div
          class="expertise-panel"
          id="expertise-panel-${index}"
          role="tabpanel"
          aria-labelledby="expertise-tab-${index}"
          tabindex="0"
          ${index !== 0 ? "hidden" : ""}>

          ${createContent(item)}

        </div>

      `
    ).join("");


    const tabs = Array.from(
      navigation.querySelectorAll(".expertise-tab")
    );

    const panels = Array.from(
      content.querySelectorAll(".expertise-panel")
    );


    // =================================
    // SWITCH ACTIVE DESKTOP TAB
    // =================================

    function activateTab(index, moveFocus = false) {

      activeIndex = index;

      tabs.forEach((tab, tabIndex) => {

        const isActive = tabIndex === activeIndex;

        tab.classList.toggle("active", isActive);

        tab.setAttribute(
          "aria-selected",
          String(isActive)
        );

        tab.tabIndex = isActive ? 0 : -1;

      });

      panels.forEach((panel, panelIndex) => {

        panel.hidden = panelIndex !== activeIndex;

      });

      if (moveFocus) {

        tabs[activeIndex].focus();

      }

    }


    // =================================
    // DESKTOP CLICK & KEYBOARD CONTROLS
    // =================================

    tabs.forEach((tab, index) => {

      tab.addEventListener("click", () => {

        activateTab(index);

      });

      tab.addEventListener("keydown", event => {

        let nextIndex = index;

        switch (event.key) {

          case "ArrowDown":
          case "ArrowRight":

            nextIndex = (index + 1) % tabs.length;

            break;

          case "ArrowUp":
          case "ArrowLeft":

            nextIndex =
              (index - 1 + tabs.length) % tabs.length;

            break;

          case "Home":

            nextIndex = 0;

            break;

          case "End":

            nextIndex = tabs.length - 1;

            break;

          default:

            return;

        }

        event.preventDefault();

        activateTab(nextIndex, true);

      });

    });


    // =================================
    // GENERATE MOBILE ACCORDION
    // =================================

    accordion.innerHTML = expertiseData.map(
      (item, index) => `

        <div class="expertise-accordion-item
                    ${index === 0 ? "active" : ""}">

          <button
            class="expertise-accordion-trigger"
            type="button"
            id="expertise-mobile-button-${index}"
            aria-expanded="${index === 0}"
            aria-controls="expertise-mobile-panel-${index}">

            <span class="expertise-tab-icon">
              ${getIcon(item.icon)}
            </span>

            <span class="expertise-tab-title">
              ${item.title}
            </span>

            <span class="expertise-accordion-arrow">
              ${getIcon("chevron")}
            </span>

          </button>

          <div
            class="expertise-accordion-body"
            id="expertise-mobile-panel-${index}"
            role="region"
            aria-labelledby="expertise-mobile-button-${index}"
            ${index !== 0 ? "inert" : ""}>

            <div class="expertise-accordion-inner">

              <div class="expertise-mobile-content">

                ${createContent(item)}

              </div>

            </div>

          </div>

        </div>

      `
    ).join("");


    const accordionItems = accordion.querySelectorAll(
      ".expertise-accordion-item"
    );


    // =================================
    // MOBILE ACCORDION FUNCTIONALITY
    // =================================

    accordionItems.forEach(item => {

      const trigger = item.querySelector(
        ".expertise-accordion-trigger"
      );

      trigger.addEventListener("click", () => {

        const wasOpen = item.classList.contains("active");


        // Close all accordion items

        accordionItems.forEach(otherItem => {

          otherItem.classList.remove("active");

          otherItem.querySelector(
            ".expertise-accordion-trigger"
          ).setAttribute("aria-expanded", "false");

          otherItem.querySelector(
            ".expertise-accordion-body"
          ).inert = true;

        });


        // Open selected accordion item

        if (!wasOpen) {

          item.classList.add("active");

          trigger.setAttribute(
            "aria-expanded",
            "true"
          );

          item.querySelector(
            ".expertise-accordion-body"
          ).inert = false;

        }

      });

    });


    // =================================
    // SET DEFAULT ACTIVE TAB
    // =================================

    activateTab(0);

  }


  // =================================
  // INITIALISE ON PAGE LOAD
  // =================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeExpertise
    );

  } else {

    initializeExpertise();

  }

})();


// =================================
// INTERACTIVE TECHNOLOGY ECOSYSTEM
// =================================

(() => {

  const technologies = [

    {
      name: "WordPress",
      icon: "wordpress",
      description:
        "Custom, scalable and easy-to-manage websites built with WordPress.",
      x: 50,
      y: 12
    },

    {
      name: "Elementor",
      icon: "elementor",
      description:
        "Pixel-perfect, responsive website development with Elementor.",
      x: 83,
      y: 31
    },

    {
      name: "Shopify",
      icon: "shopify",
      description:
        "Functional e-commerce experiences and customised online stores.",
      x: 83,
      y: 69
    },

    {
      name: "JavaScript",
      icon: "javascript",
      description:
        "Interactive website features and engaging frontend experiences.",
      x: 50,
      y: 88
    },

    {
      name: "Figma",
      icon: "figma",
      description:
        "Website mockups, interface design and design-to-development workflows.",
      x: 17,
      y: 69
    },

    {
      name: "Hosting",
      icon: "hosting",
      description:
        "Web hosting, domain configuration and website deployment.",
      x: 17,
      y: 31
    }

  ];


  // =================================
  // TECHNOLOGY ICONS
  // =================================

  const icons = {

    wordpress: `
      <circle cx="12" cy="12" r="10"/>
      <path d="m5 8 4 11 3-8 3 8 4-11"/>
      <path d="M4 8h5M10 8h5"/>
    `,

    elementor: `
      <rect x="3" y="3" width="18" height="18" rx="4"/>
      <path d="M8 7v10M12 7h5M12 12h5M12 17h5"/>
    `,

    shopify: `
      <path d="M5 8h14l2 13H3L5 8Z"/>
      <path d="M8 9V6a4 4 0 0 1 8 0v3"/>
      <path d="M15 12c-5-2-6 2-3 3s2 4-2 3"/>
    `,

    javascript: `
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <path d="M10 8v7c0 3-4 3-4 0"/>
      <path d="M18 9c-4-3-6 2-2 3s2 6-2 4"/>
    `,

    figma: `
      <path d="M12 12a4 4 0 1 1 4 4 4 4 0 0 1-4-4Z"/>
      <path d="M12 8H8a4 4 0 1 1 0-8h4Z"
            transform="translate(0 1)"/>
      <path d="M12 9h4a4 4 0 1 0 0-8h-4"/>
      <path d="M12 9H8a4 4 0 0 0 0 8h4"/>
      <path d="M12 17H8a3.5 3.5 0 1 0 4 3.5Z"/>
    `,

    hosting: `
      <rect x="3" y="3" width="18" height="7" rx="2"/>
      <rect x="3" y="14" width="18" height="7" rx="2"/>
      <path d="M7 6.5h.01M7 17.5h.01"/>
      <path d="M11 6.5h6M11 17.5h6"/>
    `

  };


  function getIcon(name) {

    return `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.6"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        ${icons[name] || ""}

      </svg>
    `;

  }


  // =================================
  // INITIALISE ECOSYSTEM
  // =================================

  function initializeEcosystem() {

    const ecosystem = document.getElementById(
      "tech-ecosystem"
    );

    const nodesContainer = document.getElementById(
      "technology-nodes"
    );

    const description = document.getElementById(
      "technology-description"
    );

    const title = document.getElementById(
      "technology-title"
    );

    const text = document.getElementById(
      "technology-text"
    );


    // Prevent errors on other pages

    if (
      !ecosystem ||
      !nodesContainer ||
      !description ||
      !title ||
      !text
    ) return;


    // =================================
    // GENERATE TECHNOLOGY CARDS
    // =================================

    nodesContainer.innerHTML = technologies.map(
      (technology, index) => `

        <div class="technology-node"
             style="
               left: ${technology.x}%;
               top: ${technology.y}%;
               --float-delay: ${index * -0.7}s;
             ">

          <button
            class="technology-card"
            type="button"
            data-index="${index}"
            aria-pressed="${index === 0}">

            ${getIcon(technology.icon)}

            <span>${technology.name}</span>

          </button>

        </div>

      `
    ).join("");


    const cards = Array.from(
      nodesContainer.querySelectorAll(".technology-card")
    );

    const lines = Array.from(
      ecosystem.querySelectorAll(".ecosystem-lines line")
    );

    let activeIndex = -1;


    // =================================
    // ACTIVATE TECHNOLOGY
    // =================================

    function activateTechnology(index) {

      if (index === activeIndex) return;

      activeIndex = index;

      const technology = technologies[index];


      // Update Technology Cards

      cards.forEach((card, cardIndex) => {

        const isActive = cardIndex === index;

        card.classList.toggle("active", isActive);

        card.setAttribute(
          "aria-pressed",
          String(isActive)
        );

      });


      // Highlight Connecting Line

      lines.forEach((line, lineIndex) => {

        line.classList.toggle(
          "active",
          lineIndex === index
        );

      });


      // Update Description

      title.textContent = technology.name;

      text.textContent = technology.description;


      // Restart Text Animation

      description.classList.remove(
        "description-animate"
      );

      void description.offsetWidth;

      description.classList.add(
        "description-animate"
      );

    }


    // =================================
    // INTERACTIVE CONTROLS
    // =================================

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );


    cards.forEach((card, index) => {

      // Click Interaction

      card.addEventListener("click", () => {

        activateTechnology(index);

      });


      // Desktop Hover Interaction

      card.addEventListener("mouseenter", () => {

        if (canHover.matches) {

          activateTechnology(index);

        }

      });


      // Keyboard Interaction

      card.addEventListener("focus", () => {

        activateTechnology(index);

      });

    });


// =================================
// TECHNOLOGY MARQUEE
// =================================

(() => {

  const technologies = [

    "WordPress",
    "Elementor",
    "Shopify",
    "WooCommerce",
    "Avada",
    "Divi",
    "Wix",
    "Squarespace",
    "HTML5",
    "CSS3",
    "JavaScript",
    "ACF",
    "Figma",
    "Photoshop",
    "Illustrator",
    "Canva",
    "Hostinger",
    "Godaddy",
    "Mailchimp",
    "GitHub"

  ];


  // =================================
  // INITIALISE MARQUEE
  // =================================

  function initializeMarquee() {

    const track = document.getElementById(
      "marquee-track"
    );

    // Prevent errors on other pages

    if (!track) return;


    // Generate Technology Group

    function createGroup(isDuplicate = false) {

      return `

        <div class="marquee-group"
             ${isDuplicate ? 'aria-hidden="true"' : ''}>

          ${technologies.map(technology => `

            <span class="marquee-item">

              ${technology}

            </span>

            <span class="marquee-separator"
                  aria-hidden="true">

              ✳

            </span>

          `).join("")}

        </div>

      `;

    }


    // Duplicate Group for Seamless Scrolling

    track.innerHTML =
      createGroup() + createGroup(true);


    // // Accessible Pause Control

    // const section = track.closest(
    //   ".technology-marquee"
    // );

    // const heading = section.querySelector(
    //   ".marquee-heading"
    // );

    // const toggle = document.createElement("button");

    // toggle.type = "button";
    // toggle.className = "marquee-toggle";
    // toggle.textContent = "Pause";
    // toggle.setAttribute(
    //   "aria-label",
    //   "Pause technology scrolling"
    // );

    // heading.appendChild(toggle);

    // toggle.addEventListener("click", () => {

    //   const paused = section.classList.toggle(
    //     "marquee-paused"
    //   );

    //   toggle.textContent = paused
    //     ? "Play"
    //     : "Pause";

    //   toggle.setAttribute(
    //     "aria-label",
    //     paused
    //       ? "Resume technology scrolling"
    //       : "Pause technology scrolling"
    //   );

    // });

  }


  // =================================
  // INITIALISE ON PAGE LOAD
  // =================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeMarquee
    );

  } else {

    initializeMarquee();

  }

})();



    // Default Active Technology

    activateTechnology(0);

  }


// =================================
// PROFESSIONAL JOURNEY
// =================================

(() => {

  const journeyData = [

    {
      title: "The foundation",

      icon: "education",

      label: "EDUCATION",

      heading: "Where it all started.",

      description:
        "My academic background in Computer Science and Engineering helped me develop a strong foundation in technology, programming and problem-solving. It laid the groundwork for my journey into web development.",

      tags: [
        "Diploma in CSE",
        "B.Tech in CSE",
        "AI & ML",
        "Computer Science"
      ]
    },

    {
      title: "Discovering the web",

      icon: "code",

      label: "DEVELOPMENT",

      heading: "Turning curiosity into skills.",

      description:
        "I started exploring web design and development, learning how to transform creative ideas into functional websites. Through hands-on projects and continuous learning, I expanded my skills across frontend development and content management systems.",

      tags: [
        "HTML",
        "CSS",
        "JavaScript",
        "WordPress",
        "Web Design"
      ]
    },

    {
      title: "Professional experience",

      icon: "briefcase",

      label: "PROFESSIONAL EXPERIENCE",

      heading: "Building websites for real businesses.",

      description:
        "With over two years of professional experience at MyTasker, I have worked on websites for international clients across different industries. My work includes website development, e-commerce, performance optimisation, hosting and ongoing maintenance.",

      tags: [
        "MyTasker",
        "International Clients",
        "Web Development",
        "E-commerce"
      ]
    },

    {
      title: "What's next",

      icon: "rocket",

      label: "THE FUTURE",

      heading: "Always learning. Always building.",

      description:
        "I am continuously expanding my technical knowledge, exploring modern web technologies and improving my development workflows. My goal is to create better digital experiences while growing as a developer and taking on new challenges.",

      tags: [
        "Continuous Learning",
        "Modern Web",
        "Performance",
        "New Technologies"
      ]
    }

  ];


  // =================================
  // JOURNEY ICONS
  // =================================

  const icons = {

    education: `
      <path d="m2 10 10-5 10 5-10 5-10-5Z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      <path d="M22 10v6"/>
    `,

    code: `
      <path d="m8 6-6 6 6 6"/>
      <path d="m16 6 6 6-6 6"/>
      <path d="m14 4-4 16"/>
    `,

    briefcase: `
      <rect x="3" y="7" width="18"
            height="14" rx="2"/>
      <path d="M8 7V5a2 2 0 0 1 2-2h4
               a2 2 0 0 1 2 2v2"/>
      <path d="M3 13h18"/>
      <path d="M10 13v2h4v-2"/>
    `,

    rocket: `
      <path d="M12 15 9 12
               c2-5 6-9 12-9
               0 6-4 10-9 12Z"/>
      <path d="M9 12H5l-3 5 7-1"/>
      <path d="M12 15v4l-5 3 1-7"/>
      <circle cx="16" cy="8" r="2"/>
      <path d="m5 19-2 2"/>
    `

  };


  function getIcon(name) {

    return `

      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.7"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        ${icons[name] || ""}

      </svg>

    `;

  }


  // =================================
  // INITIALISE PROFESSIONAL JOURNEY
  // =================================

  function initializeJourney() {

    const navigation = document.getElementById(
      "journey-navigation"
    );

    const content = document.getElementById(
      "journey-content"
    );

    const progress = document.getElementById(
      "journey-progress-fill"
    );

    const counter = document.getElementById(
      "journey-counter"
    );

    const previousButton = document.getElementById(
      "journey-prev"
    );

    const nextButton = document.getElementById(
      "journey-next"
    );


    // Prevent errors on other pages

    if (
      !navigation ||
      !content ||
      !progress ||
      !counter ||
      !previousButton ||
      !nextButton
    ) return;


    let currentStage = -1;


    // =================================
    // GENERATE NAVIGATION
    // =================================

    navigation.innerHTML = journeyData.map(
      (item, index) => `

        <button class="journey-step"
                type="button"
                data-index="${index}"
                aria-pressed="false"
                aria-controls="journey-panel-${index}">

          <span class="journey-step-icon">

            ${getIcon(item.icon)}

          </span>

          <span class="journey-step-title">

            ${item.title}

          </span>

        </button>

      `
    ).join("");


    // =================================
    // GENERATE CONTENT PANELS
    // =================================

    content.innerHTML = journeyData.map(
      (item, index) => `

        <div class="journey-panel"
             id="journey-panel-${index}"
             aria-hidden="true"
             inert>

          <span class="journey-label">

            ${item.label}

          </span>

          <h3>${item.heading}</h3>

          <p>${item.description}</p>

          <div class="journey-tags">

            ${item.tags.map(tag => `

              <span>${tag}</span>

            `).join("")}

          </div>

        </div>

      `
    ).join("");


    const steps = Array.from(
      navigation.querySelectorAll(".journey-step")
    );

    const panels = Array.from(
      content.querySelectorAll(".journey-panel")
    );


    // =================================
    // ACTIVATE JOURNEY STAGE
    // =================================

    function activateStage(index) {

      if (
        index < 0 ||
        index >= journeyData.length ||
        index === currentStage
      ) return;


      currentStage = index;


      // Update Navigation

      steps.forEach((step, stepIndex) => {

        const active = stepIndex === index;

        step.classList.toggle("active", active);

        step.setAttribute(
          "aria-pressed",
          String(active)
        );

      });


      // Update Content Panels

      panels.forEach((panel, panelIndex) => {

        const active = panelIndex === index;

        panel.classList.toggle("active", active);

        panel.setAttribute(
          "aria-hidden",
          String(!active)
        );

        panel.inert = !active;

      });


      // Update Progress Bar

      progress.style.width =

        ((index + 1) / journeyData.length) * 100 + "%";


      // Update Counter

      counter.textContent =

        `${index + 1} / ${journeyData.length}`;


      // Update Previous / Next Buttons

      previousButton.disabled = index === 0;

      nextButton.disabled =
        index === journeyData.length - 1;

    }


    // =================================
    // CLICK INTERACTIONS
    // =================================

    steps.forEach((step, index) => {

      step.addEventListener("click", () => {

        activateStage(index);

      });

    });


    previousButton.addEventListener("click", () => {

      activateStage(currentStage - 1);

    });


    nextButton.addEventListener("click", () => {

      activateStage(currentStage + 1);

    });


    // =================================
    // KEYBOARD NAVIGATION
    // =================================

    navigation.addEventListener("keydown", event => {

      const focusedIndex = steps.indexOf(
        document.activeElement
      );

      if (focusedIndex === -1) return;

      let nextIndex;

      if (event.key === "ArrowRight") {

        nextIndex = Math.min(
          focusedIndex + 1,
          journeyData.length - 1
        );

      } else if (event.key === "ArrowLeft") {

        nextIndex = Math.max(focusedIndex - 1, 0);

      } else {

        return;

      }

      event.preventDefault();

      activateStage(nextIndex);

      steps[nextIndex].focus();

    });


    // Default Stage

    activateStage(0);

  }


  // =================================
  // INITIALISE ON PAGE LOAD
  // =================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeJourney
    );

  } else {

    initializeJourney();

  }

})();



  // =================================
  // INITIALISE ON PAGE LOAD
  // =================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeEcosystem
    );

  } else {

    initializeEcosystem();

  }

})();


// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

