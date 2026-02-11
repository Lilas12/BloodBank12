// // // // // /* eslint-disable react-hooks/exhaustive-deps */
// // // // // /* eslint-disable no-unused-vars */
// // // // // import React, { useState, useEffect } from 'react';
// // // // // import Header from '../../components/layout/Header';
// // // // // import '../../styles/main.css';
// // // // // import '../../styles/blood-sales.css';

// // // // // const BloodSalesPage = () => {
// // // // //   // قائمة مستشفيات درعا
// // // // //   const hospitals = [
// // // // //     'مستشفى درعا الوطني',
// // // // //     'مستشفى الصنمين',
// // // // //     'مستشفى الشيخ مسكين',
// // // // //     'مستشفى ازرع',
// // // // //     'مستشفى النزهة',
// // // // //     'مستشفى الهضاب',
// // // // //     'مستشفى الأمل',
// // // // //     'مستشفى السلام',
// // // // //     'مستشفى الرحمة',
// // // // //     'مستشفى الحكمة',
// // // // //     'مستشفى الرعاية',
// // // // //     'مستشفى الشفاء',
// // // // //     'مركز درعا الطبي',
// // // // //     'مستشفى الأطفال',
// // // // //     'مستشفى الولادة'
// // // // //   ];

// // // // //   // أنواع منتجات الدم (المنتجات المتاحة للبيع فقط)
// // // // //   const bloodProducts = [
// // // // //     { value: 'whole_blood', label: 'دم كامل', unit: 'وحدة' },
// // // // //     { value: 'plasma', label: 'بلازما', unit: 'كيس (250 مل)' },
// // // // //     { value: 'platelets', label: 'صفائح دموية', unit: 'وحدة' }
// // // // //   ];

// // // // //   // درجات الاستعجال
// // // // //   const urgencyLevels = [
// // // // //     { value: 'critical', label: 'حرجة - يحتاج نقل فوري', color: '#DC2626' },
// // // // //     { value: 'high', label: 'عالية - خلال ساعتين', color: '#F59E0B' },
// // // // //     { value: 'medium', label: 'متوسطة - خلال 6 ساعات', color: '#3B82F6' },
// // // // //     { value: 'low', label: 'منخفضة - روتيني', color: '#10B981' }
// // // // //   ];

// // // // //   // أسباب الطلب
// // // // //   const requestReasons = [
// // // // //     'عملية جراحية',
// // // // //     'حادث مروري',
// // // // //     'نزيف داخلي',
// // // // //     'ولادة',
// // // // //     'علاج السرطان',
// // // // //     'فقر دم حاد',
// // // // //     'مرض مزمن',
// // // // //     'حروق',
// // // // //     'أخرى'
// // // // //   ];

// // // // //   // بيانات مخزون الدم الحقيقي (للمنتجات الثلاثة فقط)
// // // // //   const initialBloodInventory = {
// // // // //     'whole_blood': {
// // // // //       'A+': 45,
// // // // //       'A-': 15,
// // // // //       'B+': 38,
// // // // //       'B-': 22,
// // // // //       'AB+': 12,
// // // // //       'AB-': 8,
// // // // //       'O+': 62,
// // // // //       'O-': 29
// // // // //     },
// // // // //     'plasma': {
// // // // //       'A+': 25,
// // // // //       'A-': 8,
// // // // //       'B+': 20,
// // // // //       'B-': 12,
// // // // //       'AB+': 15,
// // // // //       'AB-': 6,
// // // // //       'O+': 35,
// // // // //       'O-': 18
// // // // //     },
// // // // //     'platelets': {
// // // // //       'A+': 30,
// // // // //       'A-': 10,
// // // // //       'B+': 25,
// // // // //       'B-': 15,
// // // // //       'AB+': 18,
// // // // //       'AB-': 7,
// // // // //       'O+': 40,
// // // // //       'O-': 20
// // // // //     }
// // // // //   };

// // // // //   // حالة المخزون
// // // // //   const [bloodInventory, setBloodInventory] = useState(initialBloodInventory);

// // // // //   // تحديد السعر حسب نوع المستشفى ونوع المنتج
// // // // //   const getPriceByProductAndHospital = (productType, hospitalName) => {
// // // // //     // قائمة المستشفيات الحكومية
// // // // //     const governmentHospitals = [
// // // // //       'مستشفى درعا الوطني',
// // // // //       'مستشفى الصنمين',
// // // // //       'مستشفى الشيخ مسكين',
// // // // //       'مستشفى ازرع',
// // // // //       'مركز درعا الطبي',
// // // // //       'مستشفى الأطفال',
// // // // //       'مستشفى الولادة'
// // // // //     ];

// // // // //     // قائمة المستشفيات الخاصة
// // // // //     const privateHospitals = [
// // // // //       'مستشفى النزهة',
// // // // //       'مستشفى الهضاب',
// // // // //       'مستشفى الأمل',
// // // // //       'مستشفى السلام',
// // // // //       'مستشفى الرحمة',
// // // // //       'مستشفى الحكمة',
// // // // //       'مستشفى الرعاية',
// // // // //       'مستشفى الشفاء'
// // // // //     ];

// // // // //     // الأسعار حسب نوع المنتج (للمنتجات الثلاثة فقط)
// // // // //     const productPrices = {
// // // // //       'whole_blood': {
// // // // //         government: 60000,   // سعر الدم الكامل للمستشفيات الحكومية
// // // // //         private: 200000      // سعر الدم الكامل للمستشفيات الخاصة
// // // // //       },
// // // // //       'plasma': {
// // // // //         government: 80000,   // سعر البلازما للمستشفيات الحكومية
// // // // //         private: 240000      // سعر البلازما للمستشفيات الخاصة
// // // // //       },
// // // // //       'platelets': {
// // // // //         government: 150000,   // سعر الصفائح للمستشفيات الحكومية
// // // // //         private: 425000      // سعر الصفائح للمستشفيات الخاصة
// // // // //       }
// // // // //     };

// // // // //     const isGovernment = governmentHospitals.includes(hospitalName);
// // // // //     const hospitalType = isGovernment ? 'government' : 'private';

// // // // //     // الحصول على السعر المناسب للمنتج ونوع المستشفى
// // // // //     return productPrices[productType]?.[hospitalType] ||
// // // // //            (isGovernment ? 60000 : 200000); // سعر افتراضي
// // // // //   };

// // // // //   // تحديد نوع المستشفى
// // // // //   const getHospitalType = (hospitalName) => {
// // // // //     const governmentHospitals = [
// // // // //       'مستشفى درعا الوطني',
// // // // //       'مستشفى الصنمين',
// // // // //       'مستشفى الشيخ مسكين',
// // // // //       'مستشفى ازرع',
// // // // //       'مركز درعا الطبي',
// // // // //       'مستشفى الأطفال',
// // // // //       'مستشفى الولادة'
// // // // //     ];

// // // // //     if (governmentHospitals.includes(hospitalName)) {
// // // // //       return 'مستشفى حكومي';
// // // // //     } else {
// // // // //       return 'مستشفى خاص';
// // // // //     }
// // // // //   };

