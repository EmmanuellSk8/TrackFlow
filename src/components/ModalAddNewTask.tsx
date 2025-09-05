import { X } from "lucide-react";
import type { NewProjectModalProps } from "../types/NewProjectModalProps";
import { useState } from "react";
import { UseProject } from "../context/ProjectProvider";
import type { TaskProps } from "../types/TaskProps";

export const ModalAddNewTask = ({ closeModal, overlay, newCreateModal }: NewProjectModalProps) => {
    const { addTaskToProject, currentProject } = UseProject();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskProps["priority"]>("low");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !currentProject) return;

        const nextNumberTask = (currentProject.tasks?.length ?? 0) + 1;

        const newTask: TaskProps = {
            id: crypto.randomUUID(),
            description,
            title,
            NumberTask: nextNumberTask,
            priority,
            state: "pending",
        };

        if (currentProject.id) {
            addTaskToProject(currentProject.id, newTask);
        }

        // limpiar y cerrar modal
        setTitle("");
        setDescription("");
        setPriority("low");
        closeModal();
    };

    return (
        <section>
            <dialog
                ref={newCreateModal}
                className="overflow-x-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg justify-center"
            >
                <div className="border-1 border-gray-700 rounded-lg min-w-[500px] max-w-[500px] w-full p-6 bg-white max-[800px]:min-w-96 max-[400px]:min-w-80">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between">
                            <p className="text-2xl font-semibold">Crea una nueva Tarea</p>
                            <X
                                className="cursor-pointer duration-500 ease-in-out hover:rotate-180"
                                onClick={closeModal}
                            />
                        </div>
                        <p>Añade una nueva tarea para tener control total de tus proyectos.</p>
                    </div>

                    <div className="mt-8">
                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-2">
                                <label className="font-semibold">Título de la tarea</label>
                                <input
                                    placeholder="Nombre de la tarea..."
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full border-1 border-gray-400 rounded-md px-2 py-1"
                                />
                            </div>

                            <div className="flex flex-col gap-2 mt-6">
                                <label className="font-semibold">Descripción de la Tarea</label>
                                <textarea
                                    placeholder="Descripción de la tarea..."
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full border-1 border-gray-400 rounded-md px-2 py-1"
                                />
                            </div>

                            <div className="flex flex-col gap-2 mt-6">
                                <label className="font-semibold">Prioridad de la Tarea</label>
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value as TaskProps["priority"])}
                                    className="border-gray-400 rounded-sm border-1 py-2 px-2"
                                >
                                    <option hidden>Seleccione la prioridad</option>
                                    <option value="low">Baja</option>
                                    <option value="medium">Media</option>
                                    <option value="high">Urgente</option>
                                </select>
                            </div>

                            <div className="mt-6 flex justify-end gap-2">
                                <button
                                    type="submit"
                                    className="flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg text-nowrap cursor-pointer duration-300 ease-in-out hover:scale-105"
                                >
                                    Crear tarea
                                </button>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex items-center border-1 border-gray-300 py-2 px-4 gap-2 rounded-lg cursor-pointer duration-300 ease-in-out hover:scale-105"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </dialog>

            <div ref={overlay} id="overlay"></div>
        </section>
    );
};
