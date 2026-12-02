export const PROFILE = {
  name: 'Seng Sokheng',
  handle: 'SokHengGIT',
  location: 'Phnom Penh, Cambodia',
  email: 'sengsokheng75@gmail.com',
  phone: '+855 979962299',
  github: 'https://github.com/SokHengGIT',
  linkedin: 'https://www.linkedin.com/in/sokheng-seng-b420842b7/',
  availability: 'Available for Software & Full Stack Internships (Jan 2027)',
  roles: [
    'Full Stack Web Developer',
    'Java Spring Boot & Python Engineer',
    'Cloud & Linux Automation Builder',
    '4th-Year MIS Student @ SETEC',
  ],
  bio: '4th-year Management Information Systems student building end-to-end web applications, REST APIs, and automated cloud deployments across Java, Python, React, and Linux.',
};

export const HERO_SNIPPETS = [
  {
    id: 'java',
    filename: 'ProductController.java',
    language: 'Java · Spring Boot',
    badgeColor: 'text-amber-400',
    code: `@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

  private final ProductService productService;

  @GetMapping
  public ResponseEntity<Page<ProductDTO>> list(
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "12") int size) {
    return ResponseEntity.ok(productService.findAll(page, size));
  }

  @PostMapping
  public ResponseEntity<ProductDTO> create(@Valid @RequestBody ProductReq req) {
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(productService.create(req));
  }
}`,
  },
  {
    id: 'python',
    filename: 'auth_views.py',
    language: 'Python · Django & MongoDB',
    badgeColor: 'text-emerald-400',
    code: `@api_view(['POST'])
def login_user(request):
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '').encode('utf-8')

    user = users_collection.find_one({'email': email})
    if not user or not bcrypt.checkpw(password, user['password_hash']):
        return Response({'error': 'Invalid credentials'}, status=401)

    payload = {
        'user_id': str(user['_id']),
        'email': user['email'],
        'exp': datetime.utcnow() + timedelta(hours=24),
    }
    token = jwt.encode(payload, settings.JWT_SECRET, algorithm='HS256')
    return Response({'access_token': token, 'role': 'customer'})`,
  },
  {
    id: 'react',
    filename: 'Storefront.jsx',
    language: 'JavaScript · React + Vite',
    badgeColor: 'text-sky-400',
    code: `export function useProducts(category) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(\`\${API_BASE}/products?category=\${category}\`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => setItems(data.content ?? []))
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [category]);

  return { items, loading };
}`,
  },
  {
    id: 'bash',
    filename: 'ec2-backup.sh',
    language: 'Bash · AWS Linux Ops',
    badgeColor: 'text-purple-400',
    code: `#!/usr/bin/env bash
set -euo pipefail

STAMP=$(date +"%Y-%m-%d_%H%M")
ARCHIVE="/var/backups/app_\${STAMP}.tar.gz"

tar -czf "$ARCHIVE" /var/www/laravel-app
rsync -az "$ARCHIVE" ubuntu@backup-node:/mnt/archives/

curl -s -X POST "https://api.telegram.org/bot\${BOT_TOKEN}/sendMessage" \
  -d chat_id="\${CHAT_ID}" \
  -d text="Backup succeeded on $(hostname) at \${STAMP}"`,
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full Stack',
  'Java',
  'Python & AI',
  'Mobile',
  'Cloud & DevOps',
];

export const PROJECTS = [
  {
    id: 'bean-and-brew',
    title: 'Bean & Brew E-Commerce Platform',
    category: 'Full Stack',
    subtitle: 'Full-Stack Coffee Shop Application & Containerized REST API',
    summary:
      'End-to-end e-commerce web application built with an Angular storefront and a Spring Boot REST backend backed by MySQL and Docker.',
    frontend: ['Angular', 'TypeScript', 'HTML5/CSS3'],
    backend: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'Swagger OpenAPI'],
    highlights: [
      'Architected clean Controller -> Service -> Repository layers with DTO mapping and validation.',
      'Built full CRUD endpoints for categories and products with OpenAPI/Swagger interactive docs.',
      'Containerized application services and MySQL database via Docker for reproducible local deployment.',
    ],
    architecture: [
      'Client Layer: Angular SPA consuming versioned REST endpoints (/api/v1/*).',
      'Service Layer: Spring Boot handling business validation, entity mapping, and optimistic locking.',
      'Persistence & Infra: Relational MySQL schema packaged alongside Docker Compose configuration.',
    ],
    snippetLang: 'Java · Spring Boot Service',
    snippet: `public CategoryResponse createCategory(CategoryRequest request) {
  Category entity = Category.builder()
      .name(request.getName().trim())
      .description(request.getDescription())
      .build();
  Category saved = categoryRepository.save(entity);
  return modelMapper.map(saved, CategoryResponse.class);
}`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Coursework Flagship',
  },
  {
    id: 'eshopper-jwt',
    title: 'E-Shopper & JWT Auth System',
    category: 'Full Stack',
    subtitle: 'React Vite Storefront + Django REST & MongoDB Auth Service',
    summary:
      'Modern e-commerce UI built in React + Vite paired with a stateless Python/Django REST authentication API secured with bcrypt and PyJWT on MongoDB.',
    frontend: ['React', 'Vite', 'JavaScript', 'CSS3'],
    backend: ['Python', 'Django REST Framework', 'MongoDB', 'PyJWT', 'bcrypt'],
    highlights: [
      'Implemented separated customer login and registration flows without exposing admin routes.',
      'Built custom product management controls for seeding, price updates, and record deletion.',
      'Secured protected user profile endpoints using hashed bcrypt credentials and signed JWT bearer tokens.',
    ],
    architecture: [
      'Frontend: Vite-bundled React views with modular auth forms and dashboard state.',
      'Auth API: Django REST Framework endpoints (/register, /login, /profile) tested end-to-end in Postman.',
      'Database: Document-oriented MongoDB collections managed via PyMongo and MongoDB Compass.',
    ],
    snippetLang: 'Python · Protected Profile Endpoint',
    snippet: `@api_view(['GET'])
def protected_profile(request):
    auth_header = request.headers.get('Authorization', '')
    token = auth_header.replace('Bearer ', '').strip()
    decoded = jwt.decode(token, settings.JWT_SECRET, algorithms=['HS256'])
    user = users_collection.find_one(
        {'_id': ObjectId(decoded['user_id'])}, {'password_hash': 0}
    )
    return Response({'profile': serialize_doc(user)})`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Full Stack Lab',
  },
  {
    id: 'school-management-api',
    title: 'School System Management API',
    category: 'Java',
    subtitle: 'Enterprise Spring Boot Backend with Pagination & Auth Research',
    summary:
      'Multi-entity backend API managing Students, Teachers, and Subjects with paginated queries, name search, and Spring Security + Keycloak OAuth2 architecture.',
    frontend: ['Swagger UI', 'Postman Collections'],
    backend: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Keycloak / OAuth2'],
    highlights: [
      'Implemented relational CRUD modules for Student, Teacher, and Subject domains.',
      'Added server-side pagination and dynamic keyword search queries via Spring Data JPA.',
      'Researched and designed JWT + Keycloak identity provider flows for role-based API protection.',
    ],
    architecture: [
      'REST Controllers exposing clean paginated responses (page, size, sort).',
      'Spring Data JPA Repositories with derived query methods for name filtering.',
      'Security Blueprint: Token validation flow integrating Keycloak OIDC with Spring Security.',
    ],
    snippetLang: 'Java · JPA Repository',
    snippet: `public interface SubjectRepository extends JpaRepository<Subject, Long> {
  Page<Subject> findByNameContainingIgnoreCase(String name, Pageable pageable);
  boolean existsByCodeIgnoreCase(String code);
}`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Backend System',
  },
  {
    id: 'olympic-rag-ai',
    title: 'Olympic AI RAG Web Chat',
    category: 'Python & AI',
    subtitle: 'Fine-Tuned Llama-3.2-3B + ChromaDB Retrieval Web App',
    summary:
      'Custom web chat application combining a LoRA fine-tuned and quantized Llama-3.2-3B model with a local ChromaDB RAG pipeline over historical Olympic athlete records.',
    frontend: ['HTML5', 'CSS3', 'JavaScript Chat UI'],
    backend: ['Python', 'Unsloth', 'Llama-3.2-3B', 'ChromaDB', 'RAG Pipeline'],
    highlights: [
      'Fine-tuned and quantized Llama-3.2-3B-Instruct using Unsloth on Google Colab.',
      'Indexed athlete_events.csv into a local ChromaDB vector store for grounded retrieval.',
      'Connected the retrieval-augmented pipeline to a responsive local web chat interface.',
    ],
    architecture: [
      'Ingestion: CSV cleaning, chunking, and embedding generation into ChromaDB.',
      'Retrieval + Inference: Top-K semantic context injection into quantized Llama-3.2-3B.',
      'Presentation: Browser chat client displaying grounded answers to athlete queries.',
    ],
    snippetLang: 'Python · ChromaDB RAG Query',
    snippet: `results = collection.query(query_texts=[user_question], n_results=4)
context = "\n".join(results["documents"][0])
prompt = f"Use the Olympic records below to answer accurately.\n{context}\nQ: {user_question}"`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'AI + Web Project',
  },
  {
    id: 'setec-mobile-app',
    title: 'SETEC Institute Mobile App',
    category: 'Mobile',
    subtitle: 'Cross-Platform Student Companion App with Clean Architecture',
    summary:
      'Flutter & Dart mobile application translated from custom Figma UI designs using strict Clean Architecture layers, BLoC state management, and dependency injection.',
    frontend: ['Flutter', 'Dart', 'BLoC', 'Figma UI'],
    backend: ['Clean Architecture', 'get_it DI', 'GitHub Sync'],
    highlights: [
      'Separated Presentation, Domain, and Data layers to keep UI logic decoupled from data sources.',
      'Managed predictable UI states with flutter_bloc and wired services cleanly via get_it.',
      'Translated custom Figma screens into responsive mobile layouts synced through GitHub.',
    ],
    architecture: [
      'Presentation Layer: Widgets subscribing to BLoC states and dispatching user events.',
      'Domain Layer: Pure Dart entities, repository contracts, and single-purpose use cases.',
      'Data Layer: Repository implementations and dependency registration via get_it.',
    ],
    snippetLang: 'Dart · Clean Architecture Injection',
    snippet: `void registerDependencies() {
  sl.registerLazySingleton<ScheduleRepository>(
    () => ScheduleRepositoryImpl(remoteSource: sl()),
  );
  sl.registerFactory(() => ScheduleBloc(getSchedule: sl()));
}`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Active Project',
  },
  {
    id: 'aws-linux-automation',
    title: 'AWS EC2 Hosting & Backup Automation',
    category: 'Cloud & DevOps',
    subtitle: 'Nginx Web Hosting, Cloudflare DNS & Automated Linux Backups',
    summary:
      'Production-style Linux server setup hosting a Laravel web app behind Nginx on AWS EC2 with automated rsync/systemd backups, Telegram alerts, and GNS3 network topologies.',
    frontend: ['Laravel Web App', 'Telegram Alert Bot'],
    backend: ['AWS EC2', 'Ubuntu Linux', 'Nginx', 'Cloudflare DNS', 'Bash / systemd / cron'],
    highlights: [
      'Configured Nginx reverse proxy and custom Cloudflare subdomain routing for live web hosting.',
      'Automated compressed backups across EC2 instances with Bash, tar, rsync, and systemd/cron.',
      'Built multi-branch GRE tunnel, LACP bonding, DHCP relay, and MikroTik firewall topologies in GNS3.',
    ],
    architecture: [
      'Edge & DNS: Cloudflare DNS routing HTTPS traffic to an AWS EC2 Ubuntu host.',
      'Web Tier: Nginx serving PHP-FPM Laravel application with UFW security rules.',
      'Ops Automation: Scheduled systemd timers pushing encrypted rsync backups + Telegram status pings.',
    ],
    snippetLang: 'Nginx · Reverse Proxy Config',
    snippet: `server {
    listen 80;
    server_name app.example.com;
    root /var/www/laravel/public;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
}`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Cloud & Ops Lab',
  },
  {
    id: 'sports-ml-pipeline',
    title: 'Sports Performance Prediction ML',
    category: 'Python & AI',
    subtitle: 'End-to-End Data Analysis & Predictive Modeling Pipeline',
    summary:
      'Supervised machine learning study analyzing European football player statistics in Google Colab using Pandas preprocessing and Scikit-Learn regression and classification models.',
    frontend: ['Matplotlib / Seaborn Charts', 'Google Colab Report'],
    backend: ['Python', 'Pandas', 'Scikit-Learn', 'Random Forest', 'Linear Regression'],
    highlights: [
      'Cleaned, normalized, and engineered features across multi-season football player datasets.',
      'Evaluated Multiple Linear Regression, Random Forest, SVM, KNN, and Decision Tree pipelines.',
      'Applied disciplined 80/20 train-test splits and visualized residual and accuracy metrics.',
    ],
    architecture: [
      'Part A (EDA): Missing-value handling, outlier inspection, and correlation heatmaps in Pandas.',
      'Part B (Modeling): Standardized train/test split comparing baseline linear vs. ensemble models.',
      'Evaluation: R-squared, RMSE, and classification metrics documented cell-by-cell.',
    ],
    snippetLang: 'Python · Scikit-Learn Pipeline',
    snippet: `X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = RandomForestRegressor(n_estimators=200, random_state=42)
model.fit(X_train, y_train)
print(f"R2 Score: {model.score(X_test, y_test):.3f}")`,
    repoUrl: 'https://github.com/SokHengGIT',
    status: 'Data Science Midterm',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    description: 'Responsive interfaces, modern component architectures, and clean state management.',
    items: [
      { name: 'HTML5 & CSS3 (Flexbox / Grid)', level: 'Core', usedIn: 'Portfolio, E-Shopper, Web Labs' },
      { name: 'JavaScript (ES6+)', level: 'Core', usedIn: 'React SPA, Express Forms, RAG UI' },
      { name: 'React & Vite', level: 'Active', usedIn: 'E-Shopper Frontend, Portfolio' },
      { name: 'Angular & TypeScript', level: 'Project', usedIn: 'Bean & Brew Storefront' },
      { name: 'Flutter & Dart (BLoC)', level: 'Project', usedIn: 'SETEC Mobile App' },
      { name: 'Tailwind CSS', level: 'Active', usedIn: 'Modern UI & Responsive Layouts' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    description: 'RESTful service design, authentication, validation, and relational/document persistence.',
    items: [
      { name: 'Java & Spring Boot', level: 'Core', usedIn: 'Bean & Brew, School Management API' },
      { name: 'Python & Django REST Framework', level: 'Core', usedIn: 'JWT Auth & Profile API' },
      { name: 'Node.js & Express.js', level: 'Project', usedIn: 'Telegram Webhook Contact API' },
      { name: 'REST API Design & Swagger OpenAPI', level: 'Core', usedIn: 'Spring Boot & Postman Suites' },
      { name: 'JWT, bcrypt & Keycloak (OAuth2)', level: 'Active', usedIn: 'Auth Services & Security Labs' },
    ],
  },
  {
    id: 'data',
    label: 'Databases & AI / ML',
    description: 'SQL/NoSQL schema modeling, vector retrieval, and practical Python data workflows.',
    items: [
      { name: 'MySQL & SQL Querying', level: 'Core', usedIn: 'Spring Boot Backends & ERD Design' },
      { name: 'MongoDB & PyMongo', level: 'Active', usedIn: 'Django Auth & Product Dashboard' },
      { name: 'Python, Pandas & Scikit-Learn', level: 'Project', usedIn: 'Sports Prediction ML Pipeline' },
      { name: 'ChromaDB & Local LLM RAG', level: 'Project', usedIn: 'Olympic Llama-3.2 Web Chat' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud, Linux & DevOps',
    description: 'Deploying real apps to Linux servers, automating backups, and managing Git workflows.',
    items: [
      { name: 'Git & GitHub / GitHub Actions', level: 'Core', usedIn: 'Version Control & CI/CD Deploys' },
      { name: 'AWS (EC2, Cloud Foundations)', level: 'Active', usedIn: 'Laravel Hosting & Backup Scripts' },
      { name: 'Ubuntu Linux, Nginx & Cloudflare', level: 'Active', usedIn: 'Production Hosting & DNS' },
      { name: 'Bash, rsync, tar & systemd/cron', level: 'Active', usedIn: 'Automated Server Backups' },
      { name: 'Docker & Containerization', level: 'Active', usedIn: 'Bean & Brew & Express Server' },
      { name: 'GNS3, MikroTik, VLAN & GRE Tunnels', level: 'Project', usedIn: 'Multi-Branch Network Labs' },
    ],
  },
];

export const EDUCATION = [
  {
    period: '2023 – Present',
    title: 'Bachelor of Management Information Systems (MIS)',
    org: 'SETEC Institute, Phnom Penh',
    detail:
      '4th-year student focusing on full-stack web engineering, Java/Python backend architecture, database design, and enterprise networking.',
  },
  {
    period: 'Nov 2026 – Ongoing',
    title: 'Full Stack Development Program',
    org: 'ICT Professional Training Center',
    detail:
      'Practical full-stack engineering curriculum reinforcing frontend-to-backend integration, APIs, and modern web tooling.',
  },
  {
    period: 'Completed',
    title: 'AWS Academy Cloud Foundations',
    org: 'Amazon Web Services',
    detail:
      'Hands-on foundations in cloud architecture, EC2 compute, networking, storage, and cloud security principles.',
  },
  {
    period: '2016 – 2021',
    title: 'General English Program (GEP) & Public Speaking Diploma',
    org: 'Australian Centre for Education (ACE)',
    detail:
      'Advanced English communication and public presentation training supporting technical documentation and team collaboration.',
  },
];

export const EXPERIENCE = [
  {
    period: '2025 – 2026',
    title: 'Content Creator & Technical Workflow Specialist',
    org: 'Snail Studio (Full-Time -> Freelance)',
    detail:
      'Directed end-to-end digital production workflows, managed structured media backup transfers, and produced 100+ technical product videos and 500+ shoots with DaVinci Resolve and Adobe Creative Suite.',
  },
  {
    period: '2023 – 2025',
    title: 'Inventory Manager',
    org: 'Snail Studio',
    detail:
      'Maintained digital inventory tracking for 10,000+ electronic components across 18 product categories, improving stock accuracy and rapid order fulfillment.',
  },
];