// // // // //   // بيانات مبيعات الدم المعدلة
// // // // //   const [sales, setSales] = useState([
// // // // //     {
// // // // //       id: 'SALE001',
// // // // //       invoiceNo: 'INV-2024-001',
// // // // //       customerName: 'مستشفى درعا الوطني',
// // // // //       customerType: 'مستشفى حكومي',
// // // // //       date: '2024-01-20',
// // // // //       time: '10:30',
// // // // //       productType: 'whole_blood',
// // // // //       productName: 'دم كامل',
// // // // //       bloodType: 'A+',
// // // // //       quantity: 5,
// // // // //       unit: 'وحدة',
// // // // //       unitPrice: 60000,
// // // // //       discount: 0,
// // // // //       tax: 0,
// // // // //       totalAmount: 300000,
// // // // //       paymentMethod: 'شيك',
// // // // //       paymentStatus: 'مدفوع',
// // // // //       deliveryStatus: 'تم التسليم',
// // // // //       salesPerson: 'أحمد محمود',
// // // // //       notes: 'طلب عاجل للعمليات',

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: {
// // // // //         patientName: 'محمد أحمد',
// // // // //         nationalId: '1234567890',
// // // // //         phoneNumber: '0991234567',
// // // // //         age: 45,
// // // // //         gender: 'ذكر'
// // // // //       },
// // // // //       urgencyLevel: 'critical',
// // // // //       urgencyLabel: 'حرجة - يحتاج نقل فوري',
// // // // //       requestReason: 'عملية جراحية',
// // // // //       caseDetails: 'عملية قلب مفتوح - المريض يعاني من نزيف حاد'
// // // // //     },
// // // // //     {
// // // // //       id: 'SALE002',
// // // // //       invoiceNo: 'INV-2024-002',
// // // // //       customerName: 'مستشفى الصنمين',
// // // // //       customerType: 'مستشفى حكومي',
// // // // //       date: '2024-01-19',
// // // // //       time: '14:45',
// // // // //       productType: 'plasma',
// // // // //       productName: 'بلازما',
// // // // //       bloodType: 'O-',
// // // // //       quantity: 3,
// // // // //       unit: 'كيس (250 مل)',
// // // // //       unitPrice: 80000,
// // // // //       discount: 0,
// // // // //       tax: 0,
// // // // //       totalAmount: 240000,
// // // // //       paymentMethod: 'نقدي',
// // // // //       paymentStatus: 'مدفوع',
// // // // //       deliveryStatus: 'تم التسليم',
// // // // //       salesPerson: 'سارة علي',
// // // // //       notes: 'طلب روتيني',

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: {
// // // // //         patientName: 'سعاد محمد',
// // // // //         nationalId: '0987654321',
// // // // //         phoneNumber: '0997654321',
// // // // //         age: 32,
// // // // //         gender: 'أنثى'
// // // // //       },
// // // // //       urgencyLevel: 'medium',
// // // // //       urgencyLabel: 'متوسطة - خلال 6 ساعات',
// // // // //       requestReason: 'ولادة',
// // // // //       caseDetails: 'عملية قيصرية مع فقدان دم متوقع'
// // // // //     },
// // // // //     {
// // // // //       id: 'SALE003',
// // // // //       invoiceNo: 'INV-2024-003',
// // // // //       customerName: 'مستشفى النزهة',
// // // // //       customerType: 'مستشفى خاص',
// // // // //       date: '2024-01-18',
// // // // //       time: '11:15',
// // // // //       productType: 'platelets',
// // // // //       productName: 'صفائح دموية',
// // // // //       bloodType: 'B+',
// // // // //       quantity: 8,
// // // // //       unit: 'وحدة',
// // // // //       unitPrice: 425000,
// // // // //       discount: 5000,
// // // // //       tax: 0,
// // // // //       totalAmount: 3395000,
// // // // //       paymentMethod: 'شيك',
// // // // //       paymentStatus: 'مدفوع',
// // // // //       deliveryStatus: 'قيد التسليم',
// // // // //       salesPerson: 'محمد حسن',
// // // // //       notes: 'طلب كبير للعمليات القادمة',

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: {
// // // // //         patientName: 'علي خالد',
// // // // //         nationalId: '1122334455',
// // // // //         phoneNumber: '0991122334',
// // // // //         age: 28,
// // // // //         gender: 'ذكر'
// // // // //       },
// // // // //       urgencyLevel: 'high',
// // // // //       urgencyLabel: 'عالية - خلال ساعتين',
// // // // //       requestReason: 'حادث مروري',
// // // // //       caseDetails: 'حادث مروري - كسور متعددة مع نزيف داخلي'
// // // // //     },
// // // // //     {
// // // // //       id: 'SALE004',
// // // // //       invoiceNo: 'INV-2024-004',
// // // // //       customerName: 'مستشفى الأمل',
// // // // //       customerType: 'مستشفى خاص',
// // // // //       date: '2024-01-17',
// // // // //       time: '09:00',
// // // // //       productType: 'whole_blood',
// // // // //       productName: 'دم كامل',
// // // // //       bloodType: 'AB+',
// // // // //       quantity: 2,
// // // // //       unit: 'وحدة',
// // // // //       unitPrice: 200000,
// // // // //       discount: 0,
// // // // //       tax: 0,
// // // // //       totalAmount: 400000,
// // // // //       paymentMethod: 'نقدي',
// // // // //       paymentStatus: 'مدفوع جزئياً',
// // // // //       deliveryStatus: 'تم التسليم',
// // // // //       salesPerson: 'خالد إبراهيم',
// // // // //       notes: 'طلب خاص',

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: {
// // // // //         patientName: 'فاطمة عمر',
// // // // //         nationalId: '5566778899',
// // // // //         phoneNumber: '0995566778',
// // // // //         age: 65,
// // // // //         gender: 'أنثى'
// // // // //       },
// // // // //       urgencyLevel: 'critical',
// // // // //       urgencyLabel: 'حرجة - يحتاج نقل فوري',
// // // // //       requestReason: 'علاج السرطان',
// // // // //       caseDetails: 'مريضة سرطان تتعالج بالكيماوي - تحتاج نقل دم دوري'
// // // // //     }
// // // // //   ]);

// // // // //   // حالة للنموذج الجديد
// // // // //   const [showAddModal, setShowAddModal] = useState(false);
// // // // //   const [showPrintModal, setShowPrintModal] = useState(false);
// // // // //   const [lastInvoice, setLastInvoice] = useState(null);
// // // // //   const [newSale, setNewSale] = useState({
// // // // //     customerName: 'مستشفى درعا الوطني',
// // // // //     customerType: 'مستشفى حكومي',
// // // // //     productType: 'whole_blood',
// // // // //     productName: 'دم كامل',
// // // // //     bloodType: 'A+',
// // // // //     quantity: 1,
// // // // //     unit: 'وحدة',
// // // // //     unitPrice: 60000,
// // // // //     discount: 0,
// // // // //     paymentMethod: 'نقدي',
// // // // //     deliveryAddress: '',
// // // // //     notes: '',

// // // // //     // معلومات المريض الجديدة
// // // // //     patientInfo: {
// // // // //       patientName: '',
// // // // //       nationalId: '',
// // // // //       phoneNumber: '',
// // // // //       age: '',
// // // // //       gender: 'ذكر'
// // // // //     },
// // // // //     urgencyLevel: 'medium',
// // // // //     urgencyLabel: 'متوسطة - خلال 6 ساعات',
// // // // //     requestReason: 'عملية جراحية',
// // // // //     caseDetails: ''
// // // // //   });

// // // // //   // حالة للبحث
// // // // //   const [searchTerm, setSearchTerm] = useState('');

// // // // //   // إحصائيات المبيعات
// // // // //   const [salesStats, setSalesStats] = useState({
// // // // //     totalSales: 0,
// // // // //     totalRevenue: 0,
// // // // //     todayRevenue: 0,
// // // // //     pendingPayments: 0,
// // // // //     averageSale: 0,
// // // // //     topProduct: ''
// // // // //   });

// // // // //   // تحديث الإحصائيات
// // // // //   useEffect(() => {
// // // // //     const today = new Date().toISOString().split('T')[0];

// // // // //     const stats = {
// // // // //       totalSales: sales.length,
// // // // //       totalRevenue: sales.reduce((sum, sale) => sum + sale.totalAmount, 0),
// // // // //       todayRevenue: sales
// // // // //         .filter(sale => sale.date === today)
// // // // //         .reduce((sum, sale) => sum + sale.totalAmount, 0),
// // // // //       pendingPayments: sales
// // // // //         .filter(sale => sale.paymentStatus === 'غير مدفوع' || sale.paymentStatus === 'مدفوع جزئياً')
// // // // //         .reduce((sum, sale) => sum + sale.totalAmount, 0),
// // // // //       averageSale: sales.length > 0 ?
// // // // //         Math.round(sales.reduce((sum, sale) => sum + sale.totalAmount, 0) / sales.length) : 0
// // // // //     };

// // // // //     // حساب أكثر منتج مطلوب
// // // // //     const productCounts = {};
// // // // //     sales.forEach(sale => {
// // // // //       productCounts[sale.productName] = (productCounts[sale.productName] || 0) + sale.quantity;
// // // // //     });

// // // // //     const topProduct = Object.keys(productCounts).reduce((a, b) =>
// // // // //       productCounts[a] > productCounts[b] ? a : b, '');

// // // // //     stats.topProduct = topProduct;
// // // // //     setSalesStats(stats);
// // // // //   }, [sales]);

// // // // //   // تصفية المبيعات حسب البحث
// // // // //   const filteredSales = sales.filter(sale => {
// // // // //     // البحث باسم المستشفى فقط
// // // // //     if (searchTerm && !sale.customerName.includes(searchTerm)) {
// // // // //       return false;
// // // // //     }

// // // // //     return true;
// // // // //   });

// // // // //   // فصائل الدم
// // // // //   const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// // // // //   // طرق الدفع (نقدي وشيك فقط)
// // // // //   const paymentMethods = ['نقدي', 'شيك'];

// // // // //   // الجنس
// // // // //   const genders = ['ذكر', 'أنثى'];

// // // // //   // دالة التحقق من المخزون قبل البيع
// // // // //   const checkBloodStock = (productType, bloodType, quantity) => {
// // // // //     const currentStock = bloodInventory[productType]?.[bloodType];

// // // // //     if (currentStock === undefined) {
// // // // //       const productName = productType === 'whole_blood' ? 'دم كامل' :
// // // // //                          productType === 'plasma' ? 'بلازما' :
// // // // //                          productType === 'platelets' ? 'صفائح دموية' : 'المنتج';

// // // // //       return {
// // // // //         success: false,
// // // // //         message: `❌ ${productName} - فصيلة ${bloodType} غير موجودة في المخزون`
// // // // //       };
// // // // //     }

// // // // //     if (currentStock <= 0) {
// // // // //       const productName = productType === 'whole_blood' ? 'دم كامل' :
// // // // //                          productType === 'plasma' ? 'بلازما' :
// // // // //                          productType === 'platelets' ? 'صفائح دموية' : 'المنتج';

// // // // //       return {
// // // // //         success: false,
// // // // //         message: `❌ ${productName} - فصيلة ${bloodType} غير متاحة في المخزون`
// // // // //       };
// // // // //     }

// // // // //     if (quantity > currentStock) {
// // // // //       const productName = productType === 'whole_blood' ? 'دم كامل' :
// // // // //                          productType === 'plasma' ? 'بلازما' :
// // // // //                          productType === 'platelets' ? 'صفائح دموية' : 'المنتج';

// // // // //       return {
// // // // //         success: false,
// // // // //         message: `❌ المخزون غير كافي!\n\n${productName} - فصيلة ${bloodType}\n\nالطلب: ${quantity} وحدة\nالمخزون الحالي: ${currentStock} وحدة\n\nيرجى تقليل الكمية أو اختيار منتج/فصيلة أخرى`
// // // // //       };
// // // // //     }

// // // // //     if (currentStock < 10) {
// // // // //       const productName = productType === 'whole_blood' ? 'دم كامل' :
// // // // //                          productType === 'plasma' ? 'بلازما' :
// // // // //                          productType === 'platelets' ? 'صفائح دموية' : 'المنتج';

// // // // //       return {
// // // // //         success: true,
// // // // //         warning: true,
// // // // //         message: `⚠️ تحذير: مخزون ${productName} - ${bloodType} منخفض\nالمخزون الحالي: ${currentStock} وحدة فقط`
// // // // //       };
// // // // //     }

// // // // //     return {
// // // // //       success: true,
// // // // //       warning: false,
// // // // //       message: 'المخزون كافي'
// // // // //     };
// // // // //   };

// // // // //   // تحديث السعر والوحدة عند تغيير المنتج أو المستشفى
// // // // //   useEffect(() => {
// // // // //     const hospitalType = getHospitalType(newSale.customerName);
// // // // //     const price = getPriceByProductAndHospital(newSale.productType, newSale.customerName);
// // // // //     const product = bloodProducts.find(p => p.value === newSale.productType);
// // // // //     const urgency = urgencyLevels.find(u => u.value === newSale.urgencyLevel);

// // // // //     setNewSale({
// // // // //       ...newSale,
// // // // //       customerType: hospitalType,
// // // // //       productName: product?.label || 'دم كامل',
// // // // //       unit: product?.unit || 'وحدة',
// // // // //       unitPrice: price,
// // // // //       urgencyLabel: urgency?.label || 'متوسطة - خلال 6 ساعات'
// // // // //     });
// // // // //   }, [newSale.customerName, newSale.productType, newSale.urgencyLevel]);

// // // // //   // إضافة عملية بيع جديدة
// // // // //   const handleAddSale = () => {
// // // // //     // التحقق من الحقول المطلوبة
// // // // //     if (!newSale.customerName || !newSale.quantity || !newSale.unitPrice) {
// // // // //       alert('❌ يرجى ملء جميع الحقول المطلوبة');
// // // // //       return;
// // // // //     }

// // // // //     // التحقق من معلومات المريض
// // // // //     if (!newSale.patientInfo.patientName || !newSale.patientInfo.nationalId) {
// // // // //       alert('❌ يرجى إدخال اسم المريض والرقم الوطني');
// // // // //       return;
// // // // //     }

// // // // //     // التحقق من المخزون قبل البيع
// // // // //     const stockCheck = checkBloodStock(newSale.productType, newSale.bloodType, newSale.quantity);

// // // // //     if (!stockCheck.success) {
// // // // //       alert(stockCheck.message);
// // // // //       return;
// // // // //     }

// // // // //     // إذا كان هناك تحذير (مخزون منخفض)
// // // // //     if (stockCheck.warning) {
// // // // //       const userConfirmed = window.confirm(`${stockCheck.message}\n\nهل تريد الاستمرار في عملية البيع؟`);

// // // // //       if (!userConfirmed) {
// // // // //         return;
// // // // //       }
// // // // //     }

// // // // //     // حساب المبلغ الإجمالي
// // // // //     const subtotal = newSale.quantity * newSale.unitPrice;
// // // // //     const discountAmount = newSale.discount;
// // // // //     const totalAmount = subtotal - discountAmount;

// // // // //     // توليد رقم فاتورة
// // // // //     const invoiceNo = `INV-2024-${(sales.length + 1).toString().padStart(3, '0')}`;
// // // // //     const saleId = `SALE${(sales.length + 1).toString().padStart(3, '0')}`;
// // // // //     const today = new Date().toISOString().split('T')[0];
// // // // //     const now = new Date().toTimeString().split(':').slice(0, 2).join(':');

// // // // //     const newSaleRecord = {
// // // // //       id: saleId,
// // // // //       invoiceNo: invoiceNo,
// // // // //       customerName: newSale.customerName,
// // // // //       customerType: newSale.customerType,
// // // // //       date: today,
// // // // //       time: now,
// // // // //       productType: newSale.productType,
// // // // //       productName: newSale.productName,
// // // // //       bloodType: newSale.bloodType,
// // // // //       quantity: newSale.quantity,
// // // // //       unit: newSale.unit,
// // // // //       unitPrice: newSale.unitPrice,
// // // // //       discount: discountAmount,
// // // // //       tax: 0,
// // // // //       totalAmount: totalAmount,
// // // // //       paymentMethod: newSale.paymentMethod,
// // // // //       paymentStatus: 'مدفوع',
// // // // //       deliveryStatus: 'قيد التحضير',
// // // // //       salesPerson: 'المستخدم الحالي',
// // // // //       notes: newSale.notes,

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: newSale.patientInfo,
// // // // //       urgencyLevel: newSale.urgencyLevel,
// // // // //       urgencyLabel: newSale.urgencyLabel,
// // // // //       requestReason: newSale.requestReason,
// // // // //       caseDetails: newSale.caseDetails
// // // // //     };

// // // // //     // تحديث المخزون بعد البيع
// // // // //     const updatedInventory = { ...bloodInventory };
// // // // //     updatedInventory[newSale.productType][newSale.bloodType] -= newSale.quantity;
// // // // //     setBloodInventory(updatedInventory);

// // // // //     // إضافة البيع إلى القائمة
// // // // //     setSales([newSaleRecord, ...sales]);

// // // // //     // حفظ البيع في التقارير (LocalStorage)
// // // // //     saveSaleToReports(newSaleRecord);

// // // // //     // حفظ آخر فاتورة لعرضها للطباعة
// // // // //     setLastInvoice(newSaleRecord);

// // // // //     // إغلاق مودال البيع وفتح مودال الطباعة
// // // // //     setShowAddModal(false);
// // // // //     setShowPrintModal(true);

// // // // //     // إعادة تعيين النموذج
// // // // //     setNewSale({
// // // // //       customerName: 'مستشفى درعا الوطني',
// // // // //       customerType: 'مستشفى حكومي',
// // // // //       productType: 'whole_blood',
// // // // //       productName: 'دم كامل',
// // // // //       bloodType: 'A+',
// // // // //       quantity: 1,
// // // // //       unit: 'وحدة',
// // // // //       unitPrice: 60000,
// // // // //       discount: 0,
// // // // //       paymentMethod: 'نقدي',
// // // // //       deliveryAddress: '',
// // // // //       notes: '',

// // // // //       // معلومات المريض الجديدة
// // // // //       patientInfo: {
// // // // //         patientName: '',
// // // // //         nationalId: '',
// // // // //         phoneNumber: '',
// // // // //         age: '',
// // // // //         gender: 'ذكر'
// // // // //       },
// // // // //       urgencyLevel: 'medium',
// // // // //       urgencyLabel: 'متوسطة - خلال 6 ساعات',
// // // // //       requestReason: 'عملية جراحية',
// // // // //       caseDetails: ''
// // // // //     });
// // // // //   };

// // // // //   // حفظ البيع في التقارير
// // // // //   const saveSaleToReports = (saleRecord) => {
// // // // //     try {
// // // // //       const existingReports = JSON.parse(localStorage.getItem('bloodBankReports')) || [];

// // // // //       const salesReport = {
// // // // //         id: `RPT-${Date.now()}`,
// // // // //         title: `تقرير بيع ${saleRecord.invoiceNo}`,
// // // // //         type: 'مبيعات',
// // // // //         period: 'يومي',
// // // // //         generatedBy: 'نظام المبيعات',
// // // // //         date: saleRecord.date,
// // // // //         size: '0.5 MB',
// // // // //         status: 'مكتمل',
// // // // //         data: {
// // // // //           title: `تقرير بيع ${saleRecord.invoiceNo}`,
// // // // //           summary: {
// // // // //             'رقم الفاتورة': saleRecord.invoiceNo,
// // // // //             'العميل': saleRecord.customerName,
// // // // //             'المنتج': saleRecord.productName,
// // // // //             'فصيلة الدم': saleRecord.bloodType,
// // // // //             'الكمية': `${saleRecord.quantity} ${saleRecord.unit}`,
// // // // //             'المبلغ الإجمالي': `${saleRecord.totalAmount.toLocaleString()} ل.س`,
// // // // //             'طريقة الدفع': saleRecord.paymentMethod,
// // // // //             'اسم المريض': saleRecord.patientInfo.patientName,
// // // // //             'درجة الاستعجال': saleRecord.urgencyLabel,
// // // // //             'سبب الطلب': saleRecord.requestReason
// // // // //           },
// // // // //           details: [saleRecord],
// // // // //           generatedAt: new Date().toLocaleString('ar-SA')
// // // // //         }
// // // // //       };

// // // // //       const updatedReports = [salesReport, ...existingReports];
// // // // //       localStorage.setItem('bloodBankReports', JSON.stringify(updatedReports));

// // // // //       console.log('✅ تم حفظ البيع في التقارير:', salesReport);
// // // // //     } catch (error) {
// // // // //       console.error('❌ خطأ في حفظ البيع في التقارير:', error);
// // // // //     }
// // // // //   };

// // // // //   // 📄 **دالة طباعة الفاتورة (محدثة مع معلومات المريض)**
// // // // //   const handlePrintInvoice = (sale) => {
// // // // //     const printWindow = window.open('', '_blank', 'width=900,height=700');
// // // // //     printWindow.document.write(`
// // // // //       <!DOCTYPE html>
// // // // //       <html dir="rtl">
// // // // //         <head>
// // // // //           <title>فاتورة ${sale.invoiceNo}</title>
// // // // //           <meta charset="UTF-8">
// // // // //           <style>
// // // // //             @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&display=swap');

// // // // //             * {
// // // // //               margin: 0;
// // // // //               padding: 0;
// // // // //               box-sizing: border-box;
// // // // //               font-family: 'Cairo', Arial, sans-serif;
// // // // //             }

// // // // //             body {
// // // // //               direction: rtl;
// // // // //               background: #f5f5f5;
// // // // //               color: #333;
// // // // //               padding: 20px;
// // // // //               line-height: 1.6;
// // // // //             }

// // // // //             .invoice-container {
// // // // //               max-width: 850px;
// // // // //               margin: 0 auto;
// // // // //               background: white;
// // // // //               border-radius: 15px;
// // // // //               box-shadow: 0 10px 30px rgba(0,0,0,0.1);
// // // // //               overflow: hidden;
// // // // //               border: 3px solid #DC143C;
// // // // //             }

// // // // //             .invoice-header {
// // // // //               background: linear-gradient(135deg, #DC143C 0%, #B01030 100%);
// // // // //               color: white;
// // // // //               padding: 25px;
// // // // //               text-align: center;
// // // // //               position: relative;
// // // // //             }

// // // // //             .invoice-header h1 {
// // // // //               font-size: 28px;
// // // // //               font-weight: 700;
// // // // //               margin-bottom: 10px;
// // // // //             }

// // // // //             .invoice-header h2 {
// // // // //               font-size: 22px;
// // // // //               font-weight: 600;
// // // // //               margin-bottom: 15px;
// // // // //             }

// // // // //             .header-details {
// // // // //               display: flex;
// // // // //               justify-content: space-around;
// // // // //               flex-wrap: wrap;
// // // // //               background: rgba(255,255,255,0.1);
// // // // //               border-radius: 10px;
// // // // //               padding: 12px;
// // // // //               margin-top: 15px;
// // // // //               font-size: 14px;
// // // // //             }

// // // // //             .info-grid {
// // // // //               display: grid;
// // // // //               grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
// // // // //               gap: 15px;
// // // // //               margin: 15px;
// // // // //             }

// // // // //             .info-card {
// // // // //               background: white;
// // // // //               border: 1px solid #e9ecef;
// // // // //               border-radius: 10px;
// // // // //               padding: 15px;
// // // // //               box-shadow: 0 2px 5px rgba(0,0,0,0.05);
// // // // //             }

// // // // //             .info-card h3 {
// // // // //               color: #DC143C;
// // // // //               font-size: 16px;
// // // // //               margin-bottom: 12px;
// // // // //               border-bottom: 2px solid #f0f0f0;
// // // // //               padding-bottom: 6px;
// // // // //               display: flex;
// // // // //               align-items: center;
// // // // //               gap: 8px;
// // // // //             }

// // // // //             .patient-grid {
// // // // //               display: grid;
// // // // //               grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
// // // // //               gap: 10px;
// // // // //               margin: 10px 0;
// // // // //             }

// // // // //             .patient-field {
// // // // //               margin-bottom: 8px;
// // // // //             }

// // // // //             .patient-label {
// // // // //               font-size: 13px;
// // // // //               color: #6B7280;
// // // // //               margin-bottom: 3px;
// // // // //             }

// // // // //             .patient-value {
// // // // //               font-size: 14px;
// // // // //               font-weight: 500;
// // // // //               color: #333;
// // // // //               padding: 5px 10px;
// // // // //               background: #f8f9fa;
// // // // //               border-radius: 6px;
// // // // //               border-right: 3px solid #DC143C;
// // // // //             }

// // // // //             .urgency-badge {
// // // // //               display: inline-block;
// // // // //               padding: 6px 12px;
// // // // //               border-radius: 20px;
// // // // //               font-weight: bold;
// // // // //               font-size: 13px;
// // // // //               margin: 5px 0;
// // // // //               text-align: center;
// // // // //             }

// // // // //             .critical-urgency {
// // // // //               background: #FEE2E2;
// // // // //               color: #DC2626;
// // // // //               border: 1px solid #DC2626;
// // // // //             }

// // // // //             .high-urgency {
// // // // //               background: #FEF3C7;
// // // // //               color: #D97706;
// // // // //               border: 1px solid #D97706;
// // // // //             }

// // // // //             .medium-urgency {
// // // // //               background: #DBEAFE;
// // // // //               color: #1E40AF;
// // // // //               border: 1px solid #1E40AF;
// // // // //             }

// // // // //             .low-urgency {
// // // // //               background: #D1FAE5;
// // // // //               color: #065F46;
// // // // //               border: 1px solid #065F46;
// // // // //             }

// // // // //             .case-details {
// // // // //               background: #f8f9fa;
// // // // //               border: 1px solid #e5e7eb;
// // // // //               border-radius: 8px;
// // // // //               padding: 12px;
// // // // //               margin-top: 10px;
// // // // //               font-size: 14px;
// // // // //               line-height: 1.5;
// // // // //             }

// // // // //             .amount-section {
// // // // //               background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
// // // // //               padding: 20px;
// // // // //               margin: 15px;
// // // // //               border-radius: 12px;
// // // // //               border: 2px solid #DC143C;
// // // // //             }

// // // // //             .amount-row {
// // // // //               display: flex;
// // // // //               justify-content: space-between;
// // // // //               padding: 10px 0;
// // // // //               border-bottom: 1px dashed #ddd;
// // // // //               font-size: 15px;
// // // // //             }

// // // // //             .amount-row:last-child {
// // // // //               border-bottom: none;
// // // // //             }

// // // // //             .total-row {
// // // // //               font-size: 22px;
// // // // //               font-weight: bold;
// // // // //               color: #DC143C;
// // // // //               margin-top: 15px;
// // // // //               padding-top: 15px;
// // // // //               border-top: 2px solid #DC143C;
// // // // //             }

// // // // //             .status-badge {
// // // // //               display: inline-block;
// // // // //               padding: 6px 12px;
// // // // //               border-radius: 20px;
// // // // //               font-weight: bold;
// // // // //               margin: 5px;
// // // // //               font-size: 13px;
// // // // //             }

// // // // //             .paid-status {
// // // // //               background: #10B981;
// // // // //               color: white;
// // // // //             }

// // // // //             .preparing-status {
// // // // //               background: #F59E0B;
// // // // //               color: white;
// // // // //             }

// // // // //             .footer {
// // // // //               text-align: center;
// // // // //               padding: 20px;
// // // // //               background: #f8f9fa;
// // // // //               color: #6B7280;
// // // // //               border-top: 2px solid #e9ecef;
// // // // //               font-size: 13px;
// // // // //             }

// // // // //             .actions {
// // // // //               text-align: center;
// // // // //               padding: 20px;
// // // // //               background: white;
// // // // //               border-top: 2px solid #e9ecef;
// // // // //             }

// // // // //             .print-btn {
// // // // //               background: linear-gradient(135deg, #DC143C 0%, #B01030 100%);
// // // // //               color: white;
// // // // //               border: none;
// // // // //               padding: 12px 30px;
// // // // //               border-radius: 8px;
// // // // //               font-size: 16px;
// // // // //               font-weight: bold;
// // // // //               cursor: pointer;
// // // // //               margin: 10px;
// // // // //               display: inline-flex;
// // // // //               align-items: center;
// // // // //               gap: 10px;
// // // // //               transition: all 0.3s ease;
// // // // //             }

// // // // //             .print-btn:hover {
// // // // //               transform: translateY(-2px);
// // // // //               box-shadow: 0 5px 15px rgba(220, 20, 60, 0.3);
// // // // //             }

// // // // //             .close-btn {
// // // // //               background: #6B7280;
// // // // //               color: white;
// // // // //               border: none;
// // // // //               padding: 12px 30px;
// // // // //               border-radius: 8px;
// // // // //               font-size: 16px;
// // // // //               cursor: pointer;
// // // // //               margin: 10px;
// // // // //               display: inline-flex;
// // // // //               align-items: center;
// // // // //               gap: 10px;
// // // // //               transition: all 0.3s ease;
// // // // //             }

// // // // //             .close-btn:hover {
// // // // //               background: #4B5563;
// // // // //             }

// // // // //             @media print {
// // // // //               body {
// // // // //                 padding: 0;
// // // // //                 background: white;
// // // // //               }

// // // // //               .invoice-container {
// // // // //                 box-shadow: none;
// // // // //                 border: 1px solid #000;
// // // // //                 margin: 0;
// // // // //                 width: 100%;
// // // // //               }

// // // // //               .actions, .no-print {
// // // // //                 display: none !important;
// // // // //               }

// // // // //               .invoice-header {
// // // // //                 padding: 20px;
// // // // //               }

// // // // //               .info-grid {
// // // // //                 margin: 10px;
// // // // //               }
// // // // //             }

// // // // //             .watermark {
// // // // //               position: fixed;
// // // // //               top: 50%;
// // // // //               left: 50%;
// // // // //               transform: translate(-50%, -50%) rotate(-45deg);
// // // // //               font-size: 100px;
// // // // //               color: rgba(220, 20, 60, 0.05);
// // // // //               font-weight: bold;
// // // // //               z-index: -1;
// // // // //               white-space: nowrap;
// // // // //             }

// // // // //             .product-details-grid {
// // // // //               display: grid;
// // // // //               grid-template-columns: repeat(3, 1fr);
// // // // //               gap: 15px;
// // // // //               margin: 15px 0;
// // // // //               text-align: center;
// // // // //             }

// // // // //             .product-detail-item {
// // // // //               padding: 10px;
// // // // //               background: #f8f9fa;
// // // // //               border-radius: 8px;
// // // // //             }

// // // // //             .detail-label {
// // // // //               font-size: 12px;
// // // // //               color: #6B7280;
// // // // //               margin-bottom: 5px;
// // // // //             }

// // // // //             .detail-value {
// // // // //               font-size: 18px;
// // // // //               font-weight: bold;
// // // // //               color: #DC143C;
// // // // //             }

// // // // //             .blood-type-display {
// // // // //               background: #DC143C;
// // // // //               color: white;
// // // // //               padding: 8px 15px;
// // // // //               border-radius: 20px;
// // // // //               font-weight: bold;
// // // // //               font-size: 16px;
// // // // //               display: inline-block;
// // // // //               margin: 5px;
// // // // //             }
// // // // //           </style>
// // // // //         </head>
// // // // //         <body>
// // // // //           <div class="watermark">بنك الدم الوطني</div>

// // // // //           <div class="invoice-container">
// // // // //             <div class="invoice-header">
// // // // //               <h1>🌡️ بنك الدم الوطني - درعا</h1>
// // // // //               <h2>فاتورة بيع دم ومشتقاته</h2>
// // // // //               <div class="header-details">
// // // // //                 <div>
// // // // //                   <div style="font-size: 15px; opacity: 0.9;">رقم الفاتورة</div>
// // // // //                   <div style="font-size: 20px; font-weight: bold;">${sale.invoiceNo}</div>
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div style="font-size: 15px; opacity: 0.9;">تاريخ الفاتورة</div>
// // // // //                   <div style="font-size: 20px; font-weight: bold;">${sale.date}</div>
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <div style="font-size: 15px; opacity: 0.9;">الوقت</div>
// // // // //                   <div style="font-size: 20px; font-weight: bold;">${sale.time}</div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div class="info-grid">
// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-hospital"></i> معلومات المستشفى</h3>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">اسم المستشفى</div>
// // // // //                   <div class="patient-value">${sale.customerName}</div>
// // // // //                 </div>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">نوع المستشفى</div>
// // // // //                   <div class="patient-value">${sale.customerType}</div>
// // // // //                 </div>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">منفذ البيع</div>
// // // // //                   <div class="patient-value">${sale.salesPerson}</div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-user-injured"></i> معلومات المريض</h3>
// // // // //                 <div class="patient-grid">
// // // // //                   <div class="patient-field">
// // // // //                     <div class="patient-label">اسم المريض</div>
// // // // //                     <div class="patient-value">${sale.patientInfo.patientName}</div>
// // // // //                   </div>
// // // // //                   <div class="patient-field">
// // // // //                     <div class="patient-label">الرقم الوطني</div>
// // // // //                     <div class="patient-value">${sale.patientInfo.nationalId}</div>
// // // // //                   </div>
// // // // //                   <div class="patient-field">
// // // // //                     <div class="patient-label">رقم الهاتف</div>
// // // // //                     <div class="patient-value">${sale.patientInfo.phoneNumber}</div>
// // // // //                   </div>
// // // // //                   <div class="patient-field">
// // // // //                     <div class="patient-label">العمر</div>
// // // // //                     <div class="patient-value">${sale.patientInfo.age} سنة</div>
// // // // //                   </div>
// // // // //                   <div class="patient-field">
// // // // //                     <div class="patient-label">الجنس</div>
// // // // //                     <div class="patient-value">${sale.patientInfo.gender}</div>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div class="info-grid">
// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-exclamation-triangle"></i> معلومات الطلب</h3>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">درجة الاستعجال</div>
// // // // //                   <div class="urgency-badge ${sale.urgencyLevel}-urgency">
// // // // //                     ${sale.urgencyLabel}
// // // // //                   </div>
// // // // //                 </div>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">سبب الطلب</div>
// // // // //                   <div class="patient-value">${sale.requestReason}</div>
// // // // //                 </div>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">تفاصيل الحالة</div>
// // // // //                   <div class="case-details">${sale.caseDetails || 'لا توجد تفاصيل إضافية'}</div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-tint"></i> معلومات المنتج</h3>
// // // // //                 <div style="text-align: center; margin: 10px 0;">
// // // // //                   <span class="blood-type-display">
// // // // //                     <i class="fas fa-tint"></i> فصيلة ${sale.bloodType}
// // // // //                   </span>
// // // // //                 </div>
// // // // //                 <div style="text-align: center; margin: 15px 0;">
// // // // //                   <div style="font-size: 18px; font-weight: bold; color: #DC143C;">
// // // // //                     ${sale.productName}
// // // // //                   </div>
// // // // //                   <div style="font-size: 14px; color: #6B7280; margin-top: 5px;">
// // // // //                     ${sale.quantity} ${sale.unit}
// // // // //                   </div>
// // // // //                 </div>
// // // // //                 <div class="product-details-grid">
// // // // //                   <div class="product-detail-item">
// // // // //                     <div class="detail-label">الكمية</div>
// // // // //                     <div class="detail-value">${sale.quantity}</div>
// // // // //                   </div>
// // // // //                   <div class="product-detail-item">
// // // // //                     <div class="detail-label">سعر الوحدة</div>
// // // // //                     <div class="detail-value">${sale.unitPrice.toLocaleString()} ل.س</div>
// // // // //                   </div>
// // // // //                   <div class="product-detail-item">
// // // // //                     <div class="detail-label">الإجمالي الفرعي</div>
// // // // //                     <div class="detail-value">${(sale.quantity * sale.unitPrice).toLocaleString()} ل.س</div>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div class="amount-section">
// // // // //               <h3 style="text-align: center; margin-bottom: 15px; color: #DC143C; font-size: 20px;">💰 تفاصيل المبلغ</h3>

// // // // //               <div class="amount-row">
// // // // //                 <span style="font-size: 16px;">الإجمالي الفرعي:</span>
// // // // //                 <span style="font-size: 16px; font-weight: bold;">${(sale.quantity * sale.unitPrice).toLocaleString()} ل.س</span>
// // // // //               </div>

// // // // //               <div class="amount-row">
// // // // //                 <span style="font-size: 16px;">الخصم:</span>
// // // // //                 <span style="font-size: 16px; font-weight: bold; color: #EF4444;">- ${sale.discount.toLocaleString()} ل.س</span>
// // // // //               </div>

// // // // //               <div class="amount-row total-row">
// // // // //                 <span style="font-size: 20px;">الإجمالي النهائي:</span>
// // // // //                 <span style="font-size: 24px; font-weight: bold;">${sale.totalAmount.toLocaleString()} ل.س</span>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div class="info-grid">
// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-clipboard-check"></i> حالة الطلب</h3>
// // // // //                 <div style="margin: 10px 0;">
// // // // //                   <span class="status-badge paid-status">✅ ${sale.paymentStatus}</span>
// // // // //                   <span class="status-badge preparing-status">⏳ ${sale.deliveryStatus}</span>
// // // // //                 </div>
// // // // //                 <div class="patient-field">
// // // // //                   <div class="patient-label">طريقة الدفع</div>
// // // // //                   <div class="patient-value">${sale.paymentMethod}</div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div class="info-card">
// // // // //                 <h3><i class="fas fa-sticky-note"></i> ملاحظات إضافية</h3>
// // // // //                 <div class="case-details">${sale.notes || 'لا توجد ملاحظات إضافية'}</div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div class="footer">
// // // // //               <p style="font-size: 14px; margin-bottom: 8px;">شكراً لتعاملكم مع بنك الدم الوطني - درعا</p>
// // // // //               <p style="font-size: 12px; opacity: 0.8;">هذه الفاتورة صادرة إلكترونياً من نظام إدارة بنك الدم</p>
// // // // //               <p style="font-size: 12px; opacity: 0.8;">رقم الاتصال: 123-456-789 | البريد الإلكتروني: info@bloodbank-daraa.sy</p>
// // // // //               <p style="font-size: 11px; opacity: 0.6; margin-top: 10px;">تاريخ الإصدار: ${new Date().toLocaleString('ar-SA')}</p>
// // // // //             </div>

// // // // //             <div class="actions no-print">
// // // // //               <button class="print-btn" onclick="window.print()">
// // // // //                 🖨️ طباعة الفاتورة
// // // // //               </button>
// // // // //               <button class="close-btn" onclick="window.close()">
// // // // //                 ✕ إغلاق النافذة
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>

// // // // //           <script>
// // // // //             window.onload = function() {
// // // // //               setTimeout(() => {
// // // // //                 window.print();
// // // // //               }, 1000);
// // // // //             };
// // // // //           </script>
// // // // //         </body>
// // // // //       </html>
// // // // //     `);
// // // // //     printWindow.document.close();
// // // // //   };

// // // // //   // تحديث حالة التسليم
// // // // //   const handleUpdateDeliveryStatus = (id, newStatus) => {
// // // // //     setSales(sales.map(sale =>
// // // // //       sale.id === id ? { ...sale, deliveryStatus: newStatus } : sale
// // // // //     ));

// // // // //     const statusMessages = {
// // // // //       'قيد التحضير': '📦 تم وضع الطلب قيد التحضير',
// // // // //       'قيد التسليم': '🚚 جارٍ تسليم الطلب',
// // // // //       'تم التسليم': '✅ تم تسليم الطلب بنجاح',
// // // // //       'ملغي': '❌ تم إلغاء الطلب'
// // // // //     };

// // // // //     if (statusMessages[newStatus]) {
// // // // //       alert(statusMessages[newStatus]);
// // // // //     }
// // // // //   };

// // // // //   // تحديث حالة الدفع
// // // // //   const handleUpdatePaymentStatus = (id, newStatus) => {
// // // // //     setSales(sales.map(sale =>
// // // // //       sale.id === id ? { ...sale, paymentStatus: newStatus } : sale
// // // // //     ));

// // // // //     alert(`💰 تم تحديث حالة الدفع إلى "${newStatus}"`);
// // // // //   };

// // // // //   // حذف عملية بيع
// // // // //   const handleDeleteSale = (id) => {
// // // // //     if (window.confirm('⚠️ هل أنت متأكد من حذف هذه العملية؟ لا يمكن التراجع عن هذا الإجراء.')) {
// // // // //       setSales(sales.filter(sale => sale.id !== id));
// // // // //       alert('🗑️ تم حذف العملية بنجاح');
// // // // //     }
// // // // //   };

// // // // //   // تنسيق التاريخ
// // // // //   const formatDate = (dateString) => {
// // // // //     const date = new Date(dateString);
// // // // //     const options = { year: 'numeric', month: 'long', day: 'numeric' };
// // // // //     return date.toLocaleDateString('ar-SA', options);
// // // // //   };

// // // // //   // تنسيق العملة (ليرة سورية)
// // // // //   const formatCurrency = (amount) => {
// // // // //     return `${amount.toLocaleString('ar-SA')} ل.س`;
// // // // //   };

// // // // //   // الحصول على لون حالة الدفع
// // // // //   const getPaymentStatusColor = (status) => {
// // // // //     switch(status) {
// // // // //       case 'مدفوع': return '#10B981';
// // // // //       case 'مدفوع جزئياً': return '#F59E0B';
// // // // //       case 'غير مدفوع': return '#EF4444';
// // // // //       default: return '#6B7280';
// // // // //     }
// // // // //   };

// // // // //   // الحصول على لون حالة التسليم
// // // // //   const getDeliveryStatusColor = (status) => {
// // // // //     switch(status) {
// // // // //       case 'تم التسليم': return '#10B981';
// // // // //       case 'قيد التسليم': return '#3B82F6';
// // // // //       case 'قيد التحضير': return '#F59E0B';
// // // // //       case 'ملغي': return '#EF4444';
// // // // //       default: return '#6B7280';
// // // // //     }
// // // // //   };

// // // // //   // الحصول على أيقونة المنتج
// // // // //   const getProductIcon = (productType) => {
// // // // //     switch(productType) {
// // // // //       case 'whole_blood': return 'fas fa-tint';
// // // // //       case 'plasma': return 'fas fa-flask';
// // // // //       case 'platelets': return 'fas fa-microscope';
// // // // //       default: return 'fas fa-tint';
// // // // //     }
// // // // //   };

// // // // //   // الحصول على لون درجة الاستعجال
// // // // //   const getUrgencyColor = (urgencyLevel) => {
// // // // //     const urgency = urgencyLevels.find(u => u.value === urgencyLevel);
// // // // //     return urgency ? urgency.color : '#6B7280';
// // // // //   };

// // // // //   // متابعة البيع بدون طباعة
// // // // //   const handleContinueWithoutPrint = () => {
// // // // //     setShowPrintModal(false);
// // // // //     alert(`✅ تم إضافة عملية البيع بنجاح! رقم الفاتورة: ${lastInvoice.invoiceNo}`);
// // // // //   };

// // // // //   return (
// // // // //     <div className="blood-sales-page">
// // // // //       <Header />

// // // // //       <div className="sales-container">
// // // // //         {/* Header */}
// // // // //         <div className="sales-header">
// // // // //           <div>
// // // // //             <h1 className="page-title">
// // // // //               <i className="fas fa-hand-holding-usd"></i>
// // // // //               مبيعات الدم ومشتقاته
// // // // //             </h1>
// // // // //             <p className="page-subtitle">
// // // // //               <i className="fas fa-map-marker-alt"></i>
// // // // //               بنك الدم الوطني - درعا | إدارة عمليات بيع الدم ومشتقاته للمستشفيات
// // // // //             </p>
// // // // //             <div className="available-products-banner" style={{
// // // // //               display: 'inline-block',
// // // // //               marginTop: '10px',
// // // // //               padding: '8px 16px',
// // // // //               background: 'linear-gradient(135deg, #DC143C, #B01030)',
// // // // //               color: 'white',
// // // // //               borderRadius: '20px',
// // // // //               fontSize: '14px',
// // // // //               fontWeight: 'bold'
// // // // //             }}>
// // // // //               <i className="fas fa-check-circle"></i> المنتجات المتاحة للبيع: دم كامل | بلازما | صفائح دموية
// // // // //             </div>
// // // // //           </div>
// // // // //           <div className="header-actions">
// // // // //             <button
// // // // //               className="btn btn-primary add-sale-btn"
// // // // //               onClick={() => setShowAddModal(true)}
// // // // //             >
// // // // //               <i className="fas fa-plus-circle"></i>
// // // // //               <span>عملية بيع جديدة</span>
// // // // //             </button>
// // // // //             <button className="btn btn-outline refresh-btn">
// // // // //               <i className="fas fa-sync-alt"></i>
// // // // //               <span>تحديث</span>
// // // // //             </button>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Stats */}
// // // // //         <div className="sales-stats">
// // // // //           <div className="stat-card">
// // // // //             <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #3B82F6, #1E6BD6)' }}>
// // // // //               <i className="fas fa-money-bill-wave"></i>
// // // // //             </div>
// // // // //             <div className="stat-content">
// // // // //               <div className="stat-value">{formatCurrency(salesStats.totalRevenue)}</div>
// // // // //               <div className="stat-label">إجمالي الإيرادات</div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="stat-card">
// // // // //             <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
// // // // //               <i className="fas fa-chart-line"></i>
// // // // //             </div>
// // // // //             <div className="stat-content">
// // // // //               <div className="stat-value">{salesStats.totalSales}</div>
// // // // //               <div className="stat-label">إجمالي المبيعات</div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="stat-card">
// // // // //             <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' }}>
// // // // //               <i className="fas fa-calendar-day"></i>
// // // // //             </div>
// // // // //             <div className="stat-content">
// // // // //               <div className="stat-value">{formatCurrency(salesStats.todayRevenue)}</div>
// // // // //               <div className="stat-label">مبيعات اليوم</div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="stat-card">
// // // // //             <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
// // // // //               <i className="fas fa-clock"></i>
// // // // //             </div>
// // // // //             <div className="stat-content">
// // // // //               <div className="stat-value">{formatCurrency(salesStats.pendingPayments)}</div>
// // // // //               <div className="stat-label">مدفوعات معلقة</div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Search Only */}
// // // // //         <div className="sales-filters" style={{ justifyContent: 'center' }}>
// // // // //           <div className="search-box" style={{ width: '500px', maxWidth: '100%' }}>
// // // // //             <i className="fas fa-search search-icon"></i>
// // // // //             <input
// // // // //               type="text"
// // // // //               placeholder="ابحث باسم المستشفى..."
// // // // //               value={searchTerm}
// // // // //               onChange={(e) => setSearchTerm(e.target.value)}
// // // // //               className="search-input"
// // // // //             />
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Sales Table */}
// // // // //         <div className="sales-table-container">
// // // // //           <div className="table-header">
// // // // //             <h3>
// // // // //               <i className="fas fa-file-invoice"></i>
// // // // //               قائمة عمليات البيع
// // // // //             </h3>
// // // // //             <div className="table-summary">
// // // // //               <span>
// // // // //                 <i className="fas fa-list"></i>
// // // // //                 عرض {filteredSales.length} من {sales.length} عملية
// // // // //               </span>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="table-responsive">
// // // // //             <table className="sales-table">
// // // // //               <thead>
// // // // //                 <tr>
// // // // //                   <th>الفاتورة</th>
// // // // //                   <th>المستشفى</th>
// // // // //                   <th>المريض</th>
// // // // //                   <th>المنتج</th>
// // // // //                   <th>الاستعجال</th>
// // // // //                   <th>المبلغ</th>
// // // // //                   <th>حالة الدفع</th>
// // // // //                   <th>الإجراءات</th>
// // // // //                 </tr>
// // // // //               </thead>
// // // // //               <tbody>
// // // // //                 {filteredSales.map((sale) => (
// // // // //                   <tr key={sale.id} className="sale-row">
// // // // //                     <td>
// // // // //                       <div className="invoice-info">
// // // // //                         <div className="invoice-number">{sale.invoiceNo}</div>
// // // // //                         <div className="invoice-date">
// // // // //                           <i className="far fa-calendar-alt"></i>
// // // // //                           {formatDate(sale.date)}
// // // // //                         </div>
// // // // //                         <div className="invoice-time">
// // // // //                           <i className="far fa-clock"></i>
// // // // //                           {sale.time}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="customer-info">
// // // // //                         <div className="customer-avatar">
// // // // //                           <i className="fas fa-hospital"></i>
// // // // //                         </div>
// // // // //                         <div>
// // // // //                           <div className="customer-name">{sale.customerName}</div>
// // // // //                           <div className="sales-person">
// // // // //                             <i className="fas fa-user"></i>
// // // // //                             {sale.salesPerson}
// // // // //                           </div>
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="patient-info">
// // // // //                         <div className="patient-avatar">
// // // // //                           <i className="fas fa-user-injured"></i>
// // // // //                         </div>
// // // // //                         <div>
// // // // //                           <div className="patient-name">{sale.patientInfo.patientName}</div>
// // // // //                           <div className="patient-details">
// // // // //                             <span className="patient-age-gender">
// // // // //                               <i className="fas fa-user-circle"></i>
// // // // //                               {sale.patientInfo.age} سنة - {sale.patientInfo.gender}
// // // // //                             </span>
// // // // //                           </div>
// // // // //                           <div className="patient-contact">
// // // // //                             <i className="fas fa-phone"></i>
// // // // //                             {sale.patientInfo.phoneNumber}
// // // // //                           </div>
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="product-info">
// // // // //                         <div className="product-icon">
// // // // //                           <i className={getProductIcon(sale.productType)}></i>
// // // // //                         </div>
// // // // //                         <div className="product-details">
// // // // //                           <div className="product-name">{sale.productName}</div>
// // // // //                           <div className="product-specs">
// // // // //                             <span className="blood-badge" style={{ backgroundColor: getDeliveryStatusColor(sale.deliveryStatus) }}>
// // // // //                               <i className="fas fa-tint"></i>
// // // // //                               {sale.bloodType}
// // // // //                             </span>
// // // // //                             <span className="quantity">
// // // // //                               <i className="fas fa-hashtag"></i>
// // // // //                               {sale.quantity} {sale.unit}
// // // // //                             </span>
// // // // //                           </div>
// // // // //                           <div className="request-reason" style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
// // // // //                             <i className="fas fa-stethoscope"></i>
// // // // //                             {sale.requestReason}
// // // // //                           </div>
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="urgency-info">
// // // // //                         <div
// // // // //                           className="urgency-badge"
// // // // //                           style={{
// // // // //                             backgroundColor: `${getUrgencyColor(sale.urgencyLevel)}20`,
// // // // //                             color: getUrgencyColor(sale.urgencyLevel),
// // // // //                             border: `1px solid ${getUrgencyColor(sale.urgencyLevel)}`,
// // // // //                             padding: '6px 12px',
// // // // //                             borderRadius: '20px',
// // // // //                             fontSize: '12px',
// // // // //                             fontWeight: 'bold',
// // // // //                             textAlign: 'center'
// // // // //                           }}
// // // // //                         >
// // // // //                           {sale.urgencyLevel === 'critical' ? '⚠️ حرجة' :
// // // // //                            sale.urgencyLevel === 'high' ? '🚨 عالية' :
// // // // //                            sale.urgencyLevel === 'medium' ? '⏱️ متوسطة' : '📋 منخفضة'}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="amount-info">
// // // // //                         <div className="total-amount">
// // // // //                           <i className="fas fa-money-bill-wave"></i>
// // // // //                           {formatCurrency(sale.totalAmount)}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="status-container">
// // // // //                         <div
// // // // //                           className="status-badge payment-status"
// // // // //                           style={{
// // // // //                             backgroundColor: `${getPaymentStatusColor(sale.paymentStatus)}20`,
// // // // //                             color: getPaymentStatusColor(sale.paymentStatus),
// // // // //                           }}
// // // // //                         >
// // // // //                           <div className="status-dot" style={{ backgroundColor: getPaymentStatusColor(sale.paymentStatus) }}></div>
// // // // //                           {sale.paymentStatus}
// // // // //                         </div>
// // // // //                         <div className="payment-method">
// // // // //                           <i className="fas fa-credit-card"></i>
// // // // //                           {sale.paymentMethod}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </td>

// // // // //                     <td>
// // // // //                       <div className="actions-cell">
// // // // //                         <button
// // // // //                           className="action-btn print-btn"
// // // // //                           onClick={() => handlePrintInvoice(sale)}
// // // // //                           title="طباعة الفاتورة"
// // // // //                         >
// // // // //                           <i className="fas fa-print"></i>
// // // // //                         </button>

// // // // //                         <button
// // // // //                           className="action-btn update-btn"
// // // // //                           onClick={() => handleUpdateDeliveryStatus(sale.id,
// // // // //                             sale.deliveryStatus === 'قيد التحضير' ? 'قيد التسليم' :
// // // // //                             sale.deliveryStatus === 'قيد التسليم' ? 'تم التسليم' : 'قيد التحضير'
// // // // //                           )}
// // // // //                           title="تحديث الحالة"
// // // // //                         >
// // // // //                           <i className="fas fa-sync-alt"></i>
// // // // //                         </button>

// // // // //                         <button
// // // // //                           className="action-btn delete-btn"
// // // // //                           onClick={() => handleDeleteSale(sale.id)}
// // // // //                           title="حذف"
// // // // //                         >
// // // // //                           <i className="fas fa-trash"></i>
// // // // //                         </button>
// // // // //                       </div>
// // // // //                     </td>
// // // // //                   </tr>
// // // // //                 ))}
// // // // //               </tbody>
// // // // //             </table>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Add Sale Modal */}
// // // // //       {showAddModal && (
// // // // //         <div className="modal-overlay">
// // // // //           <div className="modal" style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
// // // // //             <div className="modal-header">
// // // // //               <h3>
// // // // //                 <i className="fas fa-hand-holding-usd"></i>
// // // // //                 عملية بيع جديدة - طلب مستشفى
// // // // //               </h3>
// // // // //               <button className="close-btn" onClick={() => setShowAddModal(false)}>
// // // // //                 <i className="fas fa-times"></i>
// // // // //               </button>
// // // // //             </div>

// // // // //             <div className="modal-body">
// // // // //               {/* معلومات المستشفى والمنتج */}
// // // // //               <div className="form-section">
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-hospital"></i>
// // // // //                   معلومات المستشفى والمنتج
// // // // //                 </h4>
// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-hospital"></i>
// // // // //                       المستشفى *
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.customerName}
// // // // //                       onChange={(e) => setNewSale({...newSale, customerName: e.target.value})}
// // // // //                       className="form-input"
// // // // //                       required
// // // // //                     >
// // // // //                       {hospitals.map(hospital => (
// // // // //                         <option key={hospital} value={hospital}>{hospital}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-box"></i>
// // // // //                       نوع المنتج *
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.productType}
// // // // //                       onChange={(e) => {
// // // // //                         const product = bloodProducts.find(p => p.value === e.target.value);
// // // // //                         setNewSale({
// // // // //                           ...newSale,
// // // // //                           productType: e.target.value,
// // // // //                           productName: product?.label || 'دم كامل',
// // // // //                           unit: product?.unit || 'وحدة'
// // // // //                         });
// // // // //                       }}
// // // // //                       className="form-input"
// // // // //                       required
// // // // //                     >
// // // // //                       {bloodProducts.map(product => (
// // // // //                         <option key={product.value} value={product.value}>{product.label}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-tint"></i>
// // // // //                       فصيلة الدم *
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.bloodType}
// // // // //                       onChange={(e) => setNewSale({...newSale, bloodType: e.target.value})}
// // // // //                       className="form-input"
// // // // //                       required
// // // // //                     >
// // // // //                       {bloodTypes.map(type => (
// // // // //                         <option key={type} value={type}>{type}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-hashtag"></i>
// // // // //                       الكمية *
// // // // //                     </label>
// // // // //                     <div className="input-with-unit">
// // // // //                       <input
// // // // //                         type="number"
// // // // //                         min="1"
// // // // //                         max="100"
// // // // //                         value={newSale.quantity}
// // // // //                         onChange={(e) => setNewSale({...newSale, quantity: parseInt(e.target.value) || 1})}
// // // // //                         className="form-input"
// // // // //                         required
// // // // //                       />
// // // // //                       <span className="input-unit">{newSale.unit}</span>
// // // // //                     </div>
// // // // //                     {/* عرض المخزون الحالي */}
// // // // //                     <div className="stock-info" style={{
// // // // //                       fontSize: '14px',
// // // // //                       marginTop: '5px',
// // // // //                       padding: '5px 10px',
// // // // //                       background: bloodInventory[newSale.productType]?.[newSale.bloodType] < 10 ? '#FEF3C7' : '#D1FAE5',
// // // // //                       color: bloodInventory[newSale.productType]?.[newSale.bloodType] < 10 ? '#92400E' : '#065F46',
// // // // //                       borderRadius: '6px',
// // // // //                       display: 'inline-block'
// // // // //                     }}>
// // // // //                       <i className={`fas ${bloodInventory[newSale.productType]?.[newSale.bloodType] < 10 ? 'fa-exclamation-triangle' : 'fa-check-circle'}`}></i>
// // // // //                       المخزون الحالي: <strong>{bloodInventory[newSale.productType]?.[newSale.bloodType] || 0}</strong> {newSale.unit}
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* معلومات المريض */}
// // // // //               <div className="form-section" style={{ marginTop: '25px' }}>
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-user-injured"></i>
// // // // //                   معلومات المريض
// // // // //                 </h4>
// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-user"></i>
// // // // //                       اسم المريض *
// // // // //                     </label>
// // // // //                     <input
// // // // //                       type="text"
// // // // //                       value={newSale.patientInfo.patientName}
// // // // //                       onChange={(e) => setNewSale({
// // // // //                         ...newSale,
// // // // //                         patientInfo: { ...newSale.patientInfo, patientName: e.target.value }
// // // // //                       })}
// // // // //                       className="form-input"
// // // // //                       placeholder="اسم المريض الكامل"
// // // // //                       required
// // // // //                     />
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-id-card"></i>
// // // // //                       الرقم الوطني *
// // // // //                     </label>
// // // // //                     <input
// // // // //                       type="text"
// // // // //                       value={newSale.patientInfo.nationalId}
// // // // //                       onChange={(e) => setNewSale({
// // // // //                         ...newSale,
// // // // //                         patientInfo: { ...newSale.patientInfo, nationalId: e.target.value }
// // // // //                       })}
// // // // //                       className="form-input"
// // // // //                       placeholder="الرقم الوطني للمريض"
// // // // //                       required
// // // // //                     />
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-phone"></i>
// // // // //                       رقم الهاتف
// // // // //                     </label>
// // // // //                     <input
// // // // //                       type="text"
// // // // //                       value={newSale.patientInfo.phoneNumber}
// // // // //                       onChange={(e) => setNewSale({
// // // // //                         ...newSale,
// // // // //                         patientInfo: { ...newSale.patientInfo, phoneNumber: e.target.value }
// // // // //                       })}
// // // // //                       className="form-input"
// // // // //                       placeholder="رقم هاتف المريض أو المرافق"
// // // // //                     />
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-user-circle"></i>
// // // // //                       الجنس
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.patientInfo.gender}
// // // // //                       onChange={(e) => setNewSale({
// // // // //                         ...newSale,
// // // // //                         patientInfo: { ...newSale.patientInfo, gender: e.target.value }
// // // // //                       })}
// // // // //                       className="form-input"
// // // // //                     >
// // // // //                       {genders.map(gender => (
// // // // //                         <option key={gender} value={gender}>{gender}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-birthday-cake"></i>
// // // // //                       العمر
// // // // //                     </label>
// // // // //                     <div className="input-with-unit">
// // // // //                       <input
// // // // //                         type="number"
// // // // //                         min="0"
// // // // //                         max="120"
// // // // //                         value={newSale.patientInfo.age}
// // // // //                         onChange={(e) => setNewSale({
// // // // //                           ...newSale,
// // // // //                           patientInfo: { ...newSale.patientInfo, age: e.target.value }
// // // // //                         })}
// // // // //                         className="form-input"
// // // // //                         placeholder="عمر المريض"
// // // // //                       />
// // // // //                       <span className="input-unit">سنة</span>
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* تفاصيل الطلب */}
// // // // //               <div className="form-section" style={{ marginTop: '25px' }}>
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-exclamation-triangle"></i>
// // // // //                   تفاصيل الطلب
// // // // //                 </h4>
// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-clock"></i>
// // // // //                       درجة الاستعجال *
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.urgencyLevel}
// // // // //                       onChange={(e) => setNewSale({...newSale, urgencyLevel: e.target.value})}
// // // // //                       className="form-input"
// // // // //                       required
// // // // //                       style={{ borderLeft: `4px solid ${getUrgencyColor(newSale.urgencyLevel)}` }}
// // // // //                     >
// // // // //                       {urgencyLevels.map(level => (
// // // // //                         <option key={level.value} value={level.value}>{level.label}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-stethoscope"></i>
// // // // //                       سبب الطلب *
// // // // //                     </label>
// // // // //                     <select
// // // // //                       value={newSale.requestReason}
// // // // //                       onChange={(e) => setNewSale({...newSale, requestReason: e.target.value})}
// // // // //                       className="form-input"
// // // // //                       required
// // // // //                     >
// // // // //                       {requestReasons.map(reason => (
// // // // //                         <option key={reason} value={reason}>{reason}</option>
// // // // //                       ))}
// // // // //                     </select>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="form-group">
// // // // //                   <label>
// // // // //                     <i className="fas fa-file-medical"></i>
// // // // //                     تفاصيل الحالة (اختياري)
// // // // //                   </label>
// // // // //                   <textarea
// // // // //                     value={newSale.caseDetails}
// // // // //                     onChange={(e) => setNewSale({...newSale, caseDetails: e.target.value})}
// // // // //                     className="form-input"
// // // // //                     rows="3"
// // // // //                     placeholder="وصف تفصيلي للحالة (نوع العملية، تفاصيل الحادث، التشخيص، إلخ)"
// // // // //                   />
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* معلومات الدفع */}
// // // // //               <div className="form-section" style={{ marginTop: '25px' }}>
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-money-bill-wave"></i>
// // // // //                   معلومات الدفع
// // // // //                 </h4>
// // // // //                 <div className="form-grid">
// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-money-bill"></i>
// // // // //                       سعر الوحدة (ل.س) *
// // // // //                     </label>
// // // // //                     <div className="input-with-unit">
// // // // //                       <input
// // // // //                         type="number"
// // // // //                         min="0"
// // // // //                         value={newSale.unitPrice}
// // // // //                         readOnly
// // // // //                         className="form-input"
// // // // //                         required
// // // // //                         style={{ backgroundColor: '#f0f0f0' }}
// // // // //                       />
// // // // //                       <span className="input-unit">ل.س</span>
// // // // //                     </div>
// // // // //                     <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
// // // // //                       <i className="fas fa-info-circle"></i>
// // // // //                       السعر: {newSale.customerType === 'مستشفى حكومي' ?
// // // // //                       `${newSale.productType === 'plasma' ? '80,000' :
// // // // //                         newSale.productType === 'platelets' ? '150,000' : '60,000'} ل.س` :
// // // // //                       `${newSale.productType === 'plasma' ? '240,000' :
// // // // //                         newSale.productType === 'platelets' ? '425,000' : '200,000'} ل.س`}
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   <div className="form-group">
// // // // //                     <label>
// // // // //                       <i className="fas fa-tag"></i>
// // // // //                       الخصم (ل.س)
// // // // //                     </label>
// // // // //                     <div className="input-with-unit">
// // // // //                       <input
// // // // //                         type="number"
// // // // //                         min="0"
// // // // //                         value={newSale.discount}
// // // // //                         onChange={(e) => setNewSale({...newSale, discount: parseInt(e.target.value) || 0})}
// // // // //                         className="form-input"
// // // // //                       />
// // // // //                       <span className="input-unit">ل.س</span>
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="form-group">
// // // // //                   <label>
// // // // //                     <i className="fas fa-credit-card"></i>
// // // // //                     طريقة الدفع *
// // // // //                   </label>
// // // // //                   <select
// // // // //                     value={newSale.paymentMethod}
// // // // //                     onChange={(e) => setNewSale({...newSale, paymentMethod: e.target.value})}
// // // // //                     className="form-input"
// // // // //                     required
// // // // //                   >
// // // // //                     {paymentMethods.map(method => (
// // // // //                       <option key={method} value={method}>{method}</option>
// // // // //                     ))}
// // // // //                   </select>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* ملاحظات إضافية */}
// // // // //               <div className="form-section" style={{ marginTop: '25px' }}>
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-sticky-note"></i>
// // // // //                   ملاحظات إضافية
// // // // //                 </h4>
// // // // //                 <div className="form-group">
// // // // //                   <textarea
// // // // //                     value={newSale.notes}
// // // // //                     onChange={(e) => setNewSale({...newSale, notes: e.target.value})}
// // // // //                     className="form-input"
// // // // //                     rows="3"
// // // // //                     placeholder="أي ملاحظات إضافية حول الطلب..."
// // // // //                   />
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Preview */}
// // // // //               <div className="price-preview" style={{ marginTop: '25px' }}>
// // // // //                 <h4 className="section-title">
// // // // //                   <i className="fas fa-file-invoice"></i>
// // // // //                   معاينة الفاتورة
// // // // //                 </h4>
// // // // //                 <div className="preview-details">
// // // // //                   <div className="preview-row">
// // // // //                     <span>المستشفى:</span>
// // // // //                     <span>{newSale.customerName}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>اسم المريض:</span>
// // // // //                     <span>{newSale.patientInfo.patientName || 'لم يتم إدخاله'}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>المنتج:</span>
// // // // //                     <span>{newSale.productName} - فصيلة {newSale.bloodType}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>الكمية:</span>
// // // // //                     <span>{newSale.quantity} {newSale.unit}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>درجة الاستعجال:</span>
// // // // //                     <span>{newSale.urgencyLabel}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>سبب الطلب:</span>
// // // // //                     <span>{newSale.requestReason}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>سعر الوحدة:</span>
// // // // //                     <span>{formatCurrency(newSale.unitPrice)}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>الإجمالي الفرعي:</span>
// // // // //                     <span>{formatCurrency(newSale.quantity * newSale.unitPrice)}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row">
// // // // //                     <span>الخصم:</span>
// // // // //                     <span>- {formatCurrency(newSale.discount)}</span>
// // // // //                   </div>
// // // // //                   <div className="preview-row total-row">
// // // // //                     <span>الإجمالي النهائي:</span>
// // // // //                     <span>{formatCurrency(newSale.quantity * newSale.unitPrice - newSale.discount)}</span>
// // // // //                   </div>

