import React, { useState, useEffect } from "react";
import { CContainer, CRow, CCol, CButton } from "@coreui/react";
import AddCustomer from "./AddCustomer";
import EditCustomer from "./EditCustomer";
import DeleteCustomer from "./DeleteCustomer";
import CustomerList from "./CustomerList";

const STORAGE_KEY = "customers_v1";

const defaultCustomers = [
  {
    id: 1,
    name: "Ali Khan",
    fatherName: "Ahmed Khan",
    age: 25,
    email: "ali@example.com",
    phone: "03001234567",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    fatherName: "Farooq Ahmed",
    age: 28,
    email: "sara@example.com",
    phone: "03123456789",
  },
];

const Customers = () => {
  const [customers, setCustomers] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultCustomers;
    } catch {
      return defaultCustomers;
    }
  });

  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  }, [customers]);

  const handleAddCustomer = (newCustomer) => {
    const nextId =
      customers.length > 0 ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
    setCustomers([...customers, { ...newCustomer, id: nextId }]);
    setShowAdd(false);
  };

  const handleEditCustomer = (updatedCustomer) => {
    const updatedList = customers.map((cust) =>
      cust.id === updatedCustomer.id ? updatedCustomer : cust
    );
    setCustomers(updatedList);
    setShowEdit(false);
  };

  const handleDeleteCustomer = (id) => {
    setCustomers(customers.filter((cust) => cust.id !== id));
    setShowDelete(false);
  };

  return (
    <CContainer className="py-4">
      <CRow className="mb-3">
        <CCol className="text-end">
          <CButton color="primary" onClick={() => setShowAdd(true)}>
            + Add Customer
          </CButton>
        </CCol>
      </CRow>

      <CustomerList
        customers={customers}
        onEdit={(cust) => {
          setSelectedCustomer(cust);
          setShowEdit(true);
        }}
        onDelete={(cust) => {
          setSelectedCustomer(cust);
          setShowDelete(true);
        }}
      />

      <AddCustomer
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAddCustomer}
      />

      <EditCustomer
        visible={showEdit}
        onClose={() => setShowEdit(false)}
        onEdit={handleEditCustomer}
        customer={selectedCustomer}
      />

      <DeleteCustomer
        visible={showDelete}
        onClose={() => setShowDelete(false)}
        onDelete={() => handleDeleteCustomer(selectedCustomer?.id)}
        customer={selectedCustomer}
      />
    </CContainer>
  );
};

export default Customers;
