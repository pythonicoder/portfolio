// Mock data for Sinan Kasikci Portfolio
// Replace with backend data later

export const personalInfo = {
  name: "Sinan Kasikci",
  nameParts: ["Sinan", "Kasikci"],
  initials: "SK",
  photo: "/images/sinan.jpg",
  cardBadge: "20 / 07",
  email: "sinankasikci8@gmail.com",
  phonePrimary: "+90 547 013 03 20",
  phoneSecondary: "+48 733 415 248",
  linkedinHandle: "Sinan Kasikci",
  githubHandle: "pythonicoder",
  location: {
    tr: "Manisa, Türkiye",
    en: "Manisa, Turkey"
  },
  locationSecondary: {
    tr: "Varşova, Polonya",
    en: "Warsaw, Poland"
  },
  title: {
    tr: "Yazılım Mühendisliği Öğrencisi",
    en: "Software Engineering Student"
  },
  tagline: {
    tr: "Kod yazıyorum, fikirleri gerçeğe dönüştürüyorum.",
    en: "I write code and turn ideas into reality."
  },
  heroIntro: {
    tr: "Merhaba, ben",
    en: "Hello, I'm"
  },
  heroDescription: {
    tr: "Python ve C ile algoritma odaklı projeler, React ile web uygulamaları geliştiriyorum. Varşova'da, 42 Warsaw ve Vistula University'de okuyorum.",
    en: "I build algorithm-focused projects in Python and C, and web apps with React. I study in Warsaw, at 42 Warsaw and Vistula University."
  },
  availability: {
    status: { tr: "Çalışmaya Hazırım", en: "Available for Work" },
    detail: { tr: "Yeni fırsatlara ve iş birliklerine açık", en: "Open to new opportunities and collaborations" }
  },
  links: {
    linkedin: "https://www.linkedin.com/in/sinan-kasikci-b784752b4/",
    github: "https://github.com/pythonicoder",
    cv: "/files/Sinan_Kasikci_CV_new.pdf"
  }
};

export const aboutData = {
  heading: {
    tr: "Hakkımda",
    en: "About Me"
  },
  subheading: {
    tr: "Ben Kimim?",
    en: "Who Am I?"
  },
  intro: {
    tr: "Merhaba, ben Sinan Kasikci.",
    en: "Hi, I'm Sinan Kasikci."
  },
  paragraphs: {
    tr: [
      "Varşova'da yaşayan bir bilgisayar ve yazılım mühendisliği öğrencisiyim. Vistula University'de lisans eğitimime devam ederken 42 Warsaw'da algoritmalar, Unix sistemleri ve düşük seviyeli programlama üzerine projeler geliştiriyorum.",
      "En çok Python ve C ile çalışıyorum. Gerçek harita verisiyle yürüyüş rotası planlayan bir uygulama, drone filolarını yönlendiren bir simülasyon ve standart C fonksiyonlarını sıfırdan yazdığım bir kütüphane geliştirdim. Çalışan bir çözümü daha hızlı ve daha sade hale getirmek, işin en keyif aldığım kısmı.",
      "Hedefim, güvenilir ve ölçeklenebilir sistemler kuran bir mühendis olmak."
    ],
    en: [
      "I'm a computer and software engineering student living in Warsaw. Alongside my bachelor's degree at Vistula University, I build projects at 42 Warsaw covering algorithms, Unix systems and low-level programming.",
      "I work mostly with Python and C. I have built an app that plans walking routes from real map data, a simulation that routes fleets of drones, and a library of standard C functions written from scratch. Taking a solution that works and making it faster and simpler is the part I enjoy most.",
      "My goal is to become an engineer who builds reliable, scalable systems."
    ]
  },
  milestones: [
    {
      id: "42",
      label: { tr: "Eylül 2025'ten beri", en: "Since September 2025" },
      title: "42 Warsaw",
      detail: {
        tr: "Algoritmalar, Unix sistemleri, C ve Python",
        en: "Algorithms, Unix systems, C and Python"
      }
    },
    {
      id: "vistula",
      label: { tr: "Eylül 2023'ten beri", en: "Since September 2023" },
      title: "Vistula University",
      detail: {
        tr: "Bilgisayar ve Yazılım Mühendisliği lisansı, ağ teknolojileri odaklı",
        en: "BSc in Computer and Software Engineering, focused on network technologies"
      }
    },
    {
      id: "hackathon",
      label: { tr: "İkincilik ödülü", en: "2nd place" },
      title: "Codaro Google Startup Hackathon",
      detail: {
        tr: "15 takım arasında ikinci olduk",
        en: "Placed second among 15 teams"
      }
    }
  ],
  languages: {
    tr: "Türkçe (ana dil), İngilizce (iyi), Lehçe (başlangıç)",
    en: "Turkish (native), English (good), Polish (beginner)"
  },
  skillGroups: [
    {
      id: "languages",
      title: { tr: "Programlama Dilleri", en: "Programming Languages" },
      items: [
        { name: "Python", slug: "python" },
        { name: "C", slug: "c" },
        { name: "C++", slug: "cplusplus" },
        { name: "JavaScript", slug: "javascript" }
      ]
    },
    {
      id: "web",
      title: { tr: "Web Geliştirme", en: "Web Development" },
      items: [
        { name: "React", slug: "react" },
        { name: "FastAPI", slug: "fastapi" },
        { name: "HTML5", slug: "html5" },
        { name: "CSS3", slug: "css3" }
      ]
    },
    {
      id: "data",
      title: { tr: "Veri & Veritabanı", en: "Data & Databases" },
      items: [
        { name: "Pandas", slug: "pandas", darkLogo: true },
        { name: "NumPy", slug: "numpy" },
        { name: "MongoDB", slug: "mongodb" },
        { name: "SQLite", slug: "sqlite" }
      ]
    },
    {
      id: "tools",
      title: { tr: "Araçlar & Sistem", en: "Tools & Systems" },
      items: [
        { name: "Linux", slug: "linux" },
        { name: "Bash", slug: "bash", darkLogo: true },
        { name: "Git", slug: "git" },
        { name: "Docker", slug: "docker" },
        { name: "VS Code", slug: "vscode" }
      ]
    }
  ]
};

