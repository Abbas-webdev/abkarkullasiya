const allSliders = document.querySelectorAll('input[type="range"]');

function updateSliderColor(el) {
    let percentage = (el.value - el.min) / (el.max - el.min) * 100;
    el.style.backgroundSize = percentage + '% 100%';
}

allSliders.forEach(slider => {
    updateSliderColor(slider);
    slider.addEventListener('input', function () {
        updateSliderColor(this);
    });
});
/*header script basladi */
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.querySelector('.hamburger i');

    menu.classList.toggle('active');

    if (menu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
}
/*header script bitti*/


// kredit cars icinde 3 butonlu basladi 
let btnElektrik = document.getElementById('btnElektrik');
let btnHibrid = document.getElementById('btnHibrid');
let btnDiger = document.getElementById('btnDiger');

let elektrikBox = document.getElementById('elektrikBox');
let hibridBox = document.getElementById('hibridBox');
let digerBox = document.getElementById('digerBox');

btnElektrik.onclick = function () {
    elektrikBox.style.display = "block";
    hibridBox.style.display = "none";
    digerBox.style.display = "none";
}
btnHibrid.onclick = function () {
    elektrikBox.style.display = "none";
    hibridBox.style.display = "block";
    digerBox.style.display = "none";
}
btnDiger.onclick = function () {
    elektrikBox.style.display = "none";
    hibridBox.style.display = "none";
    digerBox.style.display = "block";
}

// Elektrik sliders
let valueElekt = document.getElementById('valueElekt');
let rngElekt = document.getElementById('rngElekt');
let valueElektF = document.getElementById('valueElektF');
let rngElektF = document.getElementById('rngElektF');
let valueElektM = document.getElementById('valueElektM');
let rngElektM = document.getElementById('rngElektM');

rngElekt.oninput = function () {
    valueElekt.textContent = rngElekt.value + " ₼";
    x5 = +rngElekt.value
    hesabla()
}
rngElektF.oninput = function () {
    valueElektF.textContent = rngElektF.value + "%";
    x6 = +rngElektF.value
    hesabla()
}
rngElektM.oninput = function () {
    valueElektM.textContent = rngElektM.value + " ay";
    x7 = +rngElektM.value
    hesabla()
}

// Hibrid sliders
let valueHibrid = document.getElementById('valueHibrid');
let rngHibrid = document.getElementById('rngHibrid');
let valueHibridF = document.getElementById('valueHibridF');
let rngHibridF = document.getElementById('rngHibridF');
let valueHibridM = document.getElementById('valueHibridM');
let rngHibridM = document.getElementById('rngHibridM');

rngHibrid.oninput = function () {
    valueHibrid.textContent = rngHibrid.value + " ₼";
    x10 = +rngHibrid.value;
    hesabla();
}
rngHibridF.oninput = function () {
    valueHibridF.textContent = rngHibridF.value + "%";
    x11 = +rngHibridF.value;
    hesabla();
}
rngHibridM.oninput = function () {
    valueHibridM.textContent = rngHibridM.value + " ay";
    x12 = +rngHibridM.value;
    hesabla();
}


// Digər sliders
let valueDiger = document.getElementById('valueDiger');
let rngDiger = document.getElementById('rngDiger');
let valueDigerF = document.getElementById('valueDigerF');
let rngDigerF = document.getElementById('rngDigerF');
let valueDigerM = document.getElementById('valueDigerM');
let rngDigerM = document.getElementById('rngDigerM');

rngDiger.oninput = function () {
    valueDiger.textContent = rngDiger.value + " ₼";
    x13 = +rngDiger.value;
    hesabla();
}
rngDigerF.oninput = function () {
    valueDigerF.textContent = rngDigerF.value + "%";
    x14 = +rngDigerF.value;
    hesabla();
}
rngDigerM.oninput = function () {
    valueDigerM.textContent = rngDigerM.value + " ay";
    x15 = +rngDigerM.value;
    hesabla();
}


// kredit cars icinde 3 butonlu bitdi

let kreditBtn = document.getElementById('btnKredit');
let depozitBtn = document.getElementById('btnDepozit');
let btncars = document.getElementById('btncars');
let btnpotek = document.getElementById('btnpotek');