// // // // //                   {/* عرض المخزون بعد البيع */}
// // // // //                   <div className="preview-row" style={{
// // // // //                     borderTop: '1px dashed #ddd',
// // // // //                     paddingTop: '10px',
// // // // //                     marginTop: '10px',
// // // // //                     color: bloodInventory[newSale.productType]?.[newSale.bloodType] - newSale.quantity < 5 ? '#DC2626' : '#059669'
// // // // //                   }}>
// // // // //                     <span>
// // // // //                       <i className="fas fa-boxes"></i>
// // // // //                       المخزون بعد البيع:
// // // // //                     </span>
// // // // //                     <span style={{ fontWeight: 'bold' }}>
// // // // //                       {Math.max(0, (bloodInventory[newSale.productType]?.[newSale.bloodType] || 0) - newSale.quantity)} {newSale.unit}
// // // // //                     </span>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div className="modal-footer">
// // // // //               <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
// // // // //                 <i className="fas fa-times"></i>
// // // // //                 إلغاء
// // // // //               </button>
// // // // //               <button className="btn btn-primary" onClick={handleAddSale}>
// // // // //                 <i className="fas fa-check"></i>
// // // // //                 تأكيد عملية البيع
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Print Invoice Modal بعد عملية البيع */}
// // // // //       {showPrintModal && lastInvoice && (
// // // // //         <div className="modal-overlay">
// // // // //           <div className="modal print-modal">
// // // // //             <div className="modal-header" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
// // // // //               <h3 style={{ color: 'white' }}>
// // // // //                 <i className="fas fa-check-circle"></i>
// // // // //                 ✅ تم إتمام عملية البيع بنجاح!
// // // // //               </h3>
// // // // //               <button className="close-btn" onClick={() => setShowPrintModal(false)}>
// // // // //                 <i className="fas fa-times"></i>
// // // // //               </button>
// // // // //             </div>

