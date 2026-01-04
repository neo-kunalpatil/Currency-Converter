// const URL="https://dog.ceo/api/breeds/image/random";
// const factpara=document.querySelector("#fact");
// const button=document.querySelector("#btn");

// //to execute api we will use asynchoronius methods to handle delay .

// const getdata=async()=> {
//     console.log("data is printing ...");
//     let response=await fetch(URL)
//     console.log(response);
//     let result= await response.json();
//     console.log("2nd promise is printing ...");
//     console.log(result);
//     factpara.innerText=result.message;
// }
// // button.addEventListener('click',getdata);

// function hello() {
//   fetch(URL).then((response)=> {
//     return response.json();
//   }).then((res)=> {
//     console.log(res);
//     factpara.innerText=res.message;
// })

// }
// button.addEventListener('click',hello);
const BASE= "https://api.frankfurter.app/latest?from=USD&to=INR";   

const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("button");
const from =document.querySelector(".from select");
const to=document.querySelector(".to select");
const message=document.querySelector(".finalmessage");
document.addEventListener('load', ()=> {
    
})
for(let select of dropdowns){
 for(code in countryList) {
    let newoption=document.createElement("option");
    newoption.innerText=code;
    if(select.name=="from"&&code=="USD") {
        newoption.selected="selected";
    } else if(select.name=="to"&&code=="INR") {
           newoption.selected="selected";
    }
    select.append(newoption);
 }
 select.addEventListener('change',(evt)=> {
    updateflag(evt.target);
 });
}

const updateflag=(element)=> {
    let currcode=element.value;
    let countrycode=countryList[currcode];
    if(!countrycode) return;
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
   let img= element.parentElement.querySelector("img");
    img.src=newsrc; 
};



btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  let amount = document.querySelector(".amount input");
  let amtval = Number(amount.value);

  if (!amtval || amtval < 1) {
    amtval = 1;
    amount.value = 1;
  }

  const URL = `${BASE}from=${from.value}&to=${to.value}`;

  const response = await fetch(URL);
  const data = await response.json();

  // 🔥 SAFETY CHECK
  if (!data.rates || !data.rates[to.value]) {
    message.innerText = "Exchange rate not available";
    return;
  }

  let rate = data.rates[to.value];
  let final = amtval * rate;

  message.innerText = `${amtval} ${from.value} = ${final.toFixed(2)} ${to.value}`;
});
