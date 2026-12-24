"use client"

import { Button } from "@/components/ui/button"

const mail : string = "arvoiswebdesign@gmail.com"

function handleShowMail() {
    let domMail = document.getElementById("mail")
    let domButtonMail = document.getElementById("btnMail")
    if(domMail != null && domButtonMail != null) {
        domMail.textContent = mail
        domButtonMail.classList.add("hidden")
    }
}

export default function Mail() {
    return (
        <>
            <Button onClick={handleShowMail} id="btnMail">
                Afficher adresse mail
            </Button>
            <p id="mail"></p>
        </>
    )
}