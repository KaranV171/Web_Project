

async function getGoldPrice() {
    const carat = document.querySelector("#carat").value;
    const currency = document.querySelector("#currency").value;

    const response = await fetch(`https://api.gold-api.com/price/XAU/${currency}`);
    console.log("Status:", response.status);
    const data = await response.json();
    console.log(data);
    

    let pricePerGram = data.price / 31.1035;

    if(carat=="22"){
        pricePerGram = pricePerGram * (22 / 24);
    }else if(carat=="18"){
        pricePerGram = pricePerGram * (18 / 24);
    }


    document.querySelector("#gram10").innerText = `${(pricePerGram*10).toFixed(2)}`;
    document.querySelector("#gram20").innerText = `${(pricePerGram*20).toFixed(2)}`;
    document.querySelector("#gram100").innerText = `${(pricePerGram*100).toFixed(2)}`;
    document.querySelector("#gram500").innerText = `${(pricePerGram*500).toFixed(2)}`;



}

window.addEventListener("load",()=>{
    getGoldPrice();
});
document.querySelector(".carat").addEventListener("change",getGoldPrice);
document.querySelector(".currency").addEventListener("change",getGoldPrice);