// // // // //             <div className="modal-body">
// // // // //               <div className="success-message">
// // // // //                 <div className="success-icon">
// // // // //                   <i className="fas fa-trophy" style={{ fontSize: '60px', color: '#10B981' }}></i>
// // // // //                 </div>

// // // // //                 <h4 style={{ textAlign: 'center', margin: '20px 0', color: '#059669' }}>
// // // // //                   تم تسجيل عملية البيع بنجاح
// // // // //                 </h4>

// // // // //                 <div className="invoice-summary">
// // // // //                   <div className="summary-card">
// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">رقم الفاتورة:</span>
// // // // //                       <span className="summary-value" style={{ color: '#DC143C', fontWeight: 'bold' }}>
// // // // //                         {lastInvoice.invoiceNo}
// // // // //                       </span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">المستشفى:</span>
// // // // //                       <span className="summary-value">{lastInvoice.customerName}</span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">اسم المريض:</span>
// // // // //                       <span className="summary-value">{lastInvoice.patientInfo.patientName}</span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">المنتج:</span>
// // // // //                       <span className="summary-value">{lastInvoice.productName}</span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">فصيلة الدم:</span>
// // // // //                       <span className="summary-value">
// // // // //                         <span style={{
// // // // //                           display: 'inline-block',
// // // // //                           background: '#DC143C',
// // // // //                           color: 'white',
// // // // //                           padding: '4px 12px',
// // // // //                           borderRadius: '15px',
// // // // //                           fontWeight: 'bold'
// // // // //                         }}>
// // // // //                           {lastInvoice.bloodType}
// // // // //                         </span>
// // // // //                       </span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">الكمية:</span>
// // // // //                       <span className="summary-value">{lastInvoice.quantity} {lastInvoice.unit}</span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">درجة الاستعجال:</span>
// // // // //                       <span className="summary-value">{lastInvoice.urgencyLabel}</span>
// // // // //                     </div>

