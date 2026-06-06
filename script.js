document.addEventListener('DOMContentLoaded', function() {
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');
if (hamburger) {
hamburger.addEventListener('click', function() {
navLinks.classList.toggle('active'); }); }
navLinks.querySelectorAll('a').forEach(function(link) {
link.addEventListener('click', function() { navLinks.classList.remove('active'); }); });

var servicesData = {
consulting: { title: "استشارة أعمال استراتيجية",
fullDesc: "تتضمن هذه الجلسة تحليلاً شاملاً لنموذج عملك الحالي، تحديد نقاط القوة والضعف (SWOT Analysis)، ووضع خطة عمل استراتيجية واضحة وقابلة للتنفيذ للـ 6 أشهر القادمة مع خبير معتمد.",
duration: "60 دقيقة", price: "150 د.أ",
includes: ["تقرير مكتوب ملخص للجلسة", "متابعة عبر البريد الإلكتروني لمدة أسبوع", "قوالب خطط عمل جاهزة للاستخدام"] },
workshop: { title: "ورشة عمل: أساسيات تطوير الويب",
fullDesc: "ورشة عمل تفاعلية وعملية مصممة للمبتدئين. ستتعلم كيفية بناء هيكل صفحات الويب وتنسيقها بشكل احترافي ومتجاوب مع جميع الشاشات من الصفر.",
duration: "4 ساعات (يوم واحد)", price: "300 د.أ",
includes: ["ملف تدريبي شامل (PDF)", "شهادة حضور معتمدة", "دعم فني لمدة شهر بعد الورشة", "مشاريع عملية تطبيقية"] },
maintenance: { title: "فحص وصيانة تقنية شاملة",
fullDesc: "خدمة ميدانية أو عن بُعد لفحص البنية التحتية التقنية لمؤسستك. نقوم بفحص الأجهزة، الشبكات، والتراخيص البرمجية لضمان العمل بأعلى كفاءة وأمان.",
duration: "حسب حجم المؤسسة", price: "200 د.أ",
includes: ["تقرير فحص تقني مفصل", "إصلاح الأعطال البرمجية البسيطة فوراً", "توصيات لترقية الأجهزة أو البرامج"] },
marketing: { title: "إدارة الحملات الإعلانية الرقمية",
fullDesc: "نقوم بدراسة جمهورك المستهدف، تصميم الإعلانات، وإدارة ميزانيتك على منصات مثل Meta و Google Ads لضمان تحقيق أفضل عائد على الاستثمار (ROI).",
duration: "مدة الحملة (أسبوع - شهر)", price: "500 د.أ",
includes: ["دراسة منافسين مبسطة", "تصميم 3 إعلانات تجريبية", "تقرير أداء أسبوعي", "تحسين مستمر للإعلانات (A/B Testing)"] },
digitalMarketing: { title: "استشارات تسويق إلكتروني",
fullDesc: "نقدم لك استراتيجيات تسويقية مخصصة لزيادة مبيعاتك عبر الإنترنت باستخدام أحدث أدوات التسويق الرقمي.",
duration: "90 دقيقة", price: "250 د.أ",
includes: ["تحليل السوق والمنافسين", "خطة تسويقية مفصلة", "دعم فني لمدة أسبوع", "تقرير أداء شهري"] },
appDevelopment: { title: "تصميم تطبيقات جوال",
fullDesc: "نقوم بتصميم وتطوير تطبيقات جوال احترافية لأنظمة iOS و Android مع واجهة مستخدم سلسة وتجربة مستخدم مميزة.",
duration: "2-4 أسابيع", price: "400 د.أ",
includes: ["تصميم واجهة المستخدم", "تطوير التطبيق", "اختبار وتحسين الأداء", "دعم فني لمدة 3 أشهر"] }
};

window.openServiceModal = function(id) {
var data = servicesData[id];
if (!data) return;
document.getElementById('modalTitle').textContent = data.title;
document.getElementById('modalFullDesc').textContent = data.fullDesc;
document.getElementById('modalDuration').textContent = data.duration;
document.getElementById('modalPrice').textContent = data.price;
var list = document.getElementById('modalIncludes');
list.innerHTML = '';
for (var i = 0; i < data.includes.length; i++) {
var li = document.createElement('li');
li.textContent = data.includes[i];
list.appendChild(li); }
document.getElementById('serviceModal').style.display = 'block';
document.body.style.overflow = 'hidden'; };

window.closeServiceModal = function() {
document.getElementById('serviceModal').style.display = 'none';
document.body.style.overflow = 'auto'; };

window.onclick = function(e) {
var modal = document.getElementById('serviceModal');
if (e.target == modal) { closeServiceModal(); } };

var bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
var dateInput = document.getElementById('date');
var today = new Date().toISOString().split('T')[0];
dateInput.min = today;
bookingForm.addEventListener('submit', function(e) {
e.preventDefault();
var name = document.getElementById('name').value;
var service = document.getElementById('service').value;
var date = document.getElementById('date').value;
var time = document.getElementById('time').value;
var msg = document.getElementById('formMessage');
var d = new Date(date);
var day = d.getDay();
if (day == 0 || day == 6) {
msg.textContent = 'عذراً، لا نعمل في عطلة نهاية الأسبوع.';
msg.style.color = '#e74c3c'; return; }
if (date == today) {
var now = new Date();
var chosen = new Date(date + 'T' + time);
if (chosen <= now) {
msg.textContent = 'عذراً، الوقت الذي اخترته قد مضى.';
msg.style.color = '#e74c3c'; return; } }
msg.textContent = 'تم استلام حجزك بنجاح يا ' + name + '! سنتواصل معك قريباً.';
msg.style.color = '#27ae60';
bookingForm.reset();
setTimeout(function() { msg.textContent = ''; }, 7000); }); }

var contactForm = document.getElementById('contactForm');
if (contactForm) {
contactForm.addEventListener('submit', function(e) {
e.preventDefault();
var fname = document.getElementById('firstName').value;
var lname = document.getElementById('lastName').value;
var msg = document.getElementById('formMessage');
msg.textContent = 'شكراً ' + fname + ' ' + lname + '! وصلت رسالتك وسنرد عليك قريباً.';
msg.style.color = '#27ae60';
contactForm.reset();
setTimeout(function() { msg.textContent = ''; }, 5000); }); }

});
