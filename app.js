let currentLanguage = localStorage.getItem("noorLanguage") || "ar";
let count = Number(localStorage.getItem("tasbeehCount")) || 0;
document.addEventListener("DOMContentLoaded", function () {

    const counter = document.getElementById("counter");
    const tasbeehBtn = document.getElementById("tasbeehBtn");
    const resetBtn = document.getElementById("resetBtn");

    counter.textContent = count;

    tasbeehBtn.addEventListener("click", function () {
        count++;
        counter.textContent = count;
        localStorage.setItem("tasbeehCount", count);
    });

    resetBtn.addEventListener("click", function () {
        count = 0;
        counter.textContent = count;
        localStorage.setItem("tasbeehCount", count);
    });

});
const morningBtn = document.getElementById("morningBtn");
const eveningBtn = document.getElementById("eveningBtn");
const zekrTitle = document.getElementById("zekrTitle");
const zekrText = document.getElementById("zekrText");
const nextZekrBtn = document.getElementById("nextZekrBtn");

const morningAzkar = [
    "أصبحنا وأصبح الملك لله، والحمد لله.",
    "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا.",
    "سبحان الله وبحمده."
];

const eveningAzkar = [
    "أمسينا وأمسى الملك لله، والحمد لله.",
    "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا.",
    "سبحان الله وبحمده."
];

let currentAzkar = [];
let zekrIndex = 0;

function showZekr() {
    if (currentAzkar.length === 0) return;

    zekrTitle.textContent = currentLanguage === "ar"
    ? "الذكر " + (zekrIndex + 1)
    : "Zekr " + (zekrIndex + 1);
    zekrText.textContent = currentAzkar[zekrIndex];

    repeatCount = 0;
    updateProgress();
}

morningBtn.addEventListener("click", function () {
    currentAzkar = morningAzkar;
    zekrIndex = 0;
    showZekr();
});

eveningBtn.addEventListener("click", function () {
    currentAzkar = eveningAzkar;
    zekrIndex = 0;
    showZekr();
});

nextZekrBtn.addEventListener("click", function () {
    if (currentAzkar.length === 0) return;

    zekrIndex = (zekrIndex + 1) % currentAzkar.length;
    showZekr();
});
const repeatZekrBtn = document.getElementById("repeatZekrBtn");
const zekrProgress = document.getElementById("zekrProgress");

let repeatCount = 0;
let targetCount = 3;

function updateProgress() {
    zekrProgress.textContent = currentLanguage === "ar"
        ? "التكرار: " + repeatCount + " / " + targetCount
        : "Repetitions: " + repeatCount + " / " + targetCount;
}

repeatZekrBtn.addEventListener("click", function () {
    repeatCount++;

    if (repeatCount >= targetCount) {
        repeatCount = 0;
        zekrIndex = (zekrIndex + 1) % currentAzkar.length;
        showZekr();
    }

    updateProgress();
});
const quranBtn = document.getElementById("quranBtn");
const quranReader = document.getElementById("quranReader");
const surahSelect = document.getElementById("surahSelect");
const quranText = document.getElementById("quranText");

quranBtn.addEventListener("click", function () {
    quranReader.style.display = "block";
});

surahSelect.addEventListener("change", function () {
    const number = Number(this.value);

    if (number) {
        loadSurah(number);
    }
});
const surahNamesAr = [
    "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة",
    "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
    "هود", "يوسف", "الرعد", "إبراهيم", "الحجر",
    "النحل", "الإسراء", "الكهف", "مريم", "طه",
    "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان",
    "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
    "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر",
    "يس", "الصافات", "ص", "الزمر", "غافر",
    "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية",
    "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
    "الذاريات", "الطور", "النجم", "القمر", "الرحمن",
    "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
    "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق",
    "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
    "نوح", "الجن", "المزمل", "المدثر", "القيامة",
    "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
    "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج",
    "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
    "الشمس", "الليل", "الضحى", "الشرح", "التين",
    "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
    "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل",
    "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
    "المسد", "الإخلاص", "الفلق", "الناس"
];

