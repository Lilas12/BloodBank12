// // // import React, { useState } from "react";
// // // import styled from "styled-components";
// // // import { motion } from "framer-motion";

// // // // Importera dina komponenter
// // // import HosRequestBlood from "../components/hospital/HosRequestBlood";
// // // import HospitalStatusTable from "../components/HospitalStatusTable";

// // // const PageContainer = styled.div`
// // //   padding: 40px 20px;
// // //   background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
// // //   min-height: 100vh;
// // //   display: flex;
// // //   flex-direction: column;
// // //   gap: 60px; /* Rejält mellanrum för tydlighet */
// // //   direction: rtl;
// // // `;

// // // const SectionWrapper = styled(motion.section)`
// // //   width: 100%;
// // //   max-width: 1200px;
// // //   margin: 0 auto;
// // // `;

// // // const SectionTitle = styled.h2`
// // //   text-align: center;
// // //   color: #1e293b;
// // //   font-family: "Cairo", sans-serif;
// // //   margin-bottom: 30px;
// // //   font-weight: 900;
// // //   font-size: 2rem;
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   gap: 15px;

// // //   &::after,
// // //   &::before {
// // //     content: "";
// // //     height: 3px;
// // //     width: 50px;
// // //     background: #3b82f6;
// // //     border-radius: 10px;
// // //   }
// // // `;

// // // const HospitalPage = () => {
// // //   // Här lagras alla beställningar för att sidan ska vara "levande"
// // //   const [orders, setOrders] = useState([
// // //     {
// // //       id: "ORD-9919",
// // //       status: "قيد الشحن",
// // //       info: "3 وحدات B+ - قسم التوليد",
// // //       doctor: "د. محمد",
// // //       dept: "قسم التوليد",
// // //       time: "منذ ساعة",
// // //       progress: 75,
// // //       color: "#8b5cf6",
// // //     },
// // //   ]);

// // //   // Funktion för att ta emot ny data från formuläret
// // //   const handleAddOrder = (orderData) => {
// // //     const newOrder = {
// // //       id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
// // //       status: "معلق", // Startar alltid som väntande
// // //       info: orderData.summary,
// // //       doctor: orderData.doctor || "د. القادم",
// // //       dept: orderData.dept || "الطوارئ",
// // //       time: "الآن",
// // //       progress: 25,
// // //       color: "#f59e0b",
// // //     };

// // //     // Lägg till den nya ordern högst upp
// // //     setOrders([newOrder, ...orders]);

// // //     // Scrolla ner till tabellen automatiskt för att visa att den lagts till
// // //     setTimeout(() => {
// // //       document
// // //         .getElementById("order-status")
// // //         .scrollIntoView({ behavior: "smooth" });
// // //     }, 500);
// // //   };

// // //   return (
// // //     <PageContainer>
// // //       {/* SEKTION 1: Formuläret (Högst upp) */}
// // //       <SectionWrapper
// // //         id="order-form"
// // //         initial={{ opacity: 0, y: -20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //       >
// // //         <HosRequestBlood onAddOrder={handleAddOrder} />
// // //       </SectionWrapper>

// // //       {/* SEKTION 2: Tabellen (Nedanför) */}
// // //       <SectionWrapper
// // //         id="order-status"
// // //         initial={{ opacity: 0, y: 20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ delay: 0.2 }}
// // //       >
// // //         <SectionTitle>متابعة حالة الطلبات المرسلة</SectionTitle>
// // //         <HospitalStatusTable orders={orders} setOrders={setOrders} />
// // //       </SectionWrapper>
// // //     </PageContainer>
// // //   );
// // // };

// // // export default HospitalPage;

// // // import React, { useState } from "react";
// // // import styled from "styled-components";
// // // import { motion, AnimatePresence } from "framer-motion";

// // // // Importera dina komponenter
// // // import HosRequestBlood from "../components/hospital/HosRequestBlood";
// // // import HospitalStatusTable from "../components/HospitalStatusTable";

// // // const PageContainer = styled.div`
// // //   padding: 40px 20px;
// // //   background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
// // //   min-height: 100vh;
// // //   display: flex;
// // //   flex-direction: column;
// // //   gap: 60px;
// // //   direction: rtl;
// // // `;

// // // const SectionWrapper = styled(motion.section)`
// // //   width: 100%;
// // //   max-width: 1200px;
// // //   margin: 0 auto;
// // // `;

// // // const SectionTitle = styled.h2`
// // //   text-align: center;
// // //   color: #1e293b;
// // //   font-family: "Cairo", sans-serif;
// // //   margin-bottom: 30px;
// // //   font-weight: 900;
// // //   font-size: 2rem;
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   gap: 15px;

