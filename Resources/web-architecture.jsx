import { useState } from "react";

const layers = [
  {
    id: "browser",
    label: "01",
    title: "The Browser",
    subtitle: "User Agent & Rendering Engine",
    color: "#e8c547",
    sections: [
      {
        heading: "What happens when you hit Enter",
        body: "The browser parses the URL into three parts: protocol (https://), host (example.com), and path (/page). It checks its own DNS cache first. If no hit, it escalates to the OS resolver, then the network's configured DNS server.",
      },
      {
        heading: "Rendering Pipeline",
        body: "HTML → DOM tree. CSS → CSSOM. DOM + CSSOM → Render Tree. Layout pass assigns geometry. Paint fills pixels. Compositing layers are GPU-uploaded. JavaScript runs on the V8/SpiderMonkey engine in a single-threaded event loop — blocking the main thread blocks rendering.",
        code: `HTML parsing  →  DOM
CSS parsing   →  CSSOM
               ↘  ↙
           Render Tree
               ↓
           Layout (reflow)
               ↓
           Paint (rasterize)
               ↓
           Composite (GPU)`,
      },
      {
        heading: "Critical Rendering Path",
        body: "CSS is render-blocking — the browser won't paint until all CSS is downloaded and parsed. Scripts without async/defer block HTML parsing. This is why <link rel=stylesheet> goes in <head> and <script> goes before </body> or gets defer.",
      },
      {
        heading: "Browser Storage",
        body: "localStorage: synchronous, ~5MB, survives tab close. sessionStorage: per-tab lifetime. Cookies: sent with every HTTP request, can be HttpOnly (JS can't touch) + Secure (HTTPS only) + SameSite (CSRF protection). IndexedDB: async, structured, gigabytes.",
        code: `// Storage decision tree
sensitive session data  → HttpOnly cookie
cross-tab persistence   → localStorage
request credentials     → Cookie
large/structured data   → IndexedDB`,
      },
    ],
  },
  {
    id: "dns",
    label: "02",
    title: "DNS",
    subtitle: "The Internet's Phone Book",
    color: "#7dd3a8",
    sections: [
      {
        heading: "Resolution Chain",
        body: "DNS is hierarchical and cached at every level. A full lookup (cache miss everywhere) traverses: Recursive Resolver → Root Nameserver → TLD Nameserver (.com, .io) → Authoritative Nameserver. The authoritative server holds the actual A/AAAA/CNAME records.",
        code: `Browser cache
  ↓ miss
OS resolver cache (/etc/hosts)
  ↓ miss
Recursive Resolver (ISP or 8.8.8.8)
  ↓ miss
Root NS  →  TLD NS (.com)
  ↓
Authoritative NS  →  IP address`,
      },
      {
        heading: "Record Types",
        body: "A: domain → IPv4. AAAA: domain → IPv6. CNAME: alias → canonical domain. MX: mail servers. TXT: arbitrary text (SPF, DKIM, domain verification). NS: which nameservers are authoritative. TTL on each record controls how long resolvers may cache it.",
        code: `example.com   A      93.184.216.34
www           CNAME  example.com
example.com   MX     10 mail.example.com
example.com   TXT    "v=spf1 include:..."`,
      },
      {
        heading: "DNS & Security",
        body: "DNS was designed without authentication. DNSSEC adds cryptographic signatures to records. DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) encrypt queries so your ISP can't snoop on which domains you look up — a privacy, not just security, concern.",
      },
    ],
  },
  {
    id: "tcp",
    label: "03",
    title: "TCP/IP",
    subtitle: "Packets, Routing & Reliable Transport",
    color: "#a78bfa",
    sections: [
      {
        heading: "IP Layer — Addressing & Routing",
        body: "IP splits data into packets and routes each independently across the network. Every packet has a source IP, destination IP, TTL (hop limit), and payload. Routers maintain forwarding tables and pass each packet toward its destination — packets from the same TCP stream may take different physical paths.",
      },
      {
        heading: "TCP — The 3-Way Handshake",
        body: "TCP provides reliability on top of IP. Before any data flows, both ends must synchronize sequence numbers. This handshake adds ~1 RTT of latency before HTTP can even start. HTTP/2 and QUIC (HTTP/3) were both designed partly to reduce this overhead.",
        code: `Client  →  SYN (seq=x)         →  Server
Client  ←  SYN-ACK (seq=y, ack=x+1)  ←  Server
Client  →  ACK (ack=y+1)     →  Server
           ↓
       Connection established
       HTTP request can now go`,
      },
      {
        heading: "Flow Control & Congestion Control",
        body: "TCP's receiver window tells the sender how much it can accept. Congestion control (slow start, congestion avoidance, fast retransmit) prevents senders from overwhelming the network. This is why a fresh TCP connection starts slow — it probes available bandwidth before fully opening up.",
      },
      {
        heading: "UDP & When to Skip TCP",
        body: "UDP is connectionless, no reliability, no ordering. Lower latency, no head-of-line blocking. Used for DNS, DHCP, video streaming, gaming. QUIC (HTTP/3) is built on UDP and re-implements reliability at the application layer — fixing TCP's head-of-line blocking problem while keeping security built-in from the start.",
      },
    ],
  },
  {
    id: "tls",
    label: "04",
    title: "TLS / HTTPS",
    subtitle: "Encryption, Authentication & Integrity",
    color: "#f97316",
    sections: [
      {
        heading: "What TLS Solves",
        body: "TLS provides three guarantees: Confidentiality (encryption — only endpoints can read the data), Integrity (MAC — tampering in transit is detected), Authentication (certificates prove the server is who it claims to be). Without TLS, anyone on the network path sees your traffic in plaintext.",
      },
      {
        heading: "TLS 1.3 Handshake",
        body: "TLS 1.3 reduced the handshake to 1 RTT (vs 2 in TLS 1.2). The client sends supported cipher suites + a key share. Server responds with its certificate, chosen cipher, and its key share. Both sides derive session keys using ECDHE — a key exchange where neither party transmits the secret.",
        code: `Client  →  ClientHello (key_share)
Client  ←  ServerHello + Certificate + Finished
Client  →  Finished
           ↓
       Encrypted data flows (1-RTT)

0-RTT resumption: client sends data
with first message (replay risk)`,
      },
      {
        heading: "Certificates & PKI",
        body: "A certificate binds a public key to a domain name, signed by a Certificate Authority (CA). Browsers ship with a list of trusted root CAs. The chain: Root CA → Intermediate CA → Leaf certificate. Let's Encrypt made this free and automated via ACME protocol. Certificate Transparency logs let anyone audit issued certs.",
      },
      {
        heading: "HSTS, HPKP & Preloading",
        body: "HSTS (Strict-Transport-Security header) tells browsers to only ever use HTTPS for your domain — even if the user types http://. Preload lists let you bake this into the browser binary itself. HPKP (public key pinning) was deprecated — too easy to brick your own site.",
        code: `Strict-Transport-Security: 
  max-age=31536000; 
  includeSubDomains; 
  preload`,
      },
    ],
  },
  {
    id: "http",
    label: "05",
    title: "HTTP",
    subtitle: "The Application Protocol of the Web",
    color: "#38bdf8",
    sections: [
      {
        heading: "Request / Response Anatomy",
        body: "Every HTTP exchange is a request from client and a response from server. Both have a start-line, headers (key-value metadata), blank line, optional body. The start-line carries the method + path + version (request) or version + status code (response).",
        code: `GET /api/users/42 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJ...
Accept: application/json

--- response ---
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=3600

{"id":42,"name":"Randere"}`,
      },
      {
        heading: "Methods & Idempotency",
        body: "GET: retrieve, safe, idempotent, cacheable. POST: create/process, not idempotent. PUT: full replace, idempotent. PATCH: partial update. DELETE: idempotent. HEAD: like GET but no body — used to check existence/metadata. OPTIONS: preflight for CORS. Safe = no side effects. Idempotent = repeating the call has the same effect as once.",
      },
      {
        heading: "Status Codes",
        body: "1xx Informational. 2xx Success (200 OK, 201 Created, 204 No Content). 3xx Redirect (301 permanent, 302 temporary, 304 Not Modified). 4xx Client error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests). 5xx Server error (500 Internal, 502 Bad Gateway, 503 Unavailable, 504 Timeout).",
      },
      {
        heading: "HTTP/2 and HTTP/3",
        body: "HTTP/1.1: text protocol, one request per connection at a time (pipelining was broken in practice). HTTP/2: binary framing, multiplexed streams on one TCP connection, header compression (HPACK), server push. HTTP/3: replaces TCP with QUIC — eliminates TCP head-of-line blocking, built-in TLS 1.3, connection migration (IP change doesn't drop connection).",
        code: `HTTP/1.1:  req → res → req → res (serial)
HTTP/2:    [stream1][stream2][stream3] (parallel, 1 TCP)
HTTP/3:    [stream1][stream2][stream3] (parallel, QUIC/UDP)`,
      },
    ],
  },
  {
    id: "server",
    label: "06",
    title: "The Server Side",
    subtitle: "Web Servers, App Servers & Reverse Proxies",
    color: "#fb7185",
    sections: [
      {
        heading: "Web Server vs Application Server",
        body: "A web server (Nginx, Apache) serves static files and handles raw HTTP — it's extremely efficient at this. An application server (Node.js/Express, Django, Rails) runs your business logic. In production, Nginx sits in front: it handles TLS termination, serves static assets from disk, and reverse-proxies dynamic requests to your app server.",
        code: `Internet
    ↓
[Nginx]  ←—— TLS termination, static files,
    ↓          rate limiting, compression
[Node/Express]  ←—— application logic, DB queries
    ↓
[PostgreSQL / Redis]`,
      },
      {
        heading: "Reverse Proxy vs Forward Proxy",
        body: "Forward proxy: client-side, hides the client (VPN, corporate proxy). Reverse proxy: server-side, hides the backend (Nginx, Cloudflare). Reverse proxy enables: load balancing across instances, caching, SSL offloading, path-based routing to different services, DDoS absorption.",
      },
      {
        heading: "Connection Handling",
        body: "Apache (prefork): one process per connection — safe but memory-heavy. Nginx: event-driven, handles thousands of connections in a single process using non-blocking I/O — the same model as Node.js. Node.js uses libuv's event loop: single-threaded JS, but I/O is offloaded to the OS asynchronously via thread pool.",
      },
      {
        heading: "Process Model & Clustering",
        body: "Node.js is single-threaded per process. To use all CPU cores: cluster module (multiple processes sharing a port via the OS), or run multiple instances behind Nginx. PM2 manages this in production. Worker threads handle CPU-bound work without blocking the event loop.",
        code: `// Cluster: 1 master + N workers (1 per CPU core)
const cluster = require('cluster');
if (cluster.isPrimary) {
  for (let i = 0; i < os.cpus().length; i++)
    cluster.fork();
} else {
  app.listen(3000); // each worker gets connections
}`,
      },
    ],
  },
  {
    id: "database",
    label: "07",
    title: "The Database Layer",
    subtitle: "Persistence, Queries & Transactions",
    color: "#4ade80",
    sections: [
      {
        heading: "Relational vs Document",
        body: "SQL (PostgreSQL, MySQL): tables, foreign keys, joins, ACID transactions, schema-enforced. Best when data has clear relationships and consistency is critical. Document (MongoDB): JSON-like documents, flexible schema, horizontal sharding baked in. Best when data is naturally nested/hierarchical and schema evolves rapidly.",
      },
      {
        heading: "Indexes",
        body: "Without an index, a query scans every row (O(n)). A B-tree index turns lookups into O(log n). Every primary key gets an automatic index. Add indexes on columns used in WHERE, JOIN, and ORDER BY. Tradeoff: indexes speed up reads, slow down writes (the index must be updated on every INSERT/UPDATE/DELETE).",
        code: `-- Full table scan (bad on 10M rows)
SELECT * FROM orders WHERE user_id = 42;

-- Add index
CREATE INDEX idx_orders_user ON orders(user_id);

-- Now uses index scan → fast
EXPLAIN SELECT * FROM orders WHERE user_id = 42;`,
      },
      {
        heading: "ACID Transactions",
        body: "Atomicity: all operations in a transaction succeed or all roll back. Consistency: the DB moves from one valid state to another. Isolation: concurrent transactions don't see each other's partial state. Durability: committed data survives crashes (WAL — write-ahead log). Isolation levels trade consistency for concurrency: Read Uncommitted < Read Committed < Repeatable Read < Serializable.",
      },
      {
        heading: "N+1 Problem & Connection Pooling",
        body: "N+1: fetching 100 users then running 1 query per user to get their posts = 101 queries. Fix: JOIN or eager loading (Sequelize include, Prisma include). Connection pools: DB connections are expensive to create. PgBouncer or built-in pool reuses connections. Rule of thumb: pool size = (2 × CPU cores) + effective_spindle_count.",
        code: `// N+1 (bad)
const users = await User.findAll();
for (const u of users) {
  u.posts = await Post.findAll({ where: { userId: u.id }});
}

// Fixed: single JOIN
const users = await User.findAll({ include: Post });`,
      },
    ],
  },
  {
    id: "caching",
    label: "08",
    title: "Caching",
    subtitle: "CDN, Redis & Browser Cache",
    color: "#fbbf24",
    sections: [
      {
        heading: "Cache Hierarchy",
        body: "L1: CPU cache (nanoseconds). L2/L3: CPU cache. RAM: microseconds. Disk: milliseconds. Network (remote DB): 1-100ms. The web caching hierarchy mirrors this: Browser cache → CDN edge cache → Reverse proxy cache (Nginx) → Application cache (Redis) → Database. Each layer you can serve from saves a round-trip to the next.",
        code: `Request
  ↓ hit?
Browser cache (0ms)
  ↓ miss
CDN edge (5-20ms)
  ↓ miss
Nginx cache (datacenter, <1ms)
  ↓ miss
Redis (in-memory, ~0.1ms)
  ↓ miss
PostgreSQL (disk I/O, 1-10ms)`,
      },
      {
        heading: "HTTP Cache Headers",
        body: "Cache-Control: max-age=3600 — browser caches for 1 hour. no-cache — revalidate before using. no-store — never cache. immutable — never re-fetch (for fingerprinted assets). ETag: server sends a hash of the content; browser sends If-None-Match; if hash matches, server sends 304 Not Modified (no body, saves bandwidth).",
        code: `# Immutable (fingerprinted static assets)
Cache-Control: public, max-age=31536000, immutable

# API responses (revalidate after 60s)
Cache-Control: private, max-age=60

# Never cache (sensitive data)
Cache-Control: no-store, no-cache`,
      },
      {
        heading: "Redis",
        body: "In-memory key-value store. Structures: String, Hash, List, Set, Sorted Set, Stream. Used for: session storage, API response caching, rate limiting (INCR + EXPIRE), pub/sub, queues (BullMQ). Sub-millisecond latency. Can persist to disk (RDB snapshots, AOF log). Redis Cluster for horizontal scaling.",
        code: `// Cache-aside pattern
const key = \`user:\${id}\`;
let user = await redis.get(key);
if (!user) {
  user = await db.query('SELECT * FROM users WHERE id=$1', [id]);
  await redis.set(key, JSON.stringify(user), 'EX', 3600);
}
return JSON.parse(user);`,
      },
      {
        heading: "CDN",
        body: "Content Delivery Network: geographically distributed edge servers. Static assets (JS, CSS, images) are cached at the edge closest to the user. Dynamic content can use CDN with short TTLs. Cloudflare, Fastly, CloudFront. Key concept: cache purging — when you deploy new code, you must invalidate stale cached files. Asset fingerprinting (bundle.a3f9c2.js) sidesteps this.",
      },
    ],
  },
  {
    id: "security",
    label: "09",
    title: "Security",
    subtitle: "CORS, XSS, CSRF, Auth & Headers",
    color: "#f43f5e",
    sections: [
      {
        heading: "CORS — Cross-Origin Resource Sharing",
        body: "Same-origin policy: browsers block JS from reading responses to requests made to a different origin (protocol + host + port). CORS is the opt-in override. Server sends Access-Control-Allow-Origin header. Preflight: for non-simple requests (PUT, DELETE, custom headers), browser sends OPTIONS first to ask permission.",
        code: `// Express CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://app.example.com');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.header('Access-Control-Allow-Headers', 'Authorization,Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});`,
      },
      {
        heading: "XSS — Cross-Site Scripting",
        body: "Attacker injects malicious JS into your page — it runs with full page privileges: reads cookies, exfiltrates tokens, makes requests as the user. Prevention: escape all user-supplied output (React does this by default), Content-Security-Policy header to whitelist script sources, HttpOnly cookies so tokens are inaccessible to JS.",
        code: `// CSP header — block inline scripts, only allow own origin
Content-Security-Policy: 
  default-src 'self';
  script-src 'self' https://cdn.example.com;
  img-src 'self' data:;
  object-src 'none'`,
      },
      {
        heading: "CSRF — Cross-Site Request Forgery",
        body: "Attacker tricks the victim's browser into making a state-changing request to your server while authenticated (cookies are sent automatically). Prevention: SameSite=Strict/Lax on cookies (blocks cross-site requests), CSRF tokens (random value in form + header that attacker can't read), checking Origin/Referer headers.",
      },
      {
        heading: "Auth: JWT vs Sessions",
        body: "Sessions: server stores session state, client holds a session ID in a cookie. Stateful — easy to invalidate. JWT: server signs a token, client stores and sends it. Stateless — no server storage needed, scales horizontally easily. Tradeoff: JWTs can't be invalidated until expiry unless you maintain a denylist (defeating statelessness). Use short expiry + refresh token rotation.",
        code: `// JWT structure
header.payload.signature

// Payload (don't store secrets here — it's base64, not encrypted)
{ "sub": "user_42", "role": "admin", "exp": 1712345678 }

// Verify on every request
const { sub, role } = jwt.verify(token, process.env.JWT_SECRET);`,
      },
    ],
  },
  {
    id: "scale",
    label: "10",
    title: "Scaling",
    subtitle: "Load Balancers, Microservices & Message Queues",
    color: "#818cf8",
    sections: [
      {
        heading: "Vertical vs Horizontal Scaling",
        body: "Vertical: bigger machine (more RAM/CPU). Has a hard ceiling and single point of failure. Horizontal: more machines. Requires stateless application design — session state must live in Redis or DB, not in-process memory. Horizontal scaling is what modern cloud-native architecture is built around.",
      },
      {
        heading: "Load Balancing Algorithms",
        body: "Round Robin: requests cycled across servers — simple, assumes equal capacity. Least Connections: send to least busy server. IP Hash: consistent routing per client IP (session affinity). Weighted: some servers get more traffic. Health checks pull unhealthy instances out of rotation automatically.",
        code: `# Nginx upstream block
upstream app_servers {
  least_conn;
  server 10.0.0.1:3000 weight=3;
  server 10.0.0.2:3000 weight=3;
  server 10.0.0.3:3000 weight=1; # lower capacity
}`,
      },
      {
        heading: "Message Queues",
        body: "For workloads that don't need to complete synchronously: email sending, image processing, report generation, webhooks. Producer writes a job to the queue (Redis/BullMQ, RabbitMQ, Kafka). Consumer workers pick it up and process asynchronously. Benefits: decoupling, retry logic, backpressure, spiky load absorption.",
        code: `// BullMQ producer
await emailQueue.add('send-welcome', { userId, email });

// Worker (runs separately, scales independently)
emailWorker.process(async (job) => {
  await sendEmail(job.data.email, 'Welcome!');
});`,
      },
      {
        heading: "Microservices vs Monolith",
        body: "Monolith: everything in one codebase and process. Simpler to develop, test, deploy at small scale. Microservices: each domain (auth, payments, notifications) is an independent service. Independent deployments, language flexibility, isolated failure domains. But: network calls between services, distributed tracing, eventual consistency, operational complexity. Pragmatic approach: start monolith, extract services when a specific bottleneck demands it.",
      },
    ],
  },
];