// // // // //                     <div className="summary-item">
// // // // //                       <span className="summary-label">الإجمالي النهائي:</span>
// // // // //                       <span className="summary-value" style={{
// // // // //                         fontSize: '20px',
// // // // //                         fontWeight: 'bold',
// // // // //                         color: '#DC143C'
// // // // //                       }}>
// // // // //                         {formatCurrency(lastInvoice.totalAmount)}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="action-buttons" style={{
// // // // //                   display: 'flex',
// // // // //                   justifyContent: 'center',
// // // // //                   gap: '15px',
// // // // //                   marginTop: '30px'
// // // // //                 }}>
// // // // //                   <button
// // // // //                     className="btn btn-primary"
// // // // //                     onClick={() => {
// // // // //                       handlePrintInvoice(lastInvoice);
// // // // //                       setShowPrintModal(false);
// // // // //                     }}
// // // // //                     style={{
// // // // //                       padding: '12px 30px',
// // // // //                       fontSize: '16px',
// // // // //                       display: 'flex',
// // // // //                       alignItems: 'center',
// // // // //                       gap: '10px',
// // // // //                       background: 'linear-gradient(135deg, #DC143C, #B01030)'
// // // // //                     }}
// // // // //                   >
// // // // //                     <i className="fas fa-print"></i>
// // // // //                     🖨️ طباعة الفاتورة الآن
// // // // //                   </button>

// // // // //                   <button
// // // // //                     className="btn btn-secondary"
// // // // //                     onClick={handleContinueWithoutPrint}
// // // // //                     style={{
// // // // //                       padding: '12px 30px',
// // // // //                       fontSize: '16px',
// // // // //                       display: 'flex',
// // // // //                       alignItems: 'center',
// // // // //                       gap: '10px'
// // // // //                     }}
// // // // //                   >
// // // // //                     <i className="fas fa-arrow-right"></i>
// // // // //                     متابعة بدون طباعة
// // // // //                   </button>
// // // // //                 </div>

// // // // //                 <div style={{
// // // // //                   marginTop: '20px',
// // // // //                   padding: '15px',
// // // // //                   background: '#F3F4F6',
// // // // //                   borderRadius: '8px',
// // // // //                   textAlign: 'center',
// // // // //                   fontSize: '14px',
// // // // //                   color: '#6B7280'
// // // // //                 }}>
// // // // //                   <p>
// // // // //                     <i className="fas fa-info-circle"></i>
// // // // //                     يمكنك طباعة الفاتورة في أي وقت من قائمة عمليات البيع
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div className="modal-footer" style={{ justifyContent: 'center' }}>
// // // // //               <button
// // // // //                 className="btn btn-outline"
// // // // //                 onClick={() => setShowPrintModal(false)}
// // // // //               >
// // // // //                 <i className="fas fa-times"></i>
// // // // //                 إغلاق
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default BloodSalesPage;


// // // // /* eslint-disable react-hooks/exhaustive-deps */
// // // // import React, { useState, useEffect } from 'react';
// // // // import Header from '../../components/layout/Header';

// // // // const BloodSalesPage = ({ externalSales, clearNotifications }) => {
// // // //   // --- STATES & DATA ---
// // // //   const [sales, setSales] = useState([]);
// // // //   const [showAddModal, setShowAddModal] = useState(false);
// // // //   const [showPrintModal, setShowPrintModal] = useState(false);
// // // //   const [lastInvoice, setLastInvoice] = useState(null);
// // // //   const [searchTerm, setSearchTerm] = useState('');

// // // //   const [newSale, setNewSale] = useState({
// // // //     customerName: 'مستشفى درعا الوطني',
// // // //     productType: 'whole_blood',
// // // //     bloodType: 'A+',
// // // //     quantity: 1,
// // // //     unitPrice: 60000,
// // // //     patientInfo: { patientName: '', nationalId: '' }
// // // //   });

// // // //   // --- INTEGRATION AV EXTERNA ORDER ---
// // // //   useEffect(() => {
// // // //     if (externalSales?.length > 0) {
// // // //       const newItems = externalSales.filter(ext => !sales.some(s => s.id === ext.id)).map(ext => ({
// // // //         ...ext,
// // // //         invoiceNo: `EXT-${ext.id.slice(-4)}`,
// // // //         customerName: 'طلب خارجي (مستشفى الأمل)',
// // // //         productName: ext.productType === 'plasma' ? 'بلازما' : 'دم كامل',
// // // //         totalAmount: ext.totalPrice,
// // // //         deliveryStatus: 'طلب جديد 📥',
// // // //         patientInfo: { patientName: ext.patientName },
// // // //         date: new Date().toLocaleDateString('ar-SA')
// // // //       }));
// // // //       setSales(prev => [...newItems, ...prev]);
// // // //     }
// // // //   }, [externalSales]);

// // // //   const handleAddSale = () => {
// // // //     const finalSale = {
// // // //       ...newSale,
// // // //       id: Date.now(),
// // // //       invoiceNo: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
// // // //       date: new Date().toLocaleDateString('ar-SA'),
// // // //       totalAmount: newSale.quantity * newSale.unitPrice,
// // // //       deliveryStatus: 'تم التسليم'
// // // //     };
// // // //     setSales([finalSale, ...sales]);
// // // //     setLastInvoice(finalSale);
// // // //     setShowAddModal(false);
// // // //     setShowPrintModal(true);
// // // //   };

// // // //   // --- DESIGN-KOMPONENTER (STYLES) ---
// // // //   const styles = {
// // // //     card: {
// // // //       background: 'white',
// // // //       borderRadius: '15px',
// // // //       boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
// // // //       padding: '20px',
// // // //       marginBottom: '25px'
// // // //     },
// // // //     statCard: (color) => ({
// // // //       background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
// // // //       color: 'white',
// // // //       borderRadius: '15px',
// // // //       padding: '20px',
// // // //       flex: 1,
// // // //       display: 'flex',
// // // //       flexDirection: 'column',
// // // //       boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
// // // //     }),
// // // //     bloodBadge: {
// // // //       background: '#FEE2E2',
// // // //       color: '#DC143C',
// // // //       padding: '5px 12px',
// // // //       borderRadius: '8px',
// // // //       fontWeight: 'bold',
// // // //       fontSize: '14px'
// // // //     },
// // // //     statusBadge: (isNew) => ({
// // // //       background: isNew ? '#FEF3C7' : '#D1FAE5',
// // // //       color: isNew ? '#92400E' : '#065F46',
// // // //       padding: '6px 15px',
// // // //       borderRadius: '20px',
// // // //       fontSize: '12px',
// // // //       fontWeight: '600'
// // // //     })
// // // //   };

// // // //   return (
// // // //     <div style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }}>
// // // //       <Header title="مركز التحكم في المبيعات والطلبات" />

// // // //       <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '30px' }}>

// // // //         {/* --- TOP STATS --- */}
// // // //         <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
// // // //           <div style={styles.statCard(['#DC143C', '#991B1B'])}>
// // // //             <span style={{ opacity: 0.8, fontSize: '14px' }}>إجمالي المبيعات</span>
// // // //             <h2 style={{ fontSize: '28px', margin: '10px 0' }}>{sales.length} عملية</h2>
// // // //             <i className="fas fa-chart-line" style={{ alignSelf: 'flex-end', fontSize: '24px', opacity: 0.5 }}></i>
// // // //           </div>
// // // //           <div style={styles.statCard(['#059669', '#064E3B'])}>
// // // //             <span style={{ opacity: 0.8, fontSize: '14px' }}>الإيرادات الإجمالية</span>
// // // //             <h2 style={{ fontSize: '28px', margin: '10px 0' }}>{sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0).toLocaleString()} ل.س</h2>
// // // //             <i className="fas fa-wallet" style={{ alignSelf: 'flex-end', fontSize: '24px', opacity: 0.5 }}></i>
// // // //           </div>
// // // //         </div>

// // // //         {/* --- ACTION BAR --- */}
// // // //         <div style={{ ...styles.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// // // //           <div style={{ position: 'relative', width: '400px' }}>
// // // //             <i className="fas fa-search" style={{ position: 'absolute', right: '15px', top: '15px', color: '#9CA3AF' }}></i>
// // // //             <input
// // // //               type="text"
// // // //               placeholder="ابحث عن مستشفى، مريض، أو فصيلة..."
// // // //               style={{ width: '100%', padding: '12px 45px 12px 15px', borderRadius: '10px', border: '1px solid #E5E7EB', outline: 'none' }}
// // // //               value={searchTerm}
// // // //               onChange={(e) => setSearchTerm(e.target.value)}
// // // //             />
// // // //           </div>
// // // //           <button
// // // //             onClick={() => setShowAddModal(true)}
// // // //             style={{ backgroundColor: '#DC143C', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', transition: '0.3s' }}
// // // //           >
// // // //             <i className="fas fa-plus"></i> عملية بيع مباشرة
// // // //           </button>
// // // //         </div>

// // // //         {/* --- MAIN TABLE --- */}
// // // //         <div style={styles.card}>
// // // //           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'right' }}>
// // // //             <thead>
// // // //               <tr style={{ borderBottom: '2px solid #F3F4F6', color: '#6B7280', fontSize: '14px' }}>
// // // //                 <th style={{ padding: '15px' }}>رقم الفاتورة</th>
// // // //                 <th>جهة الطلب</th>
// // // //                 <th>المريض</th>
// // // //                 <th>المنتج / الفصيلة</th>
// // // //                 <th>القيمة</th>
// // // //                 <th>الحالة</th>
// // // //                 <th>إجراءات</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {sales.map((sale) => (
// // // //                 <tr key={sale.id} style={{ borderBottom: '1px solid #F3F4F6', transition: '0.2s' }} className="table-row-hover">
// // // //                   <td style={{ padding: '20px', fontWeight: 'bold', color: '#111827' }}>{sale.invoiceNo}</td>
// // // //                   <td>
// // // //                     <div style={{ fontWeight: '600' }}>{sale.customerName}</div>
// // // //                     <div style={{ fontSize: '12px', color: '#9CA3AF' }}>{sale.date}</div>
// // // //                   </td>
// // // //                   <td>{sale.patientInfo?.patientName}</td>
// // // //                   <td>
// // // //                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
// // // //                       <span style={styles.bloodBadge}>{sale.bloodType || 'N/A'}</span>
// // // //                       <span style={{ fontSize: '14px' }}>{sale.productName}</span>
// // // //                     </div>
// // // //                   </td>
// // // //                   <td style={{ fontWeight: 'bold', color: '#DC143C' }}>{(sale.totalAmount || 0).toLocaleString()} ل.س</td>
// // // //                   <td>
// // // //                     <span style={styles.statusBadge(sale.deliveryStatus.includes('جديد'))}>
// // // //                       {sale.deliveryStatus}
// // // //                     </span>
// // // //                   </td>
// // // //                   <td>
// // // //                     <button style={{ background: 'none', border: 'none', color: '#6B7280', cursor: 'pointer', fontSize: '18px' }}>
// // // //                       <i className="fas fa-ellipsis-h"></i>
// // // //                     </button>
// // // //                   </td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       </div>

// // // //       {/* --- MODERN MODAL --- */}
// // // //       {showAddModal && (
// // // //         <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
// // // //           <div style={{ backgroundColor: 'white', width: '600px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.2)' }}>
// // // //             <div style={{ background: '#DC143C', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
// // // //               <h3 style={{ margin: 0 }}>تسجيل مبيعات جديدة</h3>
// // // //               <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer' }}>&times;</button>
// // // //             </div>
// // // //             <div style={{ padding: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
// // // //               <div style={{ gridColumn: 'span 2' }}>
// // // //                 <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>اسم المريض</label>
// // // //                 <input
// // // //                   type="text"
// // // //                   style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #DDD' }}
// // // //                   onChange={(e) => setNewSale({...newSale, patientInfo: {...newSale.patientInfo, patientName: e.target.value}})}
// // // //                 />
// // // //               </div>
// // // //               <div>
// // // //                 <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>المنتج</label>
// // // //                 <select style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #DDD' }}>
// // // //                   <option value="whole_blood">دم كامل</option>
// // // //                   <option value="plasma">بلازma</option>
// // // //                 </select>
// // // //               </div>
// // // //               <div>
// // // //                 <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>الفصيلة</label>
// // // //                 <select style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #DDD' }}>
// // // //                   {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t} value={t}>{t}</option>)}
// // // //                 </select>
// // // //               </div>
// // // //               <button
// // // //                 onClick={handleAddSale}
// // // //                 style={{ gridColumn: 'span 2', backgroundColor: '#DC143C', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', marginTop: '10px' }}
// // // //               >
// // // //                 تأكيد عملية البيع وطباعة الفاتورة
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default BloodSalesPage;


// // // /* eslint-disable react-hooks/exhaustive-deps */
// // // import React, { useState, useEffect, useRef } from 'react';
// // // import Header from '../../components/layout/Header';

// // // const BloodSalesPage = ({ externalSales, clearNotifications }) => {
// // //   const [sales, setSales] = useState([]);
// // //   const [showAddModal, setShowAddModal] = useState(false);
// // //   const [showPrintModal, setShowPrintModal] = useState(false);
// // //   const [lastInvoice, setLastInvoice] = useState(null);

// // //   // 1. Ref för att hålla koll på bearbetade ID:n (stoppar dubbletter direkt)
// // //   const processedIds = useRef(new Set());

// // //   // --- INTEGRATION AV EXTERNA ORDER (FIXAD FÖR DUBBLETTER) ---
// // //   useEffect(() => {
// // //     if (externalSales && externalSales.length > 0) {
// // //       const newOrdersToProcess = externalSales.filter(ext => !processedIds.current.has(ext.id));

// // //       if (newOrdersToProcess.length > 0) {
// // //         const formattedOrders = newOrdersToProcess.map(ext => {
// // //           processedIds.current.add(ext.id); // Markera som bearbetad direkt
// // //           return {
// // //             ...ext,
// // //             invoiceNo: `EXT-${ext.id.toString().slice(-4)}`,
// // //             customerName: 'طلب خارجي (مستشفى الأمل)',
// // //             productName: ext.productType === 'plasma' ? 'بلازما' : 'دم كامل',
// // //             totalAmount: ext.totalPrice,
// // //             deliveryStatus: 'طلب جديد 📥',
// // //             patientInfo: { patientName: ext.patientName },
// // //             date: new Date().toLocaleDateString('ar-SA')
// // //           };
// // //         });

// // //         setSales(prev => [...formattedOrders, ...prev]);

// // //         // Rensa kön i föräldern direkt efter bearbetning
// // //         if (clearNotifications) {
// // //           clearNotifications();
// // //         }
// // //       }
// // //     }
// // //   }, [externalSales, clearNotifications]);

// // //   // --- DESIGN SYSTEM ---
// // //   const colors = {
// // //     primary: '#DC143C',
// // //     secondary: '#1F2937',
// // //     success: '#10B981',
// // //     bg: '#F3F4F6',
// // //     white: '#FFFFFF'
// // //   };

// // //   return (
// // //     <div style={{ backgroundColor: colors.bg, minHeight: '100vh', direction: 'rtl', fontFamily: 'Cairo, sans-serif' }}>
// // //       <Header title="نظام إدارة المبيعات المتطور" />

// // //       <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>

// // //         {/* Statistics Section */}
// // //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '40px' }}>
// // //           <div style={{ background: `linear-gradient(135deg, ${colors.primary}, #8B0000)`, padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 15px 30px rgba(220, 20, 60, 0.2)' }}>
// // //             <div style={{ fontSize: '14px', opacity: 0.8 }}>إجمالي العمليات اليوم</div>
// // //             <div style={{ fontSize: '36px', fontWeight: 'bold', margin: '10px 0' }}>{sales.length}</div>
// // //             <i className="fas fa-file-invoice-dollar" style={{ float: 'left', fontSize: '30px', opacity: 0.3 }}></i>
// // //           </div>

