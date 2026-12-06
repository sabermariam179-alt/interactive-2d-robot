function drawLegs(ctx, legAngle) {
    // --- الرجل الشمال ---
    ctx.save();
    ctx.translate(-22, 55); // مفصل الفخذ الشمال
    ctx.rotate(legAngle * Math.PI / 180);

    ctx.fillStyle = "#7f8c8d";
    ctx.fillRect(-10, 0, 20, 65);

    // القدم
    ctx.fillStyle = "#2c3e50";
    ctx.fillRect(-14, 65, 28, 12);
    ctx.restore();

    // --- الرجل اليمين ---
    ctx.save();
    ctx.translate(22, 55); // مفصل الفخذ اليمين
    ctx.rotate(-legAngle * Math.PI / 180); // عكس حركة الرجل الشمال

    ctx.fillStyle = "#7f8c8d";
    ctx.fillRect(-10, 0, 20, 65);

    // القدم
    ctx.fillStyle = "#2c3e50";
    ctx.fillRect(-14, 65, 28, 12);
    ctx.restore();
}
