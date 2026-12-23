
import { test, expect } from '@playwright/test';
import { createBooking, getAuthToken } from '../helpers/booking.helpers.js';

test('GET - retrieve booking list successfully', async ({ request }) => {
    const response = await request.get('/booking');

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate response content type
    expect(response.headers()['content-type']).toContain('application/json');

    // Validate response body
    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();

    // Validate booking structure
    if (body.length > 0) {
        expect(body[0]).toHaveProperty('bookingid');
    }
});
test('GET - retrieve a specific booking successfully', async ({ request }) => {
    // Get the list of bookings
    const listResponse = await request.get('/booking');

    expect(listResponse.status()).toBe(200);

    const bookings = await listResponse.json();

    // Ensure at least one booking exists
    expect(bookings.length).toBeGreaterThan(0);

    // Get an existing booking ID
    const bookingId = bookings[0].bookingid;

    // Retrieve the selected booking
    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);

    const booking = await response.json();

    // Validate booking structure
    expect(booking).toHaveProperty('firstname');
    expect(booking).toHaveProperty('lastname');
    expect(booking).toHaveProperty('totalprice');
    expect(booking).toHaveProperty('bookingdates');
});
test('POST - create a new booking successfully', async ({ request }) => {
    const newBooking = {
        firstname: 'Ana',
        lastname: 'QA Tester',
        totalprice: 250,
        depositpaid: true,
        bookingdates: {
            checkin: '2027-01-10',
            checkout: '2027-01-15'
        },
        additionalneeds: 'Breakfast'
    };

    const response = await request.post('/booking', {
        data: newBooking
    });

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate response body
    const body = await response.json();

    expect(body).toHaveProperty('bookingid');
    expect(body.bookingid).toBeGreaterThan(0);

    // Validate created booking data
    expect(body.booking.firstname).toBe(newBooking.firstname);
    expect(body.booking.lastname).toBe(newBooking.lastname);
    expect(body.booking.totalprice).toBe(newBooking.totalprice);
    expect(body.booking.depositpaid).toBe(newBooking.depositpaid);
    expect(body.booking.bookingdates).toEqual(newBooking.bookingdates);
    expect(body.booking.additionalneeds).toBe(newBooking.additionalneeds);
});
test('POST - authenticate successfully and receive a token', async ({ request }) => {
    const credentials = {
        username: 'admin',
        password: 'password123'
    };

    const response = await request.post('/auth', {
        data: credentials
    });

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate response body
    const body = await response.json();

    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
});
test('PUT - update an existing booking with authentication', async ({ request }) => {

    // 1. Create a booking using helper
    const { bookingId } = await createBooking(request);

    // 2. Authenticate using helper
    const token = await getAuthToken(request);

    // 3. Prepare updated booking data
    const updatedBooking = {
        firstname: 'Ana Updated',
        lastname: 'QA Tester',
        totalprice: 300,
        depositpaid: false,
        bookingdates: {
            checkin: '2027-02-10',
            checkout: '2027-02-15'
        },
        additionalneeds: 'Breakfast and lunch'
    };

    // 4. Update booking
    const updateResponse = await request.put(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${token}`
        },
        data: updatedBooking
    });

    expect(updateResponse.status()).toBe(200);

    // 5. Verify updated booking
    const updatedResponse = await request.get(`/booking/${bookingId}`);

    expect(updatedResponse.status()).toBe(200);

    const updatedBody = await updatedResponse.json();

    expect(updatedBody.firstname).toBe(updatedBooking.firstname);
    expect(updatedBody.lastname).toBe(updatedBooking.lastname);
    expect(updatedBody.totalprice).toBe(updatedBooking.totalprice);
    expect(updatedBody.depositpaid).toBe(updatedBooking.depositpaid);
    expect(updatedBody.bookingdates).toEqual(updatedBooking.bookingdates);
    expect(updatedBody.additionalneeds).toBe(updatedBooking.additionalneeds);

}); test('PUT - reject booking update without authentication', async ({ request }) => {

    // 1. Create a booking using helper
    const { bookingId, bookingData } = await createBooking(request);

    // 2. Attempt to update without authentication
    const updatedBooking = {
        ...bookingData,
        firstname: 'Unauthorized Update'
    };

    const updateResponse = await request.put(`/booking/${bookingId}`, {
        data: updatedBooking
    });

    // 3. Validate rejection
    expect(updateResponse.status()).toBe(403);

    // 4. Verify original data remains unchanged
    const verificationResponse = await request.get(`/booking/${bookingId}`);

    expect(verificationResponse.status()).toBe(200);

    const bookingAfterAttempt = await verificationResponse.json();

    expect(bookingAfterAttempt.firstname).toBe(bookingData.firstname);
});
test('PUT - reject booking update with invalid authentication token', async ({ request }) => {

    // 1. Create a booking using helper
    const { bookingId, bookingData } = await createBooking(request);

    // 2. Attempt update with invalid token
    const updatedBooking = {
        ...bookingData,
        firstname: 'Invalid Token Update'
    };

    const updateResponse = await request.put(`/booking/${bookingId}`, {
        headers: {
            Cookie: 'token=invalid_token_12345'
        },
        data: updatedBooking
    });

    // 3. Validate rejection
    expect(updateResponse.status()).toBe(403);

    // 4. Verify original data remains unchanged
    const verificationResponse = await request.get(`/booking/${bookingId}`);

    expect(verificationResponse.status()).toBe(200);

    const bookingAfterAttempt = await verificationResponse.json();

    expect(bookingAfterAttempt.firstname).toBe(bookingData.firstname);
});
test('PATCH - partially update an existing booking', async ({ request }) => {

    // 1. Create a booking
    const { bookingId, bookingData } = await createBooking(request);

    // 2. Authenticate
    const token = await getAuthToken(request);

    // 3. Define partial update
    const partialUpdate = {
        firstname: 'Ana PATCH',
        totalprice: 350
    };

    // 4. Send PATCH request
    const response = await request.patch(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${token}`
        },
        data: partialUpdate
    });

    expect(response.status()).toBe(200);

    // 5. Verify updated and unchanged fields
    const verificationResponse = await request.get(`/booking/${bookingId}`);

    expect(verificationResponse.status()).toBe(200);

    const updatedBooking = await verificationResponse.json();

    expect(updatedBooking.firstname).toBe('Ana PATCH');
    expect(updatedBooking.totalprice).toBe(350);

    // Fields that should remain unchanged
    expect(updatedBooking.lastname).toBe(bookingData.lastname);
    expect(updatedBooking.depositpaid).toBe(bookingData.depositpaid);
    expect(updatedBooking.bookingdates).toEqual(bookingData.bookingdates);
    expect(updatedBooking.additionalneeds).toBe(bookingData.additionalneeds);
});
test('DELETE - delete an existing booking with authentication', async ({ request }) => {

    // 1. Create a booking
    const { bookingId } = await createBooking(request);

    // 2. Authenticate
    const token = await getAuthToken(request);

    // 3. Delete booking
    const deleteResponse = await request.delete(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${token}`
        }
    });

    expect(deleteResponse.status()).toBe(201);

    // 4. Verify booking no longer exists
    const verificationResponse = await request.get(`/booking/${bookingId}`);

    expect(verificationResponse.status()).toBe(404);
});
test('DELETE - reject booking deletion without authentication', async ({ request }) => {

    // 1. Create a booking
    const { bookingId, bookingData } = await createBooking(request);

    // 2. Attempt to delete without authentication
    const deleteResponse = await request.delete(`/booking/${bookingId}`);

    expect(deleteResponse.status()).toBe(403);

    // 3. Verify booking still exists
    const verificationResponse = await request.get(`/booking/${bookingId}`);

    expect(verificationResponse.status()).toBe(200);

    const responseBody = await verificationResponse.json();

    expect(responseBody.firstname).toBe(bookingData.firstname);
});