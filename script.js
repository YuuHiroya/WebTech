// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      this.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-content")) {
      navLinks.classList.remove("active");
      if (mobileMenuBtn) {
        mobileMenuBtn.classList.remove("active");
      }
    }
  });

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && href !== "") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  // Portfolio Filter Functionality
  const portfolioFilters = document.querySelectorAll(
    ".portfolio-filters .filter-btn"
  );
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  portfolioFilters.forEach((filter) => {
    filter.addEventListener("click", function () {
      // Remove active class from all filters
      portfolioFilters.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked filter
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 10);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });

  // Blog Category Filter
  const categoryFilters = document.querySelectorAll(
    ".category-filters .filter-btn"
  );

  categoryFilters.forEach((filter) => {
    filter.addEventListener("click", function () {
      categoryFilters.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Here you would typically filter the blog posts
      // For now, we'll just show the active state
      console.log("Filter selected:", this.textContent);
    });
  });

  // Search Functionality (Basic Implementation)
  const searchInputs = document.querySelectorAll(".search-input");
  const searchButtons = document.querySelectorAll(".search-btn");

  searchButtons.forEach((btn, index) => {
    btn.addEventListener("click", function () {
      const searchTerm = searchInputs[index].value.trim();
      if (searchTerm) {
        console.log("Searching for:", searchTerm);
        // Here you would implement actual search functionality
        alert("Search functionality: " + searchTerm);
      }
    });
  });

  // Search on Enter key
  searchInputs.forEach((input) => {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        const searchTerm = this.value.trim();
        if (searchTerm) {
          console.log("Searching for:", searchTerm);
          alert("Search functionality: " + searchTerm);
        }
      }
    });
  });

  // Comment Form Submission
  const commentForm = document.querySelector(".comment-form");

  if (commentForm) {
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const comment = document.getElementById("comment").value;
      const captcha = document.getElementById("captcha").value;

      // Simple captcha validation
      if (captcha !== "8") {
        alert("Captcha answer is incorrect. 5 + 3 = 8");
        return;
      }

      // Here you would send the comment to your backend
      console.log("Comment submitted:", { name, email, comment });
      alert("Thank you for your comment! It has been submitted for review.");

      // Reset form
      commentForm.reset();
    });
  }

  // Scroll Animation for Elements
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe various elements for scroll animations
  document
    .querySelectorAll(
      ".stat-card, .service-card, .news-card, .project-card, .testimonial-card, .portfolio-item"
    )
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });

  // Navbar Scroll Effect
  let lastScroll = 0;
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.15)";
    }

    lastScroll = currentScroll;
  });

  // Back to Top Button (Optional Enhancement)
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = "↑";
  backToTopBtn.className = "back-to-top";
  backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s, transform 0.3s;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.opacity = "1";
    } else {
      backToTopBtn.style.opacity = "0";
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  backToTopBtn.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-5px)";
  });

  backToTopBtn.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)";
  });

  // Gallery Image Lightbox (Simple Implementation)
  const galleryItems = document.querySelectorAll(".gallery-item img");

  galleryItems.forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", function () {
      // Create lightbox
      const lightbox = document.createElement("div");
      lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
            `;

      const lightboxImg = document.createElement("img");
      lightboxImg.src = this.src;
      lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                border-radius: 10px;
                box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
            `;

      lightbox.appendChild(lightboxImg);
      document.body.appendChild(lightbox);

      lightbox.addEventListener("click", function () {
        document.body.removeChild(lightbox);
      });
    });
  });

  // Loading Animation for Images
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
    img.style.transition = "opacity 0.3s ease";
  });

  // Form Validation Enhancement
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    const inputs = form.querySelectorAll("input[required], textarea[required]");

    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        if (!this.value.trim()) {
          this.style.borderColor = "#ef4444";
        } else {
          this.style.borderColor = "#4F46E5";
        }
      });

      input.addEventListener("focus", function () {
        this.style.borderColor = "#4F46E5";
      });
    });
  });

  // News Card Click Handler
  const newsCards = document.querySelectorAll(".news-card");
  newsCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function (e) {
      // Don't navigate if clicking on a link inside the card
      if (!e.target.closest("a")) {
        const link = this.querySelector("h3 a") || this.querySelector("a");
        if (link) {
          window.location.href = link.href;
        }
      }
    });
  });

  // Project Card Click Handler
  const projectCards = document.querySelectorAll(
    ".project-card, .portfolio-item"
  );
  projectCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function (e) {
      if (!e.target.closest("a")) {
        // Here you could navigate to a project detail page
        console.log("Project clicked");
      }
    });
  });

  console.log("WebTech Indonesia website loaded successfully!");
});

