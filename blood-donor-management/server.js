const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'donors.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readDonors() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch { return []; }
}
function writeDonors(donors) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(donors, null, 2));
}
app.get('/api/donors', (req, res) => res.json(readDonors()));
app.post('/api/donors', (req, res) => {
  const { name, age, bloodGroup, phone, city, lastDonation } = req.body;
  if (!name || !age || !bloodGroup || !phone || !city) return res.status(400).json({ message: 'Please fill all required fields.' });
  if (!/^\d{10}$/.test(String(phone))) return res.status(400).json({ message: 'Phone number must contain exactly 10 digits.' });
  const donors = readDonors();
  if (donors.some(d => d.phone === String(phone))) return res.status(409).json({ message: 'This phone number is already registered.' });
  const donor = { id: Date.now().toString(), name: String(name).trim(), age: Number(age), bloodGroup, phone: String(phone), city: String(city).trim(), lastDonation: lastDonation || '', createdAt: new Date().toISOString() };
  donors.unshift(donor); writeDonors(donors); res.status(201).json(donor);
});
app.delete('/api/donors/:id', (req, res) => {
  const donors = readDonors();
  const updated = donors.filter(d => d.id !== req.params.id);
  if (updated.length === donors.length) return res.status(404).json({ message: 'Donor not found.' });
  writeDonors(updated); res.json({ message: 'Donor record deleted.' });
});
app.listen(PORT, () => console.log(`Blood Donor Management System running at http://localhost:${PORT}`));