// // //   &::after,
// // //   &::before {
// // //     content: "";
// // //     height: 3px;
// // //     width: 50px;
// // //     background: #3b82f6;
// // //     border-radius: 10px;
// // //   }
// // // `;

// // // const HospitalPage = () => {
// // //   // Här lagras alla beställningar. Vi börjar med några exempel som följer lärarens status-krav.
// // //   const [orders, setOrders] = useState([
// // //     {
// // //       id: "ORD-9919",
// // //       status: "قيد الشحن", // Skickad
// // //       info: "3 وحدات B+ | عاجل",
// // //       doctor: "د. محمد",
// // //       dept: "قسم التوليد",
// // //       time: "منذ ساعة",
// // //       progress: 75,
// // //       color: "#8b5cf6",
// // //     },
// // //     {
// // //       id: "ORD-8820",
// // //       status: "قيد المعالجة", // Under behandling
// // //       info: "50 وحدة O+ | عادي",
// // //       doctor: "د. أحمد",
// // //       dept: "مخزون عام",
// // //       time: "منذ ساعتين",
// // //       progress: 50,
// // //       color: "#3b82f6",
// // //     },
// // //   ]);

// // //   // Denna funktion tar emot datan från HosRequestBlood
// // //   const handleAddOrder = (orderData) => {
// // //     // Definiera färg och progress baserat på start-status "معلق" (Väntande)
// // //     const newOrder = {
// // //       id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
// // //       status: "معلق",
// // //       info: `${orderData.summary} | ${orderData.urgency}`, // Inkluderar blodgrupper + prioritet
// // //       doctor: orderData.doctor || "د. قيد التعيين",
// // //       dept: orderData.dept || "الطوارئ",
// // //       time: "الآن",
// // //       progress: 15, // Låg progress eftersom den är väntande
// // //       color: "#f59e0b", // Orange för väntande
// // //     };

// // //     // Uppdatera listan live
// // //     setOrders([newOrder, ...orders]);

// // //     // Automatisk scroll ner till tabellen för bättre UX
// // //     setTimeout(() => {
// // //       document
// // //         .getElementById("order-status")
// // //         .scrollIntoView({ behavior: "smooth" });
// // //     }, 500);
// // //   };

// // //   return (
// // //     <PageContainer>
// // //       {/* SEKTION 1: Formuläret - Användaren beställer här */}
// // //       <SectionWrapper
// // //         id="order-form"
// // //         initial={{ opacity: 0, y: -30 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.6 }}
// // //       >
// // //         <HosRequestBlood onAddOrder={handleAddOrder} />
// // //       </SectionWrapper>

// // //       {/* SEKTION 2: Tabellen - Övervakning sker här */}
// // //       <SectionWrapper
// // //         id="order-status"
// // //         initial={{ opacity: 0, y: 30 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.6, delay: 0.2 }}
// // //       >
// // //         <SectionTitle>متابعة الطلبات المباشرة</SectionTitle>

// // //         {/* Vi skickar ner både listan och funktionen för att uppdatera den */}
// // //         <HospitalStatusTable orders={orders} setOrders={setOrders} />
// // //       </SectionWrapper>
// // //     </PageContainer>
// // //   );
// // // };

// // // export default HospitalPage;

// // import React, { useState } from "react";
// // import styled from "styled-components";
// // import { motion } from "framer-motion";
// // import { FaChartLine } from "react-icons/fa6"; // أيقونات جديدة
// // import {
// //   ResponsiveContainer,
// //   AreaChart,
// //   Area,
// //   XAxis,
// //   Tooltip,
// //   CartesianGrid,
// // } from "recharts";

// // import HosRequestBlood from "../../components/Hospital/HosRequestBlood";
// // import HospitalStatusTable from "../../components/Hospital/HospitalStatusTable";
// // const PageContainer = styled.div`
// //   padding: 40px 20px;
// //   background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
// //   min-height: 100vh;
// //   display: flex;
// //   flex-direction: column;
// //   gap: 40px;
// //   direction: rtl;
// // `;

// // const SectionWrapper = styled(motion.section)`
// //   width: 100%;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const ChartCard = styled.div`
// //   background: white;
// //   padding: 30px;
// //   border-radius: 32px;
// //   box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
// //   margin-bottom: 20px;

// //   h3 {
// //     font-size: 1.3rem;
// //     margin-bottom: 20px;
// //     font-weight: 800;
// //     color: #1e293b;
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //   }
// // `;

