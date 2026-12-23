export async function createBooking(request) {
    const booking = {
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
        data: booking
    });

    if (response.status() !== 200) {
        throw new Error(`Booking creation failed: ${response.status()}`);
    }

    const body = await response.json();

    return {
        bookingId: body.bookingid,
        bookingData: booking
    };
}
export async function getAuthToken(request) {
    const response = await request.post('/auth', {
        data: {
            username: 'admin',
            password: 'password123'
        }
    });

    if (response.status() !== 200) {
        throw new Error(`Authentication failed: ${response.status()}`);
    }

    const body = await response.json();

    if (!body.token) {
        throw new Error('Authentication response did not contain a token');
    }

    return body.token;
}