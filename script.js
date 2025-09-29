function hitung(operator) {
  const angka1 = document.getElementById("angka1").value;
  const angka2 = document.getElementById("angka2").value;
  const hasilElemen = document.getElementById("hasil");

  // regex cek angka murni (boleh desimal, boleh negatif)
  const hanyaAngka = /^-?\d*\.?\d+$/;

  // validasi input kosong
  if (angka1.trim() === "" && angka2.trim() === "") {
    hasilElemen.textContent = "⚠️ Isi angka pertama & kedua!";
    return;
  }
  if (angka1.trim() === "") {
    hasilElemen.textContent = "⚠️ Isi angka pertama!";
    return;
  }
  if (angka2.trim() === "") {
    hasilElemen.textContent = "⚠️ Isi angka ke 2!";
    return;
  }

  // validasi huruf / campuran
  if (!hanyaAngka.test(angka1) || !hanyaAngka.test(angka2)) {
    hasilElemen.textContent = "⚠️ Hanya boleh angka!";
    return;
  }

  const num1 = parseFloat(angka1);
  const num2 = parseFloat(angka2);
  let hasil;

  switch (operator) {
    case '+': hasil = num1 + num2; break;
    case '-': hasil = num1 - num2; break;
    case '*': hasil = num1 * num2; break;
    case '/':
      if (num2 === 0) {
        hasilElemen.textContent = "❌ Input tidak valid!";
        return;
      }
      hasil = num1 / num2;
      break;
    default:
      hasil = "❌ Operasi tidak dikenal!";
  }

  hasilElemen.textContent = "✅ Hasil: " + hasil;
}