// // const SectionTitle = styled.h2`
// //   text-align: center;
// //   color: #1e293b;
// //   font-family: "Cairo", sans-serif;
// //   margin-bottom: 30px;
// //   font-weight: 900;
// //   font-size: 2rem;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   gap: 15px;

// //   &::after,
// //   &::before {
// //     content: "";
// //     height: 3px;
// //     width: 50px;
// //     background: #3b82f6;
// //     border-radius: 10px;
// //   }
// // `;

// // const HospitalPage = () => {
// //   const [orders, setOrders] = useState([
// //     {
// //       id: "ORD-9919",
// //       status: "قيد الشحن",
// //       info: "3 وحدات B+ | عاجل",
// //       doctor: "د. محمد",
// //       dept: "قسم التوليد",
// //       time: "منذ ساعة",
// //       progress: 75,
// //       color: "#8b5cf6",
// //     },
// //     {
// //       id: "ORD-8820",
// //       status: "قيد المعالجة",
// //       info: "50 وحدة O+ | عادي",
// //       doctor: "د. أحمد",
// //       dept: "مخزون عام",
// //       time: "منذ ساعتين",
// //       progress: 50,
// //       color: "#3b82f6",
// //     },
// //   ]);

// //   // بيانات الرسم البياني (يمكنك جعلها ديناميكية لاحقاً)
// //   const chartData = [
// //     { n: "السبت", v: 400 },
// //     { n: "الأحد", v: 300 },
// //     { n: "الاثنين", v: 600 },
// //     { n: "الثلاثاء", v: 800 },
// //     { n: "الأربعاء", v: 500 },
// //     { n: "الخميس", v: 900 },
// //     { n: "الجمعة", v: 700 },
// //   ];

// //   const handleAddOrder = (orderData) => {
// //     const newOrder = {
// //       id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
// //       status: "معلق",
// //       info: `${orderData.summary} | ${orderData.urgency}`,
// //       doctor: orderData.doctor || "د. قيد التعيين",
// //       dept: orderData.dept || "الطوارئ",
// //       time: "الآن",
// //       progress: 15,
// //       color: "#f59e0b",
// //     };

// //     setOrders([newOrder, ...orders]);

// //     setTimeout(() => {
// //       document
// //         .getElementById("order-status")
// //         .scrollIntoView({ behavior: "smooth" });
// //     }, 500);
// //   };

// //   return (
// //     <PageContainer>
// //       {/* 1. نموذج الطلب */}
// //       <SectionWrapper
// //         initial={{ opacity: 0, y: -20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //       >
// //         <HosRequestBlood onAddOrder={handleAddOrder} />
// //       </SectionWrapper>

// //       {/* 2. الرسم البياني (الإحصائيات) */}
// //       <SectionWrapper
// //         initial={{ opacity: 0, scale: 0.95 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         transition={{ delay: 0.1 }}
// //       >
// //         <ChartCard>
// //           <h3>
// //             <FaChartLine color="#3b82f6" /> معدل استهلاك الوحدات الأسبوعي
// //           </h3>
// //           <div style={{ width: "100%", height: 280 }}>
// //             <ResponsiveContainer width="100%" height="100%">
// //               <AreaChart data={chartData}>
// //                 <defs>
// //                   <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
// //                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
// //                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
// //                   </linearGradient>
// //                 </defs>
// //                 <CartesianGrid
// //                   strokeDasharray="3 3"
// //                   vertical={false}
// //                   stroke="#f1f5f9"
// //                 />
// //                 <XAxis
// //                   dataKey="n"
// //                   axisLine={false}
// //                   tickLine={false}
// //                   tick={{ fill: "#64748b", fontSize: 12 }}
// //                 />
// //                 <Tooltip
// //                   contentStyle={{
// //                     borderRadius: "15px",
// //                     border: "none",
// //                     boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
// //                     direction: "rtl",
// //                   }}
// //                 />
// //                 <Area
// //                   type="monotone"
// //                   dataKey="v"
// //                   name="وحدات الدم"
// //                   stroke="#3b82f6"
// //                   fill="url(#colorVal)"
// //                   strokeWidth={4}
// //                 />
// //               </AreaChart>
// //             </ResponsiveContainer>
// //           </div>
// //         </ChartCard>
// //       </SectionWrapper>

// //       {/* 3. جدول المتابعة */}
// //       <SectionWrapper
// //         id="order-status"
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ delay: 0.2 }}
// //       >
// //         <SectionTitle>متابعة الطلبات المباشرة</SectionTitle>
// //         <HospitalStatusTable orders={orders} setOrders={setOrders} />
// //       </SectionWrapper>
// //     </PageContainer>
// //   );
// // };

