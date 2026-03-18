import Fastify from 'fastify';
import cors from '@fastify/cors';
import { PrismaClient } from '@prisma/client';

// Inicializar Fastify
const fastify = Fastify({ 
  logger: true
});

// Inicializar PrismaClient
const prisma = new PrismaClient();

// Registrar plugins - NOTA: usar register, no app.use
fastify.register(cors, {
  origin: ['http://localhost:5174', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
});

// Definir interfaces
interface AccionInput {
  tipo: string;
  estado: string;
  orden: number;
}

interface CrearCasoBody {
  numeroCaso: number;
  descripcion: string;
  acciones: AccionInput[];
}

// Health check
fastify.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Obtener todos los casos
fastify.get('/api/casos', async (request, reply) => {
  try {
    const casos = await prisma.caso.findMany({
      include: {
        acciones: {
          orderBy: {
            orden: 'asc'
          }
        }
      },
      orderBy: {
        numeroCaso: 'asc'
      }
    });
    return casos;
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ error: 'Error al obtener los casos' });
  }
});

// Obtener un caso específico
fastify.get('/api/casos/:id', async (request, reply) => {
  const { id } = request.params as { id: string };
  
  try {
    const caso = await prisma.caso.findUnique({
      where: { id: parseInt(id) },
      include: {
        acciones: {
          orderBy: {
            orden: 'asc'
          }
        }
      }
    });
    
    if (!caso) {
      return reply.code(404).send({ error: 'Caso no encontrado' });
    }
    
    return caso;
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ error: 'Error al obtener el caso' });
  }
});

// Crear un nuevo caso
fastify.post('/api/casos', async (request, reply) => {
  const { numeroCaso, descripcion, acciones } = request.body as CrearCasoBody;
  
  try {
    // Verificar si ya existe un caso con ese número
    const casoExistente = await prisma.caso.findUnique({
      where: { numeroCaso }
    });

    if (casoExistente) {
      return reply.code(400).send({ error: 'Ya existe un caso con ese número' });
    }

    const caso = await prisma.caso.create({
      data: {
        numeroCaso,
        descripcion,
        acciones: {
          create: acciones
        }
      },
      include: {
        acciones: true
      }
    });
    
    return caso;
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ error: 'Error al crear el caso' });
  }
});

// Actualizar estado de completado
fastify.patch('/api/casos/:id/completar', async (request, reply) => {
  const { id } = request.params as { id: string };
  const { completado } = request.body as { completado: boolean };
  
  try {
    const caso = await prisma.caso.update({
      where: { id: parseInt(id) },
      data: {
        completado,
        fechaCompletado: completado ? new Date() : null
      }
    });
    
    return caso;
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ error: 'Error al actualizar el caso' });
  }
});

// Eliminar un caso
fastify.delete('/api/casos/:id', async (request, reply) => {
  const { id } = request.params as { id: string };
  
  try {
    // Primero eliminamos las acciones relacionadas
    await prisma.accion.deleteMany({
      where: { casoId: parseInt(id) }
    });
    
    // Luego eliminamos el caso
    await prisma.caso.delete({
      where: { id: parseInt(id) }
    });
    
    return { message: 'Caso eliminado correctamente' };
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ error: 'Error al eliminar el caso' });
  }
});

// Iniciar servidor
const start = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Conectado a MySQL');
    
    await fastify.listen({ port: 3001 });
    console.log('🚀 Servidor corriendo en http://localhost:3001');
  } catch (err) {
    console.error('❌ Error al iniciar el servidor:', err);
    process.exit(1);
  }
};

start();