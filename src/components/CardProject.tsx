import { Calendar, FolderOpen, SquareCheckBig } from "lucide-react"
import type { ProjectProps } from "../types/ProjectProps"

export const CardProject = ({ quantityCompletedTask, createdAt, description, title, onOnBoardingTasks }: ProjectProps) => {
    return (
        <div onClick={onOnBoardingTasks} className="border-1 w-full max-w-[500px] p-6 rounded-xl border-gray-300 bg-white cursor-pointer duration-200 ease-in-out hover:scale-105">
            <div className="flex justify-between mb-6 items-center">
                <FolderOpen size={32} color="#155DFC" />

                <p className="flex gap-1 items-center">
                    <SquareCheckBig size={22} />
                    <span>{quantityCompletedTask}</span>
                </p>
            </div>
            <div className="">
                <p className="mt-2 text-2xl font-semibold">{title} </p>
                <p className="mt-2 text-lg">{description} </p>
            </div>
            <div className="mt-6 flex gap-2 items-center">
                <Calendar />
                <p>Creado el <span>{new Date(createdAt).toLocaleDateString()}</span></p>
            </div>
        </div>
    )
} 