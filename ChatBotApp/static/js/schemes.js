function showScheme(name){

let title="";
let details="";

if(name=="pmkisan"){

title="PM-KISAN";

details="Provides ₹6000 per year in three equal installments directly to eligible farmer families to support agricultural expenses.";

}

else if(name=="pmfby"){

title="PM Fasal Bima Yojana";

details="Provides crop insurance against drought, floods, heavy rain, cyclones, pests, and diseases. Farmers pay only a small premium.";

}

else if(name=="soil"){

title="Soil Health Card";

details="Provides farmers with soil nutrient information and fertilizer recommendations to improve crop productivity.";

}

else if(name=="kcc"){

title="Kisan Credit Card";

details="Offers low-interest agricultural loans for seeds, fertilizers, irrigation, machinery, and other farming needs.";

}

else{

title="e-NAM";

details="National Agriculture Market allows farmers to sell crops online to buyers across India for better prices.";

}

document.getElementById("schemeHeading").innerHTML=title;

document.getElementById("schemeDescription").innerHTML=details;

document.getElementById("schemeModal").style.display="block";

}

function closeModal(){

document.getElementById("schemeModal").style.display="none";

}