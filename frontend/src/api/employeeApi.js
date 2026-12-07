import api from './axios';

// Retrieve all employees belonging to the current user
export const getEmployees = () => {
    return api.get('/emp/employees');
};

// Retrieve a specific employee
export const getEmployeeById = (id) => {
    return api.get(`/emp/employees/${id}`);
};

// Create an employee
export const createEmployee = (employeeData) => {
    return api.post('/emp/employees', employeeData);
};

// Update an employee
export const updateEmployee = (id, employeeData) => {
    return api.put(`/emp/employees/${id}`, employeeData);
};

// Delete an employee
export const deleteEmployee = (id) => {
    return api.delete('/emp/employees', {
        params: { eid: id },
    });
};

// Search employees by department or position
export const searchEmployees = (filters) => {
    return api.get('/emp/employees/search', {
        params: filters,
    });
};