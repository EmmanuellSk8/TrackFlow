import { Plus } from "lucide-react"
import { CardProject } from "./CardProject"
import { useEffect, useRef } from "react"
import { ModalAddNewProject } from "./ModalAddNewProject"

export const ContainerProjects = () => {
    const newProjectModal = useRef<HTMLDialogElement>(null)
    const overlay = useRef<HTMLDivElement>(null)

    const openModal = () => {
        if (newProjectModal.current) {
            newProjectModal.current.showModal();
        }
        if (overlay.current) {
            overlay.current.classList.add("active")
        }
    };

    const closeModal = () => {
        if (newProjectModal.current) {
            newProjectModal.current.close();
        }
        if (overlay.current) {
            overlay.current.classList.remove("active")
        }
    };

    const handleDialogClose = () => {
        if (!newProjectModal.current?.open) {
            if (overlay.current) {
                overlay.current.classList.remove("active");
            }
        }
    };

    useEffect(() => {
        const modalCurrent = newProjectModal.current;
        const overlayCurrent = overlay.current;

        if (modalCurrent && overlayCurrent) {
            modalCurrent.addEventListener("close", handleDialogClose)
            return () => {
                modalCurrent.addEventListener("close", handleDialogClose)
            }
        }
    }, [])


    return (
        <section className="w-full justify-center flex mt-10">
            <div className="flex flex-col gap-10 max-w-[1500px] w-full">
                <div className="flex items-center w-full justify-between">
                    <p className="flex flex-col gap-2">
                        <span className="text-4xl font-semibold">Gestión de proyectos</span>
                        <span>Maneja tus proyectos y organiza tus tareas de manera eficiente</span>
                    </p>
                    <button onClick={openModal} className="btnAddPlus flex-nowrap flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg">
                        <Plus className="IconPlus" size={18} />
                        <span className="text-nowrap">Nuevo proyecto</span>
                    </button>
                </div>

                <div className="flex gap-10">
                    <CardProject />
                    <CardProject />
                </div>
            </div>
            <ModalAddNewProject
                closeModal={closeModal}
                overlay={overlay}
                newProjectModal={newProjectModal}
            />
        </section>
    )
}