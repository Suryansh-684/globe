// backend/testGameWithComputerApi.js
// Use dynamic import for fetch in CommonJS (Node 18+)
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const API_URL = 'http://localhost:5000/computer';

async function testValidate() {
  const res = await fetch(`${API_URL}/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'spain', letter: 's' })
  });
  const data = await res.json();
  console.log('Validate:', data);
}

async function testComputerMove() {
  const res = await fetch(`${API_URL}/computer-move/n`);
  const data = await res.json();
  console.log('Computer Move:', data);
}

async function testReset() {
  const res = await fetch(`${API_URL}/reset`, { method: 'POST' });
  const data = await res.json();
  console.log('Reset:', data);
}

async function runAll() {
  await testReset();
  await testValidate();
  await testComputerMove();
}

runAll();
