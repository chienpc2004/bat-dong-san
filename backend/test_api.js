import fetch from 'node-fetch';

async function test() {
  const res = await fetch('http://localhost:3000/api/properties');
  const data = await res.json();
  console.log('Count:', data.length);
  data.forEach(p => {
    console.log(`ID: ${p.id}, Title: ${p.title}, Status: ${p.status}`);
  });
}

test();
