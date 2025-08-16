//Website where I found the api: https://github.com/public-apis/public-apis.git

//here is the api connection from the website (Changed New Delhi to Toronto; Barrie)
const url = 'https://api.weatherstack.com/current?access_key=989bad5fa3265d1ee5907dbffca45ddc&query=Toronto';
const options = {
    method: 'GET'
};
/*
try {
    const response = await fetch(url, options);
    const result = await response.text();
    console.log(result);
    document.getElementById('currentWeather').innerHTML = result;
} catch (error) {
    console.error("Fetch error: " + error);
}
*/
const searchForm = document.querySelector('form');
searchForm.addEventListener('submit', fetchResults);

async function fetchResults(event){

    try {
        const response = await fetch(url, options);
        const result = await response.text();
        console.log(result);
    } catch (error) {
        console.error("Fetch error: " + error);
    }

    /*
    fetch(url, options)
    .then(response => response.json())
    .catch(err => {
        console.log("Fetch error: " + err);
    });*/
};
/*
$(document).ready(function(){
    
});*/