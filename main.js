// Business Manager - Main JavaScript File
// Comprehensive inventory management system with bilingual support

class BusinessManager {
    constructor() {
        this.currentLanguage = 'en';
        this.cart = [];
        this.customers = [];
        this.items = [];
        this.sales = [];
        this.transactions = [];
        
        this.init();
    }

    init() {
        this.loadData();
        this.initializeEventListeners();
        this.initializeAnimations();
        this.initializeCharts();
        this.updateUI();
        this.startRealTimeUpdates();
    }

    // Data Management
    loadData() {
        // Load from localStorage or initialize with sample data
        this.items = JSON.parse(localStorage.getItem('inventory_items')) || this.getSampleItems();
        this.customers = JSON.parse(localStorage.getItem('customers')) || this.getSampleCustomers();
        this.sales = JSON.parse(localStorage.getItem('sales')) || this.getSampleSales();
        this.transactions = JSON.parse(localStorage.getItem('transactions')) || this.getSampleTransactions();
    }

    saveData() {
        localStorage.setItem('inventory_items', JSON.stringify(this.items));
        localStorage.setItem('customers', JSON.stringify(this.customers));
        localStorage.setItem('sales', JSON.stringify(this.sales));
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    }

    getSampleItems() {
        return [
            {
                id: 1,
                name: 'iPhone 15 Pro',
                category: 'mobile',
                costPrice: 38000,
                sellingPrice: 45000,
                quantity: 15,
                minStock: 5,
                image: 'resources/product-phone.jpg',
                description: 'Latest iPhone with advanced camera system'
            },
            {
                id: 2,
                name: 'Samsung Galaxy S24',
                category: 'mobile',
                costPrice: 32000,
                sellingPrice: 38000,
                quantity: 12,
                minStock: 5,
                image: 'resources/product-phone.jpg',
                description: 'Premium Android smartphone'
            },
            {
                id: 3,
                name: 'AirPods Pro',
                category: 'accessories',
                costPrice: 9000,
                sellingPrice: 12000,
                quantity: 25,
                minStock: 10,
                image: 'resources/product-earphones.jpg',
                description: 'Wireless earbuds with noise cancellation'
            },
            {
                id: 4,
                name: 'Power Bank 20000mAh',
                category: 'accessories',
                costPrice: 2500,
                sellingPrice: 3500,
                quantity: 8,
                minStock: 15,
                image: 'resources/product-powerbank.jpg',
                description: 'High capacity portable charger'
            },
            {
                id: 5,
                name: 'Phone Case Premium',
                category: 'accessories',
                costPrice: 500,
                sellingPrice: 800,
                quantity: 45,
                minStock: 20,
                image: 'resources/product-case.jpg',
                description: 'Protective case for smartphones'
            },
            {
                id: 6,
                name: 'USB-C Cable',
                category: 'accessories',
                costPrice: 200,
                sellingPrice: 350,
                quantity: 3,
                minStock: 10,
                image: 'resources/product-cable.jpg',
                description: 'Fast charging USB-C cable'
            }
        ];
    }

    getSampleCustomers() {
        return [
            {
                id: 1,
                businessName: 'Ahmed Mobile Shop',
                contactPerson: 'Ahmed Khan',
                phone: '+92 300 1234567',
                email: 'ahmed@example.com',
                address: 'Main Bazaar, Karachi',
                creditLimit: 50000,
                balance: -23450,
                image: 'resources/user-avatars/customer1.jpg',
                lastTransaction: '2 days ago'
            },
            {
                id: 2,
                businessName: 'Fatima Electronics',
                contactPerson: 'Fatima Begum',
                phone: '+92 300 2345678',
                email: 'fatima@example.com',
                address: 'Clifton, Karachi',
                creditLimit: 75000,
                balance: -45670,
                image: 'resources/user-avatars/customer2.jpg',
                lastTransaction: '1 day ago'
            },
            {
                id: 3,
                businessName: 'Karim Traders',
                contactPerson: 'Karim Ahmed',
                phone: '+92 300 3456789',
                email: 'karim@example.com',
                address: 'Gulshan-e-Iqbal, Karachi',
                creditLimit: 30000,
                balance: 0,
                image: 'resources/user-avatars/customer3.jpg',
                lastTransaction: '1 week ago'
            }
        ];
    }

    getSampleSales() {
        return [
            {
                id: 1,
                customerId: 1,
                items: [{ itemId: 1, quantity: 1, price: 45000 }],
                total: 45000,
                paymentMethod: 'credit',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                status: 'completed'
            },
            {
                id: 2,
                customerId: 2,
                items: [{ itemId: 2, quantity: 1, price: 38000 }],
                total: 38000,
                paymentMethod: 'credit',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                status: 'completed'
            }
        ];
    }