let kreditBox = document.getElementById('kreditBox');
let depozitBox = document.getElementById('depozitBox');
let kreditcars = document.getElementById('kreditcars');
let kreditpotek = document.getElementById('kreditpotek');
/*
        kreditBtn.onclick = function () {
            kreditBox.style.display = "block";
            depozitBox.style.display = "none";
            kreditcars.style.display = "none"
            kreditpotek.style.display = "none"
        }
 
        depozitBtn.onclick = function () {
            kreditBox.style.display = "none";
            depozitBox.style.display = "block";
            kreditcars.style.display = "none"
            kreditpotek.style.display = "none"
        }
        btncars.onclick = function () {
            kreditBox.style.display = "none";
            depozitBox.style.display = "none";
            kreditcars.style.display = "block"
            kreditpotek.style.display = "none"
        }
 
        btnpotek.onclick = function () {
            kreditBox.style.display = "none"
            depozitBox.style.display = "none"
            kreditcars.style.display = "none"
            kreditpotek.style.display = "block"
        }
*/
/* kalstext basladi */
let ipotekaResBox = document.getElementById('ipotekaRes');
kreditBtn.onclick = function () {
    kreditBox.style.display = "block";
    depozitBox.style.display = "none";
    kreditcars.style.display = "none";
    kreditpotek.style.display = "none";

    resetActiveButtons();
    kreditBtn.classList.add("active");
    kre.style.display = "block";
    depo.style.display = "none";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "none"

    hesabla();
}

// 2. DEPOZİT TABI
depozitBtn.onclick = function () {
    kreditBox.style.display = "none";
    depozitBox.style.display = "block";
    kreditcars.style.display = "none";
    kreditpotek.style.display = "none";
    resetActiveButtons();
    depozitBtn.classList.add("active");
    kre.style.display = "none";
    depo.style.display = "block";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "none"

    hesabla();
}

// 3. AVTOMOBİL TABI
btncars.onclick = function () {
    kreditBox.style.display = "none";
    depozitBox.style.display = "none";
    kreditcars.style.display = "block";
    kreditpotek.style.display = "none";
    resetActiveButtons();
    btncars.classList.add("active");
    kre.style.display = "none";
    depo.style.display = "none";
    autokre.style.display = "block";
    ipotekaResBox.style.display = "none"


    hesabla();
}

// 4. İPOTEKA TABI
btnpotek.onclick = function () {
    kreditBox.style.display = "none";
    depozitBox.style.display = "none";
    kreditcars.style.display = "none";
    kreditpotek.style.display = "block";

    resetActiveButtons();
    btnpotek.classList.add("active");

    kre.style.display = "none";
    depo.style.display = "none";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "block"

    hesabla();
}

function resetActiveButtons() {
    kreditBtn.classList.remove("active");
    depozitBtn.classList.remove("active");
    btncars.classList.remove("active");
    btnpotek.classList.remove("active");
}
/* kalstext bitti*/

let kre = document.getElementById('kre');
let depo = document.getElementById('depo');
let autokre = document.getElementById('autokre');

let value = document.getElementById('value');
let rng = document.getElementById('rng');
let value1 = document.getElementById('value1');
let rng1 = document.getElementById('rng1');
let value2 = document.getElementById('value2');
let rng2 = document.getElementById('rng2');
let value3 = document.getElementById('value3');
let rng3 = document.getElementById('rng3');
let value4 = document.getElementById('value4');
let rng4 = document.getElementById('rng4');
// let value5 = document.getElementById('value5');
// let rng5 = document.getElementById('rng5');
// let value6 = document.getElementById('value6');
// let rng6 = document.getElementById('rng6');
// let value7 = document.getElementById('value7');
// let rng7 = document.getElementById('rng7');
let value8 = document.getElementById('value8');
let rng8 = document.getElementById('rng8');
let value9 = document.getElementById('value9');
let rng9 = document.getElementById('rng9');
let value10 = document.getElementById('value10');
let rng10 = document.getElementById('rng10');

let x = 1000, x1 = 3, x2 = 10.9, x3 = 300, x4 = 3,
    x5 = 300, x6 = 10, x7 = 3,  // Elektrik
    x8 = 300, x9 = 3,           // Ipoteka
    x10 = 300, x11 = 10, x12 = 3, // Hibrid 
    x13 = 300, x14 = 10, x15 = 3, x16 = 8;

