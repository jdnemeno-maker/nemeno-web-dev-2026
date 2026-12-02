const dark_preference = window.matchMedia("prefers-color-scheme: dark").matches
let dark_light_swapper_button = document.getElementById("dark-light-swapper-button")

function set_dark() {
    document.documentElement.setAttribute("data-theme", "dark")
    localStorage.setItem("theme", "dark")
}

function set_light() {
    document.documentElement.removeAttribute("data-theme")
    localStorage.setItem("theme", "light")
}

if (localStorage.getItem("theme") === "dark") {
    set_dark()
}
else if (localStorage.getItem("theme") === null && dark_preference) {
    set_dark()
}

dark_light_swapper_button.addEventListener("click", () => {
    if (document.documentElement.getAttribute("data-theme") === "dark") {
        set_light()
    }
    else {
        set_dark()
    }
})

const form = document.getElementById('contact-form');
const statusText = document.getElementById('contact-form-status');

form.addEventListener("submit", async (event) => {
    statusText.classList.remove("error")
    statusText.classList.remove("success")
    event.preventDefault();
    const data = new FormData(event.target);

    try {
        statusText.textContent = "Submitting...";
        const response = await fetch(event.target.action, {
            method: form.method,
            body: data,
            headers: {
                "Accept": "application/json"
            }
        });
        
        if (response.ok) {
            statusText.textContent = "Message successful!";
            statusText.classList.add("success")
            form.reset();
        } else {
            const errorData = await response.json();
            if (Object.hasOwn(errorData, "errors")) {
                statusText.textContent = errorData.errors.map(err => err.message).join(", ");
            } else {
                statusText.textContent = "There was a problem submitting your form.";
            }

            statusText.classList.add("error")
        }
    } catch (error) {
        statusText.textContent = "Network error. Please check your connection and try again.";
        statusText.classList.add("error")
    }
});