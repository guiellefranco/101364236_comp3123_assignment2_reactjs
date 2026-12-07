import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../api/employeeApi';

export default function AddEmployee() {
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
        await createEmployee(formData);

        navigate('/employees', {
            replace: true,
            state: {
                message: 'Employee added successfully.',
            },
        });
    };

    return (
        <>
            <h1>Add Employee</h1>
            <p className="muted">
                Enter the information for your new employee.
            </p>

            <EmployeeForm
                onSubmit={handleSubmit}
                submitLabel="Add Employee"
            />
        </>
    );
}