export class Helper {
    static getRegistrationDetails() {
        const firstname = 'Shah';
        const lastname = 'zad';
        const emailSuffix = Math.floor(Math.random() * 900) + 100;
        const password = Math.floor(Math.random() * 900000) + 100000;

        return {
            firstname,
            lastname,
            email: `${firstname.toLowerCase()}${lastname.toLowerCase()}${emailSuffix}@example.com`,
            password: String(password)
        };
    }



}