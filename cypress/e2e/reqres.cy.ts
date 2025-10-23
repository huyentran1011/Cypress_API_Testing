describe('template spec', () => {
  Cypress.config('baseUrl', 'https://reqres.in/api')
  it('GET User by ID', () => {
    cy.request({
      method: 'GET', 
      url: '/users/2',
      headers: {
        'x-api-key': 'reqres-free-v1',
      }
    }
    ).then((response) => {
      expect(response.status).to.eq(200),
      expect(response.body.data).to.have.property('id', 2),
      expect(response.body.data).to.have.property('email', 'janet.weaver@reqres.in'),
      expect(response.body.data).to.have.property('first_name', 'Janet'),
      expect(response.body.data).to.have.property('last_name', 'Weaver')
    })
  })

  it('GET list users by page', () => {
    cy.request({
      method: 'GET', 
      url: '/users?page=2',
      headers: {
        'x-api-key': 'reqres-free-v1',
      }
    }
    ).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('page', 2),
      expect(response.body.data).to.have.length(6)
      expect(response.duration).to.be.lessThan(60);
    })
  })

  it('POST - Create new user', () => {
    const requestBody = {
      "name": "morpheus",
      "job": "leader"
    }
    cy.request({
      method: 'POST',
      url: '/users',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(201),
        expect(response.body.id).to.not.be.null,
        expect(response.body.name).to.be.equal(requestBody.name),
        expect(response.body.job).to.be.equal(requestBody.job)
    })
  })

  it('PUT - Update user by ID', () => {
    const requestBody = {
      "name": "Huyen",
      "job": "QA Engineer"
    }
    cy.request({
      method: 'PUT',
      url: 'users/2',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(200),
        expect(requestBody.name).to.be.equal(requestBody.name),
        expect(requestBody.job).to.be.equal(requestBody.job)
    })
  })

  it('PATCH - Update user by ID', () => {
    const requestBody = {
      "name": "Elisa"
    }
    cy.request({
      method: 'PATCH',
      url: 'users/2',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eql(200),
        expect(response.body.name).to.eql(requestBody.name)
    })
  })

  it('DELETE - Delete user by ID', () => {
    cy.request({
      method: 'DELETE',
      url: 'users/2',
      headers: {
        'x-api-key': 'reqres-free-v1',
      }
    }).then((response) => {
      expect(response.status).to.eql(204)
      expect(response.duration).to.be.lessThan(150);
    })
  })
})