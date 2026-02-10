import React, { useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  FaClock,
  FaTruck,
  FaBoxOpen,
  FaCheckDouble,
  FaHospital,
  FaArrowLeft,
} from "react-icons/fa";

const truckMove = keyframes`
  0% { transform: translateX(0); }
  50% { transform: translateX(-8px); }
  100% { transform: translateX(0); }
`;

const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4); }
  70% { box-shadow: 0 0 0 15px rgba(37, 99, 235, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
`;

const Container = styled(motion.div)`
  width: 100%;
  max-width: 1100px;
  margin: 40px auto;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(15px);
  border-radius: 40px;
  padding: 30px;
  direction: rtl;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.05);
  scroll-margin-top: 100px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
`;

const OrderRow = styled(motion.tr)`
  background: white;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-5px) scale(1.01);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
  }
  td {
    padding: 20px;
    &:first-child {
      border-radius: 0 20px 20px 0;
    }
    &:last-child {
      border-radius: 20px 0 0 20px;
    }
  }
`;

const StatusChip = styled.div`
  padding: 8px 16px;
  border-radius: 12px;
  font-weight: bold;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.85rem;

  ${(props) =>
    props.$type === "معلق" &&
    css`
      background: #fffbeb;
      color: #b45309;
      svg {
        animation: ${spinSlow} 4s infinite linear;
      }
    `}

  ${(props) =>
    props.$type === "قيد المعالجة" &&
    css`
      background: #eff6ff;
      color: #1d4ed8;
    `}

  ${(props) =>
    props.$type === "قيد الشحن" &&
    css`
      background: #faf5ff;
      color: #7e22ce;
      animation: ${pulseGlow} 2s infinite;
      border: 1px solid #d8b4fe;
      svg {
        animation: ${truckMove} 1s infinite linear;
      }
    `}

  ${(props) =>
    props.$type === "مكتمل" &&
    css`
      background: #f0fdf4;
      color: #15803d;
    `}
`;

const ConfirmButton = styled(motion.button)`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const HospitalStatusTable = () => {
  const [orders, setOrders] = useState([
    {
      id: "992",
      status: "معلق",
      info: "5 وحدات A+",
      doctor: "د. سامي",
      dept: "الإسعاف",
    },
    {
      id: "991",
      status: "قيد المعالجة",
      info: "2 وحدة O-",
      doctor: "د. ريم",
      dept: "العمليات",
    },
    {
      id: "990",
      status: "قيد الشحن",
      info: "3 وحدات B+",
      doctor: "د. ياسين",
      dept: "العناية",
    },
  ]);

  const handleConfirm = (id) => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.7 } });
    setOrders(orders.map((o) => (o.id === id ? { ...o, status: "مكتمل" } : o)));
  };

  const getIcon = (status) => {
    if (status === "معلق") return <FaClock />;
    if (status === "قيد المعالجة") return <FaBoxOpen />;
    if (status === "قيد الشحن") return <FaTruck />;
    return <FaCheckDouble />;
  };

  return (
    <Container
      id="order-status"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "30px",
          alignItems: "center",
        }}
      >
        <h2
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            fontWeight: 900,
          }}
        >
          <FaHospital color="#2563eb" size={30} /> حالة الطلبات
        </h2>
        <div style={{ fontSize: "0.8rem", color: "#64748b" }}>● تحديث حي</div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <StyledTable>
          <thead>
            <tr style={{ color: "#94a3b8", textAlign: "right" }}>
              <th style={{ padding: "0 20px" }}>المعرف</th>
              <th>التفاصيل</th>
              <th>الحالة</th>
              <th>الإجراء</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {orders.map((order) => (
                <OrderRow
                  key={order.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td style={{ fontWeight: 900, color: "#2563eb" }}>
                    #{order.id}
                  </td>
                  <td>
                    <div style={{ fontWeight: 800 }}>{order.info}</div>
                    <div style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                      {order.doctor}
                    </div>
                  </td>
                  <td>
                    <StatusChip $type={order.status}>
                      {getIcon(order.status)}
                      {order.status}
                    </StatusChip>
                  </td>
                  <td>
                    {order.status === "قيد الشحن" ? (
                      <ConfirmButton onClick={() => handleConfirm(order.id)}>
                        تأكيد استلام <FaArrowLeft />
                      </ConfirmButton>
                    ) : order.status === "مكتمل" ? (
                      <span style={{ color: "#10b981", fontWeight: "bold" }}>
                        ✅ تم الوصول
                      </span>
                    ) : (
                      <span style={{ color: "#cbd5e1" }}>قيد الانتظار...</span>
                    )}
                  </td>
                </OrderRow>
              ))}
            </AnimatePresence>
          </tbody>
        </StyledTable>
      </div>
    </Container>
  );
};

export default HospitalStatusTable;