function hesabla() {
    if (x > 0) {
        let g = ((x * x2) / 100 + x) / x1;
        if (document.getElementById('kreResult')) {
            document.getElementById('kreResult').innerHTML = `
                <div style="text-align: center;">
                    <span style="font-size: 16px; opacity: 0.8; letter-spacing: 1px; text-transform: uppercase;">Aylıq ödəniş</span>
                    <h1 style="font-size: 48px; margin: 5px 0 20px 0; font-weight: 700;">${g.toFixed(2)} ₼</h1>
                </div>`;
        }

        let a = ((x3 * 8) / 100) / x4;
        let b = (a * 25) / 100;

        depo.innerHTML = `
            <div class="result-row">
                <span>Ümumi qazanc:</span>
                <strong>${a.toFixed(2)} ₼</strong>
            </div>
            <div class="result-row" style="border:none">
                <span>Hər ay ödənilən:</span>
                <strong>${b.toFixed(2)} ₼</strong>
            </div>
             `;


        let secilenMebleg = 0;
        let secilenFaiz = 0;
        let secilenMuddet = 1;

        if (elektrikBox.style.display === "block") {
            secilenMebleg = x5; secilenFaiz = x6; secilenMuddet = x7;
        }
        else if (hibridBox.style.display === "block") {
            secilenMebleg = x10; secilenFaiz = x11; secilenMuddet = x12;
        }
        else if (digerBox.style.display === "block") {
            secilenMebleg = x13; secilenFaiz = x14; secilenMuddet = x15;
        } else {
            secilenMebleg = x5; secilenFaiz = x6; secilenMuddet = x7;
        }

        let f = secilenMebleg - ((secilenMebleg * secilenFaiz) / 100);
        let o = f / secilenMuddet;

        autokre.innerHTML = `
            <div class="result-row">
                <span>Kredit məbləği:</span>
                <strong>${f.toFixed(2)} ₼</strong>
            </div>
            <div class="result-row">
                <span>Faiz dərəcəsi:</span>
                <strong>${secilenFaiz}%</strong>
            </div>
            <div class="result-row" style="border:none; margin-top:10px;">
                <span>Aylıq ödəniş:</span>
                <strong style="font-size:22px; color:#fff;">${o.toFixed(2)} ₼</strong>
            </div> 
            `;


        let meblegPot = x8;
        let illikFaizPot = x16;
        let muddetAyPot = x9;

        // Faiz düsturu (Annuity)
        let r = illikFaizPot / 1200;
        let ayliqOdenisPot;

        if (illikFaizPot == 0) {
            ayliqOdenisPot = meblegPot / muddetAyPot;
        } else {
            ayliqOdenisPot = (meblegPot * r * Math.pow(1 + r, muddetAyPot)) / (Math.pow(1 + r, muddetAyPot) - 1);
        }

        let ipotekaDiv = document.getElementById('ipotekaResult');

        if (ipotekaDiv) {
            ipotekaDiv.innerHTML = `
                <div class="result-row">
                    <span>Məbləğ:</span>
                    <strong>${meblegPot} ₼</strong>
                </div>
                <div class="result-row">
                    <span>İllik faiz:</span>
                    <strong>${illikFaizPot}%</strong>
                </div>
                
                <div style="text-align: center; margin-top: 15px;">
                    <span style="font-size: 16px; opacity: 0.8; letter-spacing: 1px; text-transform: uppercase;">Aylıq ödəniş</span>
                    <h1 style="font-size: 42px; margin: 5px 0 0 0; font-weight: 700;">${ayliqOdenisPot.toFixed(2)} ₼</h1>
                </div>
            `;
        }
    }
}

rng.oninput = function () {
    value.textContent = rng.value + " ₼";
    x = +rng.value;
    hesabla()
}


rng1.oninput = function () {
    value1.textContent = rng1.value + " ay";
    x1 = +rng1.value;
    hesabla()

}

rng2.oninput = function () {
    value2.textContent = Number(rng2.value).toFixed(1) + "%";
    x2 = +rng2.value
    hesabla()
}


rng3.oninput = function () {
    value3.textContent = rng3.value + " ₼"
    x3 = +rng3.value
    hesabla()
}

rng4.oninput = function () {
    value4.textContent = rng4.value + "ay"
    x4 = +rng4.value
    hesabla()
}

// rng5.oninput = function () {
//     value5.textContent = rng5.value + " ₼"
//     x5 = +rng5.value
//     hesabla()
// }

// rng6.oninput = function () {
//     value6.textContent = Number(rng6.value).toFixed(1) + "%"
//     x6 = +rng6.value
//     hesabla()
// }

// rng7.oninput = function () {
//     value7.textContent = rng7.value + "ay"
//     x7 = +rng7.value
//     hesabla()
// }

rng8.oninput = function () {
    value8.textContent = rng8.value + " ₼"
    x8 = +rng8.value
    hesabla()
}

rng9.oninput = function () {
    value9.textContent = rng9.value + "ay"
    x9 = +rng9.value
    hesabla()
}
rng10.oninput = function () {
    value10.textContent = rng10.value + "%";
    x16 = +rng10.value;
    hesabla();
}

/**/

hesabla()