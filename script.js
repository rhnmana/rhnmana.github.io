function toggleUnits() {
    const unit = document.getElementById('unitSelect').value;
    const metricGroup = document.getElementById('metricGroup');
    const feetGroup = document.getElementById('feetGroup');

    if (unit === 'metric') {
        metricGroup.style.display = 'block';
        feetGroup.style.display = 'none';
    } else {
        metricGroup.style.display = 'none';
        feetGroup.style.display = 'block';
    }
    hitungBMI();
}

function hitungBMI() {
    const unit = document.getElementById('unitSelect').value;
    const weight = parseFloat(document.getElementById('weightKg').value);
    let heightCm = 0;

    if (unit === 'metric') {
        heightCm = parseFloat(document.getElementById('heightCm').value);
    } else {
        const feet = parseFloat(document.getElementById('heightFt').value) || 0;
        const inches = parseFloat(document.getElementById('heightIn').value) || 0;
        // Konversi feet & inches ke centimeter secara langsung
        heightCm = (feet * 30.48) + (inches * 2.54);
    }

    if (!weight || !heightCm || heightCm <= 0 || weight <= 0) {
        return; // Menghentikan eksekusi jika input kosong/salah
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    
    // Tampilkan data teks BMI
    document.getElementById('bmiLabel').innerText = bmi.toFixed(1);

    const statusLabel = document.getElementById('statusLabel');
    const suggestionLabel = document.getElementById('suggestionLabel');
    const scaleText = document.getElementById('scaleText');
    const heightTag = document.getElementById('heightTag');
    const avatarWrapper = document.getElementById('avatarContainer');

    // Komponen internal tubuh SVG untuk gemuk/kurus
    const vTorso = document.getElementById('vTorso');
    const vArmL = document.getElementById('vArmL');
    const vArmR = document.getElementById('vArmR');
    const vLegL = document.getElementById('vLegL');
    const vLegR = document.getElementById('vLegR');

    // Sinkronisasi teks label tinggi di atas kepala siluet
    heightTag.innerText = heightCm.toFixed(0) + " cm";

    // ==========================================
    // LOGIKA PERBANDINGAN TINGGI (HEIGHT COMPARISON)
    // Batas maksimal tinggi penggaris visual di web adalah 250 cm
    // ==========================================
    const maxRulerHeightCm = 250;
    let visualHeightPercent = (heightCm / maxRulerHeightCm) * 100;
    
    // Keamanan rentang tinggi agar tidak melewati batas kanvas atas
    if (visualHeightPercent > 100) visualHeightPercent = 100;
    if (visualHeightPercent < 20) visualHeightPercent = 20;

    // Terapkan tinggi elemen wrapper berdasarkan tinggi nyata terhadap skala
    avatarWrapper.style.height = visualHeightPercent + "%";

    // Logika Pemisahan Bentuk Proporsi Ketebalan Tubuh Berdasarkan BMI
    let torsoWidth = 34;
    let torsoX = 33;
    let armL_X2 = 23;
    let armR_X2 = 77;
    let legWidth = 9;

    if (bmi < 18.5) {
        statusLabel.innerText = "Kekurangan Berat Badan (Underweight)";
        suggestionLabel.innerText = "Saran: Naikkan kalori harian dengan gizi padat karbohidrat & protein.";
        scaleText.innerText = "Proporsi: Kurus / Sangat Ramping";
        
        // Komposisi Kurus
        torsoWidth = 24; torsoX = 38; armL_X2 = 29; armR_X2 = 71; legWidth = 6;
    } else if (bmi >= 18.5 && bmi < 25) {
        statusLabel.innerText = "Normal (Ideal)";
        suggestionLabel.innerText = "Saran: Kondisi prima, teruskan pola makan saat ini & olahraga rutin.";
        scaleText.innerText = "Proporsi: Ideal / Proporsional";
        
        // Komposisi Ideal
        torsoWidth = 34; torsoX = 33; armL_X2 = 23; armR_X2 = 77; legWidth = 9;
    } else if (bmi >= 25 && bmi < 30) {
        statusLabel.innerText = "Kelebihan Berat Badan (Overweight)";
        suggestionLabel.innerText = "Saran: Mulai kurangi makanan manis dan porsi gorengan. Lakukan defisit kalori.";
        scaleText.innerText = "Proporsi: Berisi / Gempal";
        
        // Komposisi Gempal
        torsoWidth = 42; torsoX = 29; armL_X2 = 18; armR_X2 = 82; legWidth = 12;
    } else {
        statusLabel.innerText = "Obesitas";
        suggestionLabel.innerText = "Saran: Konsultasi ahli gizi, kurangi karbohidrat, perbanyak jalan kaki harian.";
        scaleText.innerText = "Proporsi: Lebar / Obesitas";
        
        // Komposisi Obesitas
        torsoWidth = 52; torsoX = 24; armL_X2 = 12; armR_X2 = 88; legWidth = 15;
    }

    // Mengubah bentuk ketebalan tubuh SVG secara real-time
    vTorso.setAttribute('width', torsoWidth);
    vTorso.setAttribute('x', torsoX);
    vArmL.setAttribute('x2', armL_X2);
    vArmR.setAttribute('x2', armR_X2);
    vLegL.setAttribute('stroke-width', legWidth);
    vLegR.setAttribute('stroke-width', legWidth);
}

// Jalankan fungsi otomatis saat pertama kali dibuka agar posisi inisialisasi langsung pas
window.onload = function() {
    hitungBMI();
};