// // //           <div style={{ background: colors.white, padding: '30px', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', borderRight: `8px solid ${colors.success}` }}>
// // //             <div style={{ fontSize: '14px', color: '#6B7280' }}>إجمالي الإيرادات</div>
// // //             <div style={{ fontSize: '36px', fontWeight: 'bold', color: colors.secondary, margin: '10px 0' }}>
// // //               {sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0).toLocaleString()} <span style={{ fontSize: '16px' }}>ل.س</span>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Table UI */}
// // //         <div style={{ background: colors.white, borderRadius: '24px', padding: '30px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
// // //           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
// // //             <h3 style={{ margin: 0, color: colors.secondary, fontSize: '22px' }}>سجل المعاملات الأخيرة</h3>
// // //             <button
// // //               onClick={() => setShowAddModal(true)}
// // //               style={{ background: colors.primary, color: 'white', border: 'none', padding: '12px 25px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 5px 15px rgba(220, 20, 60, 0.3)' }}
// // //             >
// // //               + بيع مباشر
// // //             </button>
// // //           </div>

// // //           <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 15px' }}>
// // //             <thead>
// // //               <tr style={{ color: '#9CA3AF', textAlign: 'right', fontSize: '14px' }}>
// // //                 <th style={{ padding: '0 20px' }}>المعرف</th>
// // //                 <th>جهة الطلب</th>
// // //                 <th>المريض</th>
// // //                 <th>المنتج / الفصيلة</th>
// // //                 <th>القيمة</th>
// // //                 <th>الحالة</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {sales.map((sale) => (
// // //                 <tr key={sale.id} style={{ background: sale.deliveryStatus.includes('جديد') ? '#FFF5F5' : '#F9FAFB', transition: '0.3s' }}>
// // //                   <td style={{ padding: '20px', borderRadius: '0 15px 15px 0', fontWeight: 'bold' }}>{sale.invoiceNo}</td>
// // //                   <td style={{ fontWeight: '600' }}>{sale.customerName}</td>
// // //                   <td>{sale.patientInfo?.patientName}</td>
// // //                   <td>
// // //                     <span style={{ background: '#FFE4E6', color: colors.primary, padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold', marginLeft: '10px' }}>
// // //                       {sale.bloodType}
// // //                     </span>
// // //                     {sale.productName}
// // //                   </td>
// // //                   <td style={{ fontWeight: 'bold', color: colors.primary }}>{sale.totalAmount?.toLocaleString()} ل.س</td>
// // //                   <td style={{ borderRadius: '15px 0 0 15px' }}>
// // //                     <span style={{
// // //                       padding: '6px 15px',
// // //                       borderRadius: '10px',
// // //                       fontSize: '12px',
// // //                       fontWeight: 'bold',
// // //                       background: sale.deliveryStatus.includes('جديد') ? '#FEE2E2' : '#D1FAE5',
// // //                       color: sale.deliveryStatus.includes('جديد') ? '#991B1B' : '#065F46'
// // //                     }}>
// // //                       {sale.deliveryStatus}
// // //                     </span>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default BloodSalesPage;



// // // import React, { useState, useEffect } from 'react';
// // // import styled, { keyframes } from 'styled-components';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import {
// // //   FaHospital, FaCheckDouble, FaFileInvoiceDollar,
// // //   FaHistory, FaPlusCircle, FaChartLine, FaTint
// // // } from 'react-icons/fa';
// // // import Header from '../../components/layout/Header';

// // // // --- Inställningar & Färger ---
// // // const colors = {
// // //   primary: '#DC143C',
// // //   secondary: '#1E293B',
// // //   success: '#10B981',
// // //   warning: '#F59E0B',
// // //   bg: '#F8FAFC',
// // //   white: '#FFFFFF',
// // //   border: '#E5E7EB'
// // // };

// // // // --- Animationer ---
// // // const pulseGlow = keyframes`
// // //   0% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0.2); }
// // //   70% { box-shadow: 0 0 0 10px rgba(220, 20, 60, 0); }
// // //   100% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0); }
// // // `;

// // // // --- Styled Components ---
// // // const PageWrapper = styled.div`
// // //   background-color: ${colors.bg};
// // //   min-height: 100vh;
// // //   direction: rtl;
// // //   font-family: 'Cairo', sans-serif;
// // // `;

// // // const Container = styled.div`
// // //   max-width: 1400px;
// // //   margin: 0 auto;
// // //   padding: 40px 20px;
// // // `;

// // // const StatsGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
// // //   gap: 25px;
// // //   margin-bottom: 40px;
// // // `;

// // // const StatCard = styled.div`
// // //   background: ${props => props.gradient ? `linear-gradient(135deg, ${colors.primary}, #8B0000)` : colors.white};
// // //   padding: 30px;
// // //   border-radius: 24px;
// // //   color: ${props => props.gradient ? 'white' : colors.secondary};
// // //   box-shadow: ${props => props.gradient ? '0 15px 30px rgba(220, 20, 60, 0.2)' : '0 10px 20px rgba(0,0,0,0.05)'};
// // //   border-right: ${props => props.border ? `8px solid ${colors.success}` : 'none'};
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // // `;

// // // const Section = styled.div`
// // //   background: ${colors.white};
// // //   border-radius: 24px;
// // //   padding: 30px;
// // //   box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
// // //   margin-bottom: 40px;
// // //   border: 1px solid ${colors.border};
// // // `;

// // // const SectionTitle = styled.h3`
// // //   margin: 0 0 25px 0;
// // //   color: ${props => props.color || colors.secondary};
// // //   font-size: 22px;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 12px;
// // // `;

// // // const ExternalOrderRow = styled(motion.div)`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // //   padding: 20px;
// // //   border-radius: 18px;
// // //   border: 1px solid ${props => props.status === 'accepted' ? '#D1FAE5' : '#FEE2E2'};
// // //   background: ${props => props.status === 'accepted' ? '#F0FDF4' : '#FFF5F5'};
// // //   margin-bottom: 15px;
// // //   animation: ${props => props.status === 'pending' ? pulseGlow : 'none'} 2s infinite;
// // // `;

// // // const Table = styled.table`
// // //   width: 100%;
// // //   border-collapse: separate;
// // //   border-spacing: 0 12px;

// // //   th {
// // //     color: #9CA3AF;
// // //     text-align: right;
// // //     padding: 0 20px;
// // //     font-size: 14px;
// // //   }
// // // `;

// // // const TableRow = styled.tr`
// // //   background: #F9FAFB;
// // //   transition: 0.3s;
// // //   &:hover { background: #F3F4F6; }

// // //   td {
// // //     padding: 20px;
// // //     &:first-child { border-radius: 0 15px 15px 0; }
// // //     &:last-child { border-radius: 15px 0 0 15px; }
// // //   }
// // // `;

// // // const Badge = styled.span`
// // //   background: ${props => props.bg || '#FFE4E6'};
// // //   color: ${props => props.color || colors.primary};
// // //   padding: 5px 12px;
// // //   border-radius: 8px;
// // //   font-weight: bold;
// // //   font-size: 13px;
// // //   margin-left: 8px;
// // // `;

// // // const ActionButton = styled.button`
// // //   background: ${props => props.bg || colors.primary};
// // //   color: white;
// // //   border: none;
// // //   padding: 12px 25px;
// // //   border-radius: 12px;
// // //   font-weight: bold;
// // //   cursor: pointer;
// // //   transition: 0.3s;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 8px;
// // //   &:hover { transform: translateY(-2px); filter: brightness(1.1); }
// // // `;

// // // // --- Komponent ---
// // // const BloodSalesPage = ({ user, externalSales = [], updateOrderStatus, clearNotifications }) => {

// // //   useEffect(() => {
// // //     if (clearNotifications) clearNotifications();
// // //   }, [clearNotifications]);

// // //   // Din befintliga historikdata
// // //   const [sales] = useState([
// // //     { id: 1, invoiceNo: "INV-8821", customerName: "مشفى الشفاء", patientName: "سارة أحمد", bloodType: "A+", product: "بلازما", amount: 240000, status: "تم التسليم" },
// // //     { id: 2, invoiceNo: "INV-8822", customerName: "مراجعة خارجية", patientName: "محمد علي", bloodType: "B-", product: "دم كامل", amount: 200000, status: "تم التسليم" }
// // //   ]);

// // //   const totalRevenue = (sales.reduce((a, b) => a + b.amount, 0)) +
// // //                        (externalSales.reduce((a, b) => a + (b.totalPrice || 0), 0));

// // //   return (
// // //     <PageWrapper>
// // //       <Header title="مركز التحكم بالمبيعات والطلبات" />

// // //       <Container>
// // //         {/* 1. Statistik */}
// // //         <StatsGrid>
// // //           <StatCard gradient>
// // //             <div>
// // //               <div style={{ opacity: 0.8, fontSize: '14px' }}>إجمالي عمليات اليوم</div>
// // //               <div style={{ fontSize: '32px', fontWeight: '900' }}>{sales.length + externalSales.length}</div>
// // //             </div>
// // //             <FaChartLine size={40} style={{ opacity: 0.3 }} />
// // //           </StatCard>

// // //           <StatCard border>
// // //             <div>
// // //               <div style={{ color: '#6B7280', fontSize: '14px' }}>إجمالي الإيرادات (ل.س)</div>
// // //               <div style={{ fontSize: '32px', fontWeight: '900', color: colors.secondary }}>
// // //                 {totalRevenue.toLocaleString()}
// // //               </div>
// // //             </div>
// // //             <FaFileInvoiceDollar size={40} color={colors.success} style={{ opacity: 0.2 }} />
// // //           </StatCard>
// // //         </StatsGrid>

// // //         {/* 2. NYA EXTERNA ORDRAR (Realtid) */}
// // //         <Section>
// // //           <SectionTitle color={colors.primary}>
// // //             <FaHospital /> طلبات المستشفيات الخارجية المباشرة
// // //           </SectionTitle>

// // //           <AnimatePresence>
// // //             {externalSales.length === 0 ? (
// // //               <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>لا يوجد طلبات خارجية حالياً</div>
// // //             ) : (
// // //               externalSales.map(order => (
// // //                 <ExternalOrderRow
// // //                   key={order.id}
// // //                   status={order.status}
// // //                   initial={{ opacity: 0, x: -20 }}
// // //                   animate={{ opacity: 1, x: 0 }}
// // //                 >
// // //                   <div>
// // //                     <div style={{ fontSize: '12px', color: '#9CA3AF' }}>{order.timestamp} | {order.id}</div>
// // //                     <div style={{ fontSize: '18px', fontWeight: 'bold' }}>المريض: {order.patientName}</div>
// // //                     <div style={{ marginTop: '8px' }}>
// // //                       <Badge>{order.bloodType}</Badge>
// // //                       <span>{order.productName} × {order.quantity}</span>
// // //                     </div>
// // //                   </div>

// // //                   {order.status === 'pending' ? (
// // //                     <ActionButton bg={colors.success} onClick={() => updateOrderStatus(order.id, 'accepted')}>
// // //                       <FaCheckDouble /> قبول وتسليم
// // //                     </ActionButton>
// // //                   ) : (
// // //                     <div style={{ color: colors.success, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
// // //                       <FaCheckDouble /> تم الاستلام
// // //                     </div>
// // //                   )}
// // //                 </ExternalOrderRow>
// // //               ))
// // //             )}
// // //           </AnimatePresence>
// // //         </Section>

// // //         {/* 3. DIN HISTORIK (Samma info som förut) */}
// // //         <Section>
// // //           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
// // //             <SectionTitle><FaHistory /> سجل المعاملات الأخيرة</SectionTitle>
// // //             <ActionButton><FaPlusCircle /> بيع مباشر جديد</ActionButton>
// // //           </div>

// // //           <div style={{ overflowX: 'auto' }}>
// // //             <Table>
// // //               <thead>
// // //                 <tr>
// // //                   <th>المعرف</th>
// // //                   <th>جهة الطلب</th>
// // //                   <th>المريض</th>
// // //                   <th>المنتج</th>
// // //                   <th>القيمة</th>
// // //                   <th>الحالة</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {sales.map(sale => (
// // //                   <TableRow key={sale.id}>
// // //                     <td style={{ fontWeight: 'bold' }}>{sale.invoiceNo}</td>
// // //                     <td>{sale.customerName}</td>
// // //                     <td>{sale.patientName}</td>
// // //                     <td>
// // //                       <Badge bg="#F1F5F9" color="#475569">{sale.bloodType}</Badge>
// // //                       {sale.product}
// // //                     </td>
// // //                     <td style={{ fontWeight: 'bold', color: colors.primary }}>{sale.amount.toLocaleString()} ل.س</td>
// // //                     <td>
// // //                       <Badge bg="#D1FAE5" color="#065F46">{sale.status}</Badge>
// // //                     </td>
// // //                   </TableRow>
// // //                 ))}
// // //               </tbody>
// // //             </Table>
// // //           </div>
// // //         </Section>
// // //       </Container>
// // //     </PageWrapper>
// // //   );
// // // };

// // // export default BloodSalesPage;




// // /* eslint-disable react-hooks/exhaustive-deps */
// // import React, { useState, useEffect } from 'react';
// // import styled, { keyframes } from 'styled-components';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import {
// //   FaHospital, FaCheckDouble, FaFileInvoiceDollar,
// //   FaHistory, FaPlusCircle, FaChartLine, FaTint, FaTimes, FaPrint, FaUser
// // } from 'react-icons/fa';
// // import Header from '../../components/layout/Header';

// // // --- Inställningar & Färger ---
// // const colors = {
// //   primary: '#DC143C',
// //   secondary: '#1E293B',
// //   success: '#10B981',
// //   warning: '#F59E0B',
// //   bg: '#F8FAFC',
// //   white: '#FFFFFF',
// //   border: '#E5E7EB'
// // };

// // // --- Animationer ---
// // const pulseGlow = keyframes`
// //   0% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0.2); }
// //   70% { box-shadow: 0 0 0 10px rgba(220, 20, 60, 0); }
// //   100% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0); }
// // `;

// // // --- Styled Components ---
// // const PageWrapper = styled.div`
// //   background-color: ${colors.bg};
// //   min-height: 100vh;
// //   direction: rtl;
// //   font-family: 'Cairo', sans-serif;
// // `;

// // const Container = styled.div`
// //   max-width: 1400px;
// //   margin: 0 auto;
// //   padding: 40px 20px;
// // `;

// // const StatsGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
// //   gap: 25px;
// //   margin-bottom: 40px;
// // `;

// // const StatCard = styled.div`
// //   background: ${props => props.gradient ? `linear-gradient(135deg, ${colors.primary}, #8B0000)` : colors.white};
// //   padding: 30px;
// //   border-radius: 24px;
// //   color: ${props => props.gradient ? 'white' : colors.secondary};
// //   box-shadow: ${props => props.gradient ? '0 15px 30px rgba(220, 20, 60, 0.2)' : '0 10px 20px rgba(0,0,0,0.05)'};
// //   border-right: ${props => props.border ? `8px solid ${colors.success}` : 'none'};
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// // `;

// // const Section = styled.div`
// //   background: ${colors.white};
// //   border-radius: 24px;
// //   padding: 30px;
// //   box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
// //   margin-bottom: 40px;
// //   border: 1px solid ${colors.border};
// // `;

// // const SectionTitle = styled.h3`
// //   margin: 0 0 25px 0;
// //   color: ${props => props.color || colors.secondary};
// //   font-size: 22px;
// //   display: flex;
// //   align-items: center;
// //   gap: 12px;
// // `;

// // const ExternalOrderRow = styled(motion.div)`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   padding: 20px;
// //   border-radius: 18px;
// //   border: 1px solid ${props => props.status === 'accepted' ? '#D1FAE5' : '#FEE2E2'};
// //   background: ${props => props.status === 'accepted' ? '#F0FDF4' : '#FFF5F5'};
// //   margin-bottom: 15px;
// //   animation: ${props => props.status === 'pending' ? pulseGlow : 'none'} 2s infinite;
// // `;

// // const Table = styled.table`
// //   width: 100%;
// //   border-collapse: separate;
// //   border-spacing: 0 12px;
// //   th { color: #9CA3AF; text-align: right; padding: 0 20px; font-size: 14px; }
// // `;

// // const TableRow = styled.tr`
// //   background: #F9FAFB;
// //   transition: 0.3s;
// //   &:hover { background: #F3F4F6; }
// //   td {
// //     padding: 20px;
// //     &:first-child { border-radius: 0 15px 15px 0; }
// //     &:last-child { border-radius: 15px 0 0 15px; }
// //   }
// // `;

// // const Badge = styled.span`
// //   background: ${props => props.bg || '#FFE4E6'};
// //   color: ${props => props.color || colors.primary};
// //   padding: 5px 12px;
// //   border-radius: 8px;
// //   font-weight: bold;
// //   font-size: 13px;
// //   margin-left: 8px;
// // `;

// // const ActionButton = styled.button`
// //   background: ${props => props.bg || colors.primary};
// //   color: white;
// //   border: none;
// //   padding: 12px 25px;
// //   border-radius: 12px;
// //   font-weight: bold;
// //   cursor: pointer;
// //   transition: 0.3s;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   &:hover { transform: translateY(-2px); filter: brightness(1.1); }
// // `;

// // // --- NYA STYLED COMPONENTS FÖR MODAL & FORM ---
// // const ModalOverlay = styled(motion.div)`
// //   position: fixed; top: 0; left: 0; right: 0; bottom: 0;
// //   background: rgba(15, 23, 42, 0.7); display: flex; justify-content: center;
// //   align-items: center; z-index: 1000; backdrop-filter: blur(4px);
// // `;

// // const ModalContent = styled(motion.div)`
// //   background: white; padding: 35px; border-radius: 30px; width: 550px; max-width: 95%;
// //   box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
// // `;

// // const InputGroup = styled.div`
// //   margin-bottom: 20px;
// //   label { display: block; margin-bottom: 8px; font-weight: bold; color: ${colors.secondary}; }
// //   input, select {
// //     width: 100%; padding: 12px; border-radius: 12px; border: 1.5px solid ${colors.border};
// //     font-family: 'Cairo'; outline: none; transition: 0.3s;
// //     &:focus { border-color: ${colors.primary}; }
// //   }
// // `;

