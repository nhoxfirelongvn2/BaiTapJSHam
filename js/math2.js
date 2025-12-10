const baiTapSelect = document.getElementById("baiTap");
const formContainer = document.getElementById("formContainer");
const tieuDeBai = document.getElementById("tieuDeBai");
const noiDungForm = document.getElementById("noiDungForm");
const ketQuaDiv = document.getElementById("ketQua");
const noiDungKetQua = document.getElementById("noiDungKetQua");

baiTapSelect.addEventListener("change", function () {
  const bai = this.value;
  ketQuaDiv.classList.add("hidden");

  if (bai === "") {
    formContainer.classList.add("hidden");
    return;
  }

  formContainer.classList.remove("hidden");

  switch (bai) {
    case "bai1":
      hienThiBai1();
      break;
    case "bai2":
      hienThiBai2();
      break;
    case "bai3":
      hienThiBai3();
      break;
    case "bai4":
      hienThiBai4();
      break;
  }
});

// ===== HIỂN THỊ FORM =====

function hienThiBai1() {
  tieuDeBai.textContent = "Bài 1: Quản lý tuyển sinh";
  noiDungForm.innerHTML = `
    <div class="mb-4">
      <label>Điểm chuẩn:</label>
      <input type="number" id="diemChuan" class="w-full p-2 border rounded">
    </div>
    <div class="grid grid-cols-3 gap-4">
      <div><label>Điểm môn 1:</label><input type="number" id="diem1" class="w-full p-2 border rounded"></div>
      <div><label>Điểm môn 2:</label><input type="number" id="diem2" class="w-full p-2 border rounded"></div>
      <div><label>Điểm môn 3:</label><input type="number" id="diem3" class="w-full p-2 border rounded"></div>
    </div>
    <div class="mb-4">
      <label>Khu vực:</label>
      <select id="khuVuc" class="w-full p-2 border rounded">
        <option value="X">Không ưu tiên</option>
        <option value="A">Khu vực A (+2)</option>
        <option value="B">Khu vực B (+1)</option>
        <option value="C">Khu vực C (+0.5)</option>
      </select>
    </div>
    <div class="mb-4">
      <label>Đối tượng:</label>
      <select id="doiTuong" class="w-full p-2 border rounded">
        <option value="0">Không ưu tiên</option>
        <option value="1">Đối tượng 1 (+2.5)</option>
        <option value="2">Đối tượng 2 (+1.5)</option>
        <option value="3">Đối tượng 3 (+1)</option>
      </select>
    </div>
  `;
}

function hienThiBai2() {
  tieuDeBai.textContent = "Bài 2: Tính tiền điện";
  noiDungForm.innerHTML = `
    <div class="mb-4">
      <label>Họ tên:</label>
      <input type="text" id="tenKhach" class="w-full p-2 border rounded">
    </div>
    <div class="mb-4">
      <label>Số Kw tiêu thụ:</label>
      <input type="number" id="soKw" class="w-full p-2 border rounded">
    </div>
  `;
}

function hienThiBai3() {
  tieuDeBai.textContent = "Bài 3: Tính thuế thu nhập cá nhân";
  noiDungForm.innerHTML = `
    <div class="mb-4">
      <label>Họ tên:</label>
      <input type="text" id="hoTen" class="w-full p-2 border rounded">
    </div>
    <div class="mb-4">
      <label>Tổng thu nhập năm (triệu):</label>
      <input type="number" id="thuNhapNam" class="w-full p-2 border rounded">
    </div>
    <div class="mb-4">
      <label>Số người phụ thuộc:</label>
      <input type="number" id="soPhuThuoc" class="w-full p-2 border rounded">
    </div>
  `;
}

function hienThiBai4() {
  tieuDeBai.textContent = "Bài 4: Tính tiền cáp";
  noiDungForm.innerHTML = `
    <div class="mb-4">
      <label>Mã khách hàng:</label>
      <input type="text" id="maKH" class="w-full p-2 border rounded">
    </div>
    <div class="mb-4">
      <label>Loại khách hàng:</label>
      <select id="loaiKH" class="w-full p-2 border rounded" onchange="toggleKetNoi()">
        <option value="nhaDan">Nhà dân</option>
        <option value="doanhNghiep">Doanh nghiệp</option>
      </select>
    </div>
    <div class="mb-4" id="ketNoiDiv" style="display:none;">
      <label>Số kết nối:</label>
      <input type="number" id="soKetNoi" class="w-full p-2 border rounded">
    </div>
    <div class="mb-4">
      <label>Số kênh cao cấp:</label>
      <input type="number" id="soKenh" class="w-full p-2 border rounded">
    </div>
  `;
}

function toggleKetNoi() {
  const loai = document.getElementById("loaiKH").value;
  const ketNoiDiv = document.getElementById("ketNoiDiv");
  ketNoiDiv.style.display = loai === "doanhNghiep" ? "block" : "none";
}

// ===== TÍNH TOÁN =====

