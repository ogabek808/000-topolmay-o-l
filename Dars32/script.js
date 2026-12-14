//const test = {
  //  quiz: "Es6 Quiz o'zi nima ",
    //answer: "qatan bilaman"


//}
//console.log(test.answer)
//const {quiz, answer } = test;
//console.log

//console.log("Savol: " + quiz + "| javob: " + answer);
//console.log(` Savol:  ${test.quiz} | Javob: ${test.answer}`);


//const news = {
    //title: "Iphone 18 pro max chiqdi",
  //  answer: "kecha"
//}
//const test = {
    //sarlavha: "yomon",
  //  answer: "shunga",
//}
//const qanday = {
    //sana: "25.11.2026",
  //  answer: "Iphone chiqan kun"
//}

//console.log("Savol: " + news.title + "| javob: " + news.answer );

//const q = {
  //text: "JS nima?",
  //options: ["Til", "Kutubxona", "Brauzer"],
  //answer: 0
//}

//const {text, options, answer} = q;
//console.log(text);
//console.log(options);
//console.log(answer);

//const questions = [
  //{text: "JS nima?", answer: "til"},
  //{text: "HTML nima?", answer: "Buyum til"}
//];
//for(const q of questions) {
  //const{text, answer} = q;
  //console.log(`Savol: ${text} -> Javob: ${answer}`);
//}

const questions = [
  {text: "Dunyodagi eng katta okean?", answer: "Tinch okeani"},
  {text: "Bir yilda nechta kun?", answer: "365 kun"},
  {text: "Quyosh tizimidagi eng issiq sayyora?", answer: "Venera (Zuhro)"},
  {text: "Qaysi hayvon hech qachon uxlamaydi?", answer: "Akula (va delfinlarning ayrim turlari)"},
  {text: "O‘zbekistonning eng baland tog‘ cho‘qqisi", answer: "Hazrati Sulton cho‘qqisi"},
  {text: "Bir kilogramm tosh og‘irmi", answer: "Ikkalasi ham teng"}
]
for(const q of questions) {
  const {text, answer} = q;
  console.log(`Savol: ${text} -> Javob: ${answer}`);
}
