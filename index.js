// Homepage Blog and Portfolio Rendering

// Blog Posts Data (imported from script.js)
const blogPosts = [
  {
    id: 1,
    title: "AI Revolution: The Future of Machine Learning in 2025",
    category: "ai-ml",
    categoryDisplay: "AI & ML",
    author: "Sarah Johnson",
    date: "28 Nov 2025",
    views: "10",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    description:
      "Discover how artificial intelligence is transforming industries and shaping the future of technology.",
  },
  {
    id: 2,
    title: "Web Development in 2025: Modern Frameworks",
    category: "web-dev",
    categoryDisplay: "Web Dev",
    author: "Emily Wong",
    date: "20 Nov 2025",
    views: "11",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
    description:
      "Explore the latest web development frameworks and tools shaping the industry.",
  },
  {
    id: 3,
    title: "Cloud Computing: Best Practices for Modern Applications",
    category: "cloud",
    categoryDisplay: "Cloud",
    author: "Michael Chen",
    date: "25 Nov 2025",
    views: "15",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    description:
      "Learn essential strategies for deploying scalable applications in the cloud environment.",
  },
  {
    id: 4,
    title: "Cybersecurity Trends You Need to Know",
    category: "security",
    categoryDisplay: "Security",
    author: "David Martinez",
    date: "22 Nov 2025",
    views: "11",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop",
    description:
      "Stay ahead of cyber threats with these essential security practices and emerging trends.",
  },
  {
    id: 5,
    title: "Mobile App Design: UX/UI Best Practices",
    category: "design",
    categoryDisplay: "Design",
    author: "Alex Rivera",
    date: "18 Nov 2025",
    views: "14",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    description:
      "Create stunning mobile experiences with these design principles and patterns.",
  },
  {
    id: 6,
    title: "Blockchain Technology: Beyond Cryptocurrency",
    category: "blockchain",
    categoryDisplay: "Blockchain",
    author: "James Kim",
    date: "15 Nov 2025",
    views: "15",
    comments: 3,
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
    description:
      "Understanding the real-world applications of blockchain in various industries.",
  },
];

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

  // Render homepage sections
  renderHomepageBlogCards();
  renderHomepagePortfolioCards();
});

// Render Blog Cards on Homepage
function renderHomepageBlogCards() {
  const newsGrid = document.getElementById("newsGrid");
  if (!newsGrid) return;

  newsGrid.innerHTML = blogPosts
    .map(
      (post) => `
        <div class="news-card" onclick="navigateToPost(${post.id})">
            <img src="${post.image}" alt="${post.title}" class="blog-card-image">
            <div class="news-content">
                <span class="news-tag">${post.categoryDisplay}</span>
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <div class="blog-card-meta">
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
                            <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${post.author}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                            <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${post.date}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${post.comments}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        ${post.views}
                    </span>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

// Render Portfolio Cards on Homepage
function renderHomepagePortfolioCards() {
  const portfolioGrid = document.getElementById("homePortfolioGrid");
  if (!portfolioGrid) return;

  portfolioGrid.innerHTML = portfolioProjects
    .slice(0, 6)
    .map(
      (project) => `
        <div class="portfolio-home-card" onclick="navigateToPortfolio()">
            <img src="${project.image}" alt="${project.title}" class="portfolio-card-image">
            <div class="portfolio-card-content">
                <span class="portfolio-card-tag">${project.categoryDisplay}</span>
                <h3 class="portfolio-card-title">${project.title}</h3>
                <p class="portfolio-card-description">${project.description}</p>
                <div class="portfolio-card-meta">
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
}

// Navigation function for blog cards
function navigateToPost(postId) {
  window.location.href = `blog-detail.html?id=${postId}`;
}

// Navigation function for portfolio cards
function navigateToPortfolio() {
  window.location.href = "portfolio.html";
}
