// Data 8 Pertanyaan Situasional (Visual, Auditori, Kinestetik)
const QUIZ_QUESTIONS = [
  {
    question: "1. Saat mempelajari materi pelajaran baru, cara mana yang paling membantumu cepat paham?",
    options: [
      { text: "Melihat diagram, bagan, peta konsep, atau ilustrasi warna-warni.", type: "visual" },
      { text: "Mendengarkan penjelasan guru/dosen atau berdiskusi dengan teman.", type: "auditori" },
      { text: "Langsung mempraktikkan contoh soal atau mencoba simulasi sendiri.", type: "kinestetik" }
    ]
  },
  {
    question: "2. Ketika mencatat pelajaran di kelas, kebiasaan apa yang paling sering kamu lakukan?",
    options: [
      { text: "Merapikan catatan dengan stabilo, simbol, dan garis penghubung.", type: "visual" },
      { text: "Fokus menyimak penjelasan lisan sambil mencatat poin singkat saja.", type: "auditori" },
      { text: "Mencatat sambil menggambar sketsa atau menuliskan contoh penerapan.", type: "kinestetik" }
    ]
  },
  {
    question: "3. Saat harus menghafal istilah atau rumus penting menjelang ujian, kamu cenderung...",
    options: [
      { text: "Membayangkan posisi tulisan atau gambar di halaman catatanmu.", type: "visual" },
      { text: "Mengucapkannya berulang-ulang dengan suara pelan atau berirama.", type: "auditori" },
      { text: "Menuliskannya berkali-kali di kertas sambil menggerakkan tangan/berjalan.", type: "kinestetik" }
    ]
  },
  {
    question: "4. Jika membeli perangkat atau aplikasi baru, bagaimana cara kamu mempelajari penggunaannya?",
    options: [
      { text: "Melihat buku panduan bergambar atau menonton tampilan antarmukanya.", type: "visual" },
      { text: "Bertanya kepada orang yang sudah paham agar dijelaskan secara lisan.", type: "auditori" },
      { text: "Langsung menekan tombol-tombol dan mencoba fiturnya satu per satu.", type: "kinestetik" }
    ]
  },
  {
    question: "5. Suasana apa yang paling mudah mengganggu konsentrasimu saat sedang belajar?",
    options: [
      { text: "Meja belajar yang berantakan atau tampilan layar yang terlalu ramai.", type: "visual" },
      { text: "Suara bising, obrolan orang di sekitar, atau suara notifikasi.", type: "auditori" },
      { text: "Duduk diam terlalu lama tanpa aktivitas atau jeda peregangan.", type: "kinestetik" }
    ]
  },
  {
    question: "6. Saat menjelaskan suatu ide atau rute jalan kepada teman, kamu biasanya...",
    options: [
      { text: "Menggambar sketsa sederhana atau menunjuk peta/gambar.", type: "visual" },
      { text: "Menceritakannya secara runtut dengan intonasi yang jelas.", type: "auditori" },
      { text: "Menggunakan gerakan tangan dan memeragakan langkah-langkahnya.", type: "kinestetik" }
    ]
  },
  {
    question: "7. Dalam kerja kelompok, peran apa yang paling nyaman kamu ambil?",
    options: [
      { text: "Menyusun desain presentasi, infografis, atau merapikan tampilan laporan.", type: "visual" },
      { text: "Menjadi moderator diskusi atau juru bicara saat presentasi lisan.", type: "auditori" },
      { text: "Menyiapkan alat peraga, demo produk, atau mengerjakan bagian teknis.", type: "kinestetik" }
    ]
  },
  {
    question: "8. Jika waktu belajarmu terbatas sebelum ujian dimulai, strategi pamungkas apa yang kamu pilih?",
    options: [
      { text: "Membaca ulang ringkasan visual, mind map, dan poin yang ditandai warna.", type: "visual" },
      { text: "Membaca rangkuman dengan bersuara atau tanya-jawab cepat bersama teman.", type: "auditori" },
      { text: "Mengerjakan latihan soal cepat atau mempraktikkan inti materi secara langsung.", type: "kinestetik" }
    ]
  }
];

