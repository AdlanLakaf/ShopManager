# 🛒 ShopManager

<div align="center">

![ShopManager Logo](https://img.shields.io/badge/ShopManager-Stock%20Management-blue?style=for-the-badge)

**A powerful cross-platform desktop application for inventory and transaction management**

[![Electron](https://img.shields.io/badge/Electron-191970?style=flat&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![SQLite](https://img.shields.io/badge/SQLite-07405E?style=flat&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16.20.2-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Tech Stack](#-tech-stack) • [Build](#-build)

</div>

---

## 📋 Description

ShopManager is a feature-rich desktop stock management application designed for retail businesses. Built with modern web technologies and packaged as a native desktop app, it provides a seamless experience for managing inventory, processing transactions, and generating reports across all major operating systems.

## ✨ Features

### 📦 **Inventory Management**
- ➕ Add, edit, and delete products with detailed information
- 🏷️ Categorize products for easy organization
- 📊 Real-time stock level tracking
- 🔍 Quick product search and filtering

### 💰 **Transaction Processing**
- 🧮 Smart calculator interface for quick checkouts
- 🛍️ Multi-item cart management
- 💳 Process sales with automatic stock updates
- ⏸️ Hold transactions for later completion
- ↩️ Return to held transactions seamlessly

### 📄 **Receipt & Reporting**
- 🖨️ Print professional receipts
- 📜 View recent transaction history
- 📈 Transaction analytics and insights
- ❌ Cancel or modify transactions

### 🎯 **User Experience**
- ⚡ Fast and responsive interface
- 🎨 Clean, intuitive design
- 🔄 Real-time data synchronization
- 💾 Reliable local database storage

## 🖥️ Platform Support

- ✅ **Windows** - Windows 7 or higher
- ✅ **macOS** - macOS 10.10 (Yosemite) or higher
- ✅ **Linux** - Ubuntu 18.04+, Fedora 21+, Debian 8+

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v16.20.2 (specific version required)
- **pnpm** (v7.x or higher)

```bash
# Install Node.js v16.20.2
# Download from: https://nodejs.org/download/release/v16.20.2/

# Install pnpm globally
npm install -g pnpm
```

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/AdlanLakaf/ShopManager.git
   cd ShopManager
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the application**
   ```bash
   pnpm start
   ```

## 💻 Usage

### Starting the App

```bash
# Development mode with hot reload
pnpm start

# Or
pnpm dev
```

### Key Workflows

1. **Adding Products**
   - Navigate to inventory management
   - Click "Add Product"
   - Fill in product details (name, price, stock, etc.)
   - Save to database

2. **Processing Sales**
   - Open calculator/checkout page
   - Search and add products to cart
   - Calculate totals automatically
   - Print receipt or hold transaction

3. **Managing Transactions**
   - View recent transactions
   - Resume held transactions
   - Cancel or return items
   - Print duplicate receipts

## 🛠️ Tech Stack

### Core Technologies

| Technology | Purpose |
|------------|---------|
| **Electron** | Desktop application framework |
| **React.js** | UI library for building interfaces |
| **SQLite** | Local database for data persistence |
| **Node.js** (v16.20.2) | JavaScript runtime |
| **pnpm** | Fast, disk space efficient package manager |

### Additional Tools

- **HTML5/CSS3** - Modern web standards
- **JavaScript (ES6+)** - Application logic
- **Electron Builder** - Application packaging

## 🔨 Build

### Build for Current Platform

```bash
# Build application for your OS
pnpm run build
```

The built application will be available in the `dist/` folder.

### Build for Specific Platforms

```bash
# Windows
pnpm run build:win

# macOS
pnpm run build:mac

# Linux
pnpm run build:linux
```

## 📁 Project Structure

```
ShopManager/
├── src/                    # Source code
│   ├── assets/            # Images, icons, styles
│   ├── components/        # React components
│   ├── pages/            # Application pages
│   └── database/         # SQLite database logic
├── main.js               # Electron main process
├── package.json          # Project dependencies
├── pnpm-lock.yaml       # Lock file
└── README.md            # This file
```

### Recommended

- **CPU:** Quad-core processor
- **RAM:** 4GB or more
- **Disk Space:** 500MB available space
- **Display:** 1920x1080 resolution

## 🐛 Troubleshooting

### Common Issues

**App won't start:**
```bash
# Clear cache and reinstall
rm -rf node_modules
pnpm install
pnpm start
```

**Database errors:**
- Ensure write permissions in the app directory
- Check if SQLite database file is corrupted

**Build fails:**
- Verify Node.js version: `node --version` (should be v16.20.2)
- Clear electron-builder cache
- Run as administrator/sudo if permission errors occur

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Adlan Lakaf**

- GitHub: [@AdlanLakaf](https://github.com/AdlanLakaf)

## 🙏 Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- UI powered by [React](https://reactjs.org/)
- Data storage by [SQLite](https://www.sqlite.org/)

---

<div align="center">

**Made with ❤️ for small businesses**

⭐ Star this repo if you find it helpful!

</div>
