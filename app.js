document.addEventListener("DOMContentLoaded", function () {

    let count = Number(localStorage.getItem("tasbeehCount")) || 0;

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

    zekrTitle.textContent = "الذكر " + (zekrIndex + 1);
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
    zekrProgress.textContent =
        "التكرار: " + repeatCount + " / " + targetCount;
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
const surahNames = [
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

surahNames.forEach(function(name, index) {
    const option = document.createElement("option");
    option.value = index + 1;
    option.textContent = name;
    surahSelect.appendChild(option);
});
const surahTitle = document.getElementById("surahTitle");
const prevSurahBtn = document.getElementById("prevSurahBtn");
const nextSurahBtn = document.getElementById("nextSurahBtn");

async function loadSurah(number) {
    if (number < 1 || number > 114) return;

    surahSelect.value = number;
    quranText.textContent = "جاري تحميل السورة...";

    try {
        const response = await fetch(
            `https://api.alquran.cloud/v1/surah/${number}`
        );

        const data = await response.json();

        if (data.code !== 200) {
            throw new Error("تعذر تحميل السورة");
        }

        surahTitle.textContent = "سورة " + data.data.name;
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
        quranText.textContent = "تعذر تحميل السورة. تحقق من الإنترنت.";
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
        searchResults.textContent = "اكتب اسم السورة أو كلمة من آية.";
        return;
    }

    const matchingSurahs = surahNames
        .map((name, index) => ({ name, number: index + 1 }))
        .filter(surah => surah.name.includes(query));

    matchingSurahs.forEach(surah => {
        const button = document.createElement("button");
        button.textContent = "سورة " + surah.name;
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
        searchResults.textContent = "لم يتم العثور على نتائج.";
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
        favoritesList.textContent = "لا توجد سور مفضلة حتى الآن.";
        return;
    }

    favorites.forEach(function (number) {
        const item = document.createElement("div");

        const openBtn = document.createElement("button");
        openBtn.textContent = "📖 " + surahNames[number - 1];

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
        alert("اختر سورة أولاً");
        return;
    }

    if (favorites.includes(number)) {
        alert("السورة موجودة بالفعل في المفضلة");
        return;
    }

    favorites.push(number);

    localStorage.setItem(
        "quranFavorites",
        JSON.stringify(favorites)
    );

    showFavorites();
    alert("تمت إضافة السورة إلى المفضلة ⭐");
});

showFavorites();
// مواقيت الصلاة حسب موقع الزائر

const locationBtn = document.getElementById("locationBtn");
const locationText = document.getElementById("locationText");
const prayerTimes = document.getElementById("prayerTimes");
const nextPrayer = document.getElementById("nextPrayer");

locationBtn.addEventListener("click", function () {

    locationText.textContent = "جاري تحديد موقعك...";

    if (!navigator.geolocation) {
        locationText.textContent = "المتصفح لا يدعم تحديد الموقع.";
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
                ["Fajr", "الفجر"],
                ["Sunrise", "الشروق"],
                ["Dhuhr", "الظهر"],
                ["Asr", "العصر"],
                ["Maghrib", "المغرب"],
                ["Isha", "العشاء"]
            ];

            prayerTimes.innerHTML = "";

            prayers.forEach(function (prayer) {
                const p = document.createElement("p");
                const time12 = convertTo12Hour(timings[prayer[0]]);
p.textContent = prayer[1] + ": " + time12;
                prayerTimes.appendChild(p);
            });

            locationText.textContent = "تم تحديد موقعك بنجاح ✅";
            try {
    const cityResponse = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=ar`
    );

    const cityData = await cityResponse.json();

    const city = cityData.city || cityData.locality || "موقعك الحالي";

    locationText.textContent = "📍 موقعك الحالي: " + city;

} catch (error) {
    locationText.textContent = "📍 تم تحديد موقعك بنجاح";
}

            const nextPrayers = [
                ["Fajr", "الفجر"],
                ["Dhuhr", "الظهر"],
                ["Asr", "العصر"],
                ["Maghrib", "المغرب"],
                ["Isha", "العشاء"]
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
        nextPrayer.textContent = "⭐ الصلاة القادمة: " + prayer[1];
        nextPrayer.classList.add("next-prayer-active");

        nextPrayerTime = new Date();
        nextPrayerTime.setHours(hours, minutes, 0, 0);

        nextPrayerName = prayer[1];
        found = true;
        break;
    }
}

if (!found) {
    nextPrayer.textContent = "⭐ الصلاة القادمة: الفجر غدًا";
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

        prayerCountdown.textContent = "حان الآن موعد الصلاة";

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
        "⏳ متبقي على صلاة " + nextPrayerName + ": " +
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

updatePrayerCountdown();
window.prayerTimer = setInterval(updatePrayerCountdown, 1000);


        } catch (error) {
            locationText.textContent = "حدث خطأ أثناء تحميل مواقيت الصلاة.";
        }

    }, function () {
        locationText.textContent = "اسمح للمتصفح بالوصول إلى موقعك.";
    });

});
function convertTo12Hour(time) {
    const [hours, minutes] = time.split(" ")[0].split(":").map(Number);

    const period = hours >= 12 ? "م" : "ص";
    const hour12 = hours % 12 || 12;

    return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}
// تحديد اتجاه القبلة

const qiblaBtn = document.getElementById("qiblaBtn");
const qiblaText = document.getElementById("qiblaText");
const qiblaDirection = document.getElementById("qiblaDirection");

qiblaBtn.addEventListener("click", function () {

    qiblaText.textContent = "جاري تحديد اتجاه القبلة...";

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
                "اتجاه القبلة بالنسبة للشمال: " + angle.toFixed(1) + " درجة";
        },

        function () {
            qiblaText.textContent =
                "تعذر تحديد موقعك. اسمح للمتصفح بالوصول للموقع.";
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

        hijriDate.textContent =
            hijri.day + " " +
            hijri.month.ar + " " +
            hijri.year + " هـ";

    } catch (error) {
        hijriDate.textContent = "تعذر تحميل التاريخ الهجري";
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
        alertStatus.textContent = "المتصفح لا يدعم التنبيهات.";
        return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
        prayerAlertsEnabled = true;
        alertStatus.textContent = "تم تفعيل تنبيهات الصلاة ✅";
    } else {
        alertStatus.textContent = "لم يتم السماح بالتنبيهات.";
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

let currentLanguage = localStorage.getItem("noorLanguage") || "ar";

function changeLanguage() {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";
    localStorage.setItem("noorLanguage", currentLanguage);
    applyLanguage();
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
