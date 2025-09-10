import { X } from "lucide-react"
import type { NewProjectModalProps } from "../types/NewProjectModalProps"
import { useState } from "react";
import { UseProject } from "../context/ProjectProvider";

export const ModalAddNewProject = ({ closeModal, overlay, newCreateModal }: NewProjectModalProps) => {
    const { addProject } = UseProject();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [touched, setTouched] = useState({ title: false, description: false });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const titleLength = title.trim().length;
    const descLength = description.trim().length;

    const titleIsValid = titleLength >= 3;
    const descIsValid = descLength >= 10;

    const formIsValid = titleIsValid && descIsValid;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formIsValid) return;

        setIsLoading(true);
        setError(null);

        try {
            console.log('Enviando petición a:', "http://localhost:4000/projects");
            console.log('Datos:', { title: title.trim(), description: description.trim() });
            
            const res = await fetch("http://localhost:4000/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ 
                    title: title.trim(), 
                    description: description.trim() 
                }),
            });

            console.log('Response status:', res.status);
            console.log('Response ok:', res.ok);

            if (!res.ok) {
                const errorText = await res.text();
                console.error('Error response:', errorText);
                throw new Error(`Error ${res.status}: ${errorText || "Error creando proyecto"}`);
            }

            const newProject = await res.json();
            console.log('Proyecto creado:', newProject);

            // Actualizar el contexto con el proyecto completo
            addProject(newProject);

            setTitle("");
            setDescription("");
            setTouched({ title: false, description: false });
            closeModal();
        } catch (err) {
            console.error("Error creando proyecto:", err);
            setError(err instanceof Error ? err.message : "Error desconocido");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section>
            <dialog
                ref={newCreateModal}
                className="overflow-x-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg justify-center">
                <div className="border-1 border-gray-700 rounded-lg min-w-[500px] max-w-[500px] w-full p-6 bg-white max-[540px]:min-w-96 max-[400px]:min-w-80">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between">
                            <p className="text-2xl font-semibold">Crea un nuevo proyecto</p>
                            <X className="cursor-pointer duration-500 ease-in-out hover:rotate-180" onClick={closeModal} />
                        </div>
                        <p>Añade un nuevo proyecto y empieza a organizar tus tareas e ideas.</p>
                    </div>
                    
                    {error && (
                        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                            {error}
                        </div>
                    )}

                    <div className="mt-8">
                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-2">
                                <label className="font-semibold">Título del proyecto</label>
                                <input
                                    placeholder="Nombre del proyecto..."
                                    type="text"
                                    value={title}
                                    minLength={3}
                                    maxLength={60}
                                    onChange={(e) => setTitle(e.target.value)}
                                    onBlur={() => setTouched(prev => ({ ...prev, title: true }))}
                                    className={`w-full border-1 rounded-md px-2 py-1 ${touched.title && !titleIsValid ? "border-red-400" : "border-gray-400"}`}
                                    aria-invalid={!titleIsValid && touched.title}
                                    aria-describedby="title-help"
                                    disabled={isLoading}
                                />
                                {touched.title && !titleIsValid && (
                                    <p id="title-help" className="text-sm text-red-600">
                                        El título debe tener al menos 3 caracteres. ({titleLength}/3)
                                    </p>
                                )}
                            </div>
                            
                            <div className="flex flex-col gap-2 mt-6">
                                <label className="font-semibold" htmlFor="project-desc">Descripción del proyecto</label>
                                <textarea
                                    id="project-desc"
                                    placeholder="Descripción del proyecto..."
                                    rows={3}
                                    value={description}
                                    minLength={10}
                                    maxLength={150}
                                    onChange={(e) => setDescription(e.target.value)}
                                    onBlur={() => setTouched(prev => ({ ...prev, description: true }))}
                                    className={`w-full border-1 rounded-md px-2 py-1 ${touched.description && !descIsValid ? "border-red-400" : "border-gray-400"}`}
                                    aria-invalid={!descIsValid && touched.description}
                                    aria-describedby="desc-help"
                                    disabled={isLoading}
                                />
                                {touched.description && !descIsValid && (
                                    <p id="desc-help" className="text-sm text-red-600">
                                        La descripción debe tener al menos 10 caracteres. ({descLength}/10)
                                    </p>
                                )}
                            </div>

                            <div className="mt-6 flex justify-end gap-2">
                                <button
                                    disabled={!formIsValid || isLoading}
                                    type="submit" 
                                    className="flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg text-nowrap cursor-pointer duration-300 ease-in-out hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {isLoading ? "Creando..." : "Crear proyecto"}
                                </button>
                                <button 
                                    type="button"
                                    onClick={closeModal} 
                                    disabled={isLoading}
                                    className="flex items-center border-1 border-gray-300 py-2 px-4 gap-2 rounded-lg cursor-pointer duration-300 ease-in-out hover:scale-105 disabled:opacity-50">
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </dialog>
            <div ref={overlay} id="overlay"></div>
        </section>
    )
}