# ChainMorph - AI-Powered Smart Contract Evolution

ChainMorph is an AI-powered smart contract monitoring and optimization platform that helps developers secure, optimize, and evolve their blockchain contracts.

## Features

- **Smart Contract Monitoring**: Track and analyze your deployed smart contracts across multiple networks
- **Security Analysis**: Identify vulnerabilities and security issues in your smart contracts
- **Optimization Suggestions**: Get AI-powered recommendations to improve gas efficiency and performance
- **Wallet Authentication**: Secure authentication using Ethereum wallet signatures
- **Real-time Updates**: Socket.io integration for real-time notifications and updates

## Project Structure

- **Frontend**: Next.js application with React components and Tailwind CSS
- **Backend**: Express.js API with MongoDB database

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Ethereum wallet (MetaMask or similar)
- Infura API key (for blockchain interactions)
- Etherscan API key (for contract verification)
- OpenAI API key (optional, for AI features)

## Installation and Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on the provided `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration values:
   - Set `JWT_SECRET` to a secure random string
   - Configure `MONGODB_URI` if using a remote MongoDB instance
   - Add your API keys for Infura, Etherscan, and OpenAI

5. Start the backend server:
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. From the project root directory, install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   npm start
   ```

## MongoDB Setup

### Local Installation

1. Install MongoDB Community Edition on your machine following the [official documentation](https://docs.mongodb.com/manual/installation/)

2. Start the MongoDB service:
   ```bash
   # On Windows
   net start MongoDB
   
   # On macOS/Linux
   sudo systemctl start mongod
   ```

### Using MongoDB Atlas

1. Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster and get your connection string
3. Update the `MONGODB_URI` in your `.env` file with the connection string

## API Keys Setup

### Infura API Key
1. Create an account on [Infura](https://infura.io/)
2. Create a new project and get your API key
3. Add the key to your `.env` file as `INFURA_API_KEY`

### Etherscan API Key
1. Create an account on [Etherscan](https://etherscan.io/)
2. Generate a new API key from your account dashboard
3. Add the key to your `.env` file as `ETHERSCAN_API_KEY`

### OpenAI API Key (Optional)
1. Create an account on [OpenAI](https://openai.com/)
2. Generate an API key from your account settings
3. Add the key to your `.env` file as `OPENAI_API_KEY`

## Usage

1. Access the frontend at: http://localhost:3000
2. Connect your Ethereum wallet when prompted
3. Add your smart contracts for monitoring and analysis
4. View security reports, optimization suggestions, and contract details

## Technologies Used

### Frontend
- Next.js
- React
- Tailwind CSS
- Ethers.js
- Socket.io Client

### Backend
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Socket.io
- Ethers.js and Web3.js
- Winston (logging)

## License

This project is licensed under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.