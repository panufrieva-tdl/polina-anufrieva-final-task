export function generateUser(){
    const timestamp = Date.now();

    return {
        username: `tester${timestamp}`,
        email: `tester${timestamp}@example.com`,
        password:'password!23',
        firstName: 'Test',
        lastName: 'User',
        address: '123 Test Street',
        country: 'India',
        state: 'CA',
        city: 'Test City',
        zipCode: '12345',
        mobileNumber: '+1234567890'
    }
};

export function generatePaymentDetails(){
    return {
        nameOnCard: 'Test User',
        cardNumber: '4111111111111111',
        cvc: '123',
        expirationMonth: '12',
        expirationYear: '2030'
    }
};