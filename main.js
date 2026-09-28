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