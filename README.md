# Instant Swap Widget

A professional cryptocurrency exchange widget built with React, featuring real-time exchange rates, currency selection, and a modern UI design.

## Features

- **Real-time Exchange Rates**: Live cryptocurrency prices from CoinGecko API
- **Currency Selection**: Support for 20+ major cryptocurrencies with authentic logos
- **Interactive UI**: Percentage-based amount selection (10%, 25%, 50%, 75%, Max)
- **Swap Direction**: Easy currency swapping with animated direction button
- **Responsive Design**: Mobile-first design that works on all devices
- **Live Balance Display**: Shows available balances for selected currencies
- **Modern Design**: Clean, professional interface matching the Quidax design system

## Supported Cryptocurrencies

- **USDT** (Tether) - Stablecoin
- **BTC** (Bitcoin) - Digital Gold
- **ETH** (Ethereum) - Smart Contract Platform
- **BNB** (Binance Coin) - Exchange Token
- **XRP** (Ripple) - Payment Protocol
- **ADA** (Cardano) - Proof of Stake
- **SOL** (Solana) - High Performance Blockchain
- **DOT** (Polkadot) - Interoperability Protocol
- **MATIC** (Polygon) - Layer 2 Scaling
- **LINK** (Chainlink) - Oracle Network
- **UNI** (Uniswap) - DEX Token
- **LTC** (Litecoin) - Silver to Bitcoin's Gold
- **BCH** (Bitcoin Cash) - Bitcoin Fork
- **AVAX** (Avalanche) - Smart Contract Platform
- **ATOM** (Cosmos) - Interoperability
- **FTM** (Fantom) - Smart Contract Platform
- **NEAR** (NEAR Protocol) - Sharded Blockchain
- **ALGO** (Algorand) - Pure Proof of Stake
- **VET** (VeChain) - Supply Chain Platform
- **ICP** (Internet Computer) - Web3 Infrastructure

## Technology Stack

- **Frontend**: React 18 with Hooks
- **Styling**: CSS3 with custom design system
- **API**: CoinGecko for real-time cryptocurrency data
- **Fonts**: Inter font family for modern typography
- **Icons**: SVG icons and cryptocurrency logos
- **State Management**: React useState and useEffect hooks

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd instant-swap-widget
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/           # React components
│   ├── CurrencySelector.js      # Currency dropdown selector
│   ├── SwapDirectionButton.js   # Swap direction toggle
│   ├── PercentageButtons.js     # Amount percentage buttons
│   ├── ExchangeRateDisplay.js   # Exchange rate display
│   ├── RequoteButton.js         # Main action button
│   ├── InfoBox.js              # Information/warning box
│   └── InstantSwapWidget.js    # Main widget component
├── data/                # Static data
│   └── cryptocurrencies.js     # Cryptocurrency definitions
├── services/            # API services
│   └── cryptoService.js        # CoinGecko API integration
├── App.js               # Main application component
└── index.js             # Application entry point
```

## API Integration

The widget integrates with CoinGecko API to provide:
- Real-time cryptocurrency prices
- Exchange rate calculations
- Market data and 24h changes
- Fallback data for offline scenarios

## Design System

### Colors
- **Primary**: #6A1B9A (Purple)
- **Background**: #F5F5F5 (Light Gray)
- **Surface**: #FFFFFF (White)
- **Text**: #1A1A1A (Dark Gray)
- **Secondary Text**: #666666 (Medium Gray)
- **Borders**: #E0E0E0 (Light Gray)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Sizes**: 12px - 28px

### Spacing
- **Base Unit**: 8px
- **Container Padding**: 24px
- **Component Margins**: 16px - 20px
- **Border Radius**: 8px - 16px

## Features in Detail

### Currency Selection
- Dropdown with search functionality
- Authentic cryptocurrency logos
- Color-coded currency icons
- Available balance display

### Exchange Rate Display
- Real-time rate updates
- Loading states with animations
- Fallback rates for API failures
- Precise decimal formatting

### Amount Input
- Percentage-based quick selection
- Real-time conversion calculation
- Input validation and formatting
- Balance-aware amount limits

### Swap Functionality
- Bidirectional currency swapping
- Animated direction button
- Preserved amounts during swaps
- Rate recalculation on currency change

## Responsive Design

The widget is fully responsive with:
- Mobile-first approach
- Touch-friendly interactions
- Adaptive layouts for different screen sizes
- Optimized spacing for mobile devices

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

Built with ❤️ using React and modern web technologies.






