// script.js - الكود مغلف بالكامل لضمان التنفيذ بعد تحميل الصفحة (DOMContentLoaded)

document.addEventListener('DOMContentLoaded', function() {

    // بيانات الوردات الأربعة:
    const roseData = [
        { delay: 0, x: -35, y: -25 },
        { delay: 1000, x: 30, y: -15 },
        { delay: 2000, x: -10, y: -35 },
        { delay: 3000, x: 45, y: -40 }
    ];

    const container = document.getElementById('garden-container');

    if (!container) {
        console.error("خطأ: العنصر الحاوي 'garden-container' غير موجود.");
        return;
    }

    // دالة لإنشاء عنصر الوردة (Rose) ديناميكياً
    function createRoseElement(data) {
        const rose = document.createElement('div');
        rose.className = 'rose';

        rose.style.setProperty('--x-offset', `${data.x}vw`);
        rose.style.setProperty('--y-offset', `${data.y}vh`);

        rose.innerHTML = `
            <div class="stem" style="
                animation: growStem 1s cubic-bezier(0.2, 0.8, 0.4, 1) ${data.delay / 1000}s forwards;
            "></div>
            <div class="petals" style="
                animation: 
                    growRose 1.5s ease-out ${data.delay / 1000 + 0.8}s forwards,
                    spreadRose 2s ease-in-out ${data.delay / 1000 + 2.5}s forwards;
            ">
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
                <div class="petal"></div>
            </div>
        `;

        setTimeout(() => {
            rose.style.opacity = 1;
        }, data.delay);

        return rose;
    }

    // حلقة لتنفيذ الدالة وإنشاء الوردات الأربعة
    roseData.forEach(data => {
        container.appendChild(createRoseElement(data));
    });

    // إضافة keyframe لنمو الساق
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes growStem {
            to { transform: scaleY(1); }
        }
    `;
    document.head.appendChild(style);
});