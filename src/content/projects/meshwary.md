---
name: Meshwary
publicName: Meshwary
permission: true
ownedByStudio: true
layers: [api, dashboard]
summary: A car-booking platform where owners list cars and renters book them.
role: API and admin dashboard
color: "#a6cdd3"
order: 9
shots:
  - src: "/work/meshwary-home.webp"
    alt: "The Meshwary home page with car search by city and dates"
    kind: wide
    width: 1440
    height: 900
  - src: "/work/meshwary-dashboard.webp"
    alt: "The admin dashboard with monthly revenue, booking growth and key numbers"
    kind: wide
    width: 1440
    height: 900
  - src: "/work/meshwary-bookings.webp"
    alt: "The bookings list with car, dates, total and status"
    kind: wide
    width: 1440
    height: 900
  - src: "/work/meshwary-car-approvals.webp"
    alt: "The admin queue of new car listings waiting for approval"
    kind: wide
    width: 1440
    height: 900
  - src: "/work/meshwary-users.webp"
    alt: "User management in the admin dashboard with verification status"
    kind: wide
    width: 1440
    height: 900
problem: Booking a car from its owner involves identity checks, payments and payouts that have to stay consistent.
solution: A modular API for cars, bookings, identity, payments, wallets and payouts, and an admin dashboard for approving identities and managing users.
ar:
  publicName: "Meshwary"
  summary: "منصة حجز سيارات يعرض فيها الملّاك سياراتهم ويحجزها المستأجرون."
  role: "واجهة API ولوحة إدارة"
  problem: "حجز سيارة من مالكها يتضمن التحقق من الهوية والمدفوعات والتحويلات، ويجب أن تبقى كلها متسقة."
  solution: "واجهة API معيارية للسيارات والحجوزات والهوية والمدفوعات والمحافظ والتحويلات، ولوحة إدارة لاعتماد الهويات وإدارة المستخدمين."
  alts: ["الصفحة الرئيسية لمشواري مع البحث عن سيارة بالمدينة والتاريخ", "لوحة الإدارة مع الإيرادات الشهرية ونمو الحجوزات والأرقام الأساسية", "قائمة الحجوزات مع السيارة والتواريخ والإجمالي والحالة", "قائمة السيارات الجديدة التي تنتظر الاعتماد في لوحة الإدارة", "إدارة المستخدمين في لوحة الإدارة مع حالة التوثيق"]
fragment:
  kind: dashboard
  title: Bookings
  rows:
    - ["Booking", "Confirmed"]
    - ["Identity check", "Waiting"]
    - ["Payout", "Paid"]
    - ["Car", "Listed"]
screens:
  api:
    - ["GET", "/v1/cars"]
    - ["POST", "/v1/bookings"]
    - ["PATCH", "/v1/bookings/:id"]
---
