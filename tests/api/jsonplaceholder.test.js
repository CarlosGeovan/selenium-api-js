const axios = require('axios');
const { expect } = require('chai');

describe('JSONPlaceholder API', function() {
  it('should return post with id 1', async function() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status).to.equal(200);
    expect(response.data).to.have.property('id', 1);
  });
});