---
name: Abo Gana
publicName: Abo Gana
permission: true
ownedByStudio: false
layers: [mobile, api, dashboard]
summary: "A sales and stock system for a plumbing supplies shop: staff phone app with a cashier and barcode scanning, on one backend with an admin panel."
role: "The full system: staff app, API and dashboard"
color: "#a6cdd3"
order: 10
shots:
  - src: "/work/abo-gana-categories.webp"
    alt: "The categories screen of the shop staff app"
    kind: phone
    width: 720
    height: 1536
  - src: "/work/abo-gana-products.webp"
    alt: "Products of a category with their prices and stock"
    kind: phone
    width: 720
    height: 1536
  - src: "/work/abo-gana-product.webp"
    alt: "A product page with the plumber price, stock and availability"
    kind: phone
    width: 720
    height: 1536
  - src: "/work/abo-gana-cashier.webp"
    alt: "The cashier screen: barcode field, retail or plumber price, and cash, credit or transfer"
    kind: phone
    width: 610
    height: 1301
  - src: "/work/abo-gana-scanner.webp"
    alt: "The cashier scanning a barcode with the phone camera"
    kind: phone
    width: 610
    height: 1301
problem: A plumbing supplies shop sells thousands of items by piece and by meter, at two price levels, partly on credit, from a counter with no reliable connection.
solution: A staff app that works as the cashier and the stock tool, with barcode scanning, price check, quotations and receipt printing. It keeps selling offline and syncs to one backend and an admin panel.
done:
  - "Cashier on the phone: barcode gun or camera, selling by meter, retail and plumber prices, cash, credit and transfer."
  - "Price check, product and category editing, barcode labels and stock adjustments from the shelf."
  - "Quotations that can be saved, printed and turned into sales, and returns with a daily cash close."
  - "Customer credit balances with payments collected and receipted."
  - "Offline-first: sales, returns and quotations queue on the phone and sync with no double entries."
  - "Roles and permissions on the staff API, and an admin page to review offline sales."
ar:
  publicName: "Abo Gana"
  summary: "نظام مبيعات ومخزون لمحل أدوات سباكة: تطبيق موبايل للموظفين فيه كاشير وقراءة باركود، على خلفية واحدة مع لوحة إدارة."
  role: "النظام كاملًا: تطبيق الموظفين والـ API ولوحة التحكم"
  problem: "محل أدوات السباكة يبيع آلاف الأصناف بالقطعة وبالمتر، بسعرين، وجزء منها بالآجل، من كاونتر اتصاله بالإنترنت غير مضمون."
  solution: "تطبيق للموظفين يعمل ككاشير وأداة مخزون، مع قراءة الباركود وكشف السعر وعروض الأسعار وطباعة الفواتير. يكمل البيع بدون إنترنت ويتزامن مع خلفية واحدة ولوحة إدارة."
  done:
    - "كاشير على الموبايل: مسدس باركود أو كاميرا، بيع بالمتر، سعر قطاعي وسعر صنايعي، كاش وآجل وتحويل."
    - "كشف السعر وتعديل المنتجات والأقسام وطباعة ملصقات الباركود وتسوية المخزون من الرف."
    - "عروض أسعار تُحفظ وتُطبع وتتحول إلى بيع، ومرتجعات، وإقفال يومي للنقدية."
    - "أرصدة العملاء الآجلة مع تحصيل الدفعات وإيصالاتها."
    - "يعمل بدون إنترنت: المبيعات والمرتجعات وعروض الأسعار تنتظر على الموبايل وتتزامن بدون تكرار."
    - "صلاحيات وأدوار على الـ API، وصفحة في لوحة التحكم لمراجعة المبيعات التي تمت بدون إنترنت."
  alts: ["شاشة الأقسام في تطبيق موظفي المحل", "منتجات قسم مع أسعارها ومخزونها", "صفحة منتج بسعر الصنايعي والمخزون والتوفر", "شاشة الكاشير: خانة الباركود، سعر قطاعي أو صنايعي، وكاش أو آجل أو تحويل", "الكاشير يقرأ باركود بكاميرا الموبايل"]
fragment:
  kind: pos
  title: New sale
  rows:
    - ["PPR pipe 25 mm", "x6 m"]
    - ["Elbow 90°", "x4"]
    - ["Ball valve", "x2"]
    - ["Teflon tape", "x5"]
---
