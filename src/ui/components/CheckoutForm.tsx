
import React, { useState } from 'react';
import { type CustomerDetails } from '../../types';
import { STORE_CONFIG } from '../../constants';

interface CheckoutFormProps {
  onNext: (details: CustomerDetails) => void;
  onBack: () => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState<CustomerDetails>({
    name: '',
    address: '',
    phone: '',
    email: ''
  });

  const [errors, setErrors] = useState<Partial<CustomerDetails>>({});

  const validate = () => {
    const newErrors: Partial<CustomerDetails> = {};
    if (!formData.name) newErrors.name = 'Nombre requerido';
    if (!formData.address) newErrors.address = 'Dirección requerida';
    if (!formData.phone) newErrors.phone = 'Teléfono requerido';
    if (!formData.email || !formData.email.includes('@')) newErrors.email = 'Email inválido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext(formData);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white animate-fade-in">
      <div className="px-6 py-4 flex items-center border-b border-gray-100">
        <button onClick={onBack} className="text-gray-400 p-2"><i className="fas fa-chevron-left text-xl"></i></button>
        <h2 className="text-xl font-bold text-gray-900 ml-2">Datos de Envío</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5 flex-grow overflow-y-auto">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Nombre Completo</label>
          <input 
            type="text" 
            placeholder="Ej: Juan Pérez"
            className={`w-full px-4 py-3 bg-gray-50 border ${errors.name ? 'border-red-300' : 'border-gray-100'} rounded-xl focus:ring-2 focus:ring-primary-light focus:bg-white outline-none transition-all`}
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
          {errors.name && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Dirección de Entrega</label>
          <textarea 
            placeholder="Calle, Número, Depto, Ciudad..."
            className={`w-full px-4 py-3 bg-gray-50 border ${errors.address ? 'border-red-300' : 'border-gray-100'} rounded-xl focus:ring-2 focus:ring-primary-light focus:bg-white outline-none transition-all h-24`}
            value={formData.address}
            onChange={e => setFormData({...formData, address: e.target.value})}
          />
          {errors.address && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.address}</p>}
        </div>

        <div className="grid grid-cols-1 gap-5">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Teléfono de Contacto</label>
            <input 
              type="tel" 
              placeholder="Ej: +56 9 1234 5678"
              className={`w-full px-4 py-3 bg-gray-50 border ${errors.phone ? 'border-red-300' : 'border-gray-100'} rounded-xl focus:ring-2 focus:ring-primary-light focus:bg-white outline-none transition-all`}
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
            {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="Ej: juan@ejemplo.com"
              className={`w-full px-4 py-3 bg-gray-50 border ${errors.email ? 'border-red-300' : 'border-gray-100'} rounded-xl focus:ring-2 focus:ring-primary-light focus:bg-white outline-none transition-all`}
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
            {errors.email && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.email}</p>}
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary transition-all active:scale-[0.98]"
          >
            Pagar Ahora con Flow
          </button>
          <div className="flex justify-center gap-4 mt-6 grayscale opacity-40">
            <img src="https://web.flow.cl/img/pagos/webpay.png" className="h-4" alt="Webpay" />
            <img src="https://web.flow.cl/img/pagos/onepay.png" className="h-4" alt="Onepay" />
            <img src="https://web.flow.cl/img/pagos/mach.png" className="h-4" alt="Mach" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