// // export default HospitalPage;


// import React, { useState } from "react";
// import styled from "styled-components";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FaHospital, FaTint, FaUser, FaCreditCard,
//   FaFileInvoiceDollar, FaHistory, FaCheckCircle
// } from "react-icons/fa";

// // --- Styled Components ---
// const PageContainer = styled.div`
//   padding: 30px;
//   max-width: 1200px;
//   margin: 0 auto;
//   direction: rtl;
//   font-family: 'Cairo', sans-serif;
// `;

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1.5fr;
//   gap: 30px;
//   @media (max-width: 968px) { grid-template-columns: 1fr; }
// `;

// const Card = styled(motion.div)`
//   background: white;
//   padding: 25px;
//   border-radius: 20px;
//   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
//   border: 1px solid #edf2f7;

//   h2 {
//     display: flex;
//     align-items: center;
//     gap: 10px;
//     color: #1a237e;
//     margin-bottom: 20px;
//     font-size: 1.4rem;
//   }
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 15px;

//   label { font-weight: 700; color: #4a5568; margin-bottom: 5px; display: block; }

//   input, select {
//     width: 100%;
//     padding: 12px;
//     border: 2px solid #e2e8f0;
//     border-radius: 10px;
//     font-family: 'Cairo';
//     &:focus { outline: none; border-color: #3b82f6; }
//   }
// `;

// const PriceTag = styled.div`
//   background: #f0f7ff;
//   padding: 15px;
//   border-radius: 12px;
//   border: 1px dashed #3b82f6;
//   margin-top: 10px;
//   text-align: center;
//   span { color: #1e40af; font-weight: 800; font-size: 1.2rem; }
// `;

// const SubmitButton = styled.button`
//   background: #dc143c;
//   color: white;
//   border: none;
//   padding: 15px;
//   border-radius: 12px;
//   font-weight: 800;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
//   transition: 0.3s;
//   &:hover { background: #b01030; transform: translateY(-2px); }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   th { background: #f8fafc; padding: 15px; color: #64748b; text-align: right; }
//   td { padding: 15px; border-top: 1px solid #f1f5f9; }
// `;

// const StatusBadge = styled.span`
//   padding: 5px 12px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: bold;
//   background: #fffbeb;
//   color: #92400e;
// `;

// // --- Huvudkomponent ---
// const HospitalPage = ({ onSendOrder }) => {
//   const [orders, setOrders] = useState([]);
//   const [formData, setFormData] = useState({
//     patientName: "",
//     bloodType: "A+",
//     productType: "whole_blood",
//     quantity: 1,
//     paymentMethod: "نقدي",
//   });

