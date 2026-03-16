# 🎟️ Stellar TicketBooking DApp

A decentralized **Ticket Booking Application** built using **Stellar Soroban Smart Contracts** with a **React + Tailwind CSS frontend**.

This project demonstrates how blockchain technology can be used to create a **transparent, secure, and decentralized ticket management system** without relying on centralized ticket providers.

---

# 📌 Project Description

TicketBooking is a decentralized application (dApp) that allows users to **book, view, and cancel event tickets** using a smart contract deployed on the **Stellar Testnet**.

The backend logic is written in **Rust using the Soroban SDK**, which stores ticket data directly on the blockchain.

The frontend is developed using **React and Tailwind CSS**, providing a modern and responsive interface that interacts with the smart contract.

This project showcases how **blockchain-based applications can improve transparency, trust, and security in ticketing systems**.

---

# ⚙️ What It Does

The TicketBooking dApp allows users to interact with a smart contract to manage event tickets.

Users can:

* Book a ticket for an event
* Retrieve their ticket information
* Cancel a booked ticket

Each ticket contains:

* Event Name
* Ticket Owner (Wallet Address)
* Seat Number

All ticket information is stored securely on-chain using **Soroban smart contract storage**.

---

# ✨ Features

### 🔹 Decentralized Ticket Booking

Tickets are stored on the blockchain instead of centralized databases.

### 🔹 Secure Ownership

Each ticket is associated with a **Stellar wallet address**, ensuring authenticity and security.

### 🔹 On-Chain Data Storage

Ticket information such as event name and seat number is permanently stored within the smart contract.

### 🔹 Ticket Retrieval

Users can fetch their ticket details anytime from the blockchain.

### 🔹 Ticket Cancellation

Users can cancel their tickets, removing them from contract storage.

### 🔹 Modern User Interface

A clean and responsive frontend built using **React and Tailwind CSS**.

---

# 🧱 Tech Stack

### Blockchain

* Stellar Blockchain
* Soroban Smart Contracts

### Smart Contract Development

* Rust
* Soroban SDK

### Frontend Development

* React
* Tailwind CSS
* Vite

### Tools

* Stellar CLI
* Soroban Playground
* Node.js
* Git & GitHub

---

# 📂 Project Structure

```
ticketbooking
│
├── contract
│   ├── Cargo.toml
│   └── src
│       └── lib.rs
│
└── frontend
    ├── package.json
    ├── tailwind.config.js
    ├── src
    │   ├── App.jsx
    │   ├── contract.js
    │   └── components
    │       ├── BookTicket.jsx
    │       ├── GetTicket.jsx
    │       └── CancelTicket.jsx
```

---

# 🚀 Deployed Smart Contract

## Contract ID

```
CDVVHEATMFKDETI54S4XN374JR3EHODAEJBPMIFAAQB5CQZL5KOAJMQS
```

## Stellar Explorer Link

```
https://stellar.expert/explorer/testnet/contract/CDVVHEATMFKDETI54S4XN374JR3EHODAEJBPMIFAAQB5CQZL5KOAJMQS
```

This link can be used to view the smart contract and its transactions on the Stellar Testnet explorer.

---

# 🧪 Smart Contract Functions

| Function        | Description                        |
| --------------- | ---------------------------------- |
| `book_ticket`   | Books a ticket for an event        |
| `get_ticket`    | Retrieves ticket details           |
| `cancel_ticket` | Cancels a previously booked ticket |

---

# 🖥️ Running the Frontend

### 1️⃣ Install Dependencies

```
npm install
```

### 2️⃣ Start Development Server

```
npm run dev
```

### 3️⃣ Open in Browser

```
http://localhost:5173
```

---

# 🔧 Deploying the Smart Contract

Compile the smart contract:

```
cargo build --target wasm32-unknown-unknown --release
```

Deploy to Stellar Testnet:

```
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/ticketbooking.wasm --source bob --network testnet
```

After deployment, the CLI will return a **Contract ID** which can be used to interact with the smart contract.

---

# 📊 Future Improvements

Possible improvements for the project include:

* Support for multiple events
* Seat availability tracking
* Ticket resale marketplace
* QR code ticket verification
* Wallet integration (Freighter Wallet)
* Mobile-friendly UI
* Event organizer dashboard

---

# 🎯 Learning Outcomes

This project demonstrates:

* Soroban smart contract development
* Rust-based blockchain programming
* Deploying contracts on the Stellar Testnet
* Building Web3 frontends with React
* Integrating blockchain with modern UI frameworks

---

# 👨‍💻 Author

Developed as a learning project exploring **Stellar Soroban Smart Contracts and decentralized application development**.

This project demonstrates how blockchain can be used to build **secure, transparent, and decentralized ticketing systems**.
