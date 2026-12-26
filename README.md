# node-docker-example

Node.js Hello World / Fibonacci sample for the cloud-native application lab.

## Local run

```bash
npm install
npm start
```

## Test

```bash
npm test
```

## Docker

```bash
docker build -t nodejs-sample .
docker run -d -p 3000:3000 nodejs-sample
```