// // // --- UTILITIES ---
// // const printInvoice = (sale) => {
// //   const printWindow = window.open('', '_blank');
// //   printWindow.document.write(`
// //     <html dir="rtl">
// //       <head>
// //         <title>فاتورة - ${sale.invoiceNo}</title>
// //         <style>
// //           @import url('https://fonts.googleapis.com/css2?family=Cairo&display=swap');
// //           body { font-family: 'Cairo', sans-serif; padding: 40px; color: #333; }
// //           .header { text-align: center; border-bottom: 3px solid ${colors.primary}; padding-bottom: 20px; }
// //           .invoice-box { border: 1px solid #eee; padding: 30px; border-radius: 20px; margin-top: 30px; }
// //           .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f9f9f9; }
// //           .total { font-size: 28px; font-weight: bold; color: ${colors.primary}; margin-top: 30px; text-align: left; }
// //           .footer { margin-top: 100px; text-align: center; font-size: 14px; color: #888; border-top: 1px solid #eee; padding-top: 20px; }
// //         </style>
// //       </head>
// //       <body>
// //         <div class="header">
// //           <h1>بنك الدم الوطني</h1>
// //           <p>رقم الفاتورة: ${sale.invoiceNo}</p>
// //         </div>
// //         <div class="invoice-box">
// //           <div class="row"><span>اسم المريض:</span> <span>${sale.patientName}</span></div>
// //           <div class="row"><span>الجهة:</span> <span>${sale.customerName}</span></div>
// //           <div class="row"><span>المنتج:</span> <span>${sale.product}</span></div>
// //           <div class="row"><span>الفصيلة:</span> <span>${sale.bloodType}</span></div>
// //           <div class="total">المبلغ النهائي: ${sale.amount.toLocaleString()} ل.س</div>
// //         </div>
// //         <div class="footer">تعتبر هذه الفاتورة وثيقة رسمية صادرة عن بنك الدم</div>
// //       </body>
// //     </html>
// //   `);
// //   printWindow.document.close();
// //   setTimeout(() => printWindow.print(), 500);
// // };

// // // --- Komponent ---
// // const BloodSalesPage = ({ user, externalSales = [], updateOrderStatus, clearNotifications }) => {
// //   const [showModal, setShowModal] = useState(false);
// //   const [sales, setSales] = useState([
// //     { id: 1, invoiceNo: "INV-8821", customerName: "مشفى الشفاء", patientName: "سارة أحمد", bloodType: "A+", product: "بلازما", amount: 240000, status: "تم التسليم" },
// //     { id: 2, invoiceNo: "INV-8822", customerName: "مراجعة خارجية", patientName: "محمد علي", bloodType: "B-", product: "دم كامل", amount: 200000, status: "تم التسليم" }
// //   ]);

// //   const [formData, setFormData] = useState({
// //     customerName: 'مراجعة خارجية',
// //     patientName: '',
// //     bloodType: 'O+',
// //     product: 'دم كامل',
// //     quantity: 1
// //   });

// //   useEffect(() => {
// //     if (clearNotifications) clearNotifications();
// //   }, [clearNotifications]);

// //   const handleFormSubmit = (e) => {
// //     e.preventDefault();
// //     // Prislogik: Privat/Extern = 200k för blod, 240k för plasma
// //     const unitPrice = formData.product === 'دم كامل' ? 200000 : 240000;
// //     const total = unitPrice * formData.quantity;

// //     const newSale = {
// //       id: Date.now(),
// //       invoiceNo: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
// //       ...formData,
// //       amount: total,
// //       status: "تم التسليم"
// //     };

// //     setSales([newSale, ...sales]);
// //     setShowModal(false);
// //     // Valfritt: Skriv ut direkt efter sparande
// //     // printInvoice(newSale);
// //   };

// //   const totalRevenue = (sales.reduce((a, b) => a + (b.amount || 0), 0)) +
// //                        (externalSales.reduce((a, b) => a + (b.totalPrice || 0), 0));

// //   return (
// //     <PageWrapper>
// //       <Header title="مركز التحكم بالمبيعات والطلبات" />

// //       <Container>
// //         {/* 1. Statistik */}
// //         <StatsGrid>
// //           <StatCard gradient>
// //             <div>
// //               <div style={{ opacity: 0.8, fontSize: '14px' }}>إجمالي عمليات اليوم</div>
// //               <div style={{ fontSize: '32px', fontWeight: '900' }}>{sales.length + externalSales.length}</div>
// //             </div>
// //             <FaChartLine size={40} style={{ opacity: 0.3 }} />
// //           </StatCard>

// //           <StatCard border>
// //             <div>
// //               <div style={{ color: '#6B7280', fontSize: '14px' }}>إجمالي الإيرادات (ل.س)</div>
// //               <div style={{ fontSize: '32px', fontWeight: '900', color: colors.secondary }}>
// //                 {totalRevenue.toLocaleString()}
// //               </div>
// //             </div>
// //             <FaFileInvoiceDollar size={40} color={colors.success} style={{ opacity: 0.2 }} />
// //           </StatCard>
// //         </StatsGrid>

// //         {/* 2. NYA EXTERNA ORDRAR */}
// //         <Section>
// //           <SectionTitle color={colors.primary}>
// //             <FaHospital /> طلبات المستشفيات الخارجية المباشرة
// //           </SectionTitle>

// //           <AnimatePresence>
// //             {externalSales.length === 0 ? (
// //               <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>لا يوجد طلبات خارجية حالياً</div>
// //             ) : (
// //               externalSales.map(order => (
// //                 <ExternalOrderRow
// //                   key={order.id}
// //                   status={order.status}
// //                   initial={{ opacity: 0, x: -20 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                 >
// //                   <div>
// //                     <div style={{ fontSize: '12px', color: '#9CA3AF' }}>{order.timestamp} | {order.id}</div>
// //                     <div style={{ fontSize: '18px', fontWeight: 'bold' }}>المريض: {order.patientName}</div>
// //                     <div style={{ marginTop: '8px' }}>
// //                       <Badge>{order.bloodType}</Badge>
// //                       <span>{order.productName} × {order.quantity}</span>
// //                     </div>
// //                   </div>

// //                   {order.status === 'pending' ? (
// //                     <ActionButton bg={colors.success} onClick={() => updateOrderStatus(order.id, 'accepted')}>
// //                       <FaCheckDouble /> قبول وتسليم
// //                     </ActionButton>
// //                   ) : (
// //                     <div style={{ display: 'flex', gap: '10px' }}>
// //                         <ActionButton bg={colors.secondary} onClick={() => printInvoice({
// //                             invoiceNo: order.id,
// //                             patientName: order.patientName,
// //                             customerName: order.hospitalName,
// //                             product: order.productName,
// //                             bloodType: order.bloodType,
// //                             amount: order.totalPrice
// //                         })}>
// //                             <FaPrint /> فاتورة
// //                         </ActionButton>
// //                         <div style={{ color: colors.success, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
// //                             <FaCheckDouble /> تم الاستلام
// //                         </div>
// //                     </div>
// //                   )}
// //                 </ExternalOrderRow>
// //               ))
// //             )}
// //           </AnimatePresence>
// //         </Section>

// //         {/* 3. DIN HISTORIK */}
// //         <Section>
// //           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
// //             <SectionTitle><FaHistory /> سجل المعاملات الأخيرة</SectionTitle>
// //             <ActionButton onClick={() => setShowModal(true)}>
// //               <FaPlusCircle /> بيع مباشر جديد
// //             </ActionButton>
// //           </div>

// //           <div style={{ overflowX: 'auto' }}>
// //             <Table>
// //               <thead>
// //                 <tr>
// //                   <th>المعرف</th>
// //                   <th>جهة الطلب</th>
// //                   <th>المريض</th>
// //                   <th>المنتج</th>
// //                   <th>القيمة</th>
// //                   <th>الحالة</th>
// //                   <th>إجراءات</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {sales.map(sale => (
// //                   <TableRow key={sale.id}>
// //                     <td style={{ fontWeight: 'bold' }}>{sale.invoiceNo}</td>
// //                     <td>{sale.customerName}</td>
// //                     <td>{sale.patientName}</td>
// //                     <td>
// //                       <Badge bg="#F1F5F9" color="#475569">{sale.bloodType}</Badge>
// //                       {sale.product}
// //                     </td>
// //                     <td style={{ fontWeight: 'bold', color: colors.primary }}>{sale.amount.toLocaleString()} ل.س</td>
// //                     <td>
// //                       <Badge bg="#D1FAE5" color="#065F46">{sale.status}</Badge>
// //                     </td>
// //                     <td>
// //                       <button
// //                         onClick={() => printInvoice(sale)}
// //                         style={{ background: 'none', border: 'none', color: colors.secondary, cursor: 'pointer' }}
// //                       >
// //                         <FaPrint size={18} />
// //                       </button>
// //                     </td>
// //                   </TableRow>
// //                 ))}
// //               </tbody>
// //             </Table>
// //           </div>
// //         </Section>
// //       </Container>

// //       {/* --- FORMULÄR MODAL --- */}
// //       <AnimatePresence>
// //         {showModal && (
// //           <ModalOverlay
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //           >
// //             <ModalContent
// //               initial={{ scale: 0.9, opacity: 0 }}
// //               animate={{ scale: 1, opacity: 1 }}
// //             >
// //               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
// //                 <SectionTitle style={{ marginBottom: 0 }}><FaPlusCircle color={colors.primary}/> تسجيل بيع جديد</SectionTitle>
// //                 <FaTimes onClick={() => setShowModal(false)} style={{ cursor: 'pointer', color: '#9CA3AF' }} />
// //               </div>

// //               <form onSubmit={handleFormSubmit}>
// //                 <InputGroup>
// //                   <label><FaUser size={12}/> اسم المريض</label>
// //                   <input required placeholder="الاسم الكامل للمريض" onChange={(e) => setFormData({...formData, patientName: e.target.value})} />
// //                 </InputGroup>

// //                 <InputGroup>
// //                   <label><FaHospital size={12}/> الجهة المستلمة</label>
// //                   <select onChange={(e) => setFormData({...formData, customerName: e.target.value})}>
// //                     <option>مراجعة خارجية</option>
// //                     <option>مشفى الشفاء</option>
// //                     <option>مشفى النزهة</option>
// //                     <option>أخرى</option>
// //                   </select>
// //                 </InputGroup>

// //                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
// //                   <InputGroup>
// //                     <label>فصيلة الدم</label>
// //                     <select onChange={(e) => setFormData({...formData, bloodType: e.target.value})}>
// //                       {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => <option key={t}>{t}</option>)}
// //                     </select>
// //                   </InputGroup>
// //                   <InputGroup>
// //                     <label>المنتج</label>
// //                     <select onChange={(e) => setFormData({...formData, product: e.target.value})}>
// //                       <option>دم كامل</option>
// //                       <option>بلازما</option>
// //                       <option>صفائح</option>
// //                     </select>
// //                   </InputGroup>
// //                 </div>

// //                 <ActionButton style={{ width: '100%', marginTop: '10px', padding: '15px' }} type="submit">
// //                   حفظ المعاملة وإصدار فاتورة
// //                 </ActionButton>
// //               </form>
// //             </ModalContent>
// //           </ModalOverlay>
// //         )}
// //       </AnimatePresence>
// //     </PageWrapper>
// //   );
// // };

// // export default BloodSalesPage;


// /* eslint-disable react-hooks/exhaustive-deps */
// import React, { useState, useEffect } from 'react';
// import styled, { keyframes } from 'styled-components';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FaHospital, FaCheckDouble, FaFileInvoiceDollar,
//   FaHistory, FaPlusCircle, FaChartLine, FaTint, FaTimes, FaPrint, FaUser
// } from 'react-icons/fa';
// import Header from '../../components/layout/Header';

// // --- Inställningar & Färger ---
// const colors = {
//   primary: '#DC143C',
//   secondary: '#1E293B',
//   success: '#10B981',
//   warning: '#F59E0B',
//   bg: '#F8FAFC',
//   white: '#FFFFFF',
//   border: '#E5E7EB'
// };

// const pulseGlow = keyframes`
//   0% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0.2); }
//   70% { box-shadow: 0 0 0 10px rgba(220, 20, 60, 0); }
//   100% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0); }
// `;

// const PageWrapper = styled.div` background-color: ${colors.bg}; min-height: 100vh; direction: rtl; font-family: 'Cairo', sans-serif; `;
// const Container = styled.div` max-width: 1400px; margin: 0 auto; padding: 40px 20px; `;
// const StatsGrid = styled.div` display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin-bottom: 40px; `;
// const StatCard = styled.div`
//   background: ${props => props.gradient ? `linear-gradient(135deg, ${colors.primary}, #8B0000)` : colors.white};
//   padding: 30px; border-radius: 24px; color: ${props => props.gradient ? 'white' : colors.secondary};
//   box-shadow: ${props => props.gradient ? '0 15px 30px rgba(220, 20, 60, 0.2)' : '0 10px 20px rgba(0,0,0,0.05)'};
//   border-right: ${props => props.border ? `8px solid ${colors.success}` : 'none'};
//   display: flex; justify-content: space-between; align-items: center;
// `;
// const Section = styled.div` background: ${colors.white}; border-radius: 24px; padding: 30px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); margin-bottom: 40px; border: 1px solid ${colors.border}; `;
// const SectionTitle = styled.h3` margin: 0 0 25px 0; color: ${props => props.color || colors.secondary}; font-size: 22px; display: flex; align-items: center; gap: 12px; `;
// const ExternalOrderRow = styled(motion.div)`
//   display: flex; justify-content: space-between; align-items: center; padding: 20px; border-radius: 18px;
//   border: 1px solid ${props => props.status === 'accepted' ? '#D1FAE5' : '#FEE2E2'};
//   background: ${props => props.status === 'accepted' ? '#F0FDF4' : '#FFF5F5'};
//   margin-bottom: 15px; animation: ${props => props.status === 'pending' ? pulseGlow : 'none'} 2s infinite;
// `;
// const Table = styled.table` width: 100%; border-collapse: separate; border-spacing: 0 12px; th { color: #9CA3AF; text-align: right; padding: 0 20px; font-size: 14px; } `;
// const TableRow = styled.tr` background: #F9FAFB; transition: 0.3s; &:hover { background: #F3F4F6; } td { padding: 20px; &:first-child { border-radius: 0 15px 15px 0; } &:last-child { border-radius: 15px 0 0 15px; } } `;
// const Badge = styled.span` background: ${props => props.bg || '#FFE4E6'}; color: ${props => props.color || colors.primary}; padding: 5px 12px; border-radius: 8px; font-weight: bold; font-size: 13px; margin-left: 8px; `;
// const ActionButton = styled.button` background: ${props => props.bg || colors.primary}; color: white; border: none; padding: 12px 25px; border-radius: 12px; font-weight: bold; cursor: pointer; transition: 0.3s; display: flex; align-items: center; gap: 8px; &:hover { transform: translateY(-2px); filter: brightness(1.1); } `;
// const ModalOverlay = styled(motion.div)` position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(15, 23, 42, 0.7); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(4px); `;
// const ModalContent = styled(motion.div)` background: white; padding: 35px; border-radius: 30px; width: 550px; max-width: 95%; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); `;
// const InputGroup = styled.div` margin-bottom: 20px; label { display: block; margin-bottom: 8px; font-weight: bold; color: ${colors.secondary}; } input, select { width: 100%; padding: 12px; border-radius: 12px; border: 1.5px solid ${colors.border}; font-family: 'Cairo'; outline: none; transition: 0.3s; &:focus { border-color: ${colors.primary}; } } `;

// const printInvoice = (sale) => {
//   const printWindow = window.open('', '_blank');
//   printWindow.document.write(`
//     <html dir="rtl"><head><title>فاتورة - ${sale.invoiceNo}</title><style>@import url('https://fonts.googleapis.com/css2?family=Cairo&display=swap'); body { font-family: 'Cairo', sans-serif; padding: 40px; } .header { text-align: center; border-bottom: 3px solid ${colors.primary}; padding-bottom: 20px; } .invoice-box { border: 1px solid #eee; padding: 30px; border-radius: 20px; margin-top: 30px; } .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f9f9f9; } .total { font-size: 28px; font-weight: bold; color: ${colors.primary}; margin-top: 30px; text-align: left; } </style></head>
//     <body><div class="header"><h1>بنك الدم الوطني</h1><p>رقم الفاتورة: ${sale.invoiceNo}</p></div><div class="invoice-box"><div class="row"><span>المريض:</span> <span>${sale.patientName}</span></div><div class="row"><span>الجهة:</span> <span>${sale.customerName}</span></div><div class="row"><span>المنتج:</span> <span>${sale.product} (${sale.bloodType})</span></div><div class="total">المبلغ: ${sale.amount.toLocaleString()} ل.س</div></div></body></html>
//   `);
//   printWindow.document.close();
//   setTimeout(() => printWindow.print(), 500);
// };

// const BloodSalesPage = ({ user, externalSales = [], updateOrderStatus, clearNotifications }) => {
//   const [showModal, setShowModal] = useState(false);

//   // SYNKNING: Hämtar total vinst från localStorage
//   const [totalRevenue, setTotalRevenue] = useState(() => {
//     const saved = localStorage.getItem('totalRevenue');
//     return saved ? parseInt(saved) : 3500000;
//   });

//   const [sales, setSales] = useState([
//     { id: 1, invoiceNo: "INV-8821", customerName: "مشفى الشفاء", patientName: "سارة أحمد", bloodType: "A+", product: "بلازما", amount: 240000, status: "تم التسليم" },
//     { id: 2, invoiceNo: "INV-8822", customerName: "مراجعة خارجية", patientName: "محمد علي", bloodType: "B-", product: "دم كامل", amount: 200000, status: "تم التسليم" }
//   ]);

//   const [formData, setFormData] = useState({ customerName: 'مراجعة خارجية', patientName: '', bloodType: 'O+', product: 'دم كامل', quantity: 1 });

//   useEffect(() => {
//     if (clearNotifications) clearNotifications();
//   }, [clearNotifications]);

//   // Funktion för att uppdatera både state och localStorage
//   const updateGlobalRevenue = (newAmount) => {
//     const updatedTotal = totalRevenue + newAmount;
//     setTotalRevenue(updatedTotal);
//     localStorage.setItem('totalRevenue', updatedTotal);
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     const unitPrice = formData.product === 'دم كامل' ? 200000 : 240000;
//     const total = unitPrice * (formData.quantity || 1);

//     const newSale = {
//       id: Date.now(),
//       invoiceNo: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
//       ...formData,
//       amount: total,
//       status: "تم التسليم"
//     };

//     setSales([newSale, ...sales]);
//     updateGlobalRevenue(total); // Här sparas pengarna till HospitalPage
//     setShowModal(false);
//   };

//   // Hantera godkännande av extern order och lägg till i kassan
//   const handleAcceptOrder = (order) => {
//     if (updateOrderStatus) {
//       updateOrderStatus(order.id, 'accepted');
//       updateGlobalRevenue(order.totalPrice || 0); // Lägg till den externa orderns pris i kassan
//     }
//   };

