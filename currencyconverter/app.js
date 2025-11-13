let country_code = {
    "AED" : "AE",
"AFN": "AF",
"ALL": "AL",
"AMD": "AM",
"ANG": "AW",
"AOA": "AO",
"ARS": "AR",
"AUD": "AU",
"AWG": "AW",
"AZN": "AZ",
"BAM": "BA",
"BBD": "BB",
"BDT": "BD",
"BGN": "BG",
"BHD": "BH",
"BIF": "BI",
"BMD": "BM",
"BND": "BN",
"BOB": "BO",
"BRL": "BR",
"BSD": "BS",
"BTN": "BT",
"BWP": "BW",
"BYN": "BY",
"BZD": "BZ",
"CAD": "CA",
"CDF": "CD",
"CHF": "CH",
"CLP": "CL",
"CNY": "CN",
"COP": "CO",
"CRC": "CR",
"CUP": "CU",
"CVE": "CV",
"CZK": "CZ",
"DJF": "DJ",
"DKK": "DK",
"DOP": "DO",
"DZD": "DZ",
"EGP": "EG",
"ERN": "ER",
"ETB": "ET",
"EUR": "EU",
"FJD": "FJ",
"FKP": "FK",
"GBP": "GB",
"GEL": "GE",
"GHS": "GH",
"GIP": "GI",
"GMD": "GM",
"GNF": "GN",
"GTQ": "GT",
"GYD": "GY",
"HKD": "HK",
"HNL": "HN",
"HRK": "HR",
"HTG": "HT",
"HUF": "HU",
"IDR": "ID",
"ILS": "IL",
"IMP": "IM",
"INR": "IN",
"IQD": "IQ",
"IRR": "IR",
"ISK": "IS",
"JMD": "JM",
"JPY": "JP",
"KES": "KE",
"KGS": "KG",
"KHR": "KH",
"KPW": "KP",
"KRW": "KR",
"KWD": "KW",
"KYD": "KY",
"KZT": "KZ",
"LAK": "LA",
"LBP": "LB",
"LKR": "LK",
"LRD": "LR",
"LSL": "LS",
"LTL": "LT",
"LYD": "LY",
"MAD": "MA",
"MDL": "MD",
"MGA": "MG",
"MKD": "MK",
"MMK": "MM",
"MNT": "MN",
"MOP": "MO",
"MRO": "MR",
"MUR": "MU",
"MVR": "MV",
"MWK": "MW",
"MXN": "MX",
"MYR": "MY",
"MZN": "MZ",
"NAD": "NA",
"NGN": "NG",
"NIO": "NI",
"NOK": "NO",
"NPR": "NP",
"NZD": "NZ",
"OMR": "OM",
"PAB": "PA",
"PEN": "PE",
"PGK": "PG",
"PHP": "PH",
"PKR": "PK",
"PLN": "PL",
"PYG": "PY",
"QAR": "QA",
"RON": "RO",
"RSD": "RS",
"RUB": "RU",
"RWF": "RW",
"SAR": "SA",
"SBD": "SB",
"SCR": "SC",
"SDG": "SD",
"SEK": "SE",
"SGD": "SG",
"SHF": "SH",
"SLL": "SL",
"SOS": "SO",
"SRD": "SR",
"SSP": "SS",
"STN": "ST",
"SVC": "SV",
"SYP": "SY",
"SZL": "SZ",
"THB": "TH",
"TJS": "TJ",
"TMT": "TM",
"TND": "TN",
"TOP": "TO",
"TRY": "TR",
"TTD": "TT",
"TWD": "TW",
"TZS": "TZ",
"UAH": "UA",
"UGX": "UG",
"USD": "US",
"UYU": "UY",
"UZS": "UZ",
"VES": "VE",
"VND": "VN",
"VUV": "VU",
"WST": "WS",
"XAF": "CF",
"XAG": "XAG",
"XAU": "XAU",
"XCD": "XC",
"XDR": "XDR",
"XOF": "BF",
"XPF": "PF",
"YER": "YE",
"ZAR": "ZA",
"ZMW": "ZM",
"ZWL": "ZW"
}

const amountInput = document.getElementById("amount-input");
const dropLists = document.querySelectorAll(".drop-list select")
const fromCurrency = document.querySelector(".select-box1 select")
const toCurrency = document.querySelector(".select-box2 select")
const getButtom = document.querySelector("form button");
const exchangeIcon = document.querySelector(".drop-list .icon")

for(let i = 0; i < dropLists.length; i++){
       for(const currency_code in country_code){

        // Selecting USD as default as FROM country and NG as TO country
        let selected;
        if(i == 0){
            selected = currency_code == "USD" ? "selected" : ""
        }else if(i == 1){
            selected = currency_code == "NGN" ? "selected" : ""
        }
        // Creating Option Tag with pasiing currency code as a text and value
        let optionTag = `<option value = "${currency_code}" ${selected}>${currency_code}</option>`
        // inserting option tag inside select tag
        dropLists[i].insertAdjacentHTML("beforeend", optionTag)
    }

    dropLists[i].addEventListener("change", e =>{
        // calling loadFlag with passing target element as an argument
        loadFlag(e.target);
    })
}

// icon to interchange country

exchangeIcon.addEventListener("click", ()=>{
    let tempCode = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempCode;
    loadFlag(fromCurrency)
    loadFlag(toCurrency)
    getExchange()
})


// Change the image of the flag on

function loadFlag(element) { // Accept element as a parameter
    const code = element.value; // Get the selected country code

    // Check if the code exists in the country_code object
    if (country_code.hasOwnProperty(code)) {
        let imgTag = element.parentElement.querySelector('img'); // Ensure the img tag exists

        if (imgTag) { // Check if imgTag is not null
            imgTag.src = `https://flagsapi.com/${country_code[code]}/flat/64.png`;
        } else {
            console.error("Image tag not found.");
        }
    } else {
        console.error("Country code not found in the object.");
    }
}



getButtom.addEventListener('click', e =>{
    e.preventDefault();
    getExchange()
});
window.addEventListener('load', e =>{
    getExchange()
});

async function getExchange(){
    try{
            const amount = document.querySelector(".amount input")
    let amountVal = amount.value;
    // if user don't put any value or enter 0 as value we'll put 1 as the default value in the input field 
    if(amountVal == "" || amountVal == "0"){
        amount.value = "1"
        amountVal = 1
    }
    // We fetch our Exchange rate using async function
    const exchangeFetch = await fetch(`https://v6.exchangerate-api.com/v6/2de85264e1c16afb632f9050/latest/${fromCurrency.value}`, {
        headers: {
            Accept: "application/json"
        }
    })
    const exchangeData = await exchangeFetch.json();
    if(!exchangeFetch){
        throw new Error(`Error fetching exchange rate. (Error: ${exchangeFetch.status}`)
    }
    // the to exchange rate
    let exchangeRate = exchangeData.conversion_rates[toCurrency.value]
    let totalExchangeRate = (amountVal * exchangeRate.toFixed(2))
    const exchangeRateText = document.querySelector(".exchange-rate")
    exchangeRateText.innerHTML = `${amountVal} ${fromCurrency.value} = ${totalExchangeRate.toFixed(2)} ${toCurrency.value}`
    }
    catch(error){
        exchangeRateText.innerText =  `you are receving an error ${error}`
    }
}