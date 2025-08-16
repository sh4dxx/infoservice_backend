NOTAS DE LA CLASE


JWT: tenemos dos metos importantes.
// sing : verrfica mediante la firma del token que el usuario es quien dice ser
// verify : verifica que el token sea valido y no haya expirado


TEST
npm i -d jest
npm i -d supertest
npm install --save-dev @babel/preset-env
npm install --save-dev @faker-js/faker 

Configurar package.json
"test:coverage": "jest --coverage --forceExit" :: forceExit: si es que estamos haciendo un proceso asincrono se corte.


Corrimos el test con "npm run test:coverage"