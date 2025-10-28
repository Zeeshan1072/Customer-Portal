import React, { useState, useEffect } from "react";
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CForm,
  CFormInput,
  CButton,
} from "@coreui/react";

const EditCustomer = ({ visible, onClose, onEdit, customer }) => {
  const [form, setForm] = useState({
    id: "",
    name: "",
    fatherName: "",
    age: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (customer) setForm(customer);
  }, [customer]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.fatherName.trim()) newErrors.fatherName = "Father Name is required.";
    if (!form.age || isNaN(form.age) || form.age <= 0)
      newErrors.age = "Enter a valid age.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Enter a valid email address.";
    if (!form.phone.match(/^\d{10,11}$/))
      newErrors.phone = "Phone must be 10-11 digits.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onEdit({ ...form, age: Number(form.age) });
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Edit Customer</CModalTitle>
      </CModalHeader>

      <CModalBody>
        <CForm onSubmit={handleSubmit}>
          <CFormInput
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="mb-2"
            invalid={!!errors.name}
            feedbackInvalid={errors.name}
          />
          <CFormInput
            label="Father Name"
            name="fatherName"
            value={form.fatherName}
            onChange={handleChange}
            className="mb-2"
            invalid={!!errors.fatherName}
            feedbackInvalid={errors.fatherName}
          />
          <CFormInput
            label="Age"
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            className="mb-2"
            invalid={!!errors.age}
            feedbackInvalid={errors.age}
          />
          <CFormInput
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="mb-2"
            invalid={!!errors.email}
            feedbackInvalid={errors.email}
          />
          <CFormInput
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mb-3"
            invalid={!!errors.phone}
            feedbackInvalid={errors.phone}
          />

          <div className="text-end">
            <CButton color="primary" type="submit">
              Update Customer
            </CButton>
          </div>
        </CForm>
      </CModalBody>
    </CModal>
  );
};

export default EditCustomer;