function tinhToan() {
  const bai = baiTapSelect.value;
  let ketQua = "";

  switch (bai) {
    case "bai1":
      ketQua = tinhBai1();
      break;
    case "bai2":
      ketQua = tinhBai2();
      break;
    case "bai3":
      ketQua = tinhBai3();
      break;
    case "bai4":
      ketQua = tinhBai4();
      break;
  }

  if (ketQua) {
    noiDungKetQua.innerHTML = ketQua;
    ketQuaDiv.classList.remove("hidden");
  }
}

// ===== LOGIC =====

function tinhBai1() {
  const diemChuan = parseFloat(document.getElementById("diemChuan").value);
  const d1 = parseFloat(document.getElementById("diem1").value);
  const d2 = parseFloat(document.getElementById("diem2").value);
  const d3 = parseFloat(document.getElementById("diem3").value);
  const khuVuc = document.getElementById("khuVuc").value.toUpperCase();
  const doiTuong = parseInt(document.getElementById("doiTuong").value);

  if ([d1, d2, d3].some((d) => d === 0)) {
    return `<p class="text-red-600 font-bold">Rớt (có môn 0 điểm)</p>`;
  }

  let diemUuTien = 0;
  if (khuVuc === "A") diemUuTien += 2;
  else if (khuVuc === "B") diemUuTien += 1;
  else if (khuVuc === "C") diemUuTien += 0.5;

  if (doiTuong === 1) diemUuTien += 2.5;
  else if (doiTuong === 2) diemUuTien += 1.5;
  else if (doiTuong === 3) diemUuTien += 1;

  const tong = d1 + d2 + d3 + diemUuTien;
  const ketQua = tong >= diemChuan ? "Đậu" : "Rớt";

  return `
    <p><strong>Tổng điểm:</strong> ${tong}</p>
    <p><strong>Kết quả:</strong> ${ketQua}</p>
  `;
}

function tinhBai2() {
  const ten = document.getElementById("tenKhach").value;
  let kw = parseFloat(document.getElementById("soKw").value);
  let tien = 0;

  if (kw <= 50) tien = kw * 500;
  else if (kw <= 100) tien = 50 * 500 + (kw - 50) * 650;
  else if (kw <= 200) tien = 50 * 500 + 50 * 650 + (kw - 100) * 850;
  else if (kw <= 350)
    tien = 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100;
  else tien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (kw - 350) * 1300;

  return `
    <p><strong>Khách hàng:</strong> ${ten}</p>
    <p><strong>Số Kw:</strong> ${kw}</p>
    <p class="text-green-600 font-bold">Tiền điện phải trả: ${tien.toLocaleString(
      "vi-VN"
    )} VNĐ</p>
  `;
}

function tinhBai3() {
  const hoTen = document.getElementById("hoTen").value;
  const thuNhapNam = parseFloat(document.getElementById("thuNhapNam").value);
  const soPhuThuoc = parseInt(document.getElementById("soPhuThuoc").value);

  let thuNhapChiuThue = thuNhapNam - 4 - soPhuThuoc * 1.6;
  if (thuNhapChiuThue <= 0) {
    return `<p><strong>${hoTen}</strong> không phải nộp thuế.</p>`;
  }

  let thueSuat = 0;
  if (thuNhapChiuThue <= 60) thueSuat = 5;
  else if (thuNhapChiuThue <= 120) thueSuat = 10;
  else if (thuNhapChiuThue <= 210) thueSuat = 15;
  else if (thuNhapChiuThue <= 384) thueSuat = 20;
  else if (thuNhapChiuThue <= 624) thueSuat = 25;
  else if (thuNhapChiuThue <= 960) thueSuat = 30;
  else thueSuat = 35;

  const thue = (thuNhapChiuThue * thueSuat) / 100;

  return `
    <p><strong>Họ tên:</strong> ${hoTen}</p>
    <p><strong>Thu nhập chịu thuế:</strong> ${thuNhapChiuThue} triệu</p>
    <p><strong>Thuế suất:</strong> ${thueSuat}%</p>
    <p class="text-green-600 font-bold">Thuế phải nộp: ${thue.toLocaleString(
      "vi-VN"
    )} triệu VNĐ</p>
  `;
}

function tinhBai4() {
  const maKH = document.getElementById("maKH").value;
  const loai = document.getElementById("loaiKH").value;
  const soKetNoi = parseInt(document.getElementById("soKetNoi")?.value || 0);
  const soKenh = parseInt(document.getElementById("soKenh").value);

  let phiXuLy = 0,
    phiDichVu = 0,
    phiKenh = 0;

  if (loai === "nhaDan") {
    phiXuLy = 4.5;
    phiDichVu = 20.5;
    phiKenh = soKenh * 7.5;
  } else {
    phiXuLy = 15;
    phiDichVu = 75;
    if (soKetNoi > 10) {
      phiDichVu += (soKetNoi - 10) * 5;
    }
    phiKenh = soKenh * 50;
  }

  const tong = phiXuLy + phiDichVu + phiKenh;

  return `
    <p><strong>Mã KH:</strong> ${maKH}</p>
    <p><strong>Loại KH:</strong> ${
      loai === "nhaDan" ? "Nhà dân" : "Doanh nghiệp"
    }</p>
    <p><strong>Tổng tiền cáp:</strong> $${tong.toFixed(2)}</p>
  `;
}
