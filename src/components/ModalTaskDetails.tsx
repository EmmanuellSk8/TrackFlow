import { forwardRef } from "react";
import { Activity, Calendar, CircleCheckBig, CircleDashed, ClipboardList, ClockFading, Download, Eye, Flag, MessageSquare, Paperclip, SquarePen, Trash2, X } from "lucide-react";
import type { TaskProps } from "../types/TaskProps";
import { formatDateTime } from "./utils/formatDateTime";

type ModalTaskDetailsProps = {
  task: TaskProps | null;
  closeModal: () => void;
  onTaskUpdate?: (updatedTask: TaskProps) => void;
  onTaskDelete?: (taskId: string) => void;
};

// URL base del backend - ajusta según tu configuración
const API_BASE_URL = 'http://localhost:3000';

// Función para actualizar el estado de una tarea
const updateTaskStatus = async (taskId: string, newStatus: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks/status/${taskId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: newStatus }),
    });

    if (!response.ok) {
      throw new Error('Error al actualizar la tarea');
    }

    const updatedTask = await response.json();
    return updatedTask;
  } catch (error) {
    console.error('Error actualizando estado:', error);
    throw error;
  }
};

// Función para eliminar una tarea
const deleteTask = async (taskId: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Error al eliminar la tarea');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error eliminando tarea:', error);
    throw error;
  }
};

// Función para determinar el siguiente estado
const getNextStatus = (currentStatus: string) => {
  switch (currentStatus) {
    case 'pending':
      return 'doing';
    case 'doing':
      return 'completed';
    default:
      return currentStatus;
  }
};

