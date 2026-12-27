import Image from "next/image"
import { productions } from "./(data)/productions"
import { FaGithub } from "react-icons/fa"
import { RiExternalLinkLine } from "react-icons/ri";
import { TbWorldWww } from "react-icons/tb"
import BtnGithub from "../(components)/btnGithub"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Productions() {
    return (
        <div className="flex flex-col gap-8 w-full">
            <div className="flex flex-row gap-8">
                <h1 className="font-black italic text-3xl">Réalisations</h1>

                <BtnGithub />
            </div>
            
            {/*cards container*/}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {productions.map((production) => {
                    {/*card*/}
                    return (
                        <div key={production.key} className="">
                            <Card className="bg-aw-dark/50 shadow-aw-dark-8">
                                <Image 
                                    src={production.previewImg.src} 
                                    alt={production.previewImg.alt}
                                    width={426}
                                    height={240}
                                    className="relative z-20 aspect-video w-full" preload />
                                <CardHeader>
                                    <CardTitle>{production.name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p>{production.description}</p>
                                    <div className="flex flex-row flex-wrap gap-4">
                                        {production.tags.map((tag) => {
                                            return (
                                                <Badge key={tag.key}
                                                    className="dark:text-aw-purple dark:bg-aw-purple/10">
                                                    {tag.name}
                                                </Badge>
                                            )
                                        })}
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <div className="flex flex-row flex-wrap gap-4">
                                        {production.href != "" && 
                                            <a href={production.href} target="_blank"
                                                className={buttonVariants({ variant: "default", })}>
                                                <TbWorldWww />
                                                Site
                                                <RiExternalLinkLine />
                                            </a>
                                        }
                                        {production.github != "" && 
                                            <a href={production.github} target="_blank"
                                                className={buttonVariants({ variant: "default", })}>
                                                <FaGithub />
                                                GitHub
                                                <RiExternalLinkLine />
                                            </a>
                                        }
                                    </div>
                                </CardFooter>
                            </Card>
                        </div>
                        
                    )
                })}
            </div>
        </div>
    )
}