function post() {
    const submit = document.getElementById("submit");
    submit.addEventListener("click", (e) => {
        e.preventDefault();
        const form = document.getElementById("form");
        const formData = new FormData(form);
        const xhr = new XMLHttpRequest();
        
        // HttpMethod, URL, On async
        xhr.open("POST", "/posts", true);

        // set response data format
        xhr.responseType = "json";

        // send form data to the backend server
        xhr.send(formData);
    });
};

window.addEventListener('load', post);