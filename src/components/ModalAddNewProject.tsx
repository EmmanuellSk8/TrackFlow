import { X } from "lucide-react"
import type { NewProjectModalProps } from "../types/NewProjectModalProps"
import { useState } from "react";
import { UseProject } from "../context/ProjectProvider";

export const ModalAddNewProject = ({ closeModal, overlay, newCreateModal }: NewProjectModalProps) => {
    const { addProject } = UseProject();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title) return;
        addProject(title, description);
        setTitle("");
        setDescription("");
    };

    return (
        <section>

            <dialog
                ref={newCreateModal}
                className="overflow-x-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  rounded-lg shadow-lg justify-center">
                <div className="border-1 border-gray-700 rounded-lg min-w-[500px] max-w-[500px] w-full p-6 bg-white max-[540px]:min-w-96 max-[400px]:min-w-80">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between">
                            <p className="text-2xl font-semibold">Crea un nuevo proyecto</p>
                            <X className="cursor-pointer duration-500 ease-in-out hover:rotate-180" onClick={closeModal} />
                        </div>
                        <p>Añade un nuevo proyecto y empieza a organizar tus tareas e ideas.</p>
                    </div>
                    <div className="mt-8">
                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-2">
                                <label className="font-semibold">Título del proyecto</label>
                                <input
                                    placeholder="Nombre del proyecto..."
                                    type="text"
                                    value={title}
                                    maxLength={60}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full border-1 border-gray-400 rounded-md px-2 py-1" />
                            </div>
                            <div className="flex flex-col gap-2 mt-6">
                                <label className="font-semibold">Descripción del proyecto</label>
                                <textarea
                                    placeholder="Descripción del proyecto..."
                                    rows={3}
                                    value={description}
                                    maxLength={150}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full border-1 border-gray-400 rounded-md px-2 py-1" />
                            </div>
                            <div className="mt-6 flex justify-end gap-2">
                                <button
                                    onClick={closeModal}
                                    type="submit" className="flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg text-nowrap cursor-pointer duration-300 ease-in-out hover:scale-105">Crear proyecto</button>
                                <button onClick={closeModal} className="flex items-center border-1 border-gray-300 py-2 px-4 gap-2 rounded-lg cursor-pointer duration-300 ease-in-out hover:scale-105">Cancelar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </dialog>
            <div ref={overlay} id="overlay"></div>
        </section >
    )
}