const surahNamesEn = [
    "Al-Fatihah", "Al-Baqarah", "Aal-Imran", "An-Nisa",
    "Al-Maidah", "Al-Anam", "Al-Araf", "Al-Anfal",
    "At-Tawbah", "Yunus", "Hud", "Yusuf", "Ar-Rad",
    "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra",
    "Al-Kahf", "Maryam", "Ta-Ha", "Al-Anbiya",
    "Al-Hajj", "Al-Muminun", "An-Nur", "Al-Furqan",
    "Ash-Shuara", "An-Naml", "Al-Qasas", "Al-Ankabut",
    "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab",
    "Saba", "Fatir", "Ya-Sin", "As-Saffat", "Sad",
    "Az-Zumar", "Ghafir", "Fussilat", "Ash-Shura",
    "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah", "Al-Ahqaf",
    "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf",
    "Adh-Dhariyat", "At-Tur", "An-Najm", "Al-Qamar",
    "Ar-Rahman", "Al-Waqiah", "Al-Hadid", "Al-Mujadilah",
    "Al-Hashr", "Al-Mumtahanah", "As-Saff", "Al-Jumuah",
    "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim",
    "Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Maarij",
    "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir",
    "Al-Qiyamah", "Al-Insan", "Al-Mursalat", "An-Naba",
    "An-Naziat", "Abasa", "At-Takwir", "Al-Infitar",
    "Al-Mutaffifin", "Al-Inshiqaq", "Al-Buruj", "At-Tariq",
    "Al-Ala", "Al-Ghashiyah", "Al-Fajr", "Al-Balad",
    "Ash-Shams", "Al-Layl", "Ad-Duha", "Ash-Sharh",
    "At-Tin", "Al-Alaq", "Al-Qadr", "Al-Bayyinah",
    "Az-Zalzalah", "Al-Adiyat", "Al-Qariah", "At-Takathur",
    "Al-Asr", "Al-Humazah", "Al-Fil", "Quraysh",
    "Al-Maun", "Al-Kawthar", "Al-Kafirun", "An-Nasr",
    "Al-Masad", "Al-Ikhlas", "Al-Falaq", "An-Nas"
];

function updateSurahList() {
    const names = currentLanguage === "ar"
        ? surahNamesAr
        : surahNamesEn;

    surahSelect.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = currentLanguage === "ar"
        ? "اختر السورة"
        : "Choose a Surah";

    placeholder.selected = true;
    placeholder.disabled = true;

    surahSelect.appendChild(placeholder);

    names.forEach(function(name, index) {
        const option = document.createElement("option");
        option.value = index + 1;
        option.textContent = name;
        surahSelect.appendChild(option);
    });
}

updateSurahList();
const surahTitle = document.getElementById("surahTitle");
const prevSurahBtn = document.getElementById("prevSurahBtn");
const nextSurahBtn = document.getElementById("nextSurahBtn");

async function loadSurah(number) {
    if (number < 1 || number > 114) return;

    surahSelect.value = number;
    quranText.textContent = prayerText(
    "جاري تحميل السورة...",
    "Loading Surah..."
);

    try {
        const response = await fetch(
            `https://api.alquran.cloud/v1/surah/${number}`
        );

        const data = await response.json();

        if (data.code !== 200) {
            throw new Error("تعذر تحميل السورة");
        }

const names = currentLanguage === "ar"
    ? surahNamesAr
    : surahNamesEn;

surahTitle.textContent = currentLanguage === "ar"
    ? "سورة " + names[number - 1]
    : "Surah " + names[number - 1];
        quranText.innerHTML = "";
const quranAudio = document.getElementById("quranAudio");

const surahNumber = String(number).padStart(3, "0");

quranAudio.pause();
quranAudio.src =
    `https://server8.mp3quran.net/afs/${surahNumber}.mp3`;

quranAudio.load();
        data.data.ayahs.forEach(function (ayah) {
            const p = document.createElement("p");
            p.textContent = ayah.text;
            quranText.appendChild(p);
        });

    } catch (error) {
    quranText.textContent = prayerText(
    "تعذر تحميل السورة. تحقق من الإنترنت.",
    "Unable to load Surah. Please check your internet connection."
);
    }
}

