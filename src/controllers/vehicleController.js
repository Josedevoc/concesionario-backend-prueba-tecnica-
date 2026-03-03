const pool = require('../config/db');

const getAll = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM vehicles ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { marca, localidad, aspirante } = req.body;
    if (!marca || !localidad || !aspirante) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const result = await pool.query(
      'INSERT INTO vehicles (marca, localidad, aspirante) VALUES ($1, $2, $3) RETURNING *',
      [marca, localidad, aspirante]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { marca, localidad, aspirante } = req.body;
    if (!marca || !localidad || !aspirante) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const result = await pool.query(
      'UPDATE vehicles SET marca=$1, localidad=$2, aspirante=$3 WHERE id=$4 RETURNING *',
      [marca, localidad, aspirante, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Vehículo no encontrado' });
    res.json(result.rows[0]);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM vehicles WHERE id=$1 RETURNING *', [id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Vehículo no encontrado' });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getAll, create, update, remove };