export const ModalTaskDetails = forwardRef<HTMLDialogElement, ModalTaskDetailsProps>(
  ({ task, closeModal, onTaskUpdate, onTaskDelete }, ref) => {
    if (!task) return null;

    // Handler para cambiar el estado de la tarea
    const handleStatusChange = async () => {
      try {
        const nextStatus = getNextStatus(task.state);
        if (task.id) {

          const updatedTask = await updateTaskStatus(task.id, nextStatus);

          // Actualizar el estado en el componente padre
          if (onTaskUpdate) {
            onTaskUpdate(updatedTask);
          }
          
          console.log('Tarea actualizada:', updatedTask);
        }

        // Opcional: cerrar el modal después de la actualización
        // closeModal();

      } catch (error) {
        console.log('Error al actualizar la tarea: ', error);
      }
    };

    // Handler para eliminar la tarea
    const handleDeleteTask = async () => {
      if (!task.id) {
        console.error('Task ID is undefined');
        return;
      }

      try {
        // Confirmar antes de eliminar
        if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
          await deleteTask(task.id);

          // Remover la tarea de la lista en el componente padre
          if (onTaskDelete) {
            onTaskDelete(task.id);
          }

          console.log('Tarea eliminada');

          // Cerrar el modal después de eliminar
          closeModal();
        }
      } catch (error) {
        console.log('Error al eliminar la tarea: ', error);
      }
    };

    return (
      <dialog
        ref={ref}
        className="overflow-x-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg z-50"
      >
        <div className="py-8 px-6 rounded-lg min-w-[600px] max-w-[800px] w-full bg-white max-[800px]:min-w-96 max-[400px]:min-w-80">
          <div className="flex justify-between items-start mb-6">
            <p className="text-3xl font-semibold w-full">{task.title}</p>
            <X className="cursor-pointer" onClick={closeModal} />
          </div>
          <div className="flex w-full justify-between items-center mb-6">
            <div className="flex gap-4">
              <div>
                {task.priority === "low" && <p className="text-nowrap bg-green-200 px-4 py-0.5 rounded-full text-sm text-green-800 font-semibold w-fit flex items-center gap-2"><Flag size={16} /> 🟢  Baja</p> || task.priority === "medium" && <p className="text-nowrap bg-amber-100 px-4 py-0.5 rounded-full text-sm text-amber-700 font-semibold w-fit flex items-center gap-2"><Flag size={16} />🟡 Media</p> || task.priority === "high" && <p className="text-nowrap bg-red-100 px-4 py-0.5 rounded-full text-sm text-red-600 font-semibold w-fit  flex items-center gap-2"><Flag size={16} /> 🔴 Urge</p>}
              </div>
              <div>
                {
                  task.state === "pending" && <p className="text-nowrap bg-gray-200 px-4 py-0.5 rounded-full text-sm text-gray-600 font-semibold w-fit flex items-center gap-2"><CircleDashed size={16} /> Por hacer</p>
                  || task.state === "doing" && <p className="text-nowrap bg-blue-200 px-4 py-0.5 rounded-full text-sm text-blue-700 font-semibold w-fit flex items-center gap-2"><ClockFading size={16} />En curso</p>
                  || task.state === "completed" && <p className="text-nowrap bg-green-200 px py-0.5 rounded-full text-sm text-green-700 font-semibold w-fit flex items-center gap-2"><CircleCheckBig size={16} />Completada</p>}
              </div>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Calendar size={18} />
              <p>{task.createdAt ? formatDateTime(task.createdAt) : "-"}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="mb-4 text-xl font-semibold flex items-center gap-3"><MessageSquare size={20} color="#155DFC" /> Descripción</p>
              <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md">
                {task.description ?? ""}
              </div>
            </div>

            <div>
              <p className="mb-4 text-xl font-semibold flex items-center gap-3"><Activity size={20} color="#00A63E" /> Progreso</p>
              <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md py-6">
                <div className="flex justify-between mb-3">
                  <p>Completado</p>
                  <p>100%</p>
                </div>
                <div className="bg-black h-2.5 rounded-full"></div>
              </div>
            </div>

            <div>
              <p className="mb-4 text-xl font-semibold flex items-center gap-3"><Paperclip size={20} color="#9810FA" /> Archivos Adjuntos (2)</p>
              <div className="flex flex-col gap-3">
                <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="bg-[#d4e6fc] w-fit p-3 rounded-md"><Paperclip size={20} color="#155DFC" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-medium">flujograma.excalidraw</p>
                      <p className="text-gray-600">Excalidraw • 1.8 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 px-2">
                    <Download size={20} />
                    <Eye size={20} />
                  </div>
                </div>

                <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="bg-[#d4e6fc] w-fit p-3 rounded-md"><Paperclip size={20} color="#155DFC" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-medium">requeriments.docx</p>
                      <p className="text-gray-600">docx • 6.8 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 px-2">
                    <Download size={20} />
                    <Eye size={20} />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="mt-8 text-xl font-semibold flex items-center gap-3 mb-4"><ClipboardList size={20} color="#F54900" /> Acciones</p>

              <div className="flex flex-col gap-3">

                <div className="flex gap-3 items-center border-1 border-gray-300 bg-white rounded-md py-1.5 px-2 hover:scale-105 duration-300 hover:bg-purple-100 hover:text-purple-700 font-semibold cursor-pointer">
                  <Paperclip size={16} />
                  <p>Adjuntar Archivo</p>
                </div>

                {/* Botón para cambiar estado - con onClick */}
                {
                  task.state === "pending" && (
                    <p
                      className="flex gap-3 items-center border-1 border-gray-300 bg-white rounded-md py-1.5 px-2 hover:scale-105 duration-300 hover:bg-blue-100 hover:text-blue-700 font-semibold cursor-pointer"
                      onClick={handleStatusChange}
                    >
                      <ClockFading size={16} /> Marcar en curso
                    </p>
                  ) || task.state === "doing" && (
                    <p
                      className="flex gap-3 items-center border-1 border-gray-300 bg-white rounded-md py-1.5 px-2 hover:scale-105 duration-300 hover:bg-green-100 hover:text-green-700 font-semibold cursor-pointer"
                      onClick={handleStatusChange}
                    >
                      <CircleCheckBig size={16} />Marcar Completada
                    </p>
                  )
                }

                {/* Botón para eliminar - con onClick */}
                <div
                  className="flex gap-3 items-center border-1 border-gray-300 bg-white rounded-md py-1.5 px-2 hover:scale-105 duration-300 hover:bg-red-100 hover:text-red-700 font-semibold cursor-pointer"
                  onClick={handleDeleteTask}
                >
                  <Trash2 size={16} />
                  <p>Eliminar Tarea</p>
                </div>

                <div className="flex gap-3 items-center border-1 border-gray-300 bg-white rounded-md py-1.5 px-2 hover:scale-105 duration-300 hover:bg-emerald-50 hover:text-emerald-700 font-semibold cursor-pointer">
                  <SquarePen size={16} />
                  <p>Editar Descripción</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    );
  }
);