    getSampleTransactions() {
        return [
            {
                id: 1,
                customerId: 1,
                type: 'sale',
                amount: 45000,
                balance: -45000,
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                description: 'iPhone 15 Pro Sale'
            },
            {
                id: 2,
                customerId: 1,
                type: 'payment',
                amount: 21550,
                balance: -23450,
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                description: 'Payment received'
            }
        ];
    }

    // Language Management
    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'ur' : 'en';
        this.updateLanguage();
        this.updateDirection();
    }

    updateLanguage() {
        const elements = document.querySelectorAll('[id]');
        elements.forEach(element => {
            const text = this.getTranslatedText(element.id);
            if (text) {
                element.textContent = text;
            }
        });

        // Update language button
        const langBtn = document.getElementById('langToggle');
        if (langBtn) {
            langBtn.innerHTML = this.currentLanguage === 'en' ? '🌐 اردو' : '🌐 English';
        }
    }

    updateDirection() {
        document.documentElement.dir = this.currentLanguage === 'ur' ? 'rtl' : 'ltr';
        document.body.classList.toggle('urdu', this.currentLanguage === 'ur');
    }

    getTranslatedText(id) {
        const translations = {
            // Navigation
            'heroTitle': {
                'en': 'Manage Your Business Smartly',
                'ur': 'اپنے کاروبار کو ہوشیاری سے منظم کریں'
            },
            'heroSubtitle': {
                'en': 'Track inventory, sales, and customer records in one place',
                'ur': 'انوینٹری، فروخت اور کسٹمر ریکارڈ ایک جگہ پر ٹریک کریں'
            },
            'addSaleText': {
                'en': 'Add Sale',
                'ur': 'فروخت شامل کریں'
            },
            'addItemText': {
                'en': 'Add Item',
                'ur': 'آئٹم شامل کریں'
            },
            'addCustomerText': {
                'en': 'Add Customer',
                'ur': 'کسٹمر شامل کریں'
            },
            'viewReportsText': {
                'en': 'View Reports',
                'ur': 'رپورٹس دیکھیں'
            },
            // Dashboard
            'totalSalesLabel': {
                'en': 'Total Sales',
                'ur': 'کل فروخت'
            },
            'totalItemsLabel': {
                'en': 'Total Items',
                'ur': 'کل آئٹمز'
            },
            'totalCustomersLabel': {
                'en': 'Customers',
                'ur': 'گاہک'
            },
            'profitLabel': {
                'en': 'Net Profit',
                'ur': 'خالص منافع'
            },
            'salesChartTitle': {
                'en': 'Sales Trend',
                'ur': 'فروخت کا رجحان'
            },
            'profitChartTitle': {
                'en': 'Profit Analysis',
                'ur': 'منافع کا تجزیہ'
            },
            'recentActivityTitle': {
                'en': 'Recent Activity',
                'ur': 'حالیہ سرگرمیاں'
            },
            // Inventory
            'inventoryTitle': {
                'en': 'Inventory Management',
                'ur': 'انوینٹری مینجمنٹ'
            },
            'inventorySubtitle': {
                'en': 'Manage your products, stock levels, and pricing',
                'ur': 'اپنے مصنوعات، اسٹاک سطح اور قیمتوں کا انتظام کریں'
            },
            'addNewItemText': {
                'en': 'Add New Item',
                'ur': 'نیا آئٹم شامل کریں'
            },
            'totalProductsLabel': {
                'en': 'Total Products',
                'ur': 'کل مصنوعات'
            },
            'inStockLabel': {
                'en': 'In Stock',
                'ur': 'اسٹاک میں'
            },
            'lowStockLabel': {
                'en': 'Low Stock',
                'ur': 'کم اسٹاک'
            },
            'outOfStockLabel': {
                'en': 'Out of Stock',
                'ur': 'اسٹاک ختم'
            },
            // Sales
            'salesTitle': {
                'en': 'Sales & Transactions',
                'ur': 'فروخت اور لین دین'
            },
            'salesSubtitle': {
                'en': 'Record sales, manage transactions, and generate invoices',
                'ur': 'فروخت ریکارڈ کریں، لین دین کا انتظام کریں اور انوائس تیار کریں'
            },
            'quickSaleTitle': {
                'en': 'Quick Sale Entry',
                'ur': 'فاسٹ فروخت اندراج'
            },
            // Customers
            'customersTitle': {
                'en': 'Customer Ledger',
                'ur': 'کسٹمر کھاتہ'
            },
            'customersSubtitle': {
                'en': 'Manage customer accounts, track payments, and view transaction history',
                'ur': 'کسٹمر اکاؤنٹس کا انتظام کریں، ادائیگیوں کو ٹریک کریں اور لین دین کی تاریخ دیکھیں'
            },
            'totalCustomersLabel': {
                'en': 'Total Customers',
                'ur': 'کل گاہک'
            },
            'activeCustomersLabel': {
                'en': 'Active Accounts',
                'ur': 'فعال اکاؤنٹس'
            },
            'totalReceivableLabel': {
                'en': 'Total Receivable',
                'ur': 'کل واجبات'
            },
            'overdueAccountsLabel': {
                'en': 'Overdue Accounts',
                'ur': 'واجب الادا اکاؤنٹس'
            }
        };

        return translations[id] ? translations[id][this.currentLanguage] : null;
    }

    // Event Listeners
    initializeEventListeners() {
        // Language toggle
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }

        // Dashboard buttons
        const addSaleBtn = document.getElementById('addSaleBtn');
        if (addSaleBtn) {
            addSaleBtn.addEventListener('click', () => this.showAddSaleModal());
        }

        const addItemBtn = document.getElementById('addItemBtn');
        if (addItemBtn) {
            addItemBtn.addEventListener('click', () => this.showAddItemModal());
        }

        // Modal close buttons
        const cancelButtons = document.querySelectorAll('[id$="Cancel"]');
        cancelButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.closeModal(e.target.closest('.fixed')));
        });

        // Inventory page
        this.initializeInventoryEvents();
        
        // Sales page
        this.initializeSalesEvents();
        
        // Customers page
        this.initializeCustomerEvents();
    }

    initializeInventoryEvents() {
        const addNewItemBtn = document.getElementById('addNewItemBtn');
        if (addNewItemBtn) {
            addNewItemBtn.addEventListener('click', () => this.showAddItemModal());
        }

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.filterItems(e.target.value));
        }

        const filterChips = document.querySelectorAll('.filter-chip');
        filterChips.forEach(chip => {
            chip.addEventListener('click', (e) => this.filterByCategory(e.target.dataset.category));
        });

        const gridViewBtn = document.getElementById('gridViewBtn');
        const listViewBtn = document.getElementById('listViewBtn');
        
        if (gridViewBtn) {
            gridViewBtn.addEventListener('click', () => this.switchToGridView());
        }
        
        if (listViewBtn) {
            listViewBtn.addEventListener('click', () => this.switchToListView());
        }

        const itemForm = document.getElementById('itemForm');
        if (itemForm) {
            itemForm.addEventListener('submit', (e) => this.handleItemSubmit(e));
        }
    }

    initializeSalesEvents() {
        const newSaleBtn = document.getElementById('newSaleBtn');
        if (newSaleBtn) {
            newSaleBtn.addEventListener('click', () => this.startNewSale());
        }

        const itemSearch = document.getElementById('itemSearch');
        if (itemSearch) {
            itemSearch.addEventListener('input', (e) => this.searchItems(e.target.value));
        }

        const completeSaleBtn = document.getElementById('completeSaleBtn');
        if (completeSaleBtn) {
            completeSaleBtn.addEventListener('click', () => this.completeSale());
        }

        const clearCartBtn = document.getElementById('clearCartBtn');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => this.clearCart());
        }

        // Payment method selection
        const paymentMethods = document.querySelectorAll('.payment-method');
        paymentMethods.forEach(method => {
            method.addEventListener('click', (e) => this.selectPaymentMethod(e.target.dataset.method));
        });
    }

    initializeCustomerEvents() {
        const addCustomerBtn = document.getElementById('addCustomerBtn');
        if (addCustomerBtn) {
            addCustomerBtn.addEventListener('click', () => this.showAddCustomerModal());
        }

        const customerSearch = document.getElementById('customerSearch');
        if (customerSearch) {
            customerSearch.addEventListener('input', (e) => this.searchCustomers(e.target.value));
        }

        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterCustomers(e.target.dataset.filter));
        });

        const customerForm = document.getElementById('customerForm');
        if (customerForm) {
            customerForm.addEventListener('submit', (e) => this.handleCustomerSubmit(e));
        }

        const paymentForm = document.getElementById('paymentForm');
        if (paymentForm) {
            paymentForm.addEventListener('submit', (e) => this.handlePaymentSubmit(e));
        }
    }

    // Animation System
    initializeAnimations() {
        // Animate metric cards on dashboard
        const metricCards = document.querySelectorAll('.metric-card');
        if (metricCards.length > 0) {
            anime({
                targets: metricCards,
                translateY: [50, 0],
                opacity: [0, 1],
                delay: anime.stagger(100),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }

        // Animate floating shapes
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            anime({
                targets: shape,
                translateY: [-20, 20],
                duration: 3000 + (index * 500),
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutSine'
            });
        });

        // Add hover animations to cards
        const cards = document.querySelectorAll('.card-hover');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.02,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });

            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });
        });
    }

    // Chart Initialization
    initializeCharts() {
        this.initSalesChart();
        this.initProfitChart();
        this.initDailySalesChart();
        this.initPaymentChart();
    }

    initSalesChart() {
        const chartElement = document.getElementById('salesChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const option = {
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                textStyle: { color: '#fff' }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                axisLine: { lineStyle: { color: '#e5e7eb' } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: { lineStyle: { color: '#f3f4f6' } }
            },
            series: [{
                name: 'Sales',
                type: 'line',
                smooth: true,
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                lineStyle: { color: '#f97316', width: 3 },
                itemStyle: { color: '#f97316' },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(249, 115, 22, 0.3)' },
                            { offset: 1, color: 'rgba(249, 115, 22, 0.05)' }
                        ]
                    }
                }
            }]
        };

        chart.setOption(option);
        
        // Animate chart
        setTimeout(() => {
            chart.resize();
        }, 100);
    }

    initProfitChart() {
        const chartElement = document.getElementById('profitChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: {c} ({d}%)'
            },
            legend: {
                bottom: '5%',
                left: 'center'
            },
            series: [{
                name: 'Profit Analysis',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '45%'],
                data: [
                    { value: 45230, name: 'Net Profit', itemStyle: { color: '#10b981' } },
                    { value: 25000, name: 'Operating Costs', itemStyle: { color: '#ef4444' } },
                    { value: 15000, name: 'Taxes', itemStyle: { color: '#f59e0b' } }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }]
        };

        chart.setOption(option);
    }

    initDailySalesChart() {
        const chartElement = document.getElementById('dailySalesChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const option = {
            tooltip: {
                trigger: 'axis'
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM']
            },
            yAxis: {
                type: 'value'
            },
            series: [{
                name: 'Sales',
                type: 'bar',
                data: [2500, 3200, 2800, 4500, 3800, 4200, 3600, 2900, 2400],
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: '#f97316' },
                            { offset: 1, color: '#ea580c' }
                        ]
                    }
                }
            }]
        };

        chart.setOption(option);
    }

    initPaymentChart() {
        const chartElement = document.getElementById('paymentChart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const option = {
            tooltip: {
                trigger: 'item'
            },
            series: [{
                name: 'Payment Methods',
                type: 'pie',
                radius: '70%',
                data: [
                    { value: 45, name: 'Cash', itemStyle: { color: '#10b981' } },
                    { value: 35, name: 'Credit', itemStyle: { color: '#f97316' } },
                    { value: 20, name: 'Online', itemStyle: { color: '#3b82f6' } }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }]
        };

        chart.setOption(option);
    }

    // UI Updates
    updateUI() {
        this.updateDashboardMetrics();
        this.updateInventoryView();
        this.updateCustomerView();
        this.updateSalesView();
    }

    updateDashboardMetrics() {
        const totalSales = this.sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalItems = this.items.length;
        const totalCustomers = this.customers.length;
        const totalProfit = this.calculateTotalProfit();

        const elements = {
            'totalSales': `₨ ${totalSales.toLocaleString()}`,
            'totalItems': totalItems,
            'totalCustomers': totalCustomers,
            'netProfit': `₨ ${totalProfit.toLocaleString()}`
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }

    calculateTotalProfit() {
        return this.sales.reduce((profit, sale) => {
            const saleProfit = sale.items.reduce((itemProfit, item) => {
                const inventoryItem = this.items.find(i => i.id === item.itemId);
                return itemProfit + (item.price - inventoryItem.costPrice) * item.quantity;
            }, 0);
            return profit + saleProfit;
        }, 0);
    }

    updateInventoryView() {
        if (!document.getElementById('itemsGrid')) return;

        const totalProducts = this.items.length;
        const inStockItems = this.items.filter(item => item.quantity > item.minStock).length;
        const lowStockItems = this.items.filter(item => item.quantity <= item.minStock && item.quantity > 0).length;
        const outOfStockItems = this.items.filter(item => item.quantity === 0).length;

        const elements = {
            'totalProducts': totalProducts,
            'inStockItems': inStockItems,
            'lowStockItems': lowStockItems,
            'outOfStockItems': outOfStockItems
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });

        this.renderInventoryItems();
    }

    renderInventoryItems() {
        const gridContainer = document.getElementById('itemsGrid');
        const listContainer = document.getElementById('itemsListBody');
        
        if (!gridContainer && !listContainer) return;

        if (gridContainer) {
            gridContainer.innerHTML = this.items.map(item => this.createItemCard(item)).join('');
        }

        if (listContainer) {
            listContainer.innerHTML = this.items.map(item => this.createItemRow(item)).join('');
        }
    }

    createItemCard(item) {
        const stockStatus = this.getStockStatus(item);
        const stockClass = stockStatus === 'low' ? 'low-stock' : stockStatus === 'out' ? 'out-of-stock' : '';
        
        return `
            <div class="item-card bg-white rounded-xl shadow-lg p-4 ${stockClass}" data-item-id="${item.id}">
                <div class="aspect-w-16 aspect-h-12 mb-4">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-32 object-cover rounded-lg">
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">${item.name}</h3>
                <div class="flex justify-between items-center mb-2">
                    <span class="text-sm text-gray-600">${this.getCategoryName(item.category)}</span>
                    <span class="stock-indicator stock-${stockStatus}"></span>
                </div>
                <div class="flex justify-between items-center mb-3">
                    <span class="text-lg font-bold text-orange-600">₨ ${item.sellingPrice.toLocaleString()}</span>
                    <span class="text-sm text-gray-500">Stock: ${item.quantity}</span>
                </div>
                <div class="flex space-x-2">
                    <button class="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 px-3 rounded-lg text-sm font-medium" onclick="businessManager.editItem(${item.id})">
                        Edit
                    </button>
                    <button class="bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm" onclick="businessManager.deleteItem(${item.id})">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }

    createItemRow(item) {
        const stockStatus = this.getStockStatus(item);
        
        return `
            <tr class="transaction-item">
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <img src="${item.image}" alt="${item.name}" class="w-10 h-10 rounded-lg object-cover">
                        <div class="ml-4">
                            <div class="text-sm font-medium text-gray-900">${item.name}</div>
                            <div class="text-sm text-gray-500">${this.getCategoryName(item.category)}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${this.getCategoryName(item.category)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₨ ${item.sellingPrice.toLocaleString()}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="stock-indicator stock-${stockStatus}"></span>
                    <span class="text-sm text-gray-900">${item.quantity}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button class="text-orange-600 hover:text-orange-900 mr-3" onclick="businessManager.editItem(${item.id})">Edit</button>
                    <button class="text-red-600 hover:text-red-900" onclick="businessManager.deleteItem(${item.id})">Delete</button>
                </td>
            </tr>
        `;
    }

    getStockStatus(item) {
        if (item.quantity === 0) return 'out';
        if (item.quantity <= item.minStock) return 'low';
        return 'high';
    }

    getCategoryName(category) {
        const categories = {
            'mobile': 'Mobile Phones',
            'accessories': 'Accessories',
            'electronics': 'Electronics',
            'other': 'Other'
        };
        return categories[category] || category;
    }

    // Sales Management
    startNewSale() {
        this.cart = [];
        this.updateCartDisplay();
        this.loadAvailableItems();
    }

    loadAvailableItems() {
        const container = document.getElementById('availableItems');
        if (!container) return;

        container.innerHTML = this.items.map(item => `
            <div class="item-select p-3 border border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-colors" 
                 data-item-id="${item.id}" onclick="businessManager.addToCart(${item.id})">
                <div class="text-center">
                    <img src="${item.image}" alt="${item.name}" class="w-12 h-12 mx-auto mb-2 rounded object-cover">
                    <div class="text-sm font-medium">${item.name}</div>
                    <div class="text-xs text-gray-500">₨ ${item.sellingPrice}</div>
                    <div class="text-xs text-gray-400">Stock: ${item.quantity}</div>
                </div>
            </div>
        `).join('');
    }

    addToCart(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item || item.quantity <= 0) {
            this.showNotification('Item out of stock!', 'error');
            return;
        }

        const existingItem = this.cart.find(cartItem => cartItem.id === itemId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: item.id,
                name: item.name,
                price: item.sellingPrice,
                quantity: 1,
                image: item.image
            });
        }

        this.updateCartDisplay();
        this.showNotification(`${item.name} added to cart`, 'success');
    }

    updateCartDisplay() {
        const cartContainer = document.getElementById('cartItems');
        const subtotalElement = document.getElementById('subtotal');
        const taxElement = document.getElementById('tax');
        const totalElement = document.getElementById('totalAmount');
        const completeBtn = document.getElementById('completeSaleBtn');

        if (!cartContainer) return;

        if (this.cart.length === 0) {
            cartContainer.innerHTML = `
                <div class="text-center text-gray-500 py-8">
                    <div class="text-4xl mb-2">🛒</div>
                    <p>Cart is empty</p>
                    <p class="text-sm">Add items to start sale</p>
                </div>
            `;
            if (completeBtn) completeBtn.disabled = true;
        } else {
            cartContainer.innerHTML = this.cart.map(item => `
                <div class="cart-item flex items-center p-3 bg-gray-50 rounded-lg">
                    <img src="${item.image}" alt="${item.name}" class="w-10 h-10 rounded object-cover">
                    <div class="flex-1 ml-3">
                        <div class="text-sm font-medium">${item.name}</div>
                        <div class="text-xs text-gray-500">₨ ${item.price} × ${item.quantity}</div>
                    </div>
                    <div class="text-sm font-semibold">₨ ${(item.price * item.quantity).toLocaleString()}</div>
                    <button class="ml-2 text-red-500 hover:text-red-700" onclick="businessManager.removeFromCart(${item.id})">×</button>
                </div>
            `).join('');
            
            if (completeBtn) completeBtn.disabled = false;
        }

        // Calculate totals
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.13;
        const total = subtotal + tax;

        if (subtotalElement) subtotalElement.textContent = `₨ ${subtotal.toLocaleString()}`;
        if (taxElement) taxElement.textContent = `₨ ${tax.toLocaleString()}`;
        if (totalElement) totalElement.textContent = `₨ ${total.toLocaleString()}`;
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.updateCartDisplay();
    }

    clearCart() {
        this.cart = [];
        this.updateCartDisplay();
        this.showNotification('Cart cleared', 'info');
    }

    selectPaymentMethod(method) {
        document.querySelectorAll('.payment-method').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelector(`[data-method="${method}"]`).classList.add('selected');
    }

    completeSale() {
        if (this.cart.length === 0) {
            this.showNotification('Cart is empty', 'error');
            return;
        }

        const customerSelect = document.getElementById('customerSelect');
        const selectedPaymentMethod = document.querySelector('.payment-method.selected');
        
        if (!customerSelect || !customerSelect.value) {
            this.showNotification('Please select a customer', 'error');
            return;
        }

        if (!selectedPaymentMethod) {
            this.showNotification('Please select payment method', 'error');
            return;
        }

        // Create sale record
        const sale = {
            id: Date.now(),
            customerId: parseInt(customerSelect.value),
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            paymentMethod: selectedPaymentMethod.dataset.method,
            date: new Date(),
            status: 'completed'
        };

        // Update inventory
        this.cart.forEach(cartItem => {
            const inventoryItem = this.items.find(item => item.id === cartItem.id);
            if (inventoryItem) {
                inventoryItem.quantity -= cartItem.quantity;
            }
        });

        // Add to sales and transactions
        this.sales.push(sale);
        this.transactions.push({
            id: Date.now() + 1,
            customerId: sale.customerId,
            type: 'sale',
            amount: sale.total,
            date: new Date(),
            description: `Sale completed`
        });

        // Update customer balance
        const customer = this.customers.find(c => c.id === sale.customerId);
        if (customer && sale.paymentMethod === 'credit') {
            customer.balance -= sale.total;
        }

        this.saveData();
        this.showReceipt(sale);
        this.clearCart();
        this.updateUI();
        
        this.showNotification('Sale completed successfully!', 'success');
    }

    showReceipt(sale) {
        const modal = document.getElementById('receiptModal');
        if (!modal) return;

        const customer = this.customers.find(c => c.id === sale.customerId);
        
        document.getElementById('receiptNumber').textContent = sale.id;
        document.getElementById('receiptDate').textContent = new Date().toLocaleDateString();
        document.getElementById('receiptCustomer').textContent = customer ? customer.businessName : 'Cash Customer';
        document.getElementById('receiptPayment').textContent = sale.paymentMethod;

        const receiptItems = document.getElementById('receiptItems');
        receiptItems.innerHTML = sale.items.map(item => `
            <div class="flex justify-between text-sm">
                <span>${item.name} × ${item.quantity}</span>
                <span>₨ ${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `).join('');

        const subtotal = sale.total;
        const tax = subtotal * 0.13;
        const total = subtotal + tax;

        document.getElementById('receiptSubtotal').textContent = `₨ ${subtotal.toLocaleString()}`;
        document.getElementById('receiptTax').textContent = `₨ ${tax.toLocaleString()}`;
        document.getElementById('receiptTotal').textContent = `₨ ${total.toLocaleString()}`;

        modal.classList.remove('hidden');
    }

    // Customer Management
    updateCustomerView() {
        if (!document.getElementById('customerCards')) return;

        const totalCustomers = this.customers.length;
        const activeCustomers = this.customers.filter(c => c.lastTransaction && c.lastTransaction !== '1 week ago').length;
        const totalReceivable = Math.abs(this.customers.reduce((sum, c) => sum + (c.balance < 0 ? c.balance : 0), 0));
        const overdueAccounts = this.customers.filter(c => c.balance < -c.creditLimit * 0.8).length;

        const elements = {
            'totalCustomers': totalCustomers,
            'activeCustomers': activeCustomers,
            'totalReceivable': `₨ ${totalReceivable.toLocaleString()}`,
            'overdueAccounts': overdueAccounts
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });

        this.renderCustomerCards();
    }

    renderCustomerCards() {
        const container = document.getElementById('customerCards');
        if (!container) return;

        container.innerHTML = this.customers.map(customer => {
            const balanceClass = customer.balance < 0 ? 'balance-negative' : customer.balance > 0 ? 'balance-positive' : 'balance-zero';
            const creditUsed = Math.abs(customer.balance) / customer.creditLimit * 100;
            const isOverdue = customer.balance < -customer.creditLimit * 0.8;
            
            return `
                <div class="customer-card ${isOverdue ? 'credit-limit' : ''} bg-white rounded-xl shadow-lg p-6 cursor-pointer" 
                     onclick="businessManager.showCustomerDetail(${customer.id})">
                    <div class="flex items-center mb-4">
                        <img src="${customer.image}" alt="${customer.businessName}" class="w-12 h-12 rounded-full object-cover">
                        <div class="ml-4">
                            <h3 class="font-semibold text-gray-800">${customer.businessName}</h3>
                            <p class="text-sm text-gray-600">${customer.contactPerson}</p>
                        </div>
                        ${isOverdue ? '<div class="notification-dot w-3 h-3 bg-red-500 rounded-full ml-auto"></div>' : ''}
                    </div>
                    
                    <div class="space-y-3">
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Current Balance:</span>
                            <span class="font-semibold ${balanceClass}">₨ ${Math.abs(customer.balance).toLocaleString()}</span>
                        </div>
                        
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Credit Limit:</span>
                            <span class="font-medium">₨ ${customer.creditLimit.toLocaleString()}</span>
                        </div>
                        
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="credit-progress ${creditUsed > 80 ? 'bg-red-500' : creditUsed > 60 ? 'bg-yellow-500' : 'bg-green-500'} h-2 rounded-full" 
                                 style="width: ${Math.min(creditUsed, 100)}%"></div>
                        </div>
                        
                        <div class="flex justify-between items-center text-xs text-gray-500">
                            <span>Last: ${customer.lastTransaction}</span>
                            <span>${creditUsed.toFixed(1)}% used</span>
                        </div>
                    </div>
                    
                    <div class="flex space-x-2 mt-4">
                        <button class="payment-btn flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium" 
                                onclick="event.stopPropagation(); businessManager.showPaymentModal(${customer.id})">
                            💰 Payment
                        </button>
                        <button class="payment-btn flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 px-3 rounded-lg text-sm font-medium"
                                onclick="event.stopPropagation(); businessManager.newCustomerSale(${customer.id})">
                            🛒 Sale
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    showCustomerDetail(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return;

        const modal = document.getElementById('customerDetailModal');
        if (!modal) return;

        // Populate customer details
        document.getElementById('customerDetailName').textContent = customer.businessName;
        document.getElementById('customerDetailName2').textContent = customer.businessName;
        document.getElementById('customerDetailPhone').textContent = customer.phone;
        document.getElementById('customerDetailImage').src = customer.image;
        document.getElementById('customerDetailCreditLimit').textContent = `₨ ${customer.creditLimit.toLocaleString()}`;
        document.getElementById('customerDetailBalance').textContent = `₨ ${Math.abs(customer.balance).toLocaleString()}`;
        document.getElementById('customerDetailAvailableCredit').textContent = `₨ ${(customer.creditLimit - Math.abs(customer.balance)).toLocaleString()}`;
        document.getElementById('customerDetailLastTransaction').textContent = customer.lastTransaction;

        // Populate transaction history
        const customerTransactions = this.transactions.filter(t => t.customerId === customerId);
        const historyContainer = document.getElementById('transactionHistory');
        
        historyContainer.innerHTML = customerTransactions.map(transaction => {
            const isSale = transaction.type === 'sale';
            const icon = isSale ? '💰' : '💳';
            const color = isSale ? 'text-red-600' : 'text-green-600';
            const sign = isSale ? '-' : '+';
            
            return `
                <div class="transaction-item flex items-center p-3 bg-gray-50 rounded-lg">
                    <div class="text-2xl mr-3">${icon}</div>
                    <div class="flex-1">
                        <div class="font-medium">${transaction.description}</div>
                        <div class="text-sm text-gray-500">${new Date(transaction.date).toLocaleDateString()}</div>
                    </div>
                    <div class="text-right">
                        <div class="font-semibold ${color}">${sign}₨ ${transaction.amount.toLocaleString()}</div>
                        <div class="text-sm text-gray-500">Balance: ₨ ${Math.abs(transaction.balance).toLocaleString()}</div>
                    </div>
                </div>
            `;
        }).join('');

        modal.classList.remove('hidden');
    }

    showPaymentModal(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return;

        const modal = document.getElementById('paymentModal');
        if (!modal) return;

        document.getElementById('paymentCustomer').value = customer.businessName;
        document.getElementById('paymentCurrentBalance').value = `₨ ${Math.abs(customer.balance).toLocaleString()}`;
        
        modal.dataset.customerId = customerId;
        modal.classList.remove('hidden');
    }

    handlePaymentSubmit(e) {
        e.preventDefault();
        
        const modal = document.getElementById('paymentModal');
        const customerId = parseInt(modal.dataset.customerId);
        const amount = parseFloat(document.getElementById('paymentAmount').value);
        const method = document.getElementById('paymentMethod').value;
        const notes = document.getElementById('paymentNotes').value;

        if (!amount || amount <= 0) {
            this.showNotification('Please enter a valid amount', 'error');
            return;
        }

        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return;

        // Update customer balance
        customer.balance += amount;

        // Add transaction record
        this.transactions.push({
            id: Date.now(),
            customerId: customerId,
            type: 'payment',
            amount: amount,
            balance: customer.balance,
            date: new Date(),
            description: notes || `Payment received - ${method}`
        });

        this.saveData();
        this.updateUI();
        this.closeModal(modal);
        
        this.showNotification(`Payment of ₨ ${amount.toLocaleString()} recorded successfully!`, 'success');
    }

    // Modal Management
    showAddSaleModal() {
        const modal = document.getElementById('addSaleModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    showAddItemModal() {
        const modal = document.getElementById('itemModal');
        if (modal) {
            document.getElementById('itemModalTitle').textContent = 'Add New Item';
            document.getElementById('itemForm').reset();
            modal.classList.remove('hidden');
        }
    }

    showAddCustomerModal() {
        const modal = document.getElementById('customerModal');
        if (modal) {
            document.getElementById('customerForm').reset();
            modal.classList.remove('hidden');
        }
    }

    closeModal(modal) {
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' :
            type === 'warning' ? 'bg-yellow-500' :
            'bg-blue-500'
        }`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });

        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInQuad',
                complete: () => notification.remove()
            });
        }, 3000);
    }

    startRealTimeUpdates() {
        // Update time-sensitive information every minute
        setInterval(() => {
            this.updateTimeStamps();
        }, 60000);

        // Simulate real-time data updates
        setInterval(() => {
            this.simulateDataUpdate();
        }, 30000);
    }

    updateTimeStamps() {
        // Update relative time displays
        const timeElements = document.querySelectorAll('[data-time]');
        timeElements.forEach(element => {
            // Update relative time calculations
        });
    }

    simulateDataUpdate() {
        // Simulate small changes in metrics for demo purposes
        const salesElement = document.getElementById('totalSales');
        if (salesElement) {
            const currentValue = parseInt(salesElement.textContent.replace(/[₨,]/g, ''));
            const newValue = currentValue + Math.floor(Math.random() * 1000);
            salesElement.textContent = `₨ ${newValue.toLocaleString()}`;
        }
    }
}

// Initialize the application
let businessManager;

document.addEventListener('DOMContentLoaded', () => {
    businessManager = new BusinessManager();
});

// Global functions for onclick handlers
window.businessManager = {
    addToCart: (itemId) => businessManager.addToCart(itemId),
    removeFromCart: (itemId) => businessManager.removeFromCart(itemId),
    editItem: (itemId) => businessManager.editItem(itemId),
    deleteItem: (itemId) => businessManager.deleteItem(itemId),
    showCustomerDetail: (customerId) => businessManager.showCustomerDetail(customerId),
    showPaymentModal: (customerId) => businessManager.showPaymentModal(customerId),
    newCustomerSale: (customerId) => businessManager.newCustomerSale(customerId)
};