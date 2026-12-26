# NEXORA

المرحلة 0: تطبيق فارغ يعمل على الويب وأندرويد.

## التشغيل
أول مرة: من Actions شغّل Bootstrap ثم CI.

Node 22.22+ ثم: `corepack enable && pnpm install && pnpm test && pnpm build && pnpm dev`

## الملفات
| الملف | وظيفته |
| --- | --- |
| package.json | أوامر المشروع |
| pnpm-workspace.yaml | مجلدات المستودع |
| .gitignore | يمنع رفع الأسرار وملفات البناء |
| .env.example | أسماء المتغيرات بلا قيم |
| .github/workflows/bootstrap.yml | يولّد ملف القفل ومجلد Android ويحفظهما (يدوي) |
| .github/workflows/ci.yml | فحص صارم واختبار وبناء APK |
| .nvmrc | إصدار Node |
| apps/client/package.json | حزم التطبيق |
| apps/client/tsconfig.json | إعدادات TypeScript |
| apps/client/vite.config.ts | إعدادات البناء |
| apps/client/capacitor.config.ts | إعدادات أندرويد |
| apps/client/index.html | صفحة البداية |
| apps/client/src/main.tsx | نقطة التشغيل |
| apps/client/src/index.css | ألوان الوضعين |
| apps/client/src/app/App.tsx | الشاشة المؤقتة |
| apps/client/src/app/App.test.tsx | اختبار الشاشة |
