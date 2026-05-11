
const API_URL = 'http://localhost:3000/api';

async function testAuth() {
  try {
    console.log('Attempting login...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'vuducchien2004@gmail.com',
        password: 'chien@2004'
      })
    });
    
    if (!loginRes.ok) {
      console.error('Login failed:', loginRes.status, await loginRes.text());
      return;
    }

    const data = await loginRes.json();
    const token = data.token;
    console.log('Login successful, token obtained.');
    console.log('User role from login response:', data.user.role);

    console.log('Fetching contacts...');
    const contactsRes = await fetch(`${API_URL}/admin/contacts`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (!contactsRes.ok) {
      console.error('Fetch contacts failed:', contactsRes.status, await contactsRes.text());
      return;
    }

    const contacts = await contactsRes.json();
    console.log('Contacts fetched successfully:', contacts.length, 'items found.');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testAuth();
