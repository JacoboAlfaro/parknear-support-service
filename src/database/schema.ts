import { sql } from 'drizzle-orm';
import {
  customType,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const estadoUsuarioEnum = pgEnum('estado_usuario', [
  'activo',
  'no_verificado',
  'inactivo',
  'eliminado',
]);

export const tipoSolicitudEnum = pgEnum('tipo_solicitud', [
  'peticion',
  'queja',
  'reclamo',
  'sugerencia',
]);

export const estadoSolicitudEnum = pgEnum('estado_solicitud', [
  'activa',
  'pendiente',
  'resuelta',
]);

export type EstadoUsuario = (typeof estadoUsuarioEnum.enumValues)[number];
export type TipoSolicitud = (typeof tipoSolicitudEnum.enumValues)[number];
export type EstadoSolicitud = (typeof estadoSolicitudEnum.enumValues)[number];

export const usuarios = pgTable('usuarios', {
  id: uuid('id').primaryKey().default(sql`uuid_generate_v7()`),
  documento_identidad: varchar('documento_identidad', { length: 20 }).notNull(),
  primer_nombre: varchar('primer_nombre', { length: 32 }).notNull(),
  segundo_nombre: varchar('segundo_nombre', { length: 32 }),
  primer_apellido: varchar('primer_apellido', { length: 32 }).notNull(),
  segundo_apellido: varchar('segundo_apellido', { length: 32 }),
  email: varchar('email', { length: 255 }).notNull(),
  contrasena: varchar('contrasena', { length: 255 }).notNull(),
  celular: varchar('celular', { length: 13 }).notNull(),
  estado: estadoUsuarioEnum('estado').notNull().default('inactivo'),
  fecha_creacion: timestamp('fecha_creacion', { mode: 'date' }).notNull().defaultNow(),
  fecha_actualizacion: timestamp('fecha_actualizacion', {
    mode: 'date',
  })
    .notNull()
    .defaultNow(),
});

export const solicitudesSoporte = pgTable('solicitudes_soporte', {
  id: serial('id').primaryKey(),
  id_usuario: uuid('id_usuario').references(() => usuarios.id, {
    onDelete: 'restrict',
    onUpdate: 'cascade',
  }),
  tipo: tipoSolicitudEnum('tipo').notNull(),
  titulo: varchar('titulo', { length: 255 }).notNull(),
  descripcion: text('descripcion').notNull(),
  estado: estadoSolicitudEnum('estado').notNull().default('activa'),
  fecha_creacion: timestamp('fecha_creacion', { mode: 'date' }).notNull().defaultNow(),
  fecha_actualizacion: timestamp('fecha_actualizacion', {
    mode: 'date',
  })
    .notNull()
    .defaultNow(),
});

export const mensajesSoporte = pgTable('mensajes_soporte', {
  id: serial('id').primaryKey(),
  id_solicitud: integer('id_solicitud').references(() => solicitudesSoporte.id, {
    onDelete: 'restrict',
    onUpdate: 'cascade',
  }),
  id_usuario: uuid('id_usuario').references(() => usuarios.id, {
    onDelete: 'restrict',
    onUpdate: 'cascade',
  }),
  mensaje: text('mensaje').notNull(),
  fecha: timestamp('fecha', { mode: 'date' }).notNull().defaultNow(),
});
