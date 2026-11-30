import { bindBooking } from "./booking"
import { bindCarousel } from "./carousel"
import { renderHomePage } from "./render/home"

const app = document.querySelector("#app")
if (!app) throw new Error("Missing #app")
app.innerHTML = renderHomePage()
bindBooking()
const carousel = document.querySelector<HTMLElement>("[data-carousel]")
if (carousel) bindCarousel(carousel)
