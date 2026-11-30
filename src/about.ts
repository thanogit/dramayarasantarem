import { bindBooking } from "./booking"
import { renderAboutPage } from "./render/about"

const app = document.querySelector("#app")
if (!app) throw new Error("Missing #app")
app.innerHTML = renderAboutPage()
bindBooking()