prevSurahBtn.addEventListener("click", function () {
    const current = Number(surahSelect.value);
    if (current > 1) loadSurah(current - 1);
});

nextSurahBtn.addEventListener("click", function () {
    const current = Number(surahSelect.value);
    if (current < 114) loadSurah(current + 1);
});
const quranSearch = document.getElementById("quranSearch");
const searchQuranBtn = document.getElementById("searchQuranBtn");
const searchResults = document.getElementById("searchResults");

searchQuranBtn.addEventListener("click", async function () {
    const query = quranSearch.value.trim();

    searchResults.innerHTML = "";

if (!query) {
    searchResults.textContent = prayerText(
        "اكتب اسم السورة أو كلمة من آية.",
        "Enter a Surah name or a word from an Ayah."
    );
    return;
}
const names = currentLanguage === "ar"
    ? surahNamesAr
    : surahNamesEn;

const matchingSurahs = names
    .map((name, index) => ({ name, number: index + 1 }))
    .filter(surah => surah.name.toLowerCase().includes(query.toLowerCase()));

matchingSurahs.forEach(surah => {
    const button = document.createElement("button");

    button.textContent = currentLanguage === "ar"
        ? "سورة " + surah.name
        : "Surah " + surah.name;

    button.addEventListener("click", function () {
        loadSurah(surah.number);
    });

    searchResults.appendChild(button);
});

    try {
        const response = await fetch(
            "https://api.alquran.cloud/v1/search/" +
            encodeURIComponent(query) + "/all"
        );

        const data = await response.json();

        if (data.code === 200 && data.data.matches.length > 0) {
            data.data.matches.forEach(match => {
                const button = document.createElement("button");

                button.textContent =
                    match.text + " (سورة " + match.surah.name + ")";

                button.addEventListener("click", function () {
                    loadSurah(match.surah.number);
                });

                searchResults.appendChild(button);
            });
        }
    } catch (error) {
        console.log("تعذر البحث عن الآيات");
    }

    if (searchResults.innerHTML === "") {
        searchResults.textContent = prayerText(
    "لم يتم العثور على نتائج.",
    "No results found."
);
    }
});
// نظام السور المفضلة
const favoriteBtn = document.getElementById("favoriteBtn");
const favoritesList = document.getElementById("favoritesList");

let favorites = JSON.parse(
    localStorage.getItem("quranFavorites") || "[]"
);

function showFavorites() {
    favoritesList.innerHTML = "";

if (favorites.length === 0) {
    favoritesList.textContent = prayerText(
        "لا توجد سور مفضلة حتى الآن.",
        "No favorite Surahs yet."
    );
    return;
}

    favorites.forEach(function (number) {
        const item = document.createElement("div");

        const openBtn = document.createElement("button");
const names = currentLanguage === "ar" ? surahNamesAr : surahNamesEn;
openBtn.textContent = "📖 " + names[number - 1];
        openBtn.addEventListener("click", function () {
            loadSurah(number);
        });

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";

        removeBtn.addEventListener("click", function () {
            favorites = favorites.filter(n => n !== number);

            localStorage.setItem(
                "quranFavorites",
                JSON.stringify(favorites)
            );

            showFavorites();
        });

        item.appendChild(openBtn);
        item.appendChild(removeBtn);
        favoritesList.appendChild(item);
    });
}

favoriteBtn.addEventListener("click", function () {
    const number = Number(surahSelect.value);

    if (!number) {
        alert(prayerText(
    "اختر سورة أولاً",
    "Please select a Surah first."
));
        return;
    }

    if (favorites.includes(number)) {
        alert(prayerText(
    "السورة موجودة بالفعل في المفضلة",
    "This Surah is already in your favorites."
));
        return;
    }

    favorites.push(number);

    localStorage.setItem(
        "quranFavorites",
        JSON.stringify(favorites)
    );

    showFavorites();
    alert(prayerText(
    "تمت إضافة السورة إلى المفضلة ⭐",
    "Surah added to favorites ⭐"
));
});

showFavorites();
// مواقيت الصلاة حسب موقع الزائر

const locationBtn = document.getElementById("locationBtn");
const locationText = document.getElementById("locationText");
const prayerTimes = document.getElementById("prayerTimes");
const nextPrayer = document.getElementById("nextPrayer");

