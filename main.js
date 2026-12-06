const canvas = document.getElementById("robotCanvas");
const ctx = canvas.getContext("2d");

// متغيرات حالة الروبوت (الحركة والزوايا والحجم)
let robot = {
    x: 400,          // مكان الروبوت أفقي
    y: 260,          // مكان الروبوت رأسي
    scale: 1,        // حجم الروبوت (Scaling)
    armAngle: 0,     // زاوية الدراع
    headAngle: 0,    // زاوية الرأس
    legAngle: 0,     // زاوية الرجل للمشي
    walkStep: 0      // عداد خطوات المشي
};

// الاستماع لأزرار الكيبورد
window.addEventListener("keydown", (e) => {
    const speed = 12;

    // 1. التحريك في 4 اتجاهات (Translation)
    if (e.key === "ArrowRight") {
        robot.x += speed;
        animateWalk();
    } else if (e.key === "ArrowLeft") {
        robot.x -= speed;
        animateWalk();
    } else if (e.key === "ArrowUp") {
        robot.y -= speed;
        animateWalk();
    } else if (e.key === "ArrowDown") {
        robot.y += speed;
        animateWalk();
    }

    // 2. تحريك الدراعات (Rotation)
    if (e.key === "w" || e.key === "W") {
        if (robot.armAngle < 140) robot.armAngle += 10;
    } else if (e.key === "s" || e.key === "S") {
        if (robot.armAngle > -20) robot.armAngle -= 10;
    }

    // 3. لف الرأس (Rotation)
    if (e.key === "a" || e.key === "A") {
        if (robot.headAngle > -25) robot.headAngle -= 5;
    } else if (e.key === "d" || e.key === "D") {
        if (robot.headAngle < 25) robot.headAngle += 5;
    }

    // 4. التكبير والتصغير (Scaling)
    if (e.key === "+" || e.key === "=") {
        if (robot.scale < 1.6) robot.scale += 0.1;
    } else if (e.key === "-" || e.key === "_") {
        if (robot.scale > 0.5) robot.scale -= 0.1;
    }

    // 5. إعادة الضبط (Reset)
    if (e.key === "r" || e.key === "R") {
        robot = { x: 400, y: 260, scale: 1, armAngle: 0, headAngle: 0, legAngle: 0, walkStep: 0 };
    }
});

// دالة بسيطة لتحريك الرجلين مع كل خطوة
function animateWalk() {
    robot.walkStep += 0.6;
    robot.legAngle = Math.sin(robot.walkStep) * 20;
}

// دالة الرسم الرئيسية (Game Loop)
function render() {
    // مسح الشاشة
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. رسم الخلفية (كود الفرد 2)
    drawBackground(ctx, canvas);

    // 2. تطبيق التحويلات العامة للروبوت (Translation & Scaling)
    ctx.save();
    ctx.translate(robot.x, robot.y);
    ctx.scale(robot.scale, robot.scale);

    // 3. رسم أجزاء الروبوت بالترتيب الصحيح للطبقات (Hierarchy)
    drawLegs(ctx, robot.legAngle);   // كود الفرد 6
    drawArms(ctx, robot.armAngle);   // كود الفرد 5
    drawBody(ctx);                   // كود الفرد 3
    drawHead(ctx, robot.headAngle);  // كود الفرد 4

    ctx.restore();

    // تكرار الرسم 60 مرة في الثانية
    requestAnimationFrame(render);
}

// تشغيل المشروع
render();