//   return (
//     <PageWrapper>
//       <Header title="مركز التحكم بالمبيعات والطلبات" />
//       <Container>
//         <StatsGrid>
//           <StatCard gradient>
//             <div>
//               <div style={{ opacity: 0.8, fontSize: '14px' }}>إجمالي عمليات اليوم</div>
//               <div style={{ fontSize: '32px', fontWeight: '900' }}>{sales.length + externalSales.length}</div>
//             </div>
//             <FaChartLine size={40} style={{ opacity: 0.3 }} />
//           </StatCard>
//           <StatCard border>
//             <div>
//               <div style={{ color: '#6B7280', fontSize: '14px' }}>إجمالي الإيرادات المزامنة (ل.س)</div>
//               <div style={{ fontSize: '32px', fontWeight: '900', color: colors.secondary }}>
//                 {totalRevenue.toLocaleString()}
//               </div>
//             </div>
//             <FaFileInvoiceDollar size={40} color={colors.success} style={{ opacity: 0.2 }} />
//           </StatCard>
//         </StatsGrid>

//         <Section>
//           <SectionTitle color={colors.primary}><FaHospital /> طلبات المستشفيات الخارجية المباشرة</SectionTitle>
//           <AnimatePresence>
//             {externalSales.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>لا يوجد طلبات خارجية حالياً</div>
//             ) : (
//               externalSales.map(order => (
//                 <ExternalOrderRow key={order.id} status={order.status}>
//                   <div>
//                     <div style={{ fontSize: '12px', color: '#9CA3AF' }}>{order.timestamp}</div>
//                     <div style={{ fontSize: '18px', fontWeight: 'bold' }}>المريض: {order.patientName}</div>
//                     <Badge>{order.bloodType}</Badge><span>{order.productName} × {order.quantity}</span>
//                   </div>
//                   {order.status === 'pending' ? (
//                     <ActionButton bg={colors.success} onClick={() => handleAcceptOrder(order)}>
//                       <FaCheckDouble /> قبول وتسليم
//                     </ActionButton>
//                   ) : (
//                     <ActionButton bg={colors.secondary} onClick={() => printInvoice({ invoiceNo: order.id, patientName: order.patientName, customerName: order.hospitalName, product: order.productName, bloodType: order.bloodType, amount: order.totalPrice })}>
//                       <FaPrint /> طباعة الفاتورة
//                     </ActionButton>
//                   )}
//                 </ExternalOrderRow>
//               ))
//             )}
//           </AnimatePresence>
//         </Section>

//         <Section>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//             <SectionTitle><FaHistory /> سجل المعاملات الأخيرة</SectionTitle>
//             <ActionButton onClick={() => setShowModal(true)}><FaPlusCircle /> بيع مباشر جديد</ActionButton>
//           </div>
//           <div style={{ overflowX: 'auto' }}>
//             <Table>
//               <thead>
//                 <tr><th>المعرف</th><th>جهة الطلب</th><th>المريض</th><th>المنتج</th><th>القيمة</th><th>إجراءات</th></tr>
//               </thead>
//               <tbody>
//                 {sales.map(sale => (
//                   <TableRow key={sale.id}>
//                     <td style={{ fontWeight: 'bold' }}>{sale.invoiceNo}</td>
//                     <td>{sale.customerName}</td>
//                     <td>{sale.patientName}</td>
//                     <td><Badge bg="#F1F5F9" color="#475569">{sale.bloodType}</Badge>{sale.product}</td>
//                     <td style={{ fontWeight: 'bold', color: colors.primary }}>{sale.amount.toLocaleString()} ل.س</td>
//                     <td><FaPrint onClick={() => printInvoice(sale)} style={{cursor: 'pointer'}} /></td>
//                   </TableRow>
//                 ))}
//               </tbody>
//             </Table>
//           </div>
//         </Section>
//       </Container>

//       <AnimatePresence>
//         {showModal && (
//           <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//             <ModalContent initial={{ scale: 0.9 }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
//                 <SectionTitle style={{ marginBottom: 0 }}><FaPlusCircle color={colors.primary}/> تسجيل بيع جديد</SectionTitle>
//                 <FaTimes onClick={() => setShowModal(false)} style={{ cursor: 'pointer' }} />
//               </div>
//               <form onSubmit={handleFormSubmit}>
//                 <InputGroup><label>اسم المريض</label><input required onChange={(e) => setFormData({...formData, patientName: e.target.value})} /></InputGroup>
//                 <InputGroup><label>الجهة</label><select onChange={(e) => setFormData({...formData, customerName: e.target.value})}><option>مراجعة خارجية</option><option>مشفى الشفاء</option></select></InputGroup>
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
//                   <InputGroup><label>فصيلة الدم</label><select onChange={(e) => setFormData({...formData, bloodType: e.target.value})}>{['O+', 'O-', 'A+', 'A-'].map(t => <option key={t}>{t}</option>)}</select></InputGroup>
//                   <InputGroup><label>المنتج</label><select onChange={(e) => setFormData({...formData, product: e.target.value})}><option>دم كامل</option><option>بلازما</option></select></InputGroup>
//                 </div>
//                 <ActionButton style={{ width: '100%', padding: '15px' }} type="submit">حفظ وإصدار فاتورة</ActionButton>
//               </form>
//             </ModalContent>
//           </ModalOverlay>
//         )}
//       </AnimatePresence>
//     </PageWrapper>
//   );
// };

// export default BloodSalesPage;


/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHospital, FaCheckDouble, FaFileInvoiceDollar,
  FaHistory, FaPlusCircle, FaChartLine, FaTint, FaTimes, FaPrint, FaUser
} from 'react-icons/fa';
import Header from '../../components/layout/Header';

// --- Inställningar & Färger ---
const colors = {
  primary: '#DC143C',
  secondary: '#1E293B',
  success: '#10B981',
  warning: '#F59E0B',
  bg: '#F8FAFC',
  white: '#FFFFFF',
  border: '#E5E7EB'
};

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0.2); }
  70% { box-shadow: 0 0 0 10px rgba(220, 20, 60, 0); }
  100% { box-shadow: 0 0 0 0px rgba(220, 20, 60, 0); }
`;

// --- Styled Components ---
const PageWrapper = styled.div` background-color: ${colors.bg}; min-height: 100vh; direction: rtl; font-family: 'Cairo', sans-serif; `;
const Container = styled.div` max-width: 1400px; margin: 0 auto; padding: 40px 20px; `;
const StatsGrid = styled.div` display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin-bottom: 40px; `;
const StatCard = styled.div`
  background: ${props => props.gradient ? `linear-gradient(135deg, ${colors.primary}, #8B0000)` : colors.white};
  padding: 30px; border-radius: 24px; color: ${props => props.gradient ? 'white' : colors.secondary};
  box-shadow: ${props => props.gradient ? '0 15px 30px rgba(220, 20, 60, 0.2)' : '0 10px 20px rgba(0,0,0,0.05)'};
  border-right: ${props => props.border ? `8px solid ${colors.success}` : 'none'};
  display: flex; justify-content: space-between; align-items: center;
`;
const Section = styled.div` background: ${colors.white}; border-radius: 24px; padding: 30px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); margin-bottom: 40px; border: 1px solid ${colors.border}; `;
const SectionTitle = styled.h3` margin: 0 0 25px 0; color: ${props => props.color || colors.secondary}; font-size: 22px; display: flex; align-items: center; gap: 12px; `;
const ExternalOrderRow = styled(motion.div)`
  display: flex; justify-content: space-between; align-items: center; padding: 20px; border-radius: 18px;
  border: 1px solid ${props => props.status === 'accepted' ? '#D1FAE5' : '#FEE2E2'};
  background: ${props => props.status === 'accepted' ? '#F0FDF4' : '#FFF5F5'};
  margin-bottom: 15px; animation: ${props => props.status === 'pending' ? pulseGlow : 'none'} 2s infinite;
`;
const Table = styled.table` width: 100%; border-collapse: separate; border-spacing: 0 12px; th { color: #9CA3AF; text-align: right; padding: 0 20px; font-size: 14px; } `;
const TableRow = styled.tr` background: #F9FAFB; transition: 0.3s; &:hover { background: #F3F4F6; } td { padding: 20px; &:first-child { border-radius: 0 15px 15px 0; } &:last-child { border-radius: 15px 0 0 15px; } } `;
const Badge = styled.span` background: ${props => props.bg || '#FFE4E6'}; color: ${props => props.color || colors.primary}; padding: 5px 12px; border-radius: 8px; font-weight: bold; font-size: 13px; margin-left: 8px; `;
const ActionButton = styled.button` background: ${props => props.bg || colors.primary}; color: white; border: none; padding: 12px 25px; border-radius: 12px; font-weight: bold; cursor: pointer; transition: 0.3s; display: flex; align-items: center; gap: 8px; &:hover { transform: translateY(-2px); filter: brightness(1.1); } `;
const ModalOverlay = styled(motion.div)` position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(15, 23, 42, 0.7); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(4px); `;
const ModalContent = styled(motion.div)` background: white; padding: 35px; border-radius: 30px; width: 550px; max-width: 95%; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); `;
const InputGroup = styled.div` margin-bottom: 20px; label { display: block; margin-bottom: 8px; font-weight: bold; color: ${colors.secondary}; } input, select { width: 100%; padding: 12px; border-radius: 12px; border: 1.5px solid ${colors.border}; font-family: 'Cairo'; outline: none; transition: 0.3s; &:focus { border-color: ${colors.primary}; } } `;

// --- Faktura utskrift ---
const printInvoice = (sale) => {
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html dir="rtl"><head><title>فاتورة - ${sale.invoiceNo}</title><style>@import url('https://fonts.googleapis.com/css2?family=Cairo&display=swap'); body { font-family: 'Cairo', sans-serif; padding: 40px; } .header { text-align: center; border-bottom: 3px solid ${colors.primary}; padding-bottom: 20px; } .invoice-box { border: 1px solid #eee; padding: 30px; border-radius: 20px; margin-top: 30px; } .row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f9f9f9; } .total { font-size: 28px; font-weight: bold; color: ${colors.primary}; margin-top: 30px; text-align: left; } </style></head>
    <body><div class="header"><h1>بنك الدم الوطني</h1><p>رقم الفاتورة: ${sale.invoiceNo}</p></div><div class="invoice-box"><div class="row"><span>المريض:</span> <span>${sale.patientName}</span></div><div class="row"><span>الجهة:</span> <span>${sale.customerName}</span></div><div class="row"><span>المنتج:</span> <span>${sale.product} (${sale.bloodType})</span></div><div class="total">المبلغ النهائي: ${sale.amount.toLocaleString()} ل.س</div></div><div style="margin-top:50px; text-align:center; color:#999; font-size:12px;">تعتبر هذه الفاتورة سند قبض رسمي</div></body></html>
  `);
  printWindow.document.close();
  setTimeout(() => printWindow.print(), 500);
};

// --- HUVUDKOMPONENT ---
const BloodSalesPage = ({ externalSales = [], updateOrderStatus, clearNotifications }) => {
  const [showModal, setShowModal] = useState(false);

  // Lista på sjukhus i Daraa
  const hospitalsInDaraa = [
    'مراجعة خارجية',
    'مستشفى درعا الوطني',
    'مستشفى الصنمين',
    'مستشفى الشيخ مسكين',
    'مستشفى ازرع',
    'مركز درعا الطبي',
    'مستشفى الأطفال',
    'مستشفى الولادة'
  ];

  // SYNKNING: Hämta total vinst från localStorage
  const [totalRevenue, setTotalRevenue] = useState(() => {
    const saved = localStorage.getItem('totalRevenue');
    return saved ? parseInt(saved) : 3500000;
  });

  // Start-data för tabellen
  const [sales, setSales] = useState([
    { id: 1, invoiceNo: "INV-8821", customerName: "مستشفى درعا الوطني", patientName: "سارة أحمد", bloodType: "A+", product: "بلازما", amount: 240000, status: "تم التسليم" },
    { id: 2, invoiceNo: "INV-8822", customerName: "مراجعة خارجية", patientName: "محمد علي", bloodType: "B-", product: "دم كامل", amount: 200000, status: "تم التسليم" }
  ]);

  const [formData, setFormData] = useState({
    customerName: 'مراجعة خارجية',
    patientName: '',
    bloodType: 'O+',
    product: 'دم كامل',
    quantity: 1
  });

  useEffect(() => {
    if (clearNotifications) clearNotifications();
  }, [clearNotifications]);

  // Funktion för att spara intäkter så att HospitalPage ser dem
  const updateGlobalRevenue = (newAmount) => {
    const updatedTotal = totalRevenue + newAmount;
    setTotalRevenue(updatedTotal);
    localStorage.setItem('totalRevenue', updatedTotal);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // PRISLOGIK: Här sätts priserna automatiskt
    const unitPrice = formData.product === 'دم كامل' ? 200000 : 240000;
    const total = unitPrice * (formData.quantity || 1);

    const newSale = {
      id: Date.now(),
      invoiceNo: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      ...formData,
      amount: total,
      status: "تم التسليم"
    };

    setSales([newSale, ...sales]);
    updateGlobalRevenue(total); // Synkar med HospitalPage
    setShowModal(false);
  };

  const handleAcceptOrder = (order) => {
    if (updateOrderStatus) {
      updateOrderStatus(order.id, 'accepted');
      updateGlobalRevenue(order.totalPrice || 0); // Lägger till externa orderns pris i kassan
    }
  };

  return (
    <PageWrapper>
      <Header title="مركز التحكم بالمبيعات والطلبات" />
      <Container>

        {/* 1. Dashboard Statistik */}
        <StatsGrid>
          <StatCard gradient>
            <div>
              <div style={{ opacity: 0.8, fontSize: '14px' }}>إجمالي عمليات اليوم</div>
              <div style={{ fontSize: '32px', fontWeight: '900' }}>{sales.length + externalSales.length}</div>
            </div>
            <FaChartLine size={40} style={{ opacity: 0.3 }} />
          </StatCard>
          <StatCard border>
            <div>
              <div style={{ color: '#6B7280', fontSize: '14px' }}>إجمالي الإيرادات المزامنة (ل.س)</div>
              <div style={{ fontSize: '32px', fontWeight: '900', color: colors.secondary }}>
                {totalRevenue.toLocaleString()}
              </div>
            </div>
            <FaFileInvoiceDollar size={40} color={colors.success} style={{ opacity: 0.2 }} />
          </StatCard>
        </StatsGrid>

        {/* 2. Externa Beställningar (från HospitalPage) */}
        <Section>
          <SectionTitle color={colors.primary}><FaHospital /> طلبات المستشفيات الخارجية (درعا)</SectionTitle>
          <AnimatePresence>
            {externalSales.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>لا يوجد طلبات خارجية نشطة</div>
            ) : (
              externalSales.map(order => (
                <ExternalOrderRow key={order.id} status={order.status}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#9CA3AF' }}>{order.timestamp}</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>المريض: {order.patientName}</div>
                    <div style={{ marginTop: '5px' }}>
                        <Badge>{order.bloodType}</Badge>
                        <span>{order.productName} × {order.quantity}</span>
                    </div>
                  </div>
                  {order.status === 'pending' ? (
                    <ActionButton bg={colors.success} onClick={() => handleAcceptOrder(order)}>
                      <FaCheckDouble /> قبول وتسليم
                    </ActionButton>
                  ) : (
                    <ActionButton bg={colors.secondary} onClick={() => printInvoice({ invoiceNo: order.id, patientName: order.patientName, customerName: "مستشفى خارجي", product: order.productName, bloodType: order.bloodType, amount: order.totalPrice })}>
                      <FaPrint /> طباعة الفاتورة
                    </ActionButton>
                  )}
                </ExternalOrderRow>
              ))
            )}
          </AnimatePresence>
        </Section>

        {/* 3. Historik över försäljning */}
        <Section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <SectionTitle><FaHistory /> سجل المبيعات المباشرة</SectionTitle>
            <ActionButton onClick={() => setShowModal(true)}><FaPlusCircle /> بيع مباشر جديد</ActionButton>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <Table>
              <thead>
                <tr><th>المعرف</th><th>الجهة</th><th>المريض</th><th>المنتج</th><th>القيمة</th><th>إجراءات</th></tr>
              </thead>
              <tbody>
                {sales.map(sale => (
                  <TableRow key={sale.id}>
                    <td style={{ fontWeight: 'bold' }}>{sale.invoiceNo}</td>
                    <td>{sale.customerName}</td>
                    <td>{sale.patientName}</td>
                    <td><Badge bg="#F1F5F9" color="#475569">{sale.bloodType}</Badge>{sale.product}</td>
                    <td style={{ fontWeight: 'bold', color: colors.primary }}>{sale.amount.toLocaleString()} ل.س</td>
                    <td><FaPrint onClick={() => printInvoice(sale)} style={{cursor: 'pointer'}} /></td>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </div>
        </Section>
      </Container>

      {/* 4. MODAL FÖR NY FÖRSÄLJNING */}
      <AnimatePresence>
        {showModal && (
          <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ModalContent initial={{ scale: 0.9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
                <SectionTitle style={{ marginBottom: 0 }}><FaPlusCircle color={colors.primary}/> تسجيل بيع جديد</SectionTitle>
                <FaTimes onClick={() => setShowModal(false)} style={{ cursor: 'pointer' }} />
              </div>
              <form onSubmit={handleFormSubmit}>
                <InputGroup>
                  <label>اسم المريض الكامل</label>
                  <input required placeholder="أدخل اسم المريض" onChange={(e) => setFormData({...formData, patientName: e.target.value})} />
                </InputGroup>

                <InputGroup>
                  <label>جهة الاستلام (درعا)</label>
                  <select onChange={(e) => setFormData({...formData, customerName: e.target.value})}>
                    {hospitalsInDaraa.map((h, i) => <option key={i} value={h}>{h}</option>)}
                  </select>
                </InputGroup>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <InputGroup>
                    <label>فصيلة الدم</label>
                    <select onChange={(e) => setFormData({...formData, bloodType: e.target.value})}>
                      {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </InputGroup>
                  <InputGroup>
                    <label>نوع المنتج</label>
                    <select onChange={(e) => setFormData({...formData, product: e.target.value})}>
                      <option value="دم كامل">دم كامل (200,000 ل.س)</option>
                      <option value="بلازما">بلازما (240,000 ل.س)</option>
                    </select>
                  </InputGroup>
                </div>

                <ActionButton style={{ width: '100%', padding: '15px', marginTop: '10px' }} type="submit">
                  حفظ العملية وإصدار فاتورة
                </ActionButton>
              </form>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default BloodSalesPage;
