import { Plus } from "lucide-react";
import { UseProject } from "../context/ProjectProvider";
import { CardProject } from "./CardProject";
import { useEffect, useRef } from "react";
import { ModalAddNewProject } from "./ModalAddNewProject";

export const ProjectList = () => {
    const { projects, selectProject } = UseProject();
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

            <div className="flex flex-col gap-10 max-w-[1600px] w-full">

                <div className="flex items-center w-full justify-between">
                    <p className="flex flex-col gap-2">
                        <span className="text-4xl font-semibold">Gestión de proyectos</span>
                        <span>Maneja tus proyectos y organiza tus tareas de manera eficiente</span>
                    </p>
                    <button
                        onClick={openModal}
                        className="btnAddPlus flex-nowrap flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg">
                        <Plus className="IconPlus" size={18} />
                        <span className="text-nowrap">Nuevo proyecto</span>
                    </button>
                </div>

                {projects.length === 0 && <p className="mt-10 text-lg font-semibold">No hay proyectos aún. Crea uno nuevo.</p>}
                <div className="flex flex-wrap gap-4">
                    {projects.map((p) => (
                        <CardProject
                            onOnBoardingTasks={() => selectProject(p.id ?? null)}
                            key={p.id}
                            createdAt={p.createdAt}
                            description={p.description}
                            title={p.title}
                            quantityCompletedTask={p.quantityCompletedTask}
                        />
                    ))}
                </div>
            </div>
            <ModalAddNewProject
                closeModal={closeModal}
                overlay={overlay}
                newCreateModal={newProjectModal}
            />
        </section>
    );
};
