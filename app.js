const pool = require('./db-connect');

//1. Función insertarTarea
const insertarTarea = async (id,titulo, descripcion) => {
  try {
    const consulta = 'INSERT INTO tareas (id, titulo, descripcion) VALUES ($1, $2, $3) RETURNING *';
    const valores = [id, titulo, descripcion];

    const resultado = await pool.query(consulta, valores);

    if (resultado.rows.length > 0) {
      console.log(resultado.rows[0]);
      console.log(`✅ Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}.`);
    } else {
      console.log('❌ No se pudo insertar la tarea.');
    }

  } catch (error) {
    console.error('❌ Error al insertar tarea:', error);
  }
};

insertarTarea(1, 'Comprar leche', 'Ir al supermercado y comprar leche');


//2. Función actualizarTarea
const actualizarTarea = async (id, nuevoTitulo, nuevaDescripcion) => {
  try {
    const consulta = 'UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3 RETURNING *';
    const valores = [nuevoTitulo, nuevaDescripcion, id];

    const resultado = await pool.query(consulta, valores);
    console.log(`✅ Tarea "${nuevoTitulo}" actualizada con éxito. Filas afectadas: ${resultado.rowCount}.`);

  } catch (error) {
    console.error('❌ Error al actualizar tarea:', error);
  }
};

actualizarTarea(1, 'Comprar pan', 'Ir al supermercado y comprar pan');


//3. Función eliminarTarea
const eliminarTarea = async (id) => {
  try {
    const consulta = 'DELETE FROM tareas WHERE id = $1 RETURNING *';
    const valores = [id];

    const resultado = await pool.query(consulta, valores);
    if (resultado.rows.length > 0) {
      console.log(`✅ Tarea "${resultado.rows[0].titulo}" eliminada con éxito. Filas afectadas: ${resultado.rowCount}.`);
    } else {
      console.log("⚠️ No se encontró ninguna tarea con ese id.");
    }
  } catch (error) {
    console.error('❌ Error al eliminar tarea:', error);
  }
};

eliminarTarea(2);