export const generateUserData = () => {
  const timestamp = Date.now()

  return {
    name: `User${timestamp}`,
    email: `user_${timestamp}@mail.com`,
    password: 'Password123!',

    dob: {
      day: '10',
      month: 'May',
      year: '1998'
    },

    firstName: `First${timestamp}`,
    lastName: `Last${timestamp}`,
    company: `Company${timestamp}`,
    address1: `Street ${Math.floor(Math.random() * 100)}`,
    address2: 'Block B',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    zipcode: '110001',
    mobile: `9${Math.floor(100000000 + Math.random() * 900000000)}`
  }
}
