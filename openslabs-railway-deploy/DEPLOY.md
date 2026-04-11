# 🚀 دليل النشر على Railway

## الخطوات كاملة من الصفر

---

### 1️⃣ تجهيز الكود

انسخ هذه الملفات إلى مشروعك (مع الحفاظ على مسار كل ملف):

```
Dockerfile
railway.json
package.json          ← يستبدل الملف القديم
vite.config.ts        ← يستبدل الملف القديم
drizzle.config.ts
.env.example
.gitignore
server/_core/health.ts  ← أضف route الـ health check
```

أضف الـ health route في `server/_core/index.ts`:
```ts
import { healthRouter } from "./health";
app.use(healthRouter);  // أضفها قبل باقي الـ routes
```

---

### 2️⃣ رفع الكود على GitHub

```bash
git init
git add .
git commit -m "feat: initial commit - OpenSlabs"
git remote add origin https://github.com/YOUR_USERNAME/openslabs.git
git push -u origin main
```

---

### 3️⃣ إنشاء مشروع على Railway

1. اذهب إلى [railway.app](https://railway.app) وسجّل دخول
2. اضغط **"New Project"**
3. اختر **"Deploy from GitHub repo"**
4. اختر مستودع `openslabs`

---

### 4️⃣ إضافة قاعدة البيانات MySQL

1. داخل مشروعك على Railway، اضغط **"+ New"**
2. اختر **"Database" → "MySQL"**
3. Railway سيضيف `DATABASE_URL` تلقائياً في متغيرات البيئة

---

### 5️⃣ إضافة متغيرات البيئة

اذهب إلى **Variables** في مشروعك وأضف:

| المتغير | القيمة |
|---------|--------|
| `DATABASE_URL` | يُضاف تلقائياً من MySQL service |
| `JWT_SECRET` | نفّذ: `openssl rand -base64 32` |
| `ANTHROPIC_API_KEY` | مفتاحك من console.anthropic.com |
| `NODE_ENV` | `production` |
| `PORT` | `3000` |

---

### 6️⃣ تشغيل migrations قاعدة البيانات

بعد أول deploy ناجح، افتح **Railway Shell** وشغّل:

```bash
pnpm db:push
```

---

### 7️⃣ الحصول على الرابط

بعد اكتمال البناء (3-5 دقائق):

1. اذهب إلى **Settings → Networking**
2. اضغط **"Generate Domain"**
3. ستحصل على رابط مثل: `https://openslabs-production.up.railway.app`

---

## 🔧 استكشاف الأخطاء

| المشكلة | الحل |
|---------|------|
| Build fails | تحقق أن `vite-plugin-manus-runtime` محذوف من package.json |
| DATABASE_URL missing | تأكد أن MySQL service مربوط بنفس المشروع |
| App crashes on start | تحقق من Logs وتأكد أن JWT_SECRET موجود |
| Health check fails | تأكد أن `/api/health` endpoint مضاف في server |

---

## ✅ قائمة التحقق قبل النشر

- [ ] حذف `vite-plugin-manus-runtime` من package.json وvite.config.ts
- [ ] حذف `@builder.io/vite-plugin-jsx-loc` من package.json وvite.config.ts
- [ ] إضافة `healthRouter` في server/_core/index.ts
- [ ] رفع الكود على GitHub
- [ ] إنشاء MySQL service على Railway
- [ ] إضافة جميع متغيرات البيئة
- [ ] تشغيل `pnpm db:push` بعد أول deploy
