import request from 'supertest'
import app from '../../server.js'
import { faker } from '@faker-js/faker'
import { generateToken } from './utils/login.js'
import { createTravelModel } from '../../src/models/travelModel.js'

// TESTEA RUTAS DE TIPO GET : ruta travels
describe('API / travels', () => {
  let token
  beforeAll(() => {
    token = generateToken()
  })

  describe('GET /api/travels', () => {
    it('Deberia retornar un estado 200', async () => {
      const response = await request(app).get('/api/travels')
      expect(response.statusCode).toBe(200)
    })
    it('Deberia retornar la key travels en el body', async () => {
      const response = await request(app).get('/api/travels')
      expect(response.body).toHaveProperty('travels')
    })

    it('Deberia retornar un array', async () => {
      const response = await request(app).get('/api/travels')
      expect(response.body.travels).toBeInstanceOf(Array)
    })
  }) 

  // TESTEA RUTAS DE TIPO POST : ruta travels
  describe('POST api/travels', () => {
    const endpoint = '/api/travel'
    let payload
    beforeEach(() => {
      payload = {
        destino: faker.location.city(),
        presupuesto: faker.commerce.price({ min: 100, max: 1000, dec: 0 })
      }
    })
    
    it('Deberia retornar un estado 403 si el token es invalido', async () => {
      const response = await request(app)
        .post(endpoint)
        .set('Authorization', 'Bearer invalid_token')
        .send(payload)
      expect(response.statusCode).toBe(403)
    })

    it('Deberia retornar un estado 201 al crear un viaje', async () => {
      const response = await request(app)
        .post(endpoint)
        .set('Authorization', `Bearer ${token}`)
        .send(payload)
      expect(response.statusCode).toBe(201)
    })

    it('Deberia retornar un estado 400 si no se envia un campo', async () => {
      const response = await request(app)
        .post(endpoint)
        .set('Authorization', `Bearer ${token}`)
        .send({ destino: faker.location.city() }) // falta presupuesto
      expect(response.statusCode).toBe(400)
    })

    it('Deveria retornar un estado 400 si no se envia el token', async () => {
      const response = await request(app)
        .post(endpoint)
        .send(payload)
      expect(response.statusCode).toBe(401)
    })
  })

  // TESTEA RUTAS DE TIPO PUT : ruta travels :id
  describe('PUT api/travels/:id', () => {
    const endpoint = '/api/travel'
    let travel
    let updateData

    // creamos metodo que registra en db
    const createTravel = async () => {
      const payload = {
        destino: faker.location.city(),
        presupuesto: faker.commerce.price({ min: 100, max: 1000, dec: 0 })
      }
      return await createTravelModel(payload.destino, payload.presupuesto)
    }

    beforeEach(async () => {
      travel = await createTravel()
      updateData = {
        destino: faker.location.city(),
        presupuesto: faker.commerce.price({ min: 100, max: 1000, dec: 0 })
      }
    })

    it('Deberia retornar un estado 200 al actualizar un viaje', async () => {
      const response = await request(app)
        .put(`${endpoint}/${travel[0].id}`)
        .set('Authorization', `Bearer ${token}`)
        .send(updateData)
      expect(response.statusCode).toBe(200)
    })
  })
})
