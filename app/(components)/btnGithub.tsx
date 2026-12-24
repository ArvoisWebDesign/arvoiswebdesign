import { FaGithub } from "react-icons/fa"

import { buttonVariants } from "@/components/ui/button"

export default function BtnGithub() {
    return (
        <a href="https://github.com/ArvoisWebDesign"
            target="_blank"
            title="GitHub"
            className={buttonVariants({ variant: "default", })}>
            <FaGithub />
            GitHub
        </a>
    )
}