export function bindBooking(root: ParentNode = document): void {
  const dialog = root.querySelector<HTMLDialogElement>("#booking-dialog")
  if (!dialog) return
  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-open-booking]")) {
    button.addEventListener("click", () => dialog.showModal())
  }
  dialog.querySelector<HTMLButtonElement>("[data-close-booking]")?.addEventListener("click", () => {
    dialog.close()
  })
}
