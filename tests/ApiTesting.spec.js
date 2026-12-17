import {test, expect} from '@playwright/test';

/*test('API Testing', async({request})=>{
    const response = await request.get('https://reqres.in/api/users/2')
    expect(response.status()).toBe(200)
   
    console.log(await response.json());

})*/

/*test('Post Request', async({request})=>{
    const response = await request.post('https://reqres.in/api/users', {
        data:
            {
  "name": "morpheus",
  "job": "leader"
        }
        
})
console.log(await response.json())
expect(response.status()).toBe(201)
const validateResponse = await response.json();
expect(validateResponse.job).toBe('leader');
expect(validateResponse.name).toBe('morpheus');
expect(validateResponse.id).toBeDefined();
expect(validateResponse.createdAt).toMatch( /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
})*/

test('validate PUT request', async({request})=>{
    const response = await request.delete('https://reqres.in/api/users/2')
    // console.log(await response.json())
    expect(response.status()).toBe(204)
    // const responseBody = await response.json()
})