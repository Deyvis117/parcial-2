const habitaciones = [];
let nextId = 1;

function index(req, res) {
  res.render('index69', { habitaciones });
}

function createForm(req, res) {
  res.render('create69');
}

function store(req, res) {
  const { noHabitacion } = req.body;
  if (!noHabitacion || noHabitacion.trim() === '') return res.redirect('/habitaciones/create');
  const habitacion = { id: nextId++, noHabitacion: noHabitacion.trim() };
  habitaciones.push(habitacion);
  res.redirect('/habitaciones');
}

function show(req, res) {
  const id = parseInt(req.params.id, 10);
  const habitacion = habitaciones.find(h => h.id === id);
  res.render('show69', { habitacion });
}

function search(req, res) {
  const { noHabitacion } = req.query;
  const habitacion = habitaciones.find(h => h.noHabitacion === (noHabitacion || '').trim());
  res.render('show69', { habitacion });
}

module.exports = { index, createForm, store, show, search };
