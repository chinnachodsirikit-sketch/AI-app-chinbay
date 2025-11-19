const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const analyzeBtn = document.getElementById('analyzeBtn');
const result = document.getElementById('result');

// รายชื่อคำตอบที่เป็นไปได้
const flowers = ["ทานตะวัน", "ลิลลี่", "ทิวลิป", "ดอกบัว", "กล้วยไม้"];

let hasAnalyzed = false; // ตรวจว่ารูปนี้ถูกวิเคราะห์แล้วหรือยัง
let finalResult = ""; // เก็บคำตอบสุดท้ายของภาพนั้น

imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = e => {
            preview.src = e.target.result;
            result.textContent = "";   // ล้างผลลัพธ์เก่า
            hasAnalyzed = false;       // รีเซ็ตสถานะ
            finalResult = "";          // ล้างคำตอบเก่า
        };
        reader.readAsDataURL(file);
    }
});

analyzeBtn.addEventListener('click', () => {
    if (!preview.src) {
        result.textContent = "กรุณาเลือกรูปภาพก่อนค่ะ 🌸";
        return;
    }

    if (hasAnalyzed) {
        result.textContent = `รูปนี้ได้รับการวิเคราะห์แล้วค่ะ 🌼\n${finalResult}`;
        return;
    }

    result.textContent = "กำลังวิเคราะห์ภาพ...";

    // จำลองการวิเคราะห์
    setTimeout(() => {
        const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
        const confidence = Math.floor(Math.random() * 21) + 80; // ค่าระหว่าง 80–100%
        finalResult = `ผลลัพธ์: ${randomFlower} (${confidence}%) 🌷`;
        result.textContent = finalResult;
        hasAnalyzed = true;
    }, 1200);
});
