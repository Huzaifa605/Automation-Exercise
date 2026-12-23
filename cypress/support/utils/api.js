// The site's API answers with HTTP 200 and a JSON body (served as text/html),
// so the real result is in body.responseCode.
const parseBody = (body) => (typeof body === 'string' ? JSON.parse(body) : body)

export const apiRequest = (method, url, body) =>
  cy
    .request({ method, url, body, form: true, failOnStatusCode: false })
    .then((res) => ({ status: res.status, json: parseBody(res.body) }))

export const toAccountForm = (user) => ({
  name: user.name,
  email: user.email,
  password: user.password,
  title: user.title,
  birth_date: user.birth.day,
  birth_month: user.birth.month,
  birth_year: user.birth.year,
  firstname: user.firstName,
  lastname: user.lastName,
  company: user.company,
  address1: user.address1,
  address2: user.address2,
  country: user.country,
  zipcode: user.zipcode,
  state: user.state,
  city: user.city,
  mobile_number: user.mobile,
})
