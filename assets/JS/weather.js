// 1. إعداد البيانات الأساسية
const ApiKeyWeather = "50787b73b049715cf159d0e2d0670282";
const city = "Cairo";
const weatherApiKey = `07655fb5b94c63e2b86256b5c09d637e`;

// // 2. تحديد العناصر من الـ HTML (تأكدي أن الـ IDs مطابقة لملف الـ HTML عندك)
// const tempElement = document.getElementById('temp-degree');
// const descElement = document.getElementById('weather-desc');
// const iconElement = document.getElementById('weather-icon');
// const cityElement = document.getElementById('city');

// // 3. وظيفة لجلب بيانات الطقس
// async function fetchWeather(city) {
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`;

//     try {
//         const response = await fetch(url);

//         // التحقق من استجابة السيرفر
//         if (!response.ok) {
//             throw new Error('فشل في جلب البيانات، قد يكون المفتاح غير مفعل بعد');
//         }

//         const data = await response.json();
//         updateWeatherUI(data);

//     } catch (error) {
//         console.error('Error:', error);
//         if (descElement) descElement.innerText = "Check connection/API Key";
//     }
// }

// // 4. وظيفة لتحديث واجهة المستخدم (UI)
// function updateWeatherUI(data) {
//     // تحديث درجة الحرارة (Math.round عشان نلغي الكسور)
//     if (tempElement) {
//         tempElement.innerText = `${Math.round(data.main.temp)}°C`;
//     }

//     // تحديث وصف الجو
//     if (descElement) {
//         descElement.innerText = data.weather[0].description;
//     }

//     // تحديث اسم المدينة
//     if (cityElement) {
//         cityElement.innerText = data.name;
//     }

//     // تحديث الأيقونة
//     if (iconElement) {
//         const iconCode = data.weather[0].icon;
//         iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
//         iconElement.alt = data.weather[0].description;
//     }
// }

// // 5. تشغيل الكود بمجرد تحميل الصفحة
// // document.addEventListener('DOMContentLoaded', () => {
// //     fetchWeather(defaultCity);
// // });

// // fetch(weatherApiurl)
// //  .then((results) => results.json())
// //  .then((data) => {
// //  document.getElementById("weatherDegree").innerHTML = data.main.temp + `&deg; C`;
// //  document.getElementById("weatherCity").innerHTML = data.name;
// //  document.getElementById("weatherDescription").innerHTML = data.weather[0].description;
// //  let weatherIcon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
// //  document.getElementById("weatherIcon").setAttribute("src", weatherIcon);
// //  })
////////////////////////////////
const weatherData = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKeyWeather}&units=metric`;

async function getWeather() {
  try {
    const response = await fetch(weatherData);

    const data = await response.json();

    document.getElementById("city").textContent = data.name;
    document.getElementById("temp-degree").textContent =
      `${Math.round(data.main.temp)}°C`;
    document.getElementById("weather-desc").textContent =
      data.weather[0].description;


      const rightIcon = document.getElementById("weather-icon-right");

          if (weatherMain === "Clear") {
      left
      rightIcon.className = "fa-solid fa-sun";
    } 
    else if (weatherMain === "Clouds") {
      rightIcon.className = "fa-solid fa-cloud";
    } 
    else if (weatherMain === "Rain") {
      rightIcon.className = "fa-solid fa-cloud-showers-heavy";
    } 
    else if (weatherMain === "Thunderstorm") {
      rightIcon.className = "fa-solid fa-cloud-bolt";
    } 
    else if (weatherMain === "Snow") {
      rightIcon.className = "fa-solid fa-snowflake";
    } 
    else {
      rightIcon.className = "fa-solid fa-cloud";
    }

  } catch (error) {
    console.log("Error:", error);
  }
}

getWeather();
