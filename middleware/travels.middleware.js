//Middleware para registrar solicitudes
export const travelLogs = (req, _, next) => {
  console.log({
    method: req.method,
    url: req.url,
    body: req.body,
    query: req.query,
    params: req.params
  })
  next()
}

//Middleware para manejar errores
export const errorHandler = (req, _) => {
  console.log({
    error: 'Not Found',
    method: req.method,
    url: req.url
  })
}