// Blog Posts Data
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
    content: `
            <p>Artificial intelligence has emerged as one of the most transformative technologies of our time, reshaping industries and redefining what's possible in the digital age. As we progress through 2025, machine learning continues to evolve at an unprecedented pace, bringing revolutionary changes to how we work, live, and interact with technology.</p>
            
            <p>The integration of AI into everyday applications has become seamless, with intelligent systems now capable of understanding context, learning from minimal data, and making decisions that rival human expertise in specific domains. From healthcare diagnostics to financial forecasting, AI-powered solutions are delivering tangible benefits across diverse sectors.</p>
            
            <p>One of the most exciting developments is the advancement in natural language processing, enabling machines to understand and generate human-like text with remarkable accuracy. This breakthrough has opened doors to more intuitive human-computer interactions and automated content generation that maintains quality and relevance.</p>
            
            <p>Machine learning models have become more efficient and accessible, allowing smaller organizations to leverage powerful AI capabilities without massive infrastructure investments. Cloud-based AI services have democratized access to cutting-edge technology, fostering innovation across the global business landscape.</p>
        `,
    takeaways: [
      "AI technology continues to advance rapidly, with applications expanding across multiple industries and domains.",
      "Natural language processing has reached new heights, enabling more intuitive and effective human-computer interactions.",
      "Cloud-based AI services are making powerful machine learning capabilities accessible to organizations of all sizes.",
      "Ethical considerations and responsible AI development remain crucial as technology becomes more pervasive in daily life.",
    ],
    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
      "AI Ethics",
    ],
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
    content: `
            <p>The web development landscape has undergone significant transformation, with modern frameworks revolutionizing how we build and deploy applications. Today's developers have access to powerful tools that streamline development processes and enhance user experiences across platforms.</p>
            
            <p>Component-based architectures have become the standard, allowing developers to create reusable, maintainable code that scales effectively. Frameworks like React, Vue, and Angular continue to evolve, introducing features that make development faster and more intuitive.</p>
            
            <p>Server-side rendering and static site generation have gained prominence, offering improved performance and SEO benefits. These approaches combine the best of traditional server-rendered pages with the interactivity of modern single-page applications.</p>
            
            <p>The rise of edge computing and serverless architectures has changed how we think about deployment and scaling. Applications can now run closer to users, reducing latency and improving response times while minimizing infrastructure management overhead.</p>
        `,
    takeaways: [
      "Component-based development has become the industry standard for building scalable web applications.",
      "Server-side rendering and static generation offer significant performance and SEO advantages.",
      "Edge computing brings applications closer to users for improved performance and reduced latency.",
      "Modern tooling and frameworks continue to make web development more accessible and efficient.",
    ],
    tags: ["JavaScript", "React", "Vue", "Web Development", "Frontend"],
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
    content: `
            <p>Cloud computing has fundamentally changed how organizations build, deploy, and scale their applications. Understanding best practices for cloud architecture is essential for creating resilient, cost-effective solutions that meet modern business demands.</p>
            
            <p>Microservices architecture has emerged as a preferred approach for building cloud-native applications. This design pattern allows teams to develop, deploy, and scale individual components independently, improving agility and reducing system-wide failures.</p>
            
            <p>Container orchestration platforms like Kubernetes have become indispensable tools for managing complex deployments. These systems automate scaling, load balancing, and self-healing, ensuring applications remain available and responsive under varying load conditions.</p>
            
            <p>Infrastructure as Code (IaC) has revolutionized how we manage cloud resources. By treating infrastructure configuration as version-controlled code, teams can ensure consistency, enable rapid provisioning, and maintain comprehensive audit trails of all changes.</p>
        `,
    takeaways: [
      "Microservices architecture enables independent scaling and deployment of application components.",
      "Container orchestration platforms automate complex deployment and management tasks effectively.",
      "Infrastructure as Code ensures consistency and enables version control of cloud resources.",
      "Cloud-native design patterns improve application resilience and operational efficiency.",
    ],
    tags: ["Cloud Computing", "AWS", "Azure", "Kubernetes", "DevOps"],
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
    content: `
            <p>The cybersecurity landscape continues to evolve rapidly, with new threats emerging as technology advances. Organizations must stay vigilant and adopt comprehensive security strategies to protect their digital assets and user data.</p>
            
            <p>Zero-trust architecture has become a fundamental security paradigm, challenging the traditional perimeter-based approach. This model assumes no user or system is inherently trustworthy, requiring continuous verification for all access requests.</p>
            
            <p>Artificial intelligence and machine learning are being deployed to detect and respond to threats in real-time. These technologies can identify patterns and anomalies that would be impossible for human analysts to spot manually.</p>
            
            <p>Supply chain security has gained prominence as attacks targeting software dependencies increase. Organizations must carefully vet third-party components and maintain comprehensive inventories of all software assets.</p>
        `,
    takeaways: [
      "Zero-trust security models require continuous verification rather than perimeter-based trust.",
      "AI and machine learning enhance threat detection and response capabilities significantly.",
      "Supply chain security is critical as attacks on dependencies become more sophisticated.",
      "Regular security audits and updates remain essential for maintaining robust defenses.",
    ],
    tags: [
      "Cybersecurity",
      "Zero Trust",
      "Threat Detection",
      "Security Best Practices",
    ],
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
    content: `
            <p>Mobile app design requires careful consideration of user needs, platform conventions, and technical constraints. Creating intuitive, engaging experiences demands a deep understanding of both design principles and user behavior patterns.</p>
            
            <p>User-centered design has become paramount, with successful apps prioritizing simplicity and clarity over feature complexity. Every interface element should serve a clear purpose and contribute to the overall user journey.</p>
            
            <p>Responsive design principles extend beyond web applications to mobile platforms, where varying screen sizes and device capabilities require adaptive layouts and interactions. Designers must consider how content and functionality adapt across different contexts.</p>
            
            <p>Accessibility considerations ensure apps are usable by everyone, regardless of physical abilities. Following platform guidelines for contrast ratios, touch targets, and screen reader support creates inclusive experiences that benefit all users.</p>
        `,
    takeaways: [
      "User-centered design prioritizes simplicity and clear purpose in every interface element.",
      "Responsive principles ensure consistent experiences across various devices and screen sizes.",
      "Accessibility features create inclusive apps usable by people with diverse abilities.",
      "Platform conventions guide users through familiar interaction patterns and behaviors.",
    ],
    tags: [
      "UX Design",
      "UI Design",
      "Mobile Development",
      "User Experience",
      "Design Systems",
    ],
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
    content: `
            <p>Blockchain technology extends far beyond cryptocurrency, offering transformative potential across numerous industries. Its decentralized, transparent nature provides solutions to longstanding challenges in trust, verification, and data integrity.</p>
            
            <p>Supply chain management has emerged as a key application area, where blockchain enables transparent tracking of products from origin to consumer. This visibility helps combat counterfeiting and ensures product authenticity.</p>
            
            <p>Smart contracts automate agreement execution without intermediaries, reducing costs and eliminating opportunities for manipulation. These self-executing contracts find applications in finance, real estate, and legal services.</p>
            
            <p>Healthcare organizations are exploring blockchain for secure medical record management, enabling patients to control access to their data while maintaining comprehensive health histories across providers.</p>
        `,
    takeaways: [
      "Blockchain applications extend across supply chain, healthcare, finance, and legal sectors.",
      "Smart contracts automate processes and reduce reliance on intermediaries effectively.",
      "Transparent tracking capabilities help combat counterfeiting and ensure product authenticity.",
      "Decentralized architecture provides enhanced security and data integrity guarantees.",
    ],
    tags: [
      "Blockchain",
      "Smart Contracts",
      "Cryptocurrency",
      "Distributed Ledger",
      "DeFi",
    ],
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

  // Check which page we're on
  const currentPage = window.location.pathname;

  if (currentPage.includes("blog-detail.html")) {
    initBlogDetail();
  } else if (currentPage.includes("blog.html") || currentPage.includes("portfolio.html") || currentPage.endsWith("/")) {
    initBlogList();
  }
});

