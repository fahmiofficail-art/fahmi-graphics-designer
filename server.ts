import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import { db, initSchema, logActivity, UPLOADS_DIR } from './server/db.ts';
import { seedDatabaseIfEmpty } from './server/seed.ts';

initSchema();
seedDatabaseIfEmpty();

const PORT = Number(process.env.PORT || 3000);
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const ALLOWED_ORDER_TYPES = new Set(['Design Only', 'Design + Printing']);
const ALLOWED_INQUIRY_STATUSES = new Set(['New', 'Quoted', 'In Progress', 'Completed', 'Cancelled']);
const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

function cleanText(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isSafeUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hashHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function hashToken(token: string): string {
  return crypto.createHmac('sha256', SESSION_SECRET).update(token).digest('hex');
}

function verifyMagicBytes(filePath: string, allowPdf: boolean): boolean {
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(16);
    const bytesRead = fs.readSync(fd, buf, 0, 16, 0);
    fs.closeSync(fd);
    if (bytesRead < 4) return false;

    // PNG: 89 50 4E 47
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true;
    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
    // WebP: RIFF....WEBP
    if (
      bytesRead >= 12 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
      return true;
    }
    // PDF: %PDF-
    if (allowPdf && bytesRead >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-') {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function removeFileSafe(filePath: string): void {
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch {
    // ignore cleanup error
  }
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeExt = ['.png', '.jpg', '.jpeg', '.webp', '.pdf'].includes(ext) ? ext : '.bin';
    cb(null, `${Date.now()}-${crypto.randomUUID()}${safeExt}`);
  },
});

const uploadImageMiddleware = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024, files: 12 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype);
    cb(null, ok);
  },
});

const uploadInquiryFileMiddleware = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'].includes(file.mimetype);
    cb(null, ok);
  },
});

interface AdminUserRow {
  id: number;
  username: string;
  display_name: string;
  email: string;
  password_hash: string;
  role: string;
}

interface AuthenticatedRequest extends Request {
  admin?: {
    id: number;
    username: string;
    displayName: string;
    email: string;
    role: string;
    tokenHash: string;
  };
}

function getBearerToken(req: Request): string {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return '';
  return authHeader.slice(7).trim();
}

function resolveAdminFromRequest(req: Request): AuthenticatedRequest['admin'] | undefined {
  const token = getBearerToken(req);
  if (!token) return undefined;
  const tokenHash = hashToken(token);
  const now = Date.now();
  const row = db
    .prepare(
      `SELECT s.admin_id, s.expires_at, u.username, u.display_name, u.email, u.role
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.admin_id
       WHERE s.token_hash = ?`
    )
    .get(tokenHash) as
    | {
        admin_id: number;
        expires_at: number;
        username: string;
        display_name: string;
        email: string;
        role: string;
      }
    | undefined;

  if (!row || row.expires_at < now) {
    if (row) db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(tokenHash);
    return undefined;
  }

  return {
    id: row.admin_id,
    username: row.username,
    displayName: row.display_name,
    email: row.email,
    role: row.role,
    tokenHash,
  };
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const admin = resolveAdminFromRequest(req);
  if (!admin) {
    res.status(401).json({ error: 'Unauthorized. Please log in to the Admin Dashboard.' });
    return;
  }
  req.admin = admin;
  next();
}

function createSession(adminId: number): string {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const now = Date.now();
  db.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').run(now);
  db.prepare(
    'INSERT INTO admin_sessions (token_hash, admin_id, expires_at, created_at) VALUES (?, ?, ?, ?)'
  ).run(tokenHash, adminId, now + SESSION_TTL_MS, new Date().toISOString());
  return rawToken;
}

