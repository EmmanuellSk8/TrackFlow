import { ChevronLeft, Plus } from "lucide-react";
import { UseProject } from "../context/ProjectProvider";
import { ModalAddNewTask } from "./ModalAddNewTask";
import { useEffect, useRef } from "react";
import { BookmarkCheck, ChevronRight, Ellipsis, Wrench, Zap } from "lucide-react"
import type { TaskActionsProps, TaskProps } from "../types/TaskProps"
import { useState } from "react"
import type { ColumnTasksProps } from "../types/ColumnTasksProps";
import { ModalTaskDetails } from "./ModalTaskDetails";

const CardTask = ({ title, state, numberTask, onDelete, onDetails, onEdit, priority, openDetailsTaskModal }: TaskProps & TaskActionsProps) => {
  const [showActions, SetShowActions] = useState(false);
  const handleActions = (e: React.MouseEvent) => {
    e.stopPropagation();
    SetShowActions(prev => !prev);
  };
  return (
    <div onClick={openDetailsTaskModal} className="border-1 border-gray-300 w-full max-w-[450px] p-3 rounded-md bg-white cursor-pointer">
      <div className="flex justify-between items-center relative">
        {showActions &&
          <div className="absolute bg-white border-1 border-gray-300 right-0 top-8 w-full max-w-60 flex flex-col z-10 rounded-md">
            <div onClick={onEdit} className="px-2 pt-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center">
              <p className="">Actualizar tarea</p>
              <ChevronRight size={18} />
            </div>
            <div className="border-1 border-gray-200 w-full"></div>
            <div onClick={onDetails} className="px-2 pt-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center">
              <p className="">Ver detalles</p>
              <ChevronRight size={18} />
            </div>
            <div className="border-1 border-gray-200 w-full"></div>
            <div onClick={onDelete} className="px-2 pt-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center">
              <p className="">Eliminar tarea</p>
              <ChevronRight size={18} />
            </div>
          </div>
        }

        <p>{title}</p>
        <span onClick={handleActions} className="hover:bg-gray-300 rounded-md p-0.5 duration-200 ease-in-out ">
          <Ellipsis />
        </span>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="flex gap-1 items-center">
          <div className="rounded-md">
            {state === "pending" && <Zap size={20} color="#50b9f0" /> || state === "doing" &&
              <Wrench size={20} color="#FBBF24" /> || state === "completed" && <BookmarkCheck size={20} color="#6A9A23" />}
          </div>
          <p className="flex items-center gap-1">Tarea{priority === "low" && <span>{numberTask}</span> || priority === "medium" && <span>{numberTask}</span> || priority === "high" && <span>{numberTask}</span>}</p>
        </div>
        {priority === "low" && <p className="bg-green-200 px-4 py-0.5 rounded-full text-sm text-green-800 font-semibold">Baja</p> || priority === "medium" && <p className="bg-amber-100 px-4 py-0.5 rounded-full text-sm text-amber-700 font-semibold">Media</p> || priority === "high" && <p className="bg-red-100 px-4 py-0.5 rounded-full text-sm text-red-600 font-semibold">Urgente</p>}
      </div>
    </div>
  )
}

const ColumnTask = ({ tasks, type }: ColumnTasksProps) => {
  const modalTaskDetails = useRef<HTMLDialogElement>(null);
  const [selectedTask, setSelectedTask] = useState<TaskProps | null>(null);

  const openModalForTask = (task: TaskProps) => {
    setSelectedTask(task);
    setTimeout(() => modalTaskDetails.current?.showModal(), 0);
  };

  const closeModal = () => {
    modalTaskDetails.current?.close();
    setSelectedTask(null);
  };

  return (
    <div className="bg-white h-screen w-full max-w-[450px] border-1 border-gray-300 rounded-md flex flex-col items-center gap-2 p-4">
      <div className="flex justify-between px-2 w-full mb-6">
        <h2 className="text-lg font-semibold">
          {type === "pending" && "Tareas por Hacer" || type === "doing" && "En curso" || type === "completed" && "Completadas"}
        </h2>
        <span className="bg-gray-300 px-1.5 rounded-md flex items-center">{tasks.length}</span>
      </div>
      {tasks.map(task => (
        <CardTask
          createdAt={task.createdAt}
          description={task.description}
          numberTask={task.numberTask}
          closeModal={closeModal}
          openDetailsTaskModal={() => openModalForTask(task)}
          priority={task.priority}
          state={task.state}
          title={task.title}
          key={task.id} />
      ))
      }
      <ModalTaskDetails
        closeModal={closeModal} ref={modalTaskDetails} task={selectedTask} />
    </div>
  )
}

export const TaskBoard = () => {
  const { currentProject, selectProject } = UseProject();

  const newTaskModal = useRef<HTMLDialogElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const handleDialogClose = () => {
    if (!newTaskModal.current?.open) {
      if (overlay.current) {
        overlay.current.classList.remove("active");
      }
    }
  };

  const openModal = () => {
    if (newTaskModal.current) {
      newTaskModal.current.showModal();
    }
    if (overlay.current) {
      overlay.current.classList.add("active")
    }
  };

  const closeModal = () => {
    if (newTaskModal.current) {
      newTaskModal.current.close();
    }
    if (overlay.current) {
      overlay.current.classList.remove("active")
    }
  };

  useEffect(() => {
    const modalCurrent = newTaskModal.current;
    const overlayCurrent = overlay.current;

    if (modalCurrent && overlayCurrent) {
      modalCurrent.addEventListener("close", handleDialogClose);
      return () => {
        modalCurrent.removeEventListener("close", handleDialogClose);
      };
    }
  }, []);

  if (!currentProject) return null;

  const pending = currentProject.tasks?.filter((t: { state: string }) => t.state === "pending");
  const doing = currentProject.tasks?.filter((t: { state: string }) => t.state === "doing");
  const completed = currentProject.tasks?.filter((t: { state: string }) => t.state === "completed");

  return (
    <div className="p-6">
      <section className="mb-14 flex justify-between items-center">
        <div className="">
          <button onClick={() => selectProject(null)} className="btnAddPlus flex-nowrap flex items-center text-black bg-white border-gray-300 border-1 py-2 px-4 gap-2 rounded-lg mb-4 cursor-pointer ease-in-out duration-200 hover:scale-105">
            <ChevronLeft size={18} />
            <span className="text-nowrap">Volver a proyectos</span>
          </button>
          <p className="text-3xl font-bold">{currentProject.title}</p>
          <p className="text-gray-600">{currentProject.description}</p>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={openModal} className="btnAddPlus flex-nowrap flex items-center bg-black text-white py-2 px-6 gap-2 rounded-lg w-full justify-between cursor-pointer">
            <Plus className="IconPlus" size={18} />
            <span className="text-nowrap">Nueva tarea</span>
          </button>
        </div>
      </section>
      <div className="flex gap-4">
        <ColumnTask type="pending" tasks={pending ?? []} />
        <ColumnTask type="doing" tasks={doing ?? []} />
        <ColumnTask type="completed" tasks={completed ?? []} />
      </div>
      <ModalAddNewTask
        closeModal={closeModal}
        newCreateModal={newTaskModal}
        overlay={overlay}
      />
    </div>
  );
};
