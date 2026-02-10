import React, { useState } from 'react';
import styled, { ThemeProvider, createGlobalStyle, keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import {
  FaTint, FaUser, FaClipboardList, FaCreditCard,
 FaExclamationTriangle,
  FaPaperPlane, FaSpinner, FaCheckCircle, FaHospitalSymbol
} from 'react-icons/fa';

// --- Animationer ---
const floating = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const GlobalStyle = createGlobalStyle`
  body {
    direction: rtl;
    font-family: 'Cairo', sans-serif;
  }
`;

// --- Styled Components ---
const MainLayout = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 20px;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 900px) { flex-direction: column; align-items: center; }
`;

const ImageSection = styled(motion.div)`
  flex: 1;
  text-align: center;
  .image-container {
    animation: ${floating} 4s ease-in-out infinite;
    img { width: 100%; max-width: 400px; border-radius: 30px; border: 8px solid white; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
  }
  h1 { color: #1a237e; margin-top: 20px; font-size: 2rem; }
`;

const FormCard = styled(motion.div)`
  flex: 1;
  background: white;
  padding: 30px;
  border-radius: 25px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.1);
  border: 1px solid #eee;
  max-width: 550px;

  h3 {
    color: #dc143c;
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 25px;
    font-size: 1.5rem;
    border-bottom: 2px solid #fff5f5;
    padding-bottom: 15px;
  }

  .input-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    @media (max-width: 500px) { grid-template-columns: 1fr; }
  }

  .input-group {
    margin-bottom: 15px;
    &.full-width { grid-column: 1 / -1; }

    label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-weight: 600;
      color: #444;
    }

    input, select {
      width: 100%;
      padding: 12px;
      border: 2px solid #f1f5f9;
      border-radius: 12px;
      font-family: 'Cairo';
      background: #f8fafc;
      transition: 0.3s;
      &:focus { outline: none; border-color: #dc143c; background: white; }
    }
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 16px;
  background: ${props => props.$status === 'success' ? '#4caf50' : '#dc143c'};
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 10px;

  .spinner { animation: ${spin} 1s linear infinite; }
`;

// --- Komponent ---
const HosRequestBlood = ({ onSendOrder }) => {
  const [status, setStatus] = useState('idle');
  const [formData, setFormData] = useState({
    patientName: '',
    bloodType: 'O+',
    productType: 'whole_blood',
    quantity: 1,
    paymentMethod: 'نقدي',
    urgencyLevel: 'high',
    hospitalName: 'مستشفى الأمل'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const orderData = {
      customerName: formData.hospitalName,
      customerType: 'مستشفى خاص',
      productType: formData.productType,
      productName: formData.productType === 'plasma' ? 'بلازما' : 'دم كامل',
      bloodType: formData.bloodType,
      quantity: parseInt(formData.quantity),
      unitPrice: formData.productType === 'plasma' ? 240000 : 200000,
      totalAmount: (formData.productType === 'plasma' ? 240000 : 200000) * formData.quantity,
      paymentMethod: formData.paymentMethod,
      patientInfo: {
        patientName: formData.patientName,
        nationalId: '00000000',
        phoneNumber: '099000000',
      },
      urgencyLevel: formData.urgencyLevel,
      urgencyLabel: formData.urgencyLevel === 'high' ? 'عالية - عاجل' : 'عادي',
    };

    // Simulera nätverksanrop
    setTimeout(() => {
      if (onSendOrder) {
        onSendOrder(orderData);
        setStatus('success');
        setTimeout(() => setStatus('idle'), 3000);
      }
    }, 1500);
  };

  return (
    <ThemeProvider theme={{}}>
      <GlobalStyle />
      <MainLayout>
        <ImageSection
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="image-container">
            <img src="/assets/blood2.png" alt="Hospital Blood Request" />
          </div>
          <h1>لوحة تحكم المستشفى</h1>
          <p>أرسل طلبات الدم فوراً إلى المركز الرئيسي</p>
        </ImageSection>

        <FormCard
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3><FaHospitalSymbol /> طلب استجرار دم عاجل</h3>

          <form onSubmit={handleSubmit}>
            <div className="input-grid">
              <div className="input-group full-width">
                <label><FaUser /> اسم المريض:</label>
                <input
                  required
                  placeholder="أدخل اسم المريض الثلاثي"
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                />
              </div>

              <div className="input-group">
                <label><FaTint /> الفصيلة:</label>
                <select value={formData.bloodType} onChange={(e) => setFormData({...formData, bloodType: e.target.value})}>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label><FaClipboardList /> الكمية:</label>
                <input
                  type="number" min="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                />
              </div>

              <div className="input-group">
                <label><FaCreditCard /> الدفع:</label>
                <select value={formData.paymentMethod} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}>
                  <option value="نقدي">نقدي</option>
                  <option value="شيك">شيك</option>
                </select>
              </div>

              <div className="input-group">
                <label><FaExclamationTriangle /> الأولوية:</label>
                <select value={formData.urgencyLevel} onChange={(e) => setFormData({...formData, urgencyLevel: e.target.value})}>
                  <option value="high">عاجل جداً</option>
                  <option value="normal">عادي</option>
                </select>
              </div>
            </div>

            <SubmitButton
              type="submit"
              $status={status}
              disabled={status === 'sending'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'idle' && <><FaPaperPlane /> إرسال الطلب</>}
              {status === 'sending' && <><FaSpinner className="spinner" /> جاري الإرسال...</>}
              {status === 'success' && <><FaCheckCircle /> تم الإرسال بنجاح</>}
            </SubmitButton>
          </form>
        </FormCard>
      </MainLayout>
    </ThemeProvider>
  );
};

export default HosRequestBlood;