// Deskripsi & Tips Praktis Masing-Masing Gaya Belajar
const STYLE_PROFILES = {
  visual: {
    title: "Visual",
    description:
      "Kamu menyerap dan mengolah informasi paling optimal melalui indra penglihatan. Pola, warna, grafik, diagram, dan struktur catatan yang terorganisir membantumu mengingat materi lebih lama.",
    tips: [
      "Gunakan mind map, diagram alur, dan tabel untuk merangkum bab yang panjang.",
      "Tandai kata kunci penting dengan kode warna stabilo yang konsisten.",
      "Manfaatkan video pembelajaran yang memiliki ilustrasi grafis atau slide jelas.",
      "Duduk di posisi yang memudahkanmu melihat papan tulis atau layar presentasi.",
      "Ubah teks materi yang padat menjadi sketsa atau kartu flashcard bergambar."
    ]
  },
  auditori: {
    title: "Auditori",
    description:
      "Kamu memahami informasi paling efektif melalui pendengaran dan komunikasi lisan. Penjelasan verbal, diskusi, serta pengulangan suara membantumu mengunci konsep pelajaran dengan kuat.",
    tips: [
      "Bacakan ringkasan materi dengan suara terdengar saat belajar mandiri.",
      "Bentuk kelompok belajar kecil untuk berdiskusi dan saling menjelaskan materi.",
      "Rekam penjelasan penting (dengan izin) atau dengarkan podcast edukasi terkait topik.",
      "Gunakan metode Feynman: jelaskan kembali materi dengan bahasamu sendiri secara lisan.",
      "Pilih tempat belajar yang tenang agar fokus pendengaran tidak terpecah."
    ]
  },
  kinestetik: {
    title: "Kinestetik",
    description:
      "Kamu belajar paling baik melalui pengalaman langsung, praktik nyata, dan keterlibatan fisik. Mencoba sendiri jauh lebih efektif bagimu daripada sekadar membaca atau mendengar teori.",
    tips: [
      "Segera kerjakan latihan soal, simulasi, atau studi kasus setelah membaca teori.",
      "Terapkan teknik Pomodoro (25 menit belajar, 5 menit peregangan atau jalan ringan).",
      "Gunakan alat peraga, eksperimen sederhana, atau tulis ulang poin inti dengan tangan.",
      "Kaitkan konsep abstrak dengan contoh nyata di kehidupan sehari-hari.",
      "Ganti posisi belajar secara berkala agar tubuh tetap aktif dan fokus terjaga."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Toggle menu navigasi mobile di Landing Page
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Cek apakah berada di halaman kuis
  const stepIntro = document.getElementById("stepIntro");
  if (!stepIntro) return;

  // Elemen-elemen tahap kuis
  const stepQuiz = document.getElementById("stepQuiz");
  const stepThanks = document.getElementById("stepThanks");
  const stepForm = document.getElementById("stepForm");
  const stepResult = document.getElementById("stepResult");

  const btnStartQuiz = document.getElementById("btnStartQuiz");
  const questionCounter = document.getElementById("questionCounter");
  const progressFill = document.getElementById("progressFill");
  const questionText = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");
  const quizError = document.getElementById("quizError");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnSubmitQuiz = document.getElementById("btnSubmitQuiz");
  const btnGoToForm = document.getElementById("btnGoToForm");
  const userForm = document.getElementById("userForm");
  const btnRetake = document.getElementById("btnRetake");

  // State Kuis
  let currentIndex = 0;
  let userAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);

  function showStep(target) {
    [stepIntro, stepQuiz, stepThanks, stepForm, stepResult].forEach((el) =>
      el.classList.add("hidden")
    );
    target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuestion() {
    const total = QUIZ_QUESTIONS.length;
    const item = QUIZ_QUESTIONS[currentIndex];

    questionCounter.textContent = `Pertanyaan ${currentIndex + 1} dari ${total}`;
    progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
    questionText.textContent = item.question;
    quizError.classList.add("hidden");

    optionsContainer.innerHTML = "";
    item.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (userAnswers[currentIndex] === opt.type) {
        btn.classList.add("selected");
      }
      btn.textContent = opt.text;
      btn.addEventListener("click", () => {
        userAnswers[currentIndex] = opt.type;
        quizError.classList.add("hidden");
        renderQuestion();
      });
      optionsContainer.appendChild(btn);
    });

    btnPrev.disabled = currentIndex === 0;
    btnPrev.style.visibility = currentIndex === 0 ? "hidden" : "visible";

    if (currentIndex === total - 1) {
      btnNext.classList.add("hidden");
      btnSubmitQuiz.classList.remove("hidden");
    } else {
      btnNext.classList.remove("hidden");
      btnSubmitQuiz.classList.add("hidden");
    }
  }

  // Mulai Kuis
  btnStartQuiz.addEventListener("click", () => {
    currentIndex = 0;
    userAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);
    showStep(stepQuiz);
    renderQuestion();
  });

  // Navigasi Soal
  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  btnNext.addEventListener("click", () => {
    if (!userAnswers[currentIndex]) {
      quizError.classList.remove("hidden");
      return;
    }
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      currentIndex++;
      renderQuestion();
    }
  });

  // Kirim Jawaban (Pastikan 8 soal terjawab semua)
  btnSubmitQuiz.addEventListener("click", () => {
    const unansweredIndex = userAnswers.findIndex((ans) => ans === null);
    if (unansweredIndex !== -1) {
      currentIndex = unansweredIndex;
      renderQuestion();
      quizError.textContent = "Harap jawab pertanyaan ini sebelum mengirimkan hasil.";
      quizError.classList.remove("hidden");
      return;
    }
    showStep(stepThanks);
  });

  // Lanjut ke Form Identitas
  btnGoToForm.addEventListener("click", () => {
    showStep(stepForm);
  });

  // Validasi Form Nama & Email lalu Hitung Skor
  userForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");

    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;
    if (!nameVal) {
      nameError.classList.remove("hidden");
      valid = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (!emailRegex.test(emailVal)) {
      emailError.classList.remove("hidden");
      valid = false;
    } else {
      emailError.classList.add("hidden");
    }

    if (!valid) return;

    calculateAndShowResult(nameVal);
  });

  function calculateAndShowResult(userName) {
    const scores = { visual: 0, auditori: 0, kinestetik: 0 };
    userAnswers.forEach((ans) => {
      if (scores[ans] !== undefined) scores[ans]++;
    });

    const maxScore = Math.max(scores.visual, scores.auditori, scores.kinestetik);
    const topCategories = Object.keys(scores).filter((key) => scores[key] === maxScore);

    let dominant = topCategories[0];
    let usedTieBreaker = false;

    // Tie-breaker: jika skor tertinggi seri, pilih kategori seri yang
    // dijawab paling akhir (dimulai dari soal ke-8, lalu mundur ke soal sebelumnya)
    if (topCategories.length > 1) {
      for (let i = userAnswers.length - 1; i >= 0; i--) {
        if (topCategories.includes(userAnswers[i])) {
          dominant = userAnswers[i];
          break;
        }
      }
      usedTieBreaker = true;
    }

    const profile = STYLE_PROFILES[dominant];
    const total = QUIZ_QUESTIONS.length;

    document.getElementById("resultGreeting").textContent = `Halo, ${userName}!`;
    document.getElementById("resultTitle").textContent = profile.title;
    document.getElementById("resultDescription").textContent = profile.description;

    document.getElementById("scoreVisual").textContent = `${scores.visual} / ${total}`;
    document.getElementById("scoreAuditori").textContent = `${scores.auditori} / ${total}`;
    document.getElementById("scoreKinestetik").textContent = `${scores.kinestetik} / ${total}`;

    document.getElementById("barVisual").style.width = `${(scores.visual / total) * 100}%`;
    document.getElementById("barAuditori").style.width = `${(scores.auditori / total) * 100}%`;
    document.getElementById("barKinestetik").style.width = `${(scores.kinestetik / total) * 100}%`;

    const tieBreakerNote = document.getElementById("tieBreakerNote");
    if (usedTieBreaker) {
      tieBreakerNote.textContent =
        "*Terdapat skor tertinggi yang sama, sehingga hasil utama diprioritaskan berdasarkan jawabanmu yang paling akhir di antara gaya belajar yang seri.";
      tieBreakerNote.classList.remove("hidden");
    } else {
      tieBreakerNote.classList.add("hidden");
    }

    const tipsList = document.getElementById("resultTips");
    tipsList.innerHTML = "";
    profile.tips.forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      tipsList.appendChild(li);
    });

    showStep(stepResult);
  }

  // Ulangi Kuis
  btnRetake.addEventListener("click", () => {
    // Kosongkan formulir nama & email serta pesan error-nya
    userForm.reset();
    document.getElementById("nameError").classList.add("hidden");
    document.getElementById("emailError").classList.add("hidden");
    currentIndex = 0;
    userAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);
    showStep(stepIntro);
  });
});