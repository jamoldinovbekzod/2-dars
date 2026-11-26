//1-bo‘lim: let , const , var va o‘zgaruvchilar (1–5-masalalar)//


//  1. Tug‘ilgan yil (o‘zgarmas qiymat): O‘quvchining tug‘ilgan yilini saqlash uchun o‘zgaruvchi
//  yarating. Bu qiymat keyinchalik o‘zgarmasligi kerak. Qaysi kalit so‘zdan ( let , const yoki var )
//  foydalanish to‘g‘ri? Sababini izohlang.

const tugulganyil = 2005;
console.log(tugulganyil);

// cost bilan elon qilingan ozgaruvchiga keyinchalik boshqa qiymat berib bolmaydi;


// 2. Do‘kondagi mahsulot soni: Do‘konda dastlab 15 ta olma bor edi. Xaridor 4 tasini oldi, keyin
// ombordan yana 10 ta keltirildi. Yakuniy olma sonini o‘zgaruvchida saqlang va qiymatini
// yangilang.

let a = 15;
let b = 4;
let c = 10;
let natija = 15 - 4 + 10;
console.log(natija);

// 3. O‘zgartirishga urinish: const pi = 3.14; deb e’lon qiling va keyingi qatorda pi = 3.15;
// deb qiymatini o‘zgartirib ko‘ring. Konsolda qanday xatolik (error) chiqadi?

const pi = 3.14;
//pi = 3.15;

console.log(pi);

// natija  TypeError chiqadi

// 4. Eski usul ( var ) va qayta e’lon qilish: var shahar = "Farg‘ona"; deb yozing va pastroqda 
// yana var shahar = "Toshkent"; deb yozib ko‘ring. Bu holat let bilan qanday farq qiladi?

var shahar = 'Fargona';
var shahar = 'Toshkent';
console.log(shahar);

// bunda natija Toshkent boladi;

// let da esa SyntaxError chiqadi

// 5. Profil ma’lumotlari: Foydalanuvchining ismi ( "Aziza" ), yoshi ( 17 ) va o‘qishga kirgankirmagani ( true ) uchun mos o‘zgaruvchilar yarating. Qaysi biri o‘zgarishi mumkin, qaysisi
// o‘zgarmas bo‘lishi kerak?

const ism = 'Aziz';
let age = 17;
let oqishgaKirgan = true;
console.log(ism);
console.log(age);
console.log(oqishgaKirgan);

// chunki ism ozgarmas bolishi kerak yosh esa osishi mumkin va oqishga kirish ham false bolishi mumkin;




// 2-bo‘lim: Data Types — Ma’lumot turlari (6–10-masalalar)






// 6. Sonmi yoki matnmi? Quyidagi qiymatlarning ma’lumot turini aniqlang ( typeof orqali tekshiring):

console.log(typeof "2026");
console.log(typeof 2026);
console.log(typeof true);
console.log(typeof "true");

// string , number , boolean , string ;

// 7. Bo‘sh quti ( null vs undefined ): Bir o‘zgaruvchiga hech qanday qiymat bermay e’lon qiling
// ( let natija; ), ikkinchisiga esa let javob = null; deb yozing. Ikkalasining ma’lumot turi va
// ma’nosidagi farqni tushuntiring.

let ntija;
let javob = null;
console.log(typeof ntija);
console.log(typeof javob);

// 8. Telefon raqami va narx: Telefon raqamini ( "+998901234567" ) va daftar narxini ( 12000 )
// alohida o‘zgaruvchilarga saqlang. Nima uchun telefon raqamini matn ( string ) ko‘rinishida
// saqlash qulayroq?

let telefon = "+998901234567";
let narx = 12000;
console.log(typeof telefon);
console.log(typeof narx);

// string  va number ciqadi;

// 9. Mantiqiy holat ( boolean ): Chiroq yoniq yoki o‘chiqligini bildiruvchi chiroqYoniq
// o‘zgaruvchisini yarating. Uning qiymatini avval false , keyin true qilib o‘zgartiring.

let chiroqYoniq = false;
chiroqYoniq = true;
console.log(chiroqYoniq);

// natija true boladi;

// 10. Yashirin son ( "5" + 3 ): Konsolga "5" + 3 va 5 + 3 natijalarini chiqaring. Nima uchun biri
// "53" bo‘ladi-yu, ikkinchisi 8 chiqadi?