export default function WebArchitecture() {
  const [active, setActive] = useState(null);
  const [openSection, setOpenSection] = useState(null);

  const current = layers.find((l) => l.id === active);

  return (
    <div style={{
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#c8c8d8",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #2a2a3f; border-radius: 2px; }
        .layer-row {
          display: flex;
          align-items: center;
          gap: 0;
          cursor: pointer;
          border-bottom: 1px solid #16162a;
          transition: background 0.15s;
          position: relative;
        }
        .layer-row:hover { background: #11111e; }
        .layer-row.active { background: #0e0e1c; }
        .layer-num {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          width: 56px;
          min-width: 56px;
          padding: 20px 0 20px 24px;
          opacity: 0.4;
        }
        .layer-bar {
          width: 3px;
          min-width: 3px;
          align-self: stretch;
          margin: 0 20px 0 0;
          opacity: 0;
          transition: opacity 0.2s;
        }
        .layer-row:hover .layer-bar,
        .layer-row.active .layer-bar { opacity: 1; }
        .layer-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.01em;
          flex: 1;
          padding: 20px 0;
        }
        .layer-sub {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 400;
          opacity: 0.4;
          padding-right: 24px;
          letter-spacing: 0.04em;
        }
        .chevron {
          padding-right: 24px;
          opacity: 0.3;
          font-size: 13px;
          transition: transform 0.2s, opacity 0.2s;
        }
        .layer-row.active .chevron { transform: rotate(90deg); opacity: 0.7; }
        .panel {
          background: #0d0d1a;
          border-bottom: 1px solid #16162a;
          overflow: hidden;
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .section-toggle {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 16px 24px 16px 80px;
          cursor: pointer;
          border-bottom: 1px solid #0f0f1e;
          transition: background 0.15s;
        }
        .section-toggle:hover { background: #0f0f1c; }
        .section-toggle:last-child { border-bottom: none; }
        .s-head {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.06em;
          padding: 2px 0;
          flex: 1;
          line-height: 1.5;
          color: #a0a0c0;
          transition: color 0.15s;
        }
        .section-toggle:hover .s-head,
        .section-toggle.open .s-head { color: #e8e8f8; }
        .s-chevron {
          font-size: 10px;
          opacity: 0.3;
          margin-top: 4px;
          transition: transform 0.2s, opacity 0.2s;
        }
        .section-toggle.open .s-chevron { transform: rotate(90deg); opacity: 0.7; }
        .s-body {
          padding: 0 24px 20px 80px;
          background: #09090f;
          overflow: hidden;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .s-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px;
          font-weight: 300;
          line-height: 1.85;
          color: #8888aa;
          padding: 16px 0 0;
          max-width: 680px;
        }
        .s-code {
          margin-top: 14px;
          background: #06060e;
          border-left: 2px solid #1e1e30;
          padding: 14px 16px;
          font-size: 11.5px;
          font-weight: 400;
          line-height: 1.7;
          color: #6878aa;
          white-space: pre;
          overflow-x: auto;
          border-radius: 0 4px 4px 0;
          max-width: 680px;
        }
        .header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 48px 24px 32px;
          border-bottom: 1px solid #16162a;
        }
        .header-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 28px;
          letter-spacing: -0.03em;
          color: #e8e8f8;
          line-height: 1;
        }
        .header-title span {
          display: block;
          font-family: 'IBM Plex Mono', monospace;
          font-weight: 400;
          font-size: 10px;
          letter-spacing: 0.15em;
          color: #404060;
          margin-bottom: 8px;
          text-transform: uppercase;
        }
        .tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          padding: 6px 12px;
          background: #0e0e1e;
          border: 1px solid #1a1a2e;
          color: #404060;
          border-radius: 2px;
        }
        .dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 10px;
          vertical-align: middle;
        }
      `}</style>

      {/* Header */}
      <div className="header-row">
        <div className="header-title">
          <span>reference · 2024</span>
          Web Architecture
        </div>
        <div className="tag">10 LAYERS · GROUND UP</div>
      </div>

      {/* Layer list */}
      {layers.map((layer) => {
        const isActive = active === layer.id;
        return (
          <div key={layer.id}>
            <div
              className={`layer-row ${isActive ? "active" : ""}`}
              onClick={() => {
                setActive(isActive ? null : layer.id);
                setOpenSection(null);
              }}
            >
              <div className="layer-num" style={{ color: isActive ? layer.color : undefined }}>
                {layer.label}
              </div>
              <div className="layer-bar" style={{ background: layer.color }} />
              <div className="layer-name" style={{ color: isActive ? "#f0f0ff" : "#9898b8" }}>
                <span className="dot" style={{ background: layer.color, opacity: isActive ? 1 : 0.4 }} />
                {layer.title}
              </div>
              <div className="layer-sub">{layer.subtitle}</div>
              <div className="chevron">▶</div>
            </div>

            {isActive && (
              <div className="panel">
                {layer.sections.map((sec, si) => {
                  const key = `${layer.id}-${si}`;
                  const isOpen = openSection === key;
                  return (
                    <div key={key}>
                      <div
                        className={`section-toggle ${isOpen ? "open" : ""}`}
                        onClick={() => setOpenSection(isOpen ? null : key)}
                      >
                        <div className="s-head">{sec.heading}</div>
                        <div className="s-chevron">▶</div>
                      </div>
                      {isOpen && (
                        <div className="s-body">
                          <div className="s-text">{sec.body}</div>
                          {sec.code && (
                            <div className="s-code" style={{ borderColor: layer.color + "44" }}>
                              {sec.code}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Footer */}
      <div style={{
        padding: "32px 24px",
        borderTop: "1px solid #16162a",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div style={{ fontFamily: "'IBM Plex Mono'", fontSize: "10px", color: "#2a2a40", letterSpacing: "0.1em" }}>
          BROWSER → DNS → TCP → TLS → HTTP → SERVER → DB → CACHE → SECURITY → SCALE
        </div>
        <div style={{ fontFamily: "'IBM Plex Mono'", fontSize: "10px", color: "#2a2a40" }}>
          {layers.reduce((a, l) => a + l.sections.length, 0)} TOPICS
        </div>
      </div>
    </div>
  );
}
