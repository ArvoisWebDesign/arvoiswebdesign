import { FaLinkedin } from "react-icons/fa"

import { buttonVariants } from "@/components/ui/button"

export default function BtnLinkedin() {
    return (
        <a href="https://www.linkedin.com/in/lucas-arvois/"
            target="_blank"
            title="Linkedin"
            className={buttonVariants({ variant: "default", })}>
            <FaLinkedin />
            Linkedin
        </a>
    )
}