export const projectsData = {
  heading: { tr: "Projeler", en: "Projects" },
  description: {
    tr: "Geliştirdiğim projelerden seçtiklerim",
    en: "A selection of things I have built"
  },
  codeLabel: { tr: "Kodu incele", en: "View code" },
  demoLabel: { tr: "Canlı demo", en: "Live demo" },
  allLabel: { tr: "GitHub'da tüm projeler", en: "All projects on GitHub" },
  items: [
    {
      id: "ritim-rota",
      name: "Ritim Rota",
      image: "/images/projects/ritim-rota.webp",
      imageAlt: {
        tr: "Ritim Rota'nın Kadıköy için oluşturduğu altı duraklı yürüyüş rotası",
        en: "A six-stop walking route Ritim Rota generated for Kadıköy, Istanbul"
      },
      featured: true,
      description: {
        tr: "Ne kadar vaktin olduğunu ve neleri sevdiğini söylüyorsun, gerçek harita verisiyle sana bir yürüyüş rotası kuruyor. Hava durumunu ve açılış saatlerini hesaba katıyor, her etap için de bir şarkı seçiyor.",
        en: "Tell it how much time you have and what you like, and it builds a walking route from real map data. It accounts for weather and opening hours, and picks a song for every leg of the walk."
      },
      highlight: {
        tr: "Kıyaslama testinde 40 denemenin 37'sinde mümkün olan en iyi rotayı buldu.",
        en: "Found the best possible route in 37 of 40 benchmark runs."
      },
      tech: ["Python", "GRASP", "SQLite", "Docker"],
      repo: "https://github.com/pythonicoder/ritim-rota"
    },
    {
      id: "fly-in",
      name: "Fly-in",
      image: "/images/projects/fly-in.webp",
      imageAlt: {
        tr: "Fly-in simülasyonunda bölgeler arasında ilerleyen drone'lar",
        en: "Drones moving between zones in the Fly-in simulation"
      },
      imagePosition: "object-center",
      description: {
        tr: "Bir drone filosunu başlangıçtan hedefe en az turda ulaştırmayı amaçlayan simülasyon. Yollar zamana ve kapasiteye göre ayrıldığı için drone'lar birbirini engellemiyor.",
        en: "A simulation that aims to move a fleet of drones from start to goal in as few turns as possible. Paths are reserved by time and capacity, so drones never block each other."
      },
      tech: ["Python", "Dijkstra", "A*", "Arcade"],
      repo: "https://github.com/pythonicoder/fly-in"
    },
    {
      id: "codeassistx",
      name: "CodeAssistX",
      image: "/images/projects/codeassistx.webp",
      imageAlt: {
        tr: "CodeAssistX'te bir Python kodu ve ondan üretilen akış şeması",
        en: "Python code and its generated flowchart in CodeAssistX"
      },
      demo: "https://code-assist-x-frontend.vercel.app/",
      description: {
        tr: "Python kodunun nasıl çalıştığını gösteren web aracı. Sözdizimi ağacını, akış şemasını ve çalışma izini çıkarıyor, kodu yapay zekâ ile sade bir dille açıklıyor.",
        en: "A web tool that shows how Python code works. It generates the syntax tree, a flowchart and an execution trace, then explains the code in plain language using AI."
      },
      tech: ["React", "FastAPI", "Python", "OpenAI API"],
      repo: "https://github.com/pythonicoder/CodeAssistX"
    },
    {
      id: "a-maze-ing",
      name: "A-Maze-ing",
      image: "/images/projects/a-maze-ing.webp",
      imageAlt: {
        tr: "A-Maze-ing'in terminalde çizdiği labirent ve çözüm yolu",
        en: "A maze and its solution drawn in the terminal by A-Maze-ing"
      },
      imagePosition: "object-center",
      description: {
        tr: "Rastgele labirentler üreten ve en kısa çıkış yolunu bulan terminal uygulaması. Ortadaki 42 işareti, projeyi geliştirdiğimiz okula bir selam. İki kişilik ekip projesi.",
        en: "A terminal app that generates random mazes and finds the shortest way out. The 42 in the middle is a nod to the school where we built it. A two-person team project."
      },
      tech: ["Python", "DFS", "BFS"],
      repo: "https://github.com/pythonicoder/A-Maze-ing"
    },
    {
      id: "warsaw-coffee-corner",
      name: "Warsaw Coffee Corner",
      image: "/images/projects/warsaw-coffee-corner.webp",
      imageAlt: {
        tr: "No i Co kafesinin web sitesinin ana sayfası",
        en: "Home page of the No i Co café website"
      },
      description: {
        tr: "Varşova'nın Praga semtindeki No i Co kafesi için hazırladığım web sitesi. Kafeyi, menüyü, fotoğraf galerisini ve yol tarifini her ekran boyutunda sunuyor.",
        en: "A website for No i Co, a café in Warsaw's Praga district. It presents the café, its menu, a photo gallery and directions on any screen size."
      },
      tech: ["React", "TypeScript", "Vite"],
      repo: "https://github.com/pythonicoder/warsaw-coffee-corner"
    }
  ]
};


