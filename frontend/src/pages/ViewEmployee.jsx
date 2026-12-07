import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEmployeeById } from '../api/employeeApi';
import EmployeeAvatar from '../components/EmployeeAvatar';
import getApiError from '../utils/apiError';

export default function ViewEmployee() {
    const { id } = useParams();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getEmployeeById(id)
            .then(response => setEmployee(response.data))
            .catch(err => setError(getApiError(err)))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <p>Loading employee details...</p>;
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

    const details = [
        ['First Name', employee.first_name],
        ['Last Name', employee.last_name],
        ['Email', employee.email],
        ['Gender', employee.gender],
        ['Department', employee.department],
        ['Position', employee.position],
        ['Salary', `$${Number(employee.salary).toLocaleString('en-CA')}`],
        ['Date of Joining', employee.date_of_joining?.slice(0, 10)],
    ];

    return (
        <>
            <div className="page-heading">
                <h1>Employee Details</h1>

                <Link className="btn btn-outline" to="/employees">
                    Back to Employees
                </Link>
            </div>

            <section className="panel">
                <div className="profile-header">
                    <EmployeeAvatar employee={employee} large />

                    <div>
                        <h2>
                            {employee.first_name} {employee.last_name}
                        </h2>
                        <p className="muted">{employee.position}</p>
                    </div>
                </div>

                <div className="details-grid">
                    {details.map(([label, value]) => (
                        <div className="detail-item" key={label}>
                            <span className="muted">{label}</span>
                            <strong>{value || 'Not provided'}</strong>
                        </div>
                    ))}
                </div>

                <div className="form-actions">
                    <Link
                        className="btn btn-primary"
                        to={`/employees/${id}/edit`}
                    >
                        Edit Employee
                    </Link>
                </div>
            </section>
        </>
    );
}