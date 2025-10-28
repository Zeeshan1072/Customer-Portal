import React from "react";
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CButton,
  CButtonGroup,
} from "@coreui/react";

const CustomerList = ({ customers = [], onEdit, onDelete }) => {
  return (
    <CTable bordered hover responsive>
      <CTableHead color="dark">
        <CTableRow>
          <CTableHeaderCell>#</CTableHeaderCell>
          <CTableHeaderCell>Name</CTableHeaderCell>
          <CTableHeaderCell>Father Name</CTableHeaderCell>
          <CTableHeaderCell>Age</CTableHeaderCell>
          <CTableHeaderCell>Email</CTableHeaderCell>
          <CTableHeaderCell>Phone</CTableHeaderCell>
          <CTableHeaderCell>Actions</CTableHeaderCell>
        </CTableRow>
      </CTableHead>

      <CTableBody>
        {customers.length === 0 ? (
          <CTableRow>
            <CTableDataCell colSpan="7" className="text-center">
              No customers found.
            </CTableDataCell>
          </CTableRow>
        ) : (
          customers.map((cust, index) => (
            <CTableRow key={cust.id}>
              <CTableDataCell>{index + 1}</CTableDataCell>
              <CTableDataCell>{cust.name}</CTableDataCell>
              <CTableDataCell>{cust.fatherName}</CTableDataCell>
              <CTableDataCell>{cust.age}</CTableDataCell>
              <CTableDataCell>{cust.email}</CTableDataCell>
              <CTableDataCell>{cust.phone}</CTableDataCell>
              <CTableDataCell>
                <CButtonGroup role="group">
                  <CButton
                    color="info"
                    size="sm"
                    onClick={() => onEdit(cust)}
                  >
                    Edit
                  </CButton>
                  <CButton
                    color="danger"
                    size="sm"
                    className="ms-2"
                    onClick={() => onDelete(cust)}
                  >
                    Delete
                  </CButton>
                </CButtonGroup>
              </CTableDataCell>
            </CTableRow>
          ))
        )}
      </CTableBody>
    </CTable>
  );
};

export default CustomerList;
