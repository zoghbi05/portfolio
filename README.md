# Mostafa Elzoghbi — Video Editor & Colorist Portfolio

بورتفليو داكن وسريع ثنائي اللغة (العربية RTL / الإنجليزية LTR) لمصطفى أحمد محمد الزغبي.

## تعديل المشاريع والفئات (`projects.json`)

كل الفئات والمشاريع تُدار من ملف `projects.json` مباشرة دون الحاجة لأي خطوة بناء (Build):

- **الفئات (`categories`)**: أضف أو عدّل أي فئة عبر `id` و `label` (`ar` / `en`).
- **المشاريع (`projects`)**:
  - `title`: عنوان المشروع بالعربية والإنجليزية.
  - `categories`: مصفوفة تحتوي على معرّفات الفئات مثل `["editing", "color"]`.
  - `typeLabel`: النص المختصر الذي يظهر فوق العنوان في الكارت.
  - `duration`: مدة الفيديو (مثال `"01:45"`).
  - `youtubeUrl`: يدعم أي رابط يوتيوب (`watch?v=...` أو `youtu.be/...` أو `shorts/...` أو `embed/...`) ويُحوّل تلقائياً إلى `embed` وتُستخرج الصورة المصغرة تلقائياً (ويمكن إضافة `"thumbnail": "path/or/url"` لتخصيص الصورة).
  - `role` و `result`: وصف دورك في العمل والنتيجة باللغتين.

## النشر السريع

### GitHub Pages
1. ارفع محتويات المجلد إلى مستودع GitHub.
2. من **Settings → Pages**، اختر **Deploy from a branch** وحدد الفرع `main` والمجلد `/ (root)`.
3. خلال ثوانٍ سيعمل الموقع مباشرة (ملف `.nojekyll` مرفق لتفادي معالجة Jekyll).

### Cloudflare Pages
1. اربط المستودع من لوحة **Workers & Pages → Create → Pages**.
2. اترك **Build command** فارغاً.
3. اجعل **Build output directory** مساوياً لـ `/` (أو `.`).
4. اضغط **Save and Deploy**.

## المعاينة المحلية

لتجنب قيود `file://` في المتصفح عند تحميل `projects.json`:

```bash
npx serve .
```
أو عبر VS Code باستخدام إضافة **Live Server**.
