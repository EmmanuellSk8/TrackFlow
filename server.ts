import express from "express";
import cors from "cors";
import prisma from "./src/lib/prisma";

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"], // Vite y CRA por defecto
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));
app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

/* ------------------- PROJECTS ------------------- */

// Obtener todos los proyectos (con tareas incluidas)
app.get("/projects", async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: { tasks: true },
    });
    res.json(projects);
  } catch (error) {
    console.error("Error obteniendo proyectos:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Obtener un proyecto por ID
app.get("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const project = await prisma.project.findUnique({
      where: { id: String(id) },
      include: { tasks: true },
    });
    
    if (!project) {
      return res.status(404).json({ error: "Proyecto no encontrado" });
    }
    
    res.json(project);
  } catch (error) {
    console.error("Error obteniendo proyecto:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Crear un nuevo proyecto
app.post("/projects", async (req, res) => {
  try {
    const { title, description } = req.body;
    
    // Validación básica
    if (!title || !description) {
      return res.status(400).json({ 
        error: "Título y descripción son obligatorios" 
      });
    }
    
    const project = await prisma.project.create({
      data: { 
        title: title.trim(), 
        description: description.trim() 
      },
    });
    
    console.log("Proyecto creado:", project);
    res.status(201).json(project);
  } catch (error) {
    console.error("Error creando proyecto:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Actualizar un proyecto
app.put("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    
    const project = await prisma.project.update({
      where: { id: String(id) },
      data: { title, description },
    });
    
    res.json(project);
  } catch (error) {
    console.error("Error actualizando proyecto:", error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Proyecto no encontrado" });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Eliminar un proyecto
app.delete("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.project.delete({
      where: { id: String(id) },
    });
    
    res.json({ message: "Proyecto eliminado" });
  } catch (error) {
    console.error("Error eliminando proyecto:", error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Proyecto no encontrado" });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

/* ------------------- TASKS ------------------- */

// Crear tarea en un proyecto
app.post("/projects/:id/tasks", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, createdAt, numberTask, priority, state } = req.body;

    console.log('Datos recibidos para crear tarea:', req.body);

    const task = await prisma.task.create({
      data: { 
        title, 
        description, 
        createdAt, 
        numberTask, 
        priority, 
        state, 
        projectId: String(id) 
      },
    });

    console.log('Tarea creada en BD:', task);
    res.status(201).json(task);
  } catch (error) {
    console.error("Error creando tarea:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Actualizar tarea
app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority } = req.body;

    const task = await prisma.task.update({
      where: { id: String(id) },
      data: { title, description, priority },
    });

    res.json(task);
  } catch (error) {
    console.error("Error actualizando tarea:", error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

app.patch("/tasks/status/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task = await prisma.task.update({
      where: { id: String(id) },
      data: { status },
    });

    res.json(task);
  } catch (error) {
    console.error("Error actualizando status de tarea:", error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Eliminar tarea
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.task.delete({
      where: { id: String(id) },
    });
    
    res.json({ message: "Tarea eliminada" });
  } catch (error) {
    console.error("Error eliminando tarea:", error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "API funcionando correctamente" });
});

/* ------------------- SERVER ------------------- */
const port = 4000;

app.listen(port, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${port}`);
  console.log(`📝 Rutas disponibles:`);
  console.log(`   GET    http://localhost:${port}/projects`);
  console.log(`   POST   http://localhost:${port}/projects`);
  console.log(`   GET    http://localhost:${port}/projects/:id`);
  console.log(`   PUT    http://localhost:${port}/projects/:id`);
  console.log(`   DELETE http://localhost:${port}/projects/:id`);
});