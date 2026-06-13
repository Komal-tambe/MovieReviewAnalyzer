const review =
document.getElementById("review");

const count =
document.getElementById("count");

review.addEventListener("input",()=>{

count.innerText =
review.value.length;

});

async function analyzeReview(){

const text =
review.value;

if(text.trim()===""){

alert("Enter a review first");

return;
}

const response =
await fetch("/predict",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
review:text
})

});

const data =
await response.json();

const resultText =
document.getElementById("resultText");

const resultCard =
document.getElementById("resultCard");

resultCard.classList.remove(
"positive",
"negative"
);

if(data.result==="Positive"){

resultCard.classList.add(
"positive"
);

resultText.innerHTML =
"😊 Positive Review";

}
else{

resultCard.classList.add(
"negative"
);

resultText.innerHTML =
"😔 Negative Review";

} 

}