Yashirinson = ("53" + 3);
Yashirinson2 = (5 + 3);
console.log(Yashirinson);
console.log(Yashirinson2);

// 53 ciqishini sababi js "5" ni string matn qilib oqidi va 3 bilan yonma yon yozib qoyadi;
// nargi holatrda esa ikkalasi ham raqam boladi uchun amalni bajarib qoshib 8 ni korsatadi;




// 3-bo‘lim: Arifmetik operatorlar ( + , - , * , / , % , ** ) (11–20-masalalar)




// 11. Bozorlik hisobi: Siz 25 000 so‘mga non, 18 000 so‘mga sut va 12 000 so‘mga qatiq
// oldingiz. Jami qancha pul sarflaganingizni + operatori yordamida hisoblang.
let non = 25000;
let sut = 18000;
let qatiq = 12000;
let jami = 25000 + 18000 + 12000;
console.log(jami);

// 12. Qaytim olish: Sizda 100 000 so‘m bor. 64 000 so‘mlik mahsulot xarid qildingiz. Sizga qancha
// qaytim qolishini - operatori bilan toping.

let puli = 100000;
let narxi = 64000;
let qaytim = 100000 - 64000;
console.log(qaytim);

// 13. Daftarning umumiy narxi: Bitta daftar 4 500 so‘m turadi. 7 ta daftar olsangiz, qancha
// to‘laysiz? ( * operatoridan foydalaning).

let daftar = 4500;
let nta = 7;
let tolov = daftar * nta;
console.log(tolov);

// 14. Pitsani bo‘lish: 8 bo‘lakli pitsani 4 nafar do‘st teng bo‘lib yemoqchi. Har biriga necha bo‘lakdan
// to‘g‘ri keladi? ( / operatori).

let bolak = 8;
let dost = 4;
let ulush = bolak / dost;
console.log(ulush);

// 15. Juft yoki toq ( % qoldiq): Biror butun son berilgan (masalan, 17 ). Shu sonni 2 ga bo‘lgandagi
// qoldiqni % operatori yordamida toping. Qoldiq 0 bo‘lsa juft, 1 bo‘lsa toq bo‘lishini tushuntiring

let butunson = 17;
let bolinma = 2;
let qoldiq = butunson % bolinma;
console.log(qoldiq);
// Qoldiq 0 bolganda juft son.
// Qoldiq 1 bolganda  musbat toq son.

// 16. Kvadrat maydon: Kvadrat shaklidagi xonaning bir tomoni 6 metr. Xonaning yuzasini ( 6 * 6
// yoki ** daraja operatori yordamida) hisoblang.

let tomon = 6;
let daraja = tomon ** 2;
console.log(daraja);


// 17. Soat va daqiqa: 135 daqiqa necha soat-u necha daqiqa bo‘ladi? Bo‘lish ( / ) va qoldiq ( % )
// operatorlaridan foydalanib toping.

let daqiqa = 135;
let soat = daqiqa / 60;
let qolgandaqiqa = 135 % 60;
console.log(soat, qolgandaqiqa);

// 18. Chegirma hisobi: 200 000 so‘mlik futbolkaga 15% chegirma berildi. Chegirma summasini va
// yakuniy to‘lov summasini arifmetik operatorlar yordamida hisoblang.


let futbolka = 200000;
let foiz = 15;
let chegirma = futbolka * foiz / 100;
let yakuniyTolov = futbolka - chegirma;
console.log(chegirma);
console.log(yakuniyTolov);

// 19. Haftalik yo‘l haqi: Bir kunda avtobusga borish-kelish uchun 4 000 so‘m ketadi. O‘quvchi 5 kun
// o‘qishga borsa, bir haftada jami qancha yo‘l haqi sarflaydi?

let kunliknarx = 4000;
let kun = 5;
let jaminarx = kunliknarx * kun;
console.log(jaminarx);

// 20. Konfet ulashish: 23 ta konfetni 5 ta bolaga teng bo‘lib bering. Har bir bolaga nechta konfet
// tegadi va ortiqcha nechta konfet qoladi?

let konfet = 23;
let bola = 5;
let ulushi = Math.floor(konfet / bola);
let qoldigi = konfet % bola;
console.log(ulushi);
console.log(qoldigi);














