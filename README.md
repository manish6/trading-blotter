# Trading Blotter

This project implements a high-performance trading blotter UI using the MEAN stack.

## Features

- Client → Algo → Market order hierarchy
- AG Grid high-performance table
- Column sorting and filtering
- Linked market orders table
- Mock data generator for large datasets
- Buy/Sell visual highlighting

## Tech Stack

Frontend:
- Angular
- AG Grid

Backend:
- Node.js
- Express

Data:
- Mock data generator (can be replaced with MongoDB)

## Running the Project

Backend

cd server
npm install
npm run dev

Frontend

cd client
npm install
ng serve

Open:

http://localhost:4200

## Architecture

Client Order
   → Algo Order
       → Market Orders

Angular UI
   │
   │ REST API
   ▼
Node.js / Express Server
   │
   │ Data Provider
   ▼
Mock Order Generator / MongoDB

Market orders are loaded only when selecting a client or algo order to maintain UI performance.
