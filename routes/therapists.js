const express = require('express');
const router  = express.Router();

const THERAPISTS = [
  { id: 1, name: 'Sarah Mitchell', specialty: 'Swedish & Deep Tissue',   bio: '8 yrs experience, NCBTMB certified',     available: ['09:00','10:00','11:00','14:00','15:00','16:00'] },
  { id: 2, name: 'Maya Okonkwo',   specialty: 'Hot Stone & Aromatherapy',bio: '6 yrs, specialises in relaxation',        available: ['10:00','11:00','13:00','14:00','15:00','17:00'] },
  { id: 3, name: 'Dr. James Lee',  specialty: 'Sports & Trigger Point',  bio: '10 yrs, works with athletes & rehab',     available: ['08:00','09:00','10:00','14:00','16:00','17:00'] },
  { id: 4, name: 'Elena Rossi',    specialty: 'Thai & Reflexology',      bio: '5 yrs, trained in Bangkok & Rome',        available: ['09:00','13:00','14:00','15:00','16:00','17:00'] },
];

router.get('/', (req, res) => {
  res.json({ therapists: THERAPISTS });
});

router.get('/:id', (req, res) => {
  const t = THERAPISTS.find(t => t.id === parseInt(req.params.id));
  if (!t) return res.status(404).json({ error: 'Therapist not found' });
  res.json({ therapist: t });
});

module.exports = router;