// Blog List Page Functions
function initBlogList() {
  renderBlogGrid(blogPosts);
  renderPopularPosts();
  initSearch();
  initCategoryFilters();
}

function renderBlogGrid(posts) {
  const blogGrid = document.getElementById("blogGrid");
  if (!blogGrid) return;

  blogGrid.innerHTML = posts
    .map(
      (post) => `
        <div class="blog-card" onclick="navigateToPost(${post.id})">
            <img src="${post.image}" alt="${post.title}" class="blog-card-image">
            <div class="blog-card-content">
                <span class="blog-card-tag">${post.categoryDisplay}</span>
                <h3 class="blog-card-title">${post.title}</h3>
                <p class="blog-card-description">${post.description}</p>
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

function renderPopularPosts() {
  const popularPostsContainer = document.getElementById("popularPosts");
  if (!popularPostsContainer) return;

  const popularPosts = blogPosts.slice(0, 4);
  popularPostsContainer.innerHTML = popularPosts
    .map(
      (post) => `
        <div class="popular-post" onclick="navigateToPost(${post.id})">
            <img src="${post.image}" alt="${post.title}" class="popular-post-image">
            <div class="popular-post-content">
                <h4 class="popular-post-title">${post.title}</h4>
                <span class="popular-post-views">${post.views} views</span>
            </div>
        </div>
    `
    )
    .join("");
}

function initSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredPosts = blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.description.toLowerCase().includes(searchTerm) ||
        post.category.toLowerCase().includes(searchTerm)
    );
    renderBlogGrid(filteredPosts);
  });
}

function initCategoryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const category = this.dataset.category;
      const filteredPosts =
        category === "all"
          ? blogPosts
          : blogPosts.filter((post) => post.category === category);

      renderBlogGrid(filteredPosts);
    });
  });
}

function navigateToPost(postId) {
  window.location.href = `blog-detail.html?id=${postId}`;
}

// Blog Detail Page Functions
function initBlogDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const postId = parseInt(urlParams.get("id"));

  const post = blogPosts.find((p) => p.id === postId);

  if (!post) {
    window.location.href = "blog.html";
    return;
  }

  renderBlogDetail(post);
  renderComments(post);
  initCommentForm();
}

function renderBlogDetail(post) {
  // Update page title
  document.getElementById(
    "pageTitle"
  ).textContent = `${post.title} - WebtechID`;

  // Update article elements
  document.getElementById("articleImage").src = post.image;
  document.getElementById("articleImage").alt = post.title;
  document.getElementById("articleCategory").textContent = post.categoryDisplay;
  document.getElementById("articleTitle").textContent = post.title;
  document.getElementById("articleAuthor").textContent = post.author;
  document.getElementById("articleDate").textContent = post.date;
  document.getElementById("articleViews").textContent = `${post.views} views`;
  document.getElementById(
    "articleComments"
  ).textContent = `${post.comments} comments`;

  // Update content
  document.getElementById("articleContent").innerHTML = post.content;

  // Update takeaways
  const takeawaysContainer = document.getElementById("keyTakeaways");
  takeawaysContainer.innerHTML = post.takeaways
    .map((takeaway) => `<p>${takeaway}</p>`)
    .join("");

  // Update tags
  const tagsContainer = document.getElementById("articleTags");
  tagsContainer.innerHTML = post.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
}

function renderComments(post) {
  const sampleComments = [
    {
      author: "John Doe",
      date: "29 Nov 2025",
      text: "Great article! Very insightful and well written. I especially liked the section about neural networks.",
    },
    {
      author: "Jane Smith",
      date: "29 Nov 2025",
      text: "This is exactly what I was looking for. Thanks for sharing these valuable insights!",
    },
    {
      author: "Mike Johnson",
      date: "29 Nov 2025",
      text: "Could you elaborate more on the practical applications of AI in healthcare?",
    },
  ];

  const commentsContainer = document.getElementById("commentsList");
  const commentCount = document.getElementById("commentCount");

  commentCount.textContent = sampleComments.length;

  commentsContainer.innerHTML = sampleComments
    .map(
      (comment) => `
        <div class="comment">
            <div class="comment-avatar">${comment.author.charAt(0)}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-author">${comment.author}</span>
                    <span class="comment-date">${comment.date}</span>
                </div>
                <p class="comment-text">${comment.text}</p>
            </div>
        </div>
    `
    )
    .join("");
}

function initCommentForm() {
  const form = document.getElementById("commentFormElement");
  const captchaQuestion = document.getElementById("captchaQuestion");

  // Generate simple math captcha
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const correctAnswer = num1 + num2;

  captchaQuestion.textContent = `${num1} + ${num2}`;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const captchaAnswer = parseInt(document.getElementById("captcha").value);

    if (captchaAnswer !== correctAnswer) {
      alert("Incorrect captcha answer. Please try again.");
      return;
    }

    const name = document.getElementById("commentName").value;
    const email = document.getElementById("commentEmail").value;
    const message = document.getElementById("commentMessage").value;

    // In a real application, you would send this to a server
    alert("Thank you for your comment! It has been submitted successfully.");
    form.reset();

    // Generate new captcha
    const newNum1 = Math.floor(Math.random() * 10) + 1;
    const newNum2 = Math.floor(Math.random() * 10) + 1;
    captchaQuestion.textContent = `${newNum1} + ${newNum2}`;
  });
}
