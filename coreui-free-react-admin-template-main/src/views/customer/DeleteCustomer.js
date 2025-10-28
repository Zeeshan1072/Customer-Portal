import React from "react";
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CButton,
} from "@coreui/react";

const DeleteCustomer = ({ visible, onClose, onDelete, customer }) => {
  if (!customer) return null;

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Delete Customer</CModalTitle>
      </CModalHeader>

      <CModalBody className="text-center">
        <p>
          Are you sure you want to permanently delete{" "}
          <strong>{customer.name}</strong>?
        </p>
        <div className="mt-3">
          <CButton color="danger" onClick={onDelete}>
            Yes, Delete
          </CButton>
          <CButton color="secondary" className="ms-2" onClick={onClose}>
            Cancel
          </CButton>
        </div>
      </CModalBody>
    </CModal>
  );
};

export default DeleteCustomer;