//   // Priser baserade på din väns logik (200,000 för blod, 240,000 för plasma)
//   const unitPrice = formData.productType === "plasma" ? 240000 : 200000;
//   const totalPrice = unitPrice * formData.quantity;

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newOrder = {
//       ...formData,
//       id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
//       totalPrice: totalPrice,
//       status: "قيد الانتظار",
//       date: new Date().toLocaleDateString('ar-EG'),
//     };

//     // 1. Skicka till App.js (för notiser och BloodSalesPage)
//     if (onSendOrder) {
//       onSendOrder(newOrder);
//     }

//     // 2. Spara lokalt för historik
//     setOrders([newOrder, ...orders]);

//     // 3. Reset formulär
//     setFormData({ ...formData, patientName: "" });
//     alert("✅ تم إرسال الطلب إلى بنك الدم بنجاح!");
//   };

//   return (
//     <PageContainer>
//       <Grid>
//         {/* VÄNSTER: Formulär */}
//         <Card initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//           <h2><FaHospital /> طلب استجرار دم جديد</h2>
//           <Form onSubmit={handleSubmit}>
//             <div>
//               <label><FaUser /> اسم المريض الثلاثي</label>
//               <input
//                 required
//                 type="text"
//                 placeholder="أدخل اسم المريض الكامل"
//                 value={formData.patientName}
//                 onChange={(e) => setFormData({...formData, patientName: e.target.value})}
//               />
//             </div>

//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
//               <div>
//                 <label><FaTint /> الفصيلة</label>
//                 <select onChange={(e) => setFormData({...formData, bloodType: e.target.value})}>
//                   {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t}>{t}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label>الكمية (وحدة)</label>
//                 <input
//                   type="number" min="1"
//                   value={formData.quantity}
//                   onChange={(e) => setFormData({...formData, quantity: e.target.value})}
//                 />
//               </div>
//             </div>

//             <div>
//               <label>نوع المنتج</label>
//               <select onChange={(e) => setFormData({...formData, productType: e.target.value})}>
//                 <option value="whole_blood">دم كامل</option>
//                 <option value="plasma">بلازما</option>
//               </select>
//             </div>

//             <div>
//               <label><FaCreditCard /> طريقة الدفع</label>
//               <select onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}>
//                 <option value="نقدي">دفع نقدي (عند الاستلام)</option>
//                 <option value="شيك">شيك مصدق</option>
//                 <option value="تحويل">تحويل بنكي</option>
//               </select>
//             </div>

//             <PriceTag>
//               <FaFileInvoiceDollar /> التكلفة الإجمالية: <span>{totalPrice.toLocaleString()} ل.س</span>
//             </PriceTag>

//             <SubmitButton type="submit">
//               <FaCheckCircle /> تأكيد وإرسال الطلب
//             </SubmitButton>
//           </Form>
//         </Card>

//         {/* HÖGER: Historik */}
//         <Card initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
//           <h2><FaHistory /> سجل طلبات المستشفى</h2>
//           <div style={{ overflowX: "auto" }}>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>المريض</th>
//                   <th>الكمية</th>
//                   <th>المبلغ</th>
//                   <th>الحالة</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <AnimatePresence>
//                   {orders.map((order) => (
//                     <motion.tr
//                       key={order.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                     >
//                       <td>{order.patientName}<br/><small style={{color: '#999'}}>{order.id}</small></td>
//                       <td>{order.quantity} ({order.bloodType})</td>
//                       <td>{order.totalPrice.toLocaleString()}</td>
//                       <td><StatusBadge>{order.status}</StatusBadge></td>
//                     </motion.tr>
//                   ))}
//                 </AnimatePresence>
//                 {orders.length === 0 && (
//                   <tr>
//                     <td colSpan="4" style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
//                       لا يوجد طلبات سابقة حالياً
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </Card>
//       </Grid>
//     </PageContainer>
//   );
// };

// export default HospitalPage;


// import React, { useState } from "react";
// import styled, { keyframes } from "styled-components";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FaHospital, FaTint, FaUser, FaCreditCard,
//   FaFileInvoiceDollar, FaHistory, FaCheckCircle, FaClock
// } from "react-icons/fa";

// // --- Animations ---
// const pulse = keyframes`
//   0% { transform: scale(1); opacity: 1; }
//   50% { transform: scale(1.2); opacity: 0.5; }
//   100% { transform: scale(1); opacity: 1; }
// `;

// // --- Styled Components ---
// const PageContainer = styled.div`
//   padding: 30px;
//   max-width: 1400px;
//   margin: 0 auto;
//   direction: rtl;
//   font-family: 'Cairo', sans-serif;
//   background: #f8fafc;
//   min-height: 100vh;
// `;

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1.8fr;
//   gap: 30px;
//   @media (max-width: 1100px) { grid-template-columns: 1fr; }
// `;

// const Card = styled(motion.div)`
//   background: white;
//   padding: 30px;
//   border-radius: 24px;
//   box-shadow: 0 10px 40px rgba(0,0,0,0.06);
//   border: 1px solid #edf2f7;

//   h2 {
//     display: flex;
//     align-items: center;
//     gap: 12px;
//     color: #1a237e;
//     margin-bottom: 25px;
//     font-size: 1.5rem;
//     font-weight: 800;
//   }
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;

//   label { font-weight: 700; color: #4a5568; margin-bottom: 8px; display: block; font-size: 0.9rem; }

//   input, select {
//     width: 100%;
//     padding: 14px;
//     border: 2px solid #e2e8f0;
//     border-radius: 12px;
//     font-family: 'Cairo';
//     transition: 0.3s;
//     &:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); }
//   }
// `;

// const PriceTag = styled.div`
//   background: #f0f7ff;
//   padding: 20px;
//   border-radius: 15px;
//   border: 2px dashed #3b82f6;
//   text-align: center;
//   span { color: #1e40af; font-weight: 900; font-size: 1.4rem; }
// `;

// const SubmitButton = styled.button`
//   background: #dc143c;
//   color: white;
//   border: none;
//   padding: 18px;
//   border-radius: 15px;
//   font-weight: 800;
//   font-size: 1.1rem;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 12px;
//   transition: 0.3s;
//   &:hover { background: #b01030; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(220, 20, 60, 0.2); }
// `;

// const StatusBadge = styled.div`
//   padding: 8px 16px;
//   border-radius: 12px;
//   font-size: 0.85rem;
//   font-weight: 800;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: ${props => props.status === 'accepted' ? '#dcfce7' : '#fef3c7'};
//   color: ${props => props.status === 'accepted' ? '#166534' : '#92400e'};
// `;

// const Indicator = styled.div`
//   width: 12px;
//   height: 12px;
//   border-radius: 50%;
//   background: ${props => props.status === 'accepted' ? '#10b981' : '#f59e0b'};
//   box-shadow: ${props => props.status === 'accepted' ? '0 0 12px #10b981' : 'none'};
//   animation: ${props => props.status === 'pending' ? pulse : 'none'} 1.5s infinite ease-in-out;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: separate;
//   border-spacing: 0 10px;
//   th { padding: 15px; color: #94a3b8; font-weight: 600; font-size: 0.9rem; }
//   tr { background: white; transition: 0.2s; }
//   td { padding: 20px; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; }
//   td:first-child { border-right: 1px solid #f1f5f9; border-radius: 0 15px 15px 0; }
//   td:last-child { border-left: 1px solid #f1f5f9; border-radius: 15px 0 0 15px; }
// `;

// // --- Huvudkomponent ---
// const HospitalPage = ({ onSendOrder, externalSales = [] }) => {
//   const [formData, setFormData] = useState({
//     patientName: "",
//     bloodType: "A+",
//     productType: "whole_blood",
//     quantity: 1,
//     paymentMethod: "نقدي",
//   });

//   // Prislogik
//   const unitPrice = formData.productType === "plasma" ? 240000 : 200000;
//   const totalPrice = unitPrice * formData.quantity;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!formData.patientName) return;

//     const newOrder = {
//       ...formData,
//       totalPrice: totalPrice,
//       productName: formData.productType === "plasma" ? "بلازما" : "دم كامل"
//     };

//     onSendOrder(newOrder); // Skickar till App.js
//     setFormData({ ...formData, patientName: "" }); // Reset namnfält
//   };

//   return (
//     <PageContainer>
//       <Grid>
//         {/* SEKTION 1: FORMULÄR */}
//         <Card
//           initial={{ opacity: 0, x: 30 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <h2><FaHospital color="#dc143c" /> طلب استجرار جديد</h2>
//           <Form onSubmit={handleSubmit}>
//             <div>
//               <label><FaUser /> اسم المريض الثلاثي</label>
//               <input
//                 required
//                 type="text"
//                 placeholder="أدخل اسم المريض الكامل"
//                 value={formData.patientName}
//                 onChange={(e) => setFormData({...formData, patientName: e.target.value})}
//               />
//             </div>

//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
//               <div>
//                 <label><FaTint /> الفصيلة</label>
//                 <select
//                   value={formData.bloodType}
//                   onChange={(e) => setFormData({...formData, bloodType: e.target.value})}
//                 >
//                   {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t}>{t}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label>الكمية (وحدة)</label>
//                 <input
//                   type="number" min="1"
//                   value={formData.quantity}
//                   onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
//                 />
//               </div>
//             </div>

//             <div>
//               <label>نوع المنتج</label>
//               <select
//                 value={formData.productType}
//                 onChange={(e) => setFormData({...formData, productType: e.target.value})}
//               >
//                 <option value="whole_blood">دم كامل</option>
//                 <option value="plasma">بلازما</option>
//               </select>
//             </div>

//             <div>
//               <label><FaCreditCard /> طريقة الدفع</label>
//               <select onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}>
//                 <option value="نقدي">دفع نقدي (عند الاستلام)</option>
//                 <option value="تحويل">تحويل بنكي</option>
//               </select>
//             </div>

//             <PriceTag>
//               <FaFileInvoiceDollar style={{ marginLeft: '10px' }} />
//               التكلفة الإجمالية: <span>{totalPrice.toLocaleString()} ل.س</span>
//             </PriceTag>

//             <SubmitButton type="submit">
//               <FaCheckCircle /> إرسال الطلب للبنك
//             </SubmitButton>
//           </Form>
//         </Card>

//         {/* SEKTION 2: STATUS-TABELL */}
//         <Card
//           initial={{ opacity: 0, x: -30 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//         >
//           <h2><FaHistory color="#3b82f6" /> متابعة الطلبات المباشرة</h2>
//           <div style={{ overflowX: "auto" }}>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>المريض</th>
//                   <th>الطلب</th>
//                   <th>المبلغ</th>
//                   <th>حالة الطلب</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <AnimatePresence>
//                   {externalSales.map((order) => (
//                     <motion.tr
//                       key={order.id}
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0 }}
//                       style={{ background: order.status === 'accepted' ? '#f0fdf4' : 'white' }}
//                     >
//                       <td style={{ fontWeight: 'bold' }}>{order.patientName}</td>
//                       <td>
//                         <div style={{ fontSize: '0.9rem' }}>{order.productName || 'دم كامل'}</div>
//                         <div style={{ color: '#dc143c', fontWeight: 'bold' }}>{order.bloodType} × {order.quantity}</div>
//                       </td>
//                       <td style={{ fontWeight: '800', color: '#1e40af' }}>
//                         {order.totalPrice?.toLocaleString()}
//                       </td>
//                       <td>
//                         <StatusBadge status={order.status}>
//                           <Indicator status={order.status} />
//                           {order.status === 'accepted' ? 'تم الاستلام ✅' : 'قيد الانتظار'}
//                         </StatusBadge>
//                         <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '5px' }}>{order.timestamp}</div>
//                       </td>
//                     </motion.tr>
//                   ))}
//                 </AnimatePresence>
//                 {externalSales.length === 0 && (
//                   <tr>
//                     <td colSpan="4" style={{ textAlign: "center", padding: "60px", color: "#94a3b8" }}>
//                       <FaClock size={30} style={{ display: 'block', margin: '0 auto 10px', opacity: 0.3 }} />
//                       لا يوجد طلبات نشطة حالياً
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </Card>
//       </Grid>
//     </PageContainer>
//   );
// };

