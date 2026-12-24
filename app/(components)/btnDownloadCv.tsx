import { FiDownload } from "react-icons/fi"

import { buttonVariants } from "@/components/ui/button"

export default function BtnDownloadCv() {
    return (
        <a href="/CV_Lucas_Arvois_developpeur_fullstack.pdf"
            download target="_blank"
            title="Télécharger le CV"
            className={buttonVariants({ variant: "default", })}>
            <FiDownload /> 
            Télécharger le&nbsp;CV
        </a>
    )
}