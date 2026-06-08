document.addEventListener("DOMContentLoaded", () => {
    triggerAnimations('groups');
    
    // تشغيل الـ Scroll Listener للزووم الديناميكي
    const wrapper = document.getElementById('bracketScroll');
    if (wrapper) {
        wrapper.addEventListener('scroll', updateDynamicZoom);
    }
});

function switchTab(tabId, clickedBtn) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
    document.getElementById(tabId).classList.add('active-page');
    
    if(clickedBtn) {
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        clickedBtn.classList.add('active');
    }

    const body = document.body;
    if (tabId === 'bracket') {
        body.classList.remove('bg-vibrant');
        body.classList.add('bg-pitch');
        
        // أول ما تفتح صفحة الشجرة، يروح لمنتصف الشاشة (عند البطل) ويعمل زووم
        setTimeout(() => {
            const wrapper = document.getElementById('bracketScroll');
            if (wrapper) {
                // حساب المنتصف بالظبط
                wrapper.scrollLeft = (wrapper.scrollWidth - wrapper.clientWidth) / 2;
                updateDynamicZoom(); // تحديث الزووم فوراً
            }
        }, 50);
    } else {
        body.classList.remove('bg-pitch');
        body.classList.add('bg-vibrant');
    }

    triggerAnimations(tabId);
}

function triggerAnimations(sectionId) {
    const section = document.getElementById(sectionId);
    const cards = section.querySelectorAll('.sport-card');
    
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        card.offsetHeight; 
        card.style.animation = `fadeUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards ${index * 0.05}s`;
    });
}

// ================== دالة الـ Dynamic Zoom ==================
function updateDynamicZoom() {
    const wrapper = document.getElementById('bracketScroll');
    const bracket = document.getElementById('bracketContent');
    
    if (!wrapper || !bracket) return;

    // حساب أقصى مسافة للسكرول
    const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
    if (maxScroll <= 0) return;

    const centerPos = maxScroll / 2;
    const currentScroll = wrapper.scrollLeft;

    // حساب المسافة بين مكانك الحالي والمنتصف
    const distance = Math.abs(currentScroll - centerPos);
    
    // تحويل المسافة لنسبة من 0 لـ 1 (0 يعني إنت في النص، 1 يعني إنت على الحافة)
    const normalized = distance / centerPos; 

    // معادلة الزووم: لو في النص (normalized = 0) بياخد Scale 1.1 (Zoom In)
    // لو على الحواف (normalized = 1) بياخد Scale 0.75 (Zoom Out)
    const scale = Math.max(0.75, 1.1 - (normalized * 0.35));

    // تطبيق الزووم على الشجرة
    bracket.style.transform = `scale(${scale})`;
}