// export default HospitalPage;


/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react"; // Lagt till useEffect
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHospital, FaTint, FaUser, FaCreditCard,
  FaFileInvoiceDollar, FaHistory, FaCheckCircle, FaClock
} from "react-icons/fa";

// --- Animations ---
const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.5; }
  100% { transform: scale(1); opacity: 1; }
`;

// --- Styled Components --- (Behållna exakt som de var)
const PageContainer = styled.div`
  padding: 30px;
  max-width: 1400px;
  margin: 0 auto;
  direction: rtl;
  font-family: 'Cairo', sans-serif;
  background: #f8fafc;
  min-height: 100vh;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.8fr;
  gap: 30px;
  @media (max-width: 1100px) { grid-template-columns: 1fr; }
`;

const Card = styled(motion.div)`
  background: white;
  padding: 30px;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.06);
  border: 1px solid #edf2f7;

  h2 {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #1a237e;
    margin-bottom: 25px;
    font-size: 1.5rem;
    font-weight: 800;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  label { font-weight: 700; color: #4a5568; margin-bottom: 8px; display: block; font-size: 0.9rem; }
  input, select {
    width: 100%;
    padding: 14px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-family: 'Cairo';
    transition: 0.3s;
    &:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1); }
  }
`;

const PriceTag = styled.div`
  background: #f0f7ff;
  padding: 20px;
  border-radius: 15px;
  border: 2px dashed #3b82f6;
  text-align: center;
  span { color: #1e40af; font-weight: 900; font-size: 1.4rem; }
`;

const SubmitButton = styled.button`
  background: #dc143c;
  color: white;
  border: none;
  padding: 18px;
  border-radius: 15px;
  font-weight: 800;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: 0.3s;
  &:hover { background: #b01030; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(220, 20, 60, 0.2); }
`;

const StatusBadge = styled.div`
  padding: 8px 16px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${props => props.status === 'accepted' ? '#dcfce7' : '#fef3c7'};
  color: ${props => props.status === 'accepted' ? '#166534' : '#92400e'};
`;

const Indicator = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.status === 'accepted' ? '#10b981' : '#f59e0b'};
  box-shadow: ${props => props.status === 'accepted' ? '0 0 12px #10b981' : 'none'};
  animation: ${props => props.status === 'pending' ? pulse : 'none'} 1.5s infinite ease-in-out;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 10px;
  th { padding: 15px; color: #94a3b8; font-weight: 600; font-size: 0.9rem; }
  tr { background: white; transition: 0.2s; }
  td { padding: 20px; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; }
  td:first-child { border-right: 1px solid #f1f5f9; border-radius: 0 15px 15px 0; }
  td:last-child { border-left: 1px solid #f1f5f9; border-radius: 15px 0 0 15px; }
`;

// --- Huvudkomponent ---
const HospitalPage = ({ onSendOrder, externalSales = [] }) => {
  // SYNKNING: Hämta kassan från LocalStorage
  const [revenue, setRevenue] = useState(() => {
    const saved = localStorage.getItem('totalRevenue');
    return saved ? parseInt(saved) : 3500000;
  });

  // Uppdatera visningen om kassan ändras på andra sidor
  useEffect(() => {
    const syncRevenue = () => {
      const saved = localStorage.getItem('totalRevenue');
      if (saved) setRevenue(parseInt(saved));
    };
    window.addEventListener('storage', syncRevenue); // Lyssnar på ändringar i andra flikar
    return () => window.removeEventListener('storage', syncRevenue);
  }, []);

  const [formData, setFormData] = useState({
    patientName: "",
    bloodType: "A+",
    productType: "whole_blood",
    quantity: 1,
    paymentMethod: "نقدي",
  });

  // Prislogik
  const unitPrice = formData.productType === "plasma" ? 240000 : 200000;
  const totalPrice = unitPrice * formData.quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.patientName) return;

    const newOrder = {
      ...formData,
      id: Date.now(), // Lagt till unikt ID för listan
      totalPrice: totalPrice,
      productName: formData.productType === "plasma" ? "بلازما" : "دم كامل",
      status: 'pending',
      timestamp: new Date().toLocaleTimeString('ar-SA')
    };

    onSendOrder(newOrder);
    setFormData({ ...formData, patientName: "" });
  };

  return (
    <PageContainer>
      {/* VALFRITT: Visa kassan även här om du vill se att det synkar */}
      <div style={{ marginBottom: '20px', textAlign: 'left' }}>
        <small style={{ color: '#94a3b8' }}>إجمالي إيرادات البنك (مزامنة): </small>
        <strong style={{ color: '#dc143c' }}>{revenue.toLocaleString()} ل.س</strong>
      </div>

      <Grid>
        {/* SEKTION 1: FORMULÄR */}
        <Card
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2><FaHospital color="#dc143c" /> طلب استجرار جديد</h2>
          <Form onSubmit={handleSubmit}>
            <div>
              <label><FaUser /> اسم المريض الثلاثي</label>
              <input
                required
                type="text"
                placeholder="أدخل اسم المريض الكامل"
                value={formData.patientName}
                onChange={(e) => setFormData({...formData, patientName: e.target.value})}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              <div>
                <label><FaTint /> الفصيلة</label>
                <select
                  value={formData.bloodType}
                  onChange={(e) => setFormData({...formData, bloodType: e.target.value})}
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label>الكمية (وحدة)</label>
                <input
                  type="number" min="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div>
              <label>نوع المنتج</label>
              <select
                value={formData.productType}
                onChange={(e) => setFormData({...formData, productType: e.target.value})}
              >
                <option value="whole_blood">دم كامل</option>
                <option value="plasma">بلازما</option>
                <option value="platelets">صفائح دموية</option>
              </select>
            </div>

            <div>
              <label><FaCreditCard /> طريقة الدفع</label>
              <select onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}>
                <option value="نقدي">دفع نقدي (عند الاستلام)</option>
                <option value="تحويل">تحويل بنكي</option>
              </select>
            </div>

            <PriceTag>
              <FaFileInvoiceDollar style={{ marginLeft: '10px' }} />
              التكلفة الإجمالية: <span>{totalPrice.toLocaleString()} ل.س</span>
            </PriceTag>

            <SubmitButton type="submit">
              <FaCheckCircle /> إرسال الطلب للبنك
            </SubmitButton>
          </Form>
        </Card>

        {/* SEKTION 2: STATUS-TABELL */}
        <Card
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2><FaHistory color="#3b82f6" /> متابعة الطلبات المباشرة</h2>
          <div style={{ overflowX: "auto" }}>
            <Table>
              <thead>
                <tr>
                  <th>المريض</th>
                  <th>الطلب</th>
                  <th>المبلغ</th>
                  <th>حالة الطلب</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {externalSales.map((order) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ background: order.status === 'accepted' ? '#f0fdf4' : 'white' }}
                    >
                      <td style={{ fontWeight: 'bold' }}>{order.patientName}</td>
                      <td>
                        <div style={{ fontSize: '0.9rem' }}>{order.productName || 'دم كامل'}</div>
                        <div style={{ color: '#dc143c', fontWeight: 'bold' }}>{order.bloodType} × {order.quantity}</div>
                      </td>
                      <td style={{ fontWeight: '800', color: '#1e40af' }}>
                        {order.totalPrice?.toLocaleString()}
                      </td>
                      <td>
                        <StatusBadge status={order.status}>
                          <Indicator status={order.status} />
                          {order.status === 'accepted' ? 'تم الاستلام ✅' : 'قيد الانتظار'}
                        </StatusBadge>
                        <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '5px' }}>{order.timestamp}</div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
                {externalSales.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "60px", color: "#94a3b8" }}>
                      <FaClock size={30} style={{ display: 'block', margin: '0 auto 10px', opacity: 0.3 }} />
                      لا يوجد طلبات نشطة حالياً
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card>
      </Grid>
    </PageContainer>
  );
};

export default HospitalPage;