function getSettingsMap(): Record<string, unknown> {
  const rows = db.prepare('SELECT key, value FROM site_settings').all() as Array<{
    key: string;
    value: string;
  }>;
  const out: Record<string, unknown> = {};
  for (const r of rows) {
    try {
      out[r.key] = JSON.parse(r.value);
    } catch {
      out[r.key] = r.value;
    }
  }
  return out;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));

  // Serve uploaded files safely
  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    if (!SAFE_FILENAME_RE.test(filename)) {
      res.status(400).send('Invalid file name');
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).send('File not found');
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(resolved);
  });

  // SEO robots.txt and sitemap.xml
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const routes = [
      '/',
      '/about',
      '/services',
      '/services/madrasa',
      '/services/islamic-calendars',
      '/services/graphic-designing',
      '/services/printing',
      '/services/islamic-books',
      '/services/school',
      '/portfolio',
      '/quote',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((r) => `  <url><loc>${baseUrl}${r}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Public bootstrap data
  app.get('/api/bootstrap', (_req: Request, res: Response) => {
    const settings = getSettingsMap();
    const translations = db
      .prepare('SELECT tkey, en, ur, hi, category FROM translations ORDER BY category, tkey')
      .all();
    const categories = db
      .prepare('SELECT * FROM service_categories ORDER BY sort_order ASC')
      .all();
    const services = db
      .prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC')
      .all();
    const portfolio = db
      .prepare('SELECT * FROM portfolio_items ORDER BY display_order ASC, id DESC')
      .all();

    res.json({ settings, translations, categories, services, portfolio });
  });

  // Public inquiry / quote submission (with optional reference file)
  app.post('/api/inquiries', (req: Request, res: Response) => {
    uploadInquiryFileMiddleware.single('referenceFile')(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: 'File upload failed. Allowed: PNG, JPG, WebP, or PDF up to 10MB.' });
        return;
      }

      const file = req.file;
      let referenceFileUrl = '';
      let referenceFileName = '';
      if (file) {
        const valid = verifyMagicBytes(file.path, true);
        if (!valid) {
          removeFileSafe(file.path);
          res.status(400).json({ error: 'Invalid file contents. Upload a genuine image or PDF.' });
          return;
        }
        referenceFileUrl = `/uploads/${file.filename}`;
        referenceFileName = cleanText(file.originalname, 180);
      }

      const customerName = cleanText(req.body.customerName, 120);
      const mobile = cleanText(req.body.mobile, 30);
      const whatsapp = cleanText(req.body.whatsapp, 30) || mobile;
      const city = cleanText(req.body.city, 80);
      const state = cleanText(req.body.state, 80);
      const serviceCategory = cleanText(req.body.serviceCategory, 100);
      const requiredProduct = cleanText(req.body.requiredProduct, 160);
      const quantity = cleanText(req.body.quantity, 80);
      const dimensions = cleanText(req.body.dimensions, 100);
      const orderTypeRaw = cleanText(req.body.orderType, 40);
      const orderType = ALLOWED_ORDER_TYPES.has(orderTypeRaw) ? orderTypeRaw : 'Design + Printing';
      const requiredLanguage = cleanText(req.body.requiredLanguage, 80) || 'English / Urdu';
      const instructions = cleanText(req.body.instructions, 2000);

      if (!customerName || !mobile || !serviceCategory || !requiredProduct) {
        if (file) removeFileSafe(file.path);
        res.status(400).json({
          error: 'Please fill in your Name, Mobile Number, Service Category, and Required Product.',
        });
        return;
      }

      const now = new Date().toISOString();
      const year = new Date().getFullYear();
      const tempNum = `TMP-${crypto.randomUUID()}`;
      const result = db
        .prepare(
          `INSERT INTO inquiries (
            inquiry_number, customer_name, mobile, whatsapp, city, state,
            service_category, required_product, quantity, dimensions, order_type,
            required_language, reference_file_url, reference_file_name, instructions,
            status, quoted_amount, admin_notes, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', '', '', ?, ?)`
        )
        .run(
          tempNum,
          customerName,
          mobile,
          whatsapp,
          city || 'Not specified',
          state || 'India',
          serviceCategory,
          requiredProduct,
          quantity || 'To be discussed',
          dimensions || 'Standard / Custom',
          orderType,
          requiredLanguage,
          referenceFileUrl,
          referenceFileName,
          instructions,
          now,
          now
        );

      const id = Number(result.lastInsertRowid);
      const inquiryNumber = `FG-${year}-${String(1000 + id)}`;
      db.prepare('UPDATE inquiries SET inquiry_number = ? WHERE id = ?').run(inquiryNumber, id);
      logActivity(
        'New Inquiry',
        `${inquiryNumber} from ${customerName} (${requiredProduct})`,
        customerName
      );

      res.status(201).json({
        inquiryNumber,
        id,
        referenceFileUrl,
      });
    });
  });

  // Admin Auth Routes
  app.get('/api/admin/auth/status', (req: Request, res: Response) => {
    const adminCount = (db.prepare('SELECT COUNT(*) as c FROM admin_users').get() as { c: number }).c;
    const hasEnvPasscode = Boolean((process.env.ADMIN_PASSCODE || '').trim());
    const needsSetup = adminCount === 0 && !hasEnvPasscode;
    const currentAdmin = resolveAdminFromRequest(req);

    res.json({
      needsSetup,
      hasEnvPasscode,
      authenticated: Boolean(currentAdmin),
      admin: currentAdmin
        ? {
            id: currentAdmin.id,
            username: currentAdmin.username,
            displayName: currentAdmin.displayName,
            email: currentAdmin.email,
            role: currentAdmin.role,
          }
        : null,
    });
  });

  app.post('/api/admin/auth/setup', (req: Request, res: Response) => {
    const adminCount = (db.prepare('SELECT COUNT(*) as c FROM admin_users').get() as { c: number }).c;
    const hasEnvPasscode = Boolean((process.env.ADMIN_PASSCODE || '').trim());
    if (adminCount > 0 || hasEnvPasscode) {
      res.status(403).json({ error: 'Admin setup is already completed.' });
      return;
    }

    const username = cleanText(req.body.username, 50).toLowerCase() || 'admin';
    const displayName = cleanText(req.body.displayName, 80) || 'FAHMI GRAPHICS Admin';
    const email = cleanText(req.body.email, 120) || 'aadilfahmi003ads@gmail.com';
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const now = new Date().toISOString();
    const passHash = hashPassword(password);
    const result = db
      .prepare(
        `INSERT INTO admin_users (username, display_name, email, password_hash, role, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'owner', ?, ?)`
      )
      .run(username, displayName, email, passHash, now, now);

    const adminId = Number(result.lastInsertRowid);
    const token = createSession(adminId);
    logActivity('Admin Setup', `Initial administrator account "${username}" created`, displayName);

    res.status(201).json({
      token,
      admin: { id: adminId, username, displayName, email, role: 'owner' },
    });
  });

  app.post('/api/admin/auth/login', (req: Request, res: Response) => {
    const identifier = cleanText(req.body.username, 120).toLowerCase();
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();

    // Check configured ADMIN_PASSCODE override first
    if (envPasscode && password) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        let user = db.prepare('SELECT * FROM admin_users LIMIT 1').get() as AdminUserRow | undefined;
        if (!user) {
          const now = new Date().toISOString();
          const resInsert = db
            .prepare(
              `INSERT INTO admin_users (username, display_name, email, password_hash, role, created_at, updated_at)
               VALUES ('admin', 'FAHMI GRAPHICS Admin', 'aadilfahmi003ads@gmail.com', ?, 'owner', ?, ?)`
            )
            .run(hashPassword(envPasscode), now, now);
          user = db
            .prepare('SELECT * FROM admin_users WHERE id = ?')
            .get(Number(resInsert.lastInsertRowid)) as unknown as AdminUserRow;
        }
        const token = createSession(user.id);
        logActivity('Admin Login', `Administrator "${user.username}" signed in`, user.display_name);
        res.json({
          token,
          admin: {
            id: user.id,
            username: user.username,
            displayName: user.display_name,
            email: user.email,
            role: user.role,
          },
        });
        return;
      }
    }

    if (!identifier || !password) {
      res.status(400).json({ error: 'Username/email and password are required.' });
      return;
    }

    const user = db
      .prepare('SELECT * FROM admin_users WHERE lower(username) = ? OR lower(email) = ? LIMIT 1')
      .get(identifier, identifier) as AdminUserRow | undefined;

    if (!user || !verifyPassword(password, user.password_hash)) {
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    const token = createSession(user.id);
    logActivity('Admin Login', `Administrator "${user.username}" signed in`, user.display_name);

    res.json({
      token,
      admin: {
        id: user.id,
        username: user.username,
        displayName: user.display_name,
        email: user.email,
        role: user.role,
      },
    });
  });

  app.post('/api/admin/auth/logout', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    if (req.admin) {
      db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(req.admin.tokenHash);
      logActivity('Admin Logout', `Administrator "${req.admin.username}" signed out`, req.admin.displayName);
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/auth/change-password', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const currentPassword = typeof req.body.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body.newPassword === 'string' ? req.body.newPassword : '';
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'New password must be at least 8 characters long.' });
      return;
    }

    const user = db
      .prepare('SELECT * FROM admin_users WHERE id = ?')
      .get(req.admin!.id) as AdminUserRow | undefined;
    if (!user || !verifyPassword(currentPassword, user.password_hash)) {
      res.status(400).json({ error: 'Current password is incorrect.' });
      return;
    }

    const newHash = hashPassword(newPassword);
    db.prepare('UPDATE admin_users SET password_hash = ?, updated_at = ? WHERE id = ?').run(
      newHash,
      new Date().toISOString(),
      user.id
    );
    logActivity('Password Changed', `Updated password for "${user.username}"`, user.display_name);
    res.json({ ok: true });
  });

  app.put('/api/admin/account', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const displayName = cleanText(req.body.displayName, 80);
    const email = cleanText(req.body.email, 120);
    const username = cleanText(req.body.username, 50).toLowerCase();

    if (!displayName || !email || !username) {
      res.status(400).json({ error: 'Display name, username, and email are required.' });
      return;
    }

    const existing = db
      .prepare('SELECT id FROM admin_users WHERE lower(username) = ? AND id != ?')
      .get(username, req.admin!.id);
    if (existing) {
      res.status(409).json({ error: 'Username is already in use.' });
      return;
    }

    db.prepare(
      'UPDATE admin_users SET username = ?, display_name = ?, email = ?, updated_at = ? WHERE id = ?'
    ).run(username, displayName, email, new Date().toISOString(), req.admin!.id);

    logActivity('Account Updated', `Updated administrator profile "${username}"`, displayName);
    res.json({
      admin: {
        id: req.admin!.id,
        username,
        displayName,
        email,
        role: req.admin!.role,
      },
    });
  });

  app.get('/api/admin/users', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const users = db
      .prepare('SELECT id, username, display_name, email, role, created_at FROM admin_users ORDER BY id ASC')
      .all();
    res.json({ users });
  });

  app.post('/api/admin/users', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const username = cleanText(req.body.username, 50).toLowerCase();
    const displayName = cleanText(req.body.displayName, 80);
    const email = cleanText(req.body.email, 120);
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (!username || !displayName || !email || password.length < 8) {
      res.status(400).json({ error: 'All fields and an 8+ character password are required.' });
      return;
    }

    const exists = db.prepare('SELECT id FROM admin_users WHERE lower(username) = ?').get(username);
    if (exists) {
      res.status(409).json({ error: 'Username already exists.' });
      return;
    }

    const now = new Date().toISOString();
    db.prepare(
      `INSERT INTO admin_users (username, display_name, email, password_hash, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'manager', ?, ?)`
    ).run(username, displayName, email, hashPassword(password), now, now);

    logActivity('Admin Added', `Added manager account "${username}"`, req.admin!.displayName);
    res.status(201).json({ ok: true });
  });

  app.delete('/api/admin/users/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    if (id === req.admin!.id) {
      res.status(400).json({ error: 'You cannot delete your currently signed-in account.' });
      return;
    }
    db.prepare('DELETE FROM admin_sessions WHERE admin_id = ?').run(id);
    db.prepare('DELETE FROM admin_users WHERE id = ?').run(id);
    logActivity('Admin Removed', `Removed admin ID ${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Admin Dashboard Metrics
  app.get('/api/admin/dashboard', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const totalProducts = (db.prepare('SELECT COUNT(*) as c FROM services').get() as { c: number }).c;
    const totalCategories = (db.prepare('SELECT COUNT(*) as c FROM service_categories').get() as { c: number }).c;
    const totalPortfolio = (db.prepare('SELECT COUNT(*) as c FROM portfolio_items').get() as { c: number }).c;
    const newInquiries = (
      db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'New'").get() as { c: number }
    ).c;
    const pendingInquiries = (
      db
        .prepare("SELECT COUNT(*) as c FROM inquiries WHERE status IN ('New', 'Quoted', 'In Progress')")
        .get() as { c: number }
    ).c;
    const completedOrders = (
      db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'Completed'").get() as { c: number }
    ).c;
    const recentActivities = db
      .prepare('SELECT * FROM activity_logs ORDER BY id DESC LIMIT 20')
      .all();

    res.json({
      stats: {
        totalProducts,
        totalCategories,
        totalPortfolio,
        newInquiries,
        pendingInquiries,
        completedOrders,
      },
      recentActivities,
    });
  });

  // Admin Image Upload (Single or Multiple)
  app.post('/api/admin/upload', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    uploadImageMiddleware.array('files', 12)(req, res, (err) => {
      if (err) {
        res.status(400).json({ error: 'Image upload failed. Allowed: PNG, JPG, WebP up to 8MB.' });
        return;
      }
      const files = (req.files as Express.Multer.File[]) || [];
      if (files.length === 0) {
        res.status(400).json({ error: 'No valid image files uploaded.' });
        return;
      }

      const uploaded: Array<{ url: string; originalName: string }> = [];
      for (const file of files) {
        if (!verifyMagicBytes(file.path, false)) {
          removeFileSafe(file.path);
          continue;
        }
        uploaded.push({
          url: `/uploads/${file.filename}`,
          originalName: cleanText(file.originalname, 150),
        });
      }

      if (uploaded.length === 0) {
        res.status(400).json({ error: 'Uploaded files failed image verification.' });
        return;
      }

      logActivity('Media Upload', `Uploaded ${uploaded.length} image(s)`, req.admin!.displayName);
      res.status(201).json({ files: uploaded });
    });
  });

  // Admin Portfolio CRUD
  app.post('/api/admin/portfolio', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const items = Array.isArray(req.body.items) ? req.body.items : [req.body];
    const insert = db.prepare(`
      INSERT INTO portfolio_items (
        category, title_en, title_ur, title_hi,
        description_en, description_ur, description_hi,
        image_url, featured, is_sample, display_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();
    let count = 0;
    for (const item of items) {
      const imageUrl = cleanText(item.image_url, 500);
      if (!imageUrl || !isSafeUrl(imageUrl)) continue;
      const category = cleanText(item.category, 80) || 'Other Graphic Designs';
      const titleEn = cleanText(item.title_en, 200) || 'Studio Project';
      const titleUr = cleanText(item.title_ur, 200) || titleEn;
      const titleHi = cleanText(item.title_hi, 200) || titleEn;
      const descEn = cleanText(item.description_en, 1000);
      const descUr = cleanText(item.description_ur, 1000);
      const descHi = cleanText(item.description_hi, 1000);
      const featured = item.featured ? 1 : 0;
      const isSample = item.is_sample ? 1 : 0;
      const displayOrder = Number(item.display_order) || 100;

      insert.run(
        category,
        titleEn,
        titleUr,
        titleHi,
        descEn,
        descUr,
        descHi,
        imageUrl,
        featured,
        isSample,
        displayOrder,
        now
      );
      count++;
    }

    if (count === 0) {
      res.status(400).json({ error: 'Valid image URL is required.' });
      return;
    }

    logActivity('Portfolio Added', `Added ${count} portfolio item(s)`, req.admin!.displayName);
    res.status(201).json({ count });
  });

  app.put('/api/admin/portfolio/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM portfolio_items WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Portfolio item not found.' });
      return;
    }

    const imageUrl = cleanText(req.body.image_url, 500) || String(existing.image_url);
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    db.prepare(`
      UPDATE portfolio_items
      SET category = ?, title_en = ?, title_ur = ?, title_hi = ?,
          description_en = ?, description_ur = ?, description_hi = ?,
          image_url = ?, featured = ?, is_sample = ?, display_order = ?
      WHERE id = ?
    `).run(
      cleanText(req.body.category, 80) || String(existing.category),
      cleanText(req.body.title_en, 200) || String(existing.title_en),
      cleanText(req.body.title_ur, 200),
      cleanText(req.body.title_hi, 200),
      cleanText(req.body.description_en, 1000),
      cleanText(req.body.description_ur, 1000),
      cleanText(req.body.description_hi, 1000),
      imageUrl,
      req.body.featured ? 1 : 0,
      req.body.is_sample ? 1 : 0,
      Number(req.body.display_order) || 0,
      id
    );

    logActivity('Portfolio Updated', `Updated portfolio item #${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  app.delete('/api/admin/portfolio/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    db.prepare('DELETE FROM portfolio_items WHERE id = ?').run(id);
    logActivity('Portfolio Deleted', `Deleted portfolio item #${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Admin Services & Categories CRUD
  app.put('/api/admin/categories/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = cleanText(req.params.id, 60);
    const existing = db.prepare('SELECT * FROM service_categories WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    const imageUrl = cleanText(req.body.image_url, 500) || String(existing.image_url);
    if (!isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }
    db.prepare(`
      UPDATE service_categories
      SET title_en = ?, title_ur = ?, title_hi = ?,
          description_en = ?, description_ur = ?, description_hi = ?,
          image_url = ?, sort_order = ?
      WHERE id = ?
    `).run(
      cleanText(req.body.title_en, 160) || String(existing.title_en),
      cleanText(req.body.title_ur, 160) || String(existing.title_ur),
      cleanText(req.body.title_hi, 160) || String(existing.title_hi),
      cleanText(req.body.description_en, 1000),
      cleanText(req.body.description_ur, 1000),
      cleanText(req.body.description_hi, 1000),
      imageUrl,
      Number(req.body.sort_order) || Number(existing.sort_order),
      id
    );
    logActivity('Category Updated', `Updated category "${id}"`, req.admin!.displayName);
    res.json({ ok: true });
  });

  app.post('/api/admin/services', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const categoryId = cleanText(req.body.category_id, 60);
    const titleEn = cleanText(req.body.title_en, 160);
    if (!categoryId || !titleEn) {
      res.status(400).json({ error: 'Category and English title are required.' });
      return;
    }
    const imageUrl = cleanText(req.body.image_url, 500);
    if (imageUrl && !isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }

    const now = new Date().toISOString();
    const result = db
      .prepare(`
        INSERT INTO services (
          category_id, title_en, title_ur, title_hi,
          description_en, description_ur, description_hi,
          price_label, image_url, featured, sort_order, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        categoryId,
        titleEn,
        cleanText(req.body.title_ur, 160) || titleEn,
        cleanText(req.body.title_hi, 160) || titleEn,
        cleanText(req.body.description_en, 1000),
        cleanText(req.body.description_ur, 1000),
        cleanText(req.body.description_hi, 1000),
        cleanText(req.body.price_label, 80) || 'Contact for Price',
        imageUrl,
        req.body.featured ? 1 : 0,
        Number(req.body.sort_order) || 100,
        now
      );

    logActivity('Service Added', `Added service "${titleEn}"`, req.admin!.displayName);
    res.status(201).json({ id: Number(result.lastInsertRowid) });
  });

  app.put('/api/admin/services/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    const imageUrl = cleanText(req.body.image_url, 500);
    if (imageUrl && !isSafeUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid image URL.' });
      return;
    }
    db.prepare(`
      UPDATE services
      SET category_id = ?, title_en = ?, title_ur = ?, title_hi = ?,
          description_en = ?, description_ur = ?, description_hi = ?,
          price_label = ?, image_url = ?, featured = ?, sort_order = ?
      WHERE id = ?
    `).run(
      cleanText(req.body.category_id, 60) || String(existing.category_id),
      cleanText(req.body.title_en, 160) || String(existing.title_en),
      cleanText(req.body.title_ur, 160),
      cleanText(req.body.title_hi, 160),
      cleanText(req.body.description_en, 1000),
      cleanText(req.body.description_ur, 1000),
      cleanText(req.body.description_hi, 1000),
      cleanText(req.body.price_label, 80) || 'Contact for Price',
      imageUrl,
      req.body.featured ? 1 : 0,
      Number(req.body.sort_order) || Number(existing.sort_order),
      id
    );
    logActivity('Service Updated', `Updated service #${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  app.delete('/api/admin/services/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    db.prepare('DELETE FROM services WHERE id = ?').run(id);
    logActivity('Service Deleted', `Deleted service #${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Admin Inquiries Management
  app.get('/api/admin/inquiries', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const inquiries = db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all();
    res.json({ inquiries });
  });

  app.put('/api/admin/inquiries/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }

    const statusRaw = cleanText(req.body.status, 40);
    const status = ALLOWED_INQUIRY_STATUSES.has(statusRaw) ? statusRaw : String(existing.status);
    const quotedAmount = cleanText(req.body.quoted_amount, 120);
    const adminNotes = cleanText(req.body.admin_notes, 2000);

    db.prepare(
      'UPDATE inquiries SET status = ?, quoted_amount = ?, admin_notes = ?, updated_at = ? WHERE id = ?'
    ).run(status, quotedAmount, adminNotes, new Date().toISOString(), id);

    logActivity(
      'Inquiry Updated',
      `${existing.inquiry_number} marked as ${status}`,
      req.admin!.displayName
    );
    res.json({ ok: true });
  });

  app.delete('/api/admin/inquiries/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const id = Number(req.params.id);
    db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
    logActivity('Inquiry Deleted', `Deleted inquiry #${id}`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Admin Settings & Content Management
  app.put('/api/admin/settings', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const key = cleanText(req.body.key, 60);
    const value = req.body.value;
    if (!['business', 'social', 'seo', 'languages', 'content'].includes(key) || typeof value !== 'object' || value === null) {
      res.status(400).json({ error: 'Invalid settings section.' });
      return;
    }

    // Validate URLs inside business / social / seo
    const record = value as Record<string, unknown>;
    for (const [field, fval] of Object.entries(record)) {
      if (typeof fval === 'string' && field.toLowerCase().includes('url') && !isSafeUrl(fval)) {
        res.status(400).json({ error: `Invalid URL in field "${field}".` });
        return;
      }
    }

    db.prepare(
      `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
    ).run(key, JSON.stringify(value), new Date().toISOString());

    logActivity('Settings Updated', `Updated "${key}" configuration`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Admin Translations Management
  app.put('/api/admin/translations', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const tkey = cleanText(req.body.tkey, 100);
    const en = cleanText(req.body.en, 1000);
    const ur = cleanText(req.body.ur, 1000);
    const hi = cleanText(req.body.hi, 1000);
    const category = cleanText(req.body.category, 60) || 'custom';

    if (!tkey || !en) {
      res.status(400).json({ error: 'Translation key and English text are required.' });
      return;
    }

    db.prepare(
      `INSERT INTO translations (tkey, en, ur, hi, category, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(tkey) DO UPDATE SET
         en = excluded.en,
         ur = excluded.ur,
         hi = excluded.hi,
         category = excluded.category,
         updated_at = excluded.updated_at`
    ).run(tkey, en, ur || en, hi || en, category, new Date().toISOString());

    logActivity('Translation Updated', `Saved translation key "${tkey}"`, req.admin!.displayName);
    res.json({ ok: true });
  });

  app.delete('/api/admin/translations/:tkey', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const tkey = cleanText(req.params.tkey, 100);
    db.prepare('DELETE FROM translations WHERE tkey = ?').run(tkey);
    logActivity('Translation Deleted', `Deleted translation key "${tkey}"`, req.admin!.displayName);
    res.json({ ok: true });
  });

  // Vite dev middleware or production static assets
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FAHMI GRAPHICS & DESIGNER server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
