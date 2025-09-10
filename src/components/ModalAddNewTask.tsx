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
    setTouched({ title: true, description: true });

    if (!formIsValid || !currentProject) return;

    setIsLoading(true);
    setError(null);

    try {
      console.log('Creando tarea para proyecto:', currentProject.id);
      
      const taskData = {
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toISOString(),
        numberTask: (currentProject.tasks?.length ?? 0) + 1, 
        priority: priority, 
        state: "pending" 
      };
      
      console.log('Datos enviados:', taskData);

      const res = await fetch(`http://localhost:4000/projects/${currentProject.id}/tasks`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json" 
        },
        body: JSON.stringify(taskData),
      });

      console.log('Response status:', res.status);

      if (!res.ok) {
        const errorText = await res.text();
        console.error('Error response:', errorText);
        throw new Error(`Error ${res.status}: ${errorText || "Error creando tarea"}`);
      }

      const newTask: TaskProps = await res.json();
      console.log('Tarea creada:', newTask);

      // Actualizar el contexto con la tarea completa del servidor
      if (currentProject.id) {
        addTaskToProject(currentProject.id, newTask);
      }

      // Limpiar formulario
      setTitle("");
      setDescription("");
      setPriority("low");
      setTouched({ title: false, description: false });
      closeModal();
    } catch (err) {
      console.error("Error creando tarea:", err);
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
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

          {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="mt-8">
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-2">
                <label className="font-semibold" htmlFor="task-title">Título de la tarea</label>
                <input
                  id="task-title"
                  placeholder="Nombre de la tarea..."
                  type="text"
                  value={title}
                  minLength={3}
                  maxLength={60}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, title: true }))}
                  className={`w-full border-1 rounded-md px-2 py-1 ${touched.title && !titleIsValid ? "border-red-400" : "border-gray-400"
                    }`}
                  disabled={isLoading}
                />
                {touched.title && !titleIsValid && (
                  <p className="text-sm text-red-600">
                    El título debe tener al menos 3 caracteres. ({titleLength}/3)
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 mt-6">
                <label className="font-semibold" htmlFor="task-desc">Descripción de la tarea</label>
                <textarea
                  id="task-desc"
                  placeholder="Descripción de la tarea..."
                  rows={3}
                  value={description}
                  minLength={10}
                  maxLength={150}
                  onChange={(e) => setDescription(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, description: true }))}
                  className={`w-full border-1 rounded-md px-2 py-1 ${touched.description && !descIsValid ? "border-red-400" : "border-gray-400"
                    }`}
                  disabled={isLoading}
                />
                {touched.description && !descIsValid && (
                  <p className="text-sm text-red-600">
                    La descripción debe tener al menos 10 caracteres. ({descLength}/10)
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 mt-6">
                <label className="font-semibold">Prioridad de la Tarea</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskProps["priority"])}
                  className="border-gray-400 rounded-sm border-1 py-2 px-2"
                  disabled={isLoading}
                >
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Urgente</option>
                </select>
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="submit"
                  disabled={!formIsValid || isLoading}
                  className="flex items-center bg-black text-white py-2 px-4 gap-2 rounded-lg text-nowrap cursor-pointer duration-300 ease-in-out hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Creando..." : "Crear tarea"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isLoading}
                  className="flex items-center border-1 border-gray-300 py-2 px-4 gap-2 rounded-lg cursor-pointer duration-300 ease-in-out hover:scale-105 disabled:opacity-50"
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