locationBtn.addEventListener("click", function () {

    locationText.textContent = prayerText("جاري تحديد موقعك...", "Detecting your location...");

    if (!navigator.geolocation) {
        locationText.textContent = prayerText(
    "المتصفح لا يدعم تحديد الموقع.",
    "Your browser does not support location services."
);
        return;
    }

    navigator.geolocation.getCurrentPosition(async function (position) {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
            const response = await fetch(
                `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=3`
            );

            const result = await response.json();

            if (result.code !== 200) {
                throw new Error("تعذر تحميل المواقيت");
            }

            const timings = result.data.timings;

const prayers = [
    ["Fajr", prayerText("الفجر", "Fajr")],
    ["Sunrise", prayerText("الشروق", "Sunrise")],
    ["Dhuhr", prayerText("الظهر", "Dhuhr")],
    ["Asr", prayerText("العصر", "Asr")],
    ["Maghrib", prayerText("المغرب", "Maghrib")],
    ["Isha", prayerText("العشاء", "Isha")]
];

            prayerTimes.innerHTML = "";

            prayers.forEach(function (prayer) {
                const p = document.createElement("p");
                const time12 = convertTo12Hour(timings[prayer[0]]);
p.textContent = prayer[1] + ": " + time12;
                prayerTimes.appendChild(p);
            });

            locationText.textContent = prayerText(
    "تم تحديد موقعك بنجاح ✅",
    "Your location was detected successfully ✅"
);
            try {
    const cityResponse = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=ar`
    );

    const cityData = await cityResponse.json();

    const city = cityData.city || cityData.locality || "موقعك الحالي";

    locationText.textContent = "📍 موقعك الحالي: " + city;

} catch (error) {
    locationText.textContent = prayerText(
    "📍 تم تحديد موقعك بنجاح",
    "📍 Your location was detected successfully"
);
}

const nextPrayers = [
    ["Fajr", prayerText("الفجر", "Fajr")],
    ["Dhuhr", prayerText("الظهر", "Dhuhr")],
    ["Asr", prayerText("العصر", "Asr")],
    ["Maghrib", prayerText("المغرب", "Maghrib")],
    ["Isha", prayerText("العشاء", "Isha")]
];
            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();

let found = false;
let nextPrayerTime = null;
let nextPrayerName = "";

for (const prayer of nextPrayers) {
    const time = timings[prayer[0]].split(" ")[0];
    const [hours, minutes] = time.split(":").map(Number);
    const prayerMinutes = hours * 60 + minutes;

    if (prayerMinutes > currentMinutes) {
        nextPrayer.textContent = prayerText(
    "⭐ الصلاة القادمة: " + prayer[1],
    "⭐ Next Prayer: " + prayer[1]
);
        nextPrayer.classList.add("next-prayer-active");

        nextPrayerTime = new Date();
        nextPrayerTime.setHours(hours, minutes, 0, 0);

        nextPrayerName = prayer[1];
        found = true;
        break;
    }
}

if (!found) {
    nextPrayer.textContent = prayerText(
    "⭐ الصلاة القادمة: الفجر غدًا",
    "⭐ Next Prayer: Fajr tomorrow"
);
    nextPrayer.classList.add("next-prayer-active");

    nextPrayerTime = new Date();
    nextPrayerTime.setDate(nextPrayerTime.getDate() + 1);

    const fajrTime = timings.Fajr.split(" ")[0];
    const [fajrHours, fajrMinutes] = fajrTime.split(":").map(Number);

    nextPrayerTime.setHours(fajrHours, fajrMinutes, 0, 0);

    nextPrayerName = "الفجر";
}
const prayerCountdown = document.getElementById("prayerCountdown");

if (window.prayerTimer) {
    clearInterval(window.prayerTimer);
}

function updatePrayerCountdown() {
    const now = new Date();
    const difference = nextPrayerTime - now;

    if (difference <= 0) {

        prayerCountdown.textContent = prayerText(
    "حان الآن موعد الصلاة",
    "It is prayer time now"
);

        if (prayerAlertsEnabled && !prayerAlertSent) {

            new Notification("حان وقت الصلاة 🕌", {
                body: "حان الآن موعد صلاة " + nextPrayerName
            });

            prayerAlertSent = true;
        }

        clearInterval(window.prayerTimer);
        return;
    }

    const hours = Math.floor(difference / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

prayerCountdown.textContent =
    currentLanguage === "ar"
        ? "⏳ متبقي على صلاة " + nextPrayerName + ": " +
          String(hours).padStart(2, "0") + ":" +
          String(minutes).padStart(2, "0") + ":" +
          String(seconds).padStart(2, "0")
        : "⏳ Time until " + nextPrayerName + ": " +
          String(hours).padStart(2, "0") + ":" +
          String(minutes).padStart(2, "0") + ":" +
          String(seconds).padStart(2, "0");
}
updatePrayerCountdown();
window.prayerTimer = setInterval(updatePrayerCountdown, 1000);

} // نهاية getCurrentPosition try

 catch (error) {
    locationText.textContent = prayerText(
        "حدث خطأ أثناء تحميل مواقيت الصلاة.",
        "An error occurred while loading prayer times."
    );
}

}, function () {
    locationText.textContent = prayerText(
        "اسمح للمتصفح بالوصول إلى موقعك.",
        "Please allow your browser to access your location."
    );
});
});
function convertTo12Hour(time) {
    const [hours, minutes] = time.split(" ")[0].split(":").map(Number);

    const period = currentLanguage === "ar"
        ? (hours >= 12 ? "م" : "ص")
        : (hours >= 12 ? "PM" : "AM");

    const hour12 = hours % 12 || 12;

    return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}
// تحديد اتجاه القبلة

const qiblaBtn = document.getElementById("qiblaBtn");
const qiblaText = document.getElementById("qiblaText");
const qiblaDirection = document.getElementById("qiblaDirection");

qiblaBtn.addEventListener("click", function () {

qiblaText.textContent = prayerText(
    "جاري تحديد اتجاه القبلة...",
    "Calculating Qibla direction..."
);

    navigator.geolocation.getCurrentPosition(
        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const kaabaLat = 21.4225;
            const kaabaLon = 39.8262;

            const toRadians = degree => degree * Math.PI / 180;

            const lat1 = toRadians(latitude);
            const lat2 = toRadians(kaabaLat);
            const lonDiff = toRadians(kaabaLon - longitude);

            const y = Math.sin(lonDiff);
            const x =
                Math.cos(lat1) * Math.tan(lat2) -
                Math.sin(lat1) * Math.cos(lonDiff);

            let angle = Math.atan2(y, x) * 180 / Math.PI;

            angle = (angle + 360) % 360;

            qiblaDirection.textContent = angle.toFixed(1) + "°";

            qiblaText.textContent =
qiblaText.textContent =
    currentLanguage === "ar"
        ? "اتجاه القبلة بالنسبة للشمال: " + angle.toFixed(1) + " درجة"
        : "Qibla direction from North: " + angle.toFixed(1) + " degrees";
        },

        function () {
            qiblaText.textContent =
            qiblaText.textContent = prayerText(
    "تعذر تحديد موقعك. اسمح للمتصفح بالوصول للموقع.",
    "Unable to detect your location. Please allow location access."
);
        }
    );

});
// التقويم الهجري

const hijriDate = document.getElementById("hijriDate");

async function loadHijriDate() {
    try {
        const today = new Date();

        const day = today.getDate();
        const month = today.getMonth() + 1;
        const year = today.getFullYear();

        const response = await fetch(
            `https://api.aladhan.com/v1/gToH?date=${day}-${month}-${year}`
        );

        const result = await response.json();

        if (result.code !== 200) {
            throw new Error("تعذر تحميل التاريخ");
        }

        const hijri = result.data.hijri;

const monthName = currentLanguage === "ar"
    ? hijri.month.ar
    : hijri.month.en;

hijriDate.textContent =
    hijri.day + " " +
    monthName + " " +
    hijri.year +
    (currentLanguage === "ar" ? " هـ" : " AH");

} catch (error) {
    hijriDate.textContent = prayerText(
        "تعذر تحميل التاريخ الهجري",
        "Unable to load Hijri date"
    );
}
}

loadHijriDate();
// تنبيهات الصلاة

const prayerAlertBtn = document.getElementById("prayerAlertBtn");
const alertStatus = document.getElementById("alertStatus");

let prayerAlertsEnabled = false;
let prayerAlertSent = false;

prayerAlertBtn.addEventListener("click", async function () {

    if (!("Notification" in window)) {
        alertStatus.textContent = prayerText(
    "المتصفح لا يدعم التنبيهات.",
    "Your browser does not support notifications."
);
        return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
        prayerAlertsEnabled = true;
        alertStatus.textContent = prayerText(
    "تم تفعيل تنبيهات الصلاة ✅",
    "Prayer notifications enabled ✅"
);
    } else {
        alertStatus.textContent = prayerText(
    "لم يتم السماح بالتنبيهات.",
    "Notifications permission was not granted."
);
    }
});
// نظام اللغة العربية والإنجليزية
const translations = {
    ar: {
        welcome: "أهلاً بك في نور",
        greeting: "السلام عليكم ورحمة الله",
        subtitle: "رفيقك اليومي للعبادة",
        description: "اجعل يومك عامراً بالصلاة والذكر.",
        language: "English"
    },
    en: {
        welcome: "Welcome to NOOR",
        greeting: "Peace be upon you",
        subtitle: "Your daily companion for worship",
        description: "Fill your day with prayer and remembrance.",
        language: "العربية"
    }
};


function changeLanguage() {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";
    localStorage.setItem("noorLanguage", currentLanguage);
    applyLanguage();
    updateSurahList();
}
function applyLanguage() {
    const isArabic = currentLanguage === "ar";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    document.getElementById("languageBtn").textContent =
        translations[currentLanguage].language;

    document.querySelector(".hero > p").textContent =
        translations[currentLanguage].subtitle;

    document.querySelector(".hero h1").textContent =
        translations[currentLanguage].greeting;

    document.querySelector(".hero h2").textContent =
        translations[currentLanguage].welcome;

    document.querySelector(".hero h2").nextElementSibling.textContent =
        translations[currentLanguage].description;
}

document.getElementById("languageBtn").addEventListener("click", changeLanguage);

applyLanguage();
// ترجمة باقي واجهة NOOR
function translateMore() {
    const ar = currentLanguage === "ar";

    const text = {
        quran: ar ? "القرآن الكريم" : "The Holy Quran",
        openQuran: ar ? "افتح القرآن الكريم" : "Open Quran",
        search: ar ? "بحث" : "Search",
        chooseSurah: ar ? "اختر السورة" : "Choose a Surah",
        favorite: ar ? "⭐ أضف إلى المفضلة" : "⭐ Add to Favorites",
        favorites: ar ? "⭐ السور المفضلة" : "⭐ Favorite Surahs",
        previous: ar ? "السورة السابقة" : "Previous Surah",
        next: ar ? "السورة التالية" : "Next Surah",
        prayer: ar ? "مواقيت الصلاة" : "Prayer Times",
        location: ar ? "تحديد موقعي" : "Find My Location",
        qibla: ar ? "اتجاه القبلة" : "Qibla Direction",
        findQibla: ar ? "تحديد اتجاه القبلة" : "Find Qibla Direction",
        hijri: ar ? "التقويم الهجري" : "Hijri Calendar",
        tasbeeh: ar ? "المسبحة الإلكترونية" : "Digital Tasbeeh",
        tasbeehNow: ar ? "سبّح الآن" : "Count Tasbeeh",
        reset: ar ? "إعادة التصفير" : "Reset",
        azkar: ar ? "أذكار الصباح والمساء" : "Morning & Evening Azkar",
        morning: ar ? "أذكار الصباح" : "Morning Azkar",
        evening: ar ? "أذكار المساء" : "Evening Azkar",
        repeated: ar ? "تم التكرار" : "Repeated",
        nextZekr: ar ? "الذكر التالي" : "Next Zekr"
    };

    document.querySelector(".service h3").textContent = text.quran;
    document.getElementById("quranBtn").textContent = text.openQuran;
    document.getElementById("searchQuranBtn").textContent = text.search;
    document.querySelector("#surahSelect option").textContent = text.chooseSurah;
    document.getElementById("favoriteBtn").textContent = text.favorite;
    document.querySelector("#favoritesSection h3").textContent = text.favorites;
    document.getElementById("prevSurahBtn").textContent = text.previous;
    document.getElementById("nextSurahBtn").textContent = text.next;

    document.querySelector("#prayerSection h3").textContent = text.prayer;
    document.getElementById("locationBtn").textContent = text.location;

    document.querySelector("#qiblaSection h3").textContent = text.qibla;
    document.getElementById("qiblaBtn").textContent = text.findQibla;

    document.querySelector("#hijriSection h3").textContent = text.hijri;

    document.getElementById("tasbeehBtn").textContent = text.tasbeehNow;
    document.getElementById("resetBtn").textContent = text.reset;

    document.getElementById("morningBtn").textContent = text.morning;
    document.getElementById("eveningBtn").textContent = text.evening;
    document.getElementById("repeatZekrBtn").textContent = text.repeated;
    document.getElementById("nextZekrBtn").textContent = text.nextZekr;
}

document.getElementById("languageBtn").addEventListener("click", translateMore);

translateMore();
function prayerText(arabic, english) {
    return currentLanguage === "ar" ? arabic : english;
}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("/noor-website/service-worker.js")
            .then(function () {
                console.log("NOOR Service Worker activated");
            })
            .catch(function (error) {
                console.log("Service Worker error:", error);
            });
    });
}
const allahNames = [
["الرَّحْمَن", "واسع الرحمة"],
["الرَّحِيم", "كثير الرحمة بعباده"],
["الْمَلِك", "مالك كل شيء"],
["الْقُدُّوس", "المنزه عن كل نقص"],
["السَّلَام", "المنزه عن العيوب"],
["الْمُؤْمِن", "الذي يؤمّن عباده"],
["الْمُهَيْمِن", "الرقيب على كل شيء"],
["الْعَزِيز", "الغالب الذي لا يُغلب"],
["الْجَبَّار", "العظيم الذي يجبر عباده"],
["الْمُتَكَبِّر", "المتعالي عن صفات الخلق"],
["الْخَالِق", "مبدع كل شيء"],
["الْبَارِئ", "منشئ الخلق"],
["الْمُصَوِّر", "الذي أعطى كل مخلوق صورته"],
["الْغَفَّار", "كثير المغفرة"],
["الْقَهَّار", "الغالب على كل شيء"],
["الْوَهَّاب", "كثير العطاء"],
["الرَّزَّاق", "الذي يرزق جميع خلقه"],
["الْفَتَّاح", "الذي يفتح أبواب الخير"],
["الْعَلِيم", "المحيط بكل شيء علمًا"],
["الْقَابِض", "الذي يقبض الرزق بحكمته"],
["الْبَاسِط", "الذي يوسع الرزق"],
["الْخَافِض", "الذي يخفض من يشاء بحكمته"],
["الرَّافِع", "الذي يرفع من يشاء"],
["الْمُعِزّ", "الذي يمنح العزة"],
["الْمُذِلّ", "الذي يذل من يشاء بعدله"],
["السَّمِيع", "الذي يسمع كل شيء"],
["الْبَصِير", "الذي يرى كل شيء"],
["الْحَكَم", "الحاكم بالحق"],
["الْعَدْل", "الذي لا يظلم أحدًا"],
["اللَّطِيف", "الرفيق بعباده"],
["الْخَبِير", "العالم ببواطن الأمور"],
["الْحَلِيم", "الذي لا يعجل بالعقوبة"],
["الْعَظِيم", "صاحب العظمة والكبرياء"],
["الْغَفُور", "كثير المغفرة"],
["الشَّكُور", "الذي يثيب على العمل الصالح"],
["الْعَلِيّ", "المتعالي فوق خلقه"],
["الْكَبِير", "العظيم الذي لا أعظم منه"],
["الْحَفِيظ", "الحافظ لكل شيء"],
["الْمُقِيت", "المتكفل بأرزاق الخلق"],
["الْحَسِيب", "الكافي لعباده"],
["الْجَلِيل", "صاحب الجلال والعظمة"],
["الْكَرِيم", "كثير الخير والعطاء"],
["الرَّقِيب", "المطلع على كل شيء"],
["الْمُجِيب", "الذي يجيب دعاء عباده"],
["الْوَاسِع", "الواسع في علمه ورحمته"],
["الْحَكِيم", "الذي يضع الأمور في مواضعها"],
["الْوَدُود", "المحب لعباده الصالحين"],
["الْمَجِيد", "العظيم كثير المجد"],
["الْبَاعِث", "الذي يبعث الخلق بعد الموت"],
["الشَّهِيد", "المطلع على كل شيء"],
["الْحَقّ", "الثابت الذي لا شك فيه"],
["الْوَكِيل", "الكافي والمتكفل بالأمور"],
["الْقَوِيّ", "صاحب القوة الكاملة"],
["الْمَتِين", "الشديد القوة"],
["الْوَلِيّ", "ناصر المؤمنين"],
["الْحَمِيد", "المستحق للحمد"],
["الْمُحْصِي", "الذي أحاط بكل شيء عددًا"],
["الْمُبْدِئ", "الذي بدأ الخلق"],
["الْمُعِيد", "الذي يعيد الخلق بعد الموت"],
["الْمُحْيِي", "واهب الحياة"],
["الْمُمِيت", "الذي يقدر الموت على خلقه"],
["الْحَيّ", "الدائم الحياة"],
["الْقَيُّوم", "القائم على تدبير كل شيء"],
["الْوَاجِد", "الذي لا يعجزه شيء"],
["الْمَاجِد", "صاحب الشرف والمجد"],
["الْوَاحِد", "المتفرد في ذاته وصفاته"],
["الصَّمَد", "الذي يُقصد في الحاجات"],
["الْقَادِر", "الذي يقدر على كل شيء"],
["الْمُقْتَدِر", "تام القدرة"],
["الْمُقَدِّم", "الذي يقدم من يشاء"],
["الْمُؤَخِّر", "الذي يؤخر من يشاء"],
["الْأَوَّل", "الذي ليس قبله شيء"],
["الْآخِر", "الذي ليس بعده شيء"],
["الظَّاهِر", "العالي فوق كل شيء"],
["الْبَاطِن", "المحيط بكل شيء"],
["الْوَالِي", "المتولي لتدبير الخلق"],
["الْمُتَعَالِي", "المنزه عن صفات النقص"],
["الْبَرّ", "كثير الإحسان"],
["التَّوَّاب", "الذي يقبل توبة عباده"],
["الْمُنْتَقِم", "الذي يعاقب الظالمين بعدله"],
["الْعَفُوّ", "الذي يمحو الذنوب"],
["الرَّؤُوف", "شديد الرحمة"],
["مَالِكُ الْمُلْك", "صاحب الملك كله"],
["ذُو الْجَلَالِ وَالْإِكْرَام", "صاحب العظمة والكرم"],
["الْمُقْسِط", "العادل في حكمه"],
["الْجَامِع", "الذي يجمع الخلق"],
["الْغَنِيّ", "المستغني عن كل شيء"],
["الْمُغْنِي", "الذي يغني من يشاء"],
["الْمَانِع", "الذي يمنع بحكمته"],
["الضَّارّ", "الذي يقدر الضر بحكمته"],
["النَّافِع", "الذي يقدر النفع"],
["النُّور", "الهادي والمنير"],
["الْهَادِي", "الذي يهدي إلى الحق"],
["الْبَدِيع", "خالق الأشياء بلا مثال سابق"],
["الْبَاقِي", "الدائم الذي لا يفنى"],
["الْوَارِث", "الباقي بعد فناء الخلق"],
["الرَّشِيد", "الذي يرشد عباده"],
["الصَّبُور", "الذي لا يعجل بالعقوبة"]
];
console.log("عدد الأسماء:", allahNames.length);
const allahNamesGrid = document.getElementById("allahNamesGrid");

if (allahNamesGrid) {
    allahNames.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "allah-name-card";

        card.innerHTML = `
            <h3>${item[0]}</h3>
            <p>${item[1]}</p>
        `;

        allahNamesGrid.appendChild(card);
    });
}