///הקצעת מערך עבור הכרטיסים
const imagesArr = [
  {},
  { id: 1, src: "../images/1.png" },
  { id: 2, src: "../images/2.png" },
  { id: 3, src: "../images/3.png" },
  { id: 4, src: "../images/4.png" },
  { id: 5, src: "../images/5.png" },
  { id: 6, src: "../images/6.png" },
  { id: 7, src: "../images/7.png" },
  { id: 8, src: "../images/8.png" },
  { id: 9, src: "../images/1.png" },
  { id: 10, src: "../images/2.png" },
  { id: 11, src: "../images/3.png" },
  { id: 12, src: "../images/4.png" },
  { id: 13, src: "../images/5.png" },
  { id: 14, src: "../images/6.png" },
  { id: 15, src: "../images/7.png" },
  { id: 16, src: "../images/8.png" },
  { id: 17, src: "../images/פאות.jpg" },
  { id: 18, src: "../images/פאות.jpg" },
]
//הקצעת מערך עבור כל פעם שהמשתמש נכנס לתוכנית זה יתערבב לו ,וכל תמונה תיהיה פעמים בדיוק
const flags = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let mone = 0//הקצעת מונה עבור מס הכרטיסים הגלויים
let sofi = 0;
let mispar_nisyonot1=18
const otef = document.querySelector("#otef")//תפיסת ה"דיב" העוטף את כל הכרטיסים 
let count = 0//הקצעת משתנה שיגריל 16 מספרים עבור כל כרטיס וכך 
let firstCard
while (count < 18) {
  let rand = Math.floor(Math.random() * 18) + 1
  if (flags[rand - 1] != 0) {
    continue
  }
  count++
  flags[rand - 1] = 1
  let newdiv = document.createElement("div")//יצירת "דיב" חדש עבור כל מספר שהוגרל
  newdiv.id = rand//הגדרת "איי דיי" לכל "דיב" לפי המספר שהוגרל
  newdiv.style.backgroundColor = "pink"//הגדרות עיצוב לכל כרטיס
  // newdiv.style.backgroundImage='url("./images/coin.gif")'//הגדרות עיצוב לכל כרטיס
  newdiv.style.height = "14vw"
  newdiv.style.width = "14vw"
  newdiv.style.margin = "10px"
  newdiv.style.backgroundSize = "cover"
  const mispar_nisyonot=document.querySelector("#mispar_nisyonot")
  mispar_nisyonot.textContent=`${mispar_nisyonot1}   :מספר נסיונות שנותרו`

  otef.appendChild(newdiv)//הוספת הכרטיס שנוצר ל"דיב " העוטף את כולם"

  //מה יקרה כשנתחיל לשחק?- בלחיצה על כרטיס

  newdiv.addEventListener("click", () => {
    // אם המונה 0-ז"א שלא נפתח שום כרטיס עדיין

    if (mone == 0) {
      //נסמן שנפתח כרטיס-קידום "מונה"
      mone++
      // נפתח הכרטיס
      newdiv.style.backgroundImage = `url(${imagesArr[newdiv.id].src})`
      //שמירת הכרטיס הראשון שנפתח
      firstCard = newdiv

    }
    if(mispar_nisyonot1==0){
      alert("נגמר לך מספר הניסיונות")
    window.location.href = "../html/games.html"
  }
    else if (mone == 1) {//אם יש כבר כרטיס פתוח  
      newdiv.style.backgroundImage = `url(${imagesArr[newdiv.id].src})`//פותחים את השני שלחצו עליו
      if (firstCard.id != newdiv.id) {
        mone++//מקדמים את המונה
      }

      if (imagesArr[firstCard.id].src == imagesArr[newdiv.id].src && firstCard.id != newdiv.id)//אם התמונות זהות
      { audio = new Audio();
        audio.src = '../sounds/glocken.mp3'
        audio.play();
        setTimeout(() => {///אחרי דקה התמונה תעלם
          newdiv.style.visibility = "hidden"
          firstCard.style.visibility = "hidden"
          sofi++;
          if (sofi === 9) {
           
          console.log("***********");
          audio = new Audio();
          audio.src = '../sounds/applause.mp3'
          audio.play();
       
        setTimeout(() => {
         alert("win!!!!")
          window.location.href = "../html/games.html"
        }, 200)}
          mispar_nisyonot1++
          mispar_nisyonot.textContent=`  ${mispar_nisyonot1} :מספר נסיונות שנותרו`
      
        }, 200)
        console.log("***********");
       
        mone = 0
        
      }
      else if (firstCard.id != newdiv.id) {//אם התמונות לא זהות
        audio = new Audio();
        audio.src = '../sounds/fall.mp3'
        audio.play();
        setTimeout(() => {///אחרי דקה התמונה תחזור ותתהפך
          newdiv.style.backgroundImage = "none"
          firstCard.style.backgroundImage = "none"

          mispar_nisyonot1--
          mispar_nisyonot.textContent=`${mispar_nisyonot1}  :מספר נסיונות שנותרו`
          // alert("?trfdrcfr")
        }, 200)
        mone = 0
      }

    }

    else {//אם כבר נפתחו שתים ויותר

      //  newdiv.style.backgroundColor = "red"
      return//תמשיך...

    }
    //  mone=0
  })
 

}
