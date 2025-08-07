import { Calendar, FolderOpen, SquareCheckBig } from "lucide-react"

export const CardProject = () => {
    return (
        <div className="border-1 w-full max-w-[500px] p-6 rounded-xl border-gray-300 bg-white cursor-pointer duration-200 ease-in-out hover:scale-105">
            <div className="flex justify-between mb-6">
                <FolderOpen size={32} color="#155DFC" />

                <p className="flex gap-1 items-center">
                    <SquareCheckBig size={22} />
                    <span>2</span>
                </p>
            </div>
            <div className="">
                <p className="mt-2 text-2xl font-semibold">Project name </p>
                <p className="mt-2 text-lg">Lorem ipsum, dolor sit amet consecter adipisic adadad </p>
            </div>
            <div className="mt-6 flex gap-2 items-center">
                <Calendar/>
            <p>Creado el <span>{new Date().toLocaleDateString()}</span></p>
            </div>
        </div>
    )
} 