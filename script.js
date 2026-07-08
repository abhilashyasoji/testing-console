let consoleFormEl = document.getElementById("consoleForm");
let requestUrlEl = document.getElementById("requestUrl");
let requestUrlErrMsgEl = document.getElementById("requestUrlErrMsg");
let requestMethodEl = document.getElementById("requestMethod");
let requestBodyEl = document.getElementById("requestBody");
let sendRequestBtnEl = document.getElementById("sendRequestBtn");
let responseStatusEl = document.getElementById("responseStatus");
let responseBodyEl = document.getElementById("responseBody");

let formData = {
    requestUrl: "https://gorest.co.in/public-api/users",
    requestMethod: "POST",
    requestBody: ""
};

requestUrlEl.addEventListener("change", function(event) {
    formData.requestUrl = event.target.value;
})

requestMethodEl.addEventListener("change", function(event) {
    formData.requestMethod = event.target.value;
})

requestBodyEl.addEventListener("change", function(event) {
    formData.requestBody = event.target.value;
})



function validateRequesturl(formData) {
    let {
        requestUrl
    } = formData;
    if (requestUrl === "") {
        requestUrlErrMsgEl.textContent = "Required*";
    } else {
        requestUrlErrMsgEl.textContent = "";
    }
}

function sendHttpRequest(formData) {
    let {
        requestUrl,
        requestMethod,
        requestBody
    } = formData;
    let options = {
        method: requestMethod,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer d0a8571f1e5c195072e92b094b695bec6789e26fe544b5f93ae585a1ba33fd8a"
        },
        //body: JSON.stringify(requestBody)
        body: JSON.stringify(JSON.parse(requestBody))
    };
    fetch(requestUrl, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            let responseStatus = jsonData.code;
            let responseBody = JSON.stringify(jsonData);
            responseStatusEl.value = responseStatus;
            responseBodyEl.value = responseBody;
        })

}

consoleFormEl.addEventListener("submit", function(event) {
    event.preventDefault();
    validateRequesturl(formData);
    sendHttpRequest(formData);
})


/*{ "id": 60, "name": "Anil Kumar", "email": "anilkumar@ccbp.tech", "gender": "Male", "status": "Inactive"} */