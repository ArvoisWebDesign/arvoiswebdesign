import BtnLinkedin from "./btnLinkedin"
import BtnGithub from "./btnGithub"

import { buttonVariants } from "@/components/ui/button"

export default function Footer() {
    return (
        <footer className="
            text-sm text-center p-4
            bg-aw-dark/50
            shadow-aw-dark-8
            grid grid-cols-2 animate-opacity">
            <div>
                <p className="font-bold">Liens</p>
                <ul>
                    <li className="m-1"><span className="inline-block mx-auto"><BtnLinkedin /></span></li>
                    <li className="m-1"><span className="inline-block mx-auto"><BtnGithub /></span></li>
                </ul>
            </div>
            <div>
                <ul>
                    <li className="font-bold">Tech stack du site</li>
                    <li>NextJS 16.5.3</li>
                    <li>TailwindCSS 4.3.5</li>
                    <li>Typescript</li>
                    <li>
                        <a href="https://github.com/ArvoisWebDesign/arvoiswebdesign"
                            target="_blank"
                            title="GitHub repo"
                            className={buttonVariants({ variant: "default", })}>
                            Code open source 💗
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}