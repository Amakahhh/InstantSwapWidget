export const cryptocurrencies = [
  {
    symbol: 'USDT',
    name: 'Tether',
    color: '#26A17B',
    image: '/usdt.png',
    decimals: 6
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    color: '#F7931A',
    image: '/btc.png',
    decimals: 8
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    color: '#627EEA',
    image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    decimals: 18
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    color: '#F3BA2F',
    image: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
    decimals: 18
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    color: '#23292F',
    image: 'https://cryptologos.cc/logos/xrp-xrp-logo.png',
    decimals: 6
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    color: '#0033AD',
    image: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
    decimals: 6
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    color: '#14F195',
    image: 'https://cryptologos.cc/logos/solana-sol-logo.png',
    decimals: 9
  },
  {
    symbol: 'DOT',
    name: 'Polkadot',
    color: '#E6007A',
    image: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
    decimals: 10
  },
  {
    symbol: 'MATIC',
    name: 'Polygon',
    color: '#8247E5',
    image: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
    decimals: 18
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    color: '#2A5ADA',
    image: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    decimals: 18
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    color: '#FF007A',
    image: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
    decimals: 18
  },
  {
    symbol: 'LTC',
    name: 'Litecoin',
    color: '#BFBB7E',
    image: 'https://cryptologos.cc/logos/litecoin-ltc-logo.png',
    decimals: 8
  },
  {
    symbol: 'BCH',
    name: 'Bitcoin Cash',
    color: '#0AC18E',
    image: 'https://cryptologos.cc/logos/bitcoin-cash-bch-logo.png',
    decimals: 8
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    color: '#E84142',
    image: 'https://cryptologos.cc/logos/avalanche-avax-logo.png',
    decimals: 18
  },
  {
    symbol: 'ATOM',
    name: 'Cosmos',
    color: '#2E3148',
    image: 'https://cryptologos.cc/logos/cosmos-atom-logo.png',
    decimals: 6
  },
  {
    symbol: 'FTM',
    name: 'Fantom',
    color: '#1969FF',
    image: 'https://cryptologos.cc/logos/fantom-ftm-logo.png',
    decimals: 18
  },
  {
    symbol: 'NEAR',
    name: 'NEAR Protocol',
    color: '#000000',
    image: 'https://cryptologos.cc/logos/near-protocol-near-logo.png',
    decimals: 24
  },
  {
    symbol: 'ALGO',
    name: 'Algorand',
    color: '#000000',
    image: 'https://cryptologos.cc/logos/algorand-algo-logo.png',
    decimals: 6
  },
  {
    symbol: 'VET',
    name: 'VeChain',
    color: '#15BDFF',
    image: 'https://cryptologos.cc/logos/vechain-vet-logo.png',
    decimals: 18
  },
  {
    symbol: 'ICP',
    name: 'Internet Computer',
    color: '#000000',
    image: 'https://cryptologos.cc/logos/internet-computer-icp-logo.png',
    decimals: 8
  }
];

export const getCryptoBySymbol = (symbol) => {
  return cryptocurrencies.find(crypto => crypto.symbol === symbol);
};

export const getCryptoByName = (name) => {
  return cryptocurrencies.find(crypto => crypto.name === name);
};