export const contactData = {
  heading: {
    tr: "İletişim",
    en: "Contact"
  },
  subheading: {
    tr: "Birlikte Çalışalım",
    en: "Let's Work Together"
  },
  description: {
    tr: "Bir proje fikriniz mi var, iş birliği mi yapmak istiyorsunuz veya sadece merhaba mı demek istiyorsunuz? Mesajınızı bekliyorum.",
    en: "Have a project idea, want to collaborate or just say hi? Drop me a message — I'd love to hear from you."
  },
  form: {
    name: { tr: "Adınız", en: "Your Name" },
    email: { tr: "E-posta", en: "Email" },
    subject: { tr: "Konu", en: "Subject" },
    message: { tr: "Mesajınız", en: "Your Message" },
    submit: { tr: "Gönder", en: "Send Message" },
    success: {
      tr: "Mesajınız alındı. En kısa sürede geri döneceğim.",
      en: "Your message has been received. I'll get back to you soon."
    }
  }
};

export const navItems = [
  { id: "home", label: { tr: "Ana Sayfa", en: "Home" } },
  { id: "about", label: { tr: "Hakkımda", en: "About" } },
  { id: "projects", label: { tr: "Projeler", en: "Projects" } },
  { id: "skills", label: { tr: "Yetenekler", en: "Skills" } },
  { id: "contact", label: { tr: "İletişim", en: "Contact" } }
];

export const uiStrings = {
  cvButton: { tr: "CV Görüntüle", en: "View CV" },
  viewLinkedIn: { tr: "LinkedIn", en: "LinkedIn" },
  viewGithub: { tr: "GitHub", en: "GitHub" },
  scrollDown: { tr: "Aşağı Kaydır", en: "Scroll Down" },
  footerRights: {
    tr: "Tüm hakları saklıdır.",
    en: "All rights reserved."
  },
  footerBuilt: {
    tr: "Varşova'da tasarlandı ve kodlandı",
    en: "Designed and coded in Warsaw"
  },
  loadingName: {
    tr: "Portföy yükleniyor",
    en: "Loading portfolio"
  }
};
