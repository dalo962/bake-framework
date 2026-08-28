$(document).ready(function(){
    $.ajax({
        url: BACKEND_URL+'/api/v1/system/application/me',
        method: 'GET',
        contentType: 'application/json',
        xhrFields: {
            withCredentials: true
        },
        success: function(res) {
            const $grid = $(".grid");
            res.list.forEach(n => {
                let disable = "";
                if(n.state == 'N') disable = "disabled";

                const $card = $(`<div class='card ${disable}' onclick='window.open("${n.url}", "_blank");'
                                    data-bs-toggle='tooltip' data-bs-placement='bottom'
                                    data-bs-custom-class='custom-tooltip' data-bs-title='${n.tooltip}'>
                                 </div>`);
                const $cardIcon = $(`<div class='card-icon' style='background: ${n.color}'><i data-feather='${n.icon}' style='stroke: ${generate200(n.color)};'></i></div>`)
                const $cardTitle = $(`<div class='card-title'>${n.display}</div>`);
                const $cardDesc = $(`<div class='card-desc'>${n.description}</div>`);

                $card.append($cardIcon);
                $card.append($cardTitle);
                $card.append($cardDesc);

                $grid.append($card);
            });
            if (window.feather) {
                feather.replace();
              } else {
                console.error("Feather icons failed to load");
            }
            const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
            const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
        },
        error: function(xhr, status, error) {
            console.error('에러:', error);
        }
    });

});

function openConfigManager() {
    window.open(FRONT_URL, '_blank');
}

function logout() {
    location.href = BACKEND_URL+'/logout';
}

function bgToStroke(bg) {
    const color = new Option().style;
    color.color = bg;

    const rgb = getComputedStyle(color).color;
    const [r,g,b] = rgb.match(/\d+/g).map(Number);

    // 간단한 명도 계산
    const brightness = (r*299 + g*587 + b*114) / 1000;

    return brightness > 180 ? "#1f2937" : "#f9fafb";
}

async function getUsers() {
  const params = new URLSearchParams({
    page: 1,
    size: 10
  });

  const res = await fetch('/api/users?' + params.toString(), {
    method: 'GET',

    headers: {
      'Content-Type': 'application/json'
    },

    credentials: 'include'   // ⭐ withCredentials 대응
  });

  if (!res.ok) {
    throw new Error('서버 오류: ' + res.status);
  }

  const data = await res.json();
  console.log(data);
}
// HEX → HSL
function hexToHsl(hex) {
    hex = hex.replace("#","");

    let r = parseInt(hex.substring(0,2),16)/255;
    let g = parseInt(hex.substring(2,4),16)/255;
    let b = parseInt(hex.substring(4,6),16)/255;

    let max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max + min) / 2;

    if(max === min) {
        h = s = 0;
    } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch(max){
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }

        h /= 6;
    }

    return [h*360, s*100, l*100];
}

// HSL → HEX
function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;

    const k = n => (n + h/30) % 12;
    const a = s * Math.min(l, 1 - l);

    const f = n =>
        l - a * Math.max(-1, Math.min(k(n)-3, Math.min(9-k(n),1)));

    return "#" + [f(0), f(8), f(4)]
        .map(x => Math.round(x*255).toString(16).padStart(2,'0'))
        .join('');
}

// 밝기 기반 텍스트/아이콘 색 자동
function getContrastColor(hex) {
    const r = parseInt(hex.substr(1,2),16);
    const g = parseInt(hex.substr(3,2),16);
    const b = parseInt(hex.substr(5,2),16);

    const brightness = (r*299 + g*587 + b*114) / 1000;

    return brightness > 180 ? "#111827" : "#f9fafb";
}

// Tailwind 느낌 Lightness 분포
const scale = {
    50: 95,
    100: 90,
    200: 80,
    300: 70,
    400: 60,
    500: 50,
    600: 40,
    700: 30,
    800: 20,
    900: 10
};

function generate() {
    const base = document.getElementById("colorPicker").value;
    const [h, s, l] = hexToHsl(base);

    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    for (let key in scale) {
        const newColor = hslToHex(h, s, scale[key]);
        const textColor = getContrastColor(newColor);

        const div = document.createElement("div");
        div.className = "card";
        div.style.background = newColor;
        div.style.color = textColor;

        div.innerHTML = `
            <div>${key}</div>
            <div class="label">${newColor}</div>
        `;

        div.onclick = () => {
            navigator.clipboard.writeText(newColor);
            alert("복사됨: " + newColor);
        };

        grid.appendChild(div);
    }
}

function generate200(base) {
    const [h, s, l] = hexToHsl(base);
    return hslToHex(h, s, 40);
}