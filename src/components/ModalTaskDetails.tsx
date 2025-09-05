import { forwardRef } from "react";
import { Activity, CircleCheckBig, CircleDashed, ClockFading, Flag, MessageSquare, Paperclip, X } from "lucide-react";
import type { TaskProps } from "../types/TaskProps";

type ModalTaskDetailsProps = {
  task: TaskProps | null;
  closeModal: () => void;
};

export const ModalTaskDetails = forwardRef<HTMLDialogElement, ModalTaskDetailsProps>(
  ({ task, closeModal }, ref) => {
    if (!task) return null;

    return (
      <dialog
        ref={ref}
        className="overflow-x-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg z-50"
      >
        <div className="py-14 px-6 rounded-lg min-w-[500px] max-w-[800px] w-full bg-white max-[800px]:min-w-96 max-[400px]:min-w-80">
          <div className="flex justify-between items-start mb-4">
            <p className="text-3xl font-semibold text-center w-full">{task.title}</p>
            <X className="cursor-pointer" onClick={closeModal} />
          </div>
          <div className="flex mb-6 gap-4">
            <div>
              {task.priority === "low" && <p className="bg-green-200 px-4 py-0.5 rounded-full text-sm text-green-800 font-semibold w-fit flex items-center gap-2"><Flag size={16} /> 🟢  Baja</p> || task.priority === "medium" && <p className="bg-amber-100 px-4 py-0.5 rounded-full text-sm text-amber-700 font-semibold w-fit flex items-center gap-2"><Flag size={16} />🟡 Media</p> || task.priority === "high" && <p className="bg-red-100 px-4 py-0.5 rounded-full text-sm text-red-600 font-semibold w-fit  flex items-center gap-2"><Flag size={16} /> 🔴 Urge</p>}
            </div>
            <div>
              {
                task.state === "pending" && <p className="bg-gray-200 px-4 py-0.5 rounded-full text-sm text-gray-600 font-semibold w-fit flex items-center gap-2"><CircleDashed size={16} /> Por hacer</p>
                || task.state === "pending" && <p className="bg-blupendingpy-0.5 rounded-full text-sm text-blue-700 font-semibold w-fit flex items-center gap-2"><ClockFading size={16} />En curso</p>
                || task.state === "pending" && <p className="bg-green-2pendingy-0.5 rounded-full text-sm text-green-700 font-semibold w-fit flex items-center gap-2"><CircleCheckBig size={16} />Completada</p>}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-1 text-xl font-semibold flex items-center gap-3"><MessageSquare size={20} color="#155DFC" /> Descripción</p>
              <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md">
                {task.description ?? ""}
              </div>
            </div>
            <div>
              <p className="mb-1 text-xl font-semibold flex items-center gap-3"><Activity size={20} color="#00A63E" /> Progreso</p>
              <div className="whitespace-pre-wrap text-md text-gray-900 bg-[#F9FAFB] p-2 rounded-md py-6">
                <div className="flex justify-between mb-3">
                  <p>Completado</p>
                  <p>100%</p>
                </div>
                <div className="bg-black h-2.5 rounded-full"></div>
              </div>
            </div>
            <div>
              <p className="mb-1 text-xl font-semibold flex items-center gap-3"><Paperclip size={20} color="#9810FA" /> Archivos Adjuntos (2)</p>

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
                  <p className="font-semibold">Descargar</p>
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
                  <p className="font-semibold">Descargar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    );
  }
);

ModalTaskDetails.displayName = "ModalTaskDetails";
