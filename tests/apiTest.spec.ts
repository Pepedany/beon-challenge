import { test, expect } from '@playwright/test';

test('Booking API flow', async ({ request }) => {

  const baseURL = 'https://restful-booker.herokuapp.com';

  // 1. authorization token
  const auth = await request.post(`${baseURL}/auth`, {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  const authData = await auth.json();
  const token = authData.token;

  // 2. POST booking
  const create = await request.post(`${baseURL}/booking`, {
    data: {
      firstname: 'Daniel',
      lastname: 'AC',
      totalprice: 100,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-01-01',
        checkout: '2027-01-05'
      }
    }
  });

  expect(create.status()).toBe(200);

  const createData = await create.json();
  const bookingId = createData.bookingid;

  // 3. GET booking
  const get = await request.get(`${baseURL}/booking/${bookingId}`);
  const getData = await get.json();

  expect(getData.firstname).toBe('Daniel');

  // 4. UPDATE  booking
  const update = await request.put(`${baseURL}/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    },
    data: {
      firstname: 'Dany',
      lastname: 'AC2',
      totalprice: 100,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-01-01',
        checkout: '2027-02-01'
      }
    }
  });

  expect(update.status()).toBe(200);

  const updateData = await update.json();
  expect(updateData.bookingdates.checkout).toBe('2027-02-01');

  // 5. DELETE booking
  const del = await request.delete(`${baseURL}/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  expect(del.status()).toBe(201);

  // Confirm delete
  const confirm = await request.get(`${baseURL}/booking/${bookingId}`);
  expect(confirm.status()).toBe(404);

}); 