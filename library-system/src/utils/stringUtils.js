export const removeVietnameseTones = (str) => {
    if (typeof str !== "string") return "";

    return str
        .trim()
        .normalize("NFD")                     // Tách dấu
        .replace(/[\u0300-\u036f]/g, "")      // Xóa dấu
        .replace(/đ/g, "d")                   // đ → d
        .replace(/Đ/g, "D")
        .toLowerCase();                       // Chuyển thường
};