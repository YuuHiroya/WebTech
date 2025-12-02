// Portfolio Projects Data
const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "web",
    categoryDisplay: "Web Dev",
    author: "Sarah Johnson",
    date: "28 Nov 2025",
    views: "5,234",
    comments: 34,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=350&fit=crop",
    description:
      "A modern e-commerce solution with advanced features and seamless UX",
    fullDescription:
      "This comprehensive e-commerce platform was built to revolutionize online shopping. It features a responsive design, secure payment gateway integration, inventory management system, and real-time order tracking. The platform supports multiple payment methods and provides an excellent user experience across all devices.",
  },
  {
    id: 2,
    title: "Healthcare Management System",
    category: "mobile",
    categoryDisplay: "Mobile",
    author: "Emily Wong",
    date: "25 Nov 2025",
    views: "4,567",
    comments: 28,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop",
    description:
      "Comprehensive solution for managing patient records and appointments",
    fullDescription:
      "A sophisticated healthcare management system designed to streamline patient care. Features include electronic health records (EHR), appointment scheduling, prescription management, and telemedicine capabilities. The mobile app allows patients to book appointments, view medical history, and communicate with healthcare providers securely.",
  },
  {
    id: 3,
    title: "AI-Powered Analytics Dashboard",
    category: "ai",
    categoryDisplay: "AI & ML",
    author: "Michael Chen",
    date: "22 Nov 2025",
    views: "6,789",
    comments: 45,
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=350&fit=crop",
    description: "Real-time data visualization with machine learning insights",
    fullDescription:
      "This advanced analytics dashboard leverages machine learning algorithms to provide real-time insights into business metrics. It includes predictive analytics, anomaly detection, and customizable reports. The system automatically identifies trends and patterns that would be difficult for human analysts to spot manually.",
  },
  {
    id: 4,
    title: "Blockchain Supply Chain",
    category: "blockchain",
    categoryDisplay: "Blockchain",
    author: "David Martinez",
    date: "20 Nov 2025",
    views: "4,321",
    comments: 32,
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=350&fit=crop",
    description:
      "Transparent and secure supply chain management using blockchain",
    fullDescription:
      "A blockchain-based supply chain solution that ensures complete transparency and traceability. Every product movement is recorded on an immutable ledger, preventing counterfeiting and ensuring product authenticity. The system reduces paperwork, speeds up processes, and provides real-time visibility across the entire supply chain.",
  },
  {
    id: 5,
    title: "Cloud-Based Collaboration Tool",
    category: "cloud",
    categoryDisplay: "Cloud",
    author: "Alex Rivera",
    date: "18 Nov 2025",
    views: "5,678",
    comments: 41,
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&h=350&fit=crop",
    description: "Seamless team collaboration with real-time updates",
    fullDescription:
      "A cloud-native collaboration platform built for modern teams. It offers real-time document editing, video conferencing, task management, and integration with popular productivity tools. Teams can work together efficiently regardless of location, with automatic backup and version control ensuring no work is lost.",
  },
  {
    id: 6,
    title: "Virtual Reality Training Platform",
    category: "web",
    categoryDisplay: "Web Dev",
    author: "James Kim",
    date: "15 Nov 2025",
    views: "7,891",
    comments: 56,
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&h=350&fit=crop",
    description: "Immersive VR experience for corporate training and education",
    fullDescription:
      "This VR training platform provides immersive learning experiences for corporate training programs. It includes simulations for hazardous scenarios, interactive modules, progress tracking, and certification management. Users can train in safe environments and repeat scenarios until mastery is achieved.",
  },
];

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileToggle");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
      const navMenu = document.querySelector(".nav-menu");
      navMenu.classList.toggle("active");
    });
  }

  // Initialize portfolio
  initPortfolio();
});

// Portfolio Initialization
function initPortfolio() {
  renderPortfolioGrid(portfolioProjects);
  initPortfolioSearch();
  initPortfolioFilters();
  initModalHandlers();
}

// Render Portfolio Grid
function renderPortfolioGrid(projects) {
  const portfolioGrid = document.getElementById("portfolioGrid");
  if (!portfolioGrid) return;

  portfolioGrid.innerHTML = projects
    .map(
      (project) => `
        <div class="portfolio-item" data-project-id="${project.id}">
            <img src="${project.image}" alt="${project.title}" class="portfolio-item-image">
            <div class="portfolio-item-content">
                <span class="portfolio-item-tag">${project.categoryDisplay}</span>
                <h3 class="portfolio-item-title">${project.title}</h3>
                <p class="portfolio-item-description">${project.description}</p>
                <div class="portfolio-item-meta">
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
                            <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${project.author}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                            <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${project.date}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${project.comments}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${project.views}
                    </span>
                </div>
            </div>
        </div>
    `
    )
    .join("");

  // Add click handlers to portfolio items
  document.querySelectorAll(".portfolio-item").forEach((item) => {
    item.addEventListener("click", function () {
      const projectId = parseInt(this.getAttribute("data-project-id"));
      openPortfolioModal(projectId);
    });
  });
}

// Open Modal
function openPortfolioModal(projectId) {
  const project = portfolioProjects.find((p) => p.id === projectId);
  if (!project) return;

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="modal-image">
        <span class="modal-tag">${project.categoryDisplay}</span>
        <h2 class="modal-title">${project.title}</h2>
        <div class="modal-meta">
            <span class="modal-meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
                    <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="currentColor" stroke-width="2"/>
                </svg>
                ${project.author}
            </span>
            <span class="modal-meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" stroke-width="2"/>
                </svg>
                ${project.date}
            </span>
            <span class="modal-meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                ${project.views}
            </span>
        </div>
        <p class="modal-description">${project.fullDescription}</p>
    `;

  const modal = document.getElementById("portfolioModal");
  modal.classList.add("active");

  // Prevent body scroll
  document.body.style.overflow = "hidden";
}

// Close Modal
function closePortfolioModal() {
  const modal = document.getElementById("portfolioModal");
  modal.classList.remove("active");

  // Restore body scroll
  document.body.style.overflow = "auto";
}

// Modal Handlers
function initModalHandlers() {
  const modal = document.getElementById("portfolioModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  // Close button click
  closeBtn.addEventListener("click", closePortfolioModal);

  // Close when clicking outside modal content
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closePortfolioModal();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closePortfolioModal();
    }
  });
}

// Search Functionality
function initPortfolioSearch() {
  const searchInput = document.getElementById("portfolioSearchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProjects = portfolioProjects.filter(
      (project) =>
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.categoryDisplay.toLowerCase().includes(searchTerm)
    );
    renderPortfolioGrid(filteredProjects);
  });
}

// Filter Functionality
function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const category = this.getAttribute("data-category");
      const filteredProjects =
        category === "all"
          ? portfolioProjects
          : portfolioProjects.filter(
              (project) => project.category === category
            );

      renderPortfolioGrid(filteredProjects);
    });
  });
}
