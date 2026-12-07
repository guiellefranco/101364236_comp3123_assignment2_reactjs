import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import {
    getEmployeeById,
    updateEmployee,
} from '../api/employeeApi';
import getApiError from '../utils/apiError';

export default function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getEmployeeById(id)
            .then(response => setEmployee(response.data))
            .catch(err => setError(getApiError(err)))
            .finally(() => setLoading(false));
    }, [id]);

    const handleSubmit = async (formData) => {
        await updateEmployee(id, formData);

        navigate('/employees', {
            replace: true,
            state: {
                message: 'Employee updated successfully.',
            },
        });
    };

    if (loading) {
        return <p>Loading employee information...</p>;
    }

    if (error || !employee) {
        return (
            <>
                <div className="error-message" role="alert">
                    {error || 'Employee not found.'}
                </div>

                <Link className="btn btn-outline" to="/employees">
                    Back to Employees
                </Link>
            </>
        );
    }

    return (
        <>
            <h1>Edit Employee</h1>
            <p className="muted">
                Update the employee's information below.
            </p>

            <EmployeeForm
                key={employee._id}
                initialData={employee}
                onSubmit={handleSubmit}
                submitLabel="Save Changes"
            />
        </>
    );
}