import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    getEmployees,
    searchEmployees,
    deleteEmployee,
} from '../api/employeeApi';
import EmployeeAvatar from '../components/EmployeeAvatar';
import getApiError from '../utils/apiError';

export default function EmployeeList() {
    const location = useLocation();

    const [employees, setEmployees] = useState([]);
    const [department, setDepartment] = useState('');
    const [position, setPosition] = useState('');
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(
        location.state?.message || ''
    );

    useEffect(() => {
        getEmployees()
            .then(response => setEmployees(response.data))
            .catch(err => setError(getApiError(err)))
            .finally(() => setLoading(false));
    }, []);

    const loadEmployees = async (filters = null) => {
        setLoading(true);
        setError('');

        try {
            const response = filters
                ? await searchEmployees(filters)
                : await getEmployees();

            setEmployees(response.data);
        } catch (err) {
            setError(getApiError(err));
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (event) => {
        event.preventDefault();
        setSuccess('');

        const filters = {};

        if (department.trim()) {
            filters.department = department.trim();
        }

        if (position.trim()) {
            filters.position = position.trim();
        }

        if (!Object.keys(filters).length) {
            setError('Enter a department or position to search.');
            return;
        }

        loadEmployees(filters);
    };

    const handleClear = () => {
        setDepartment('');
        setPosition('');
        setSuccess('');
        loadEmployees();
    };

    const handleDelete = async (employee) => {
        const confirmed = window.confirm(
            `Delete ${employee.first_name} ${employee.last_name}?`
        );

        if (!confirmed) return;

        setDeleting(employee._id);
        setError('');
        setSuccess('');

        try {
            await deleteEmployee(employee._id);

            setEmployees(previous =>
                previous.filter(item => item._id !== employee._id)
            );

            setSuccess('Employee deleted successfully.');
        } catch (err) {
            setError(getApiError(err));
        } finally {
            setDeleting(null);
        }
    };

    return (
        <>
            <div className="page-heading">
                <div>
                    <h1>Employees</h1>
                    <p className="muted">
                        Manage and organize your employee records.
                    </p>
                </div>

                <Link
                    className="btn btn-primary"
                    to="/employees/add"
                >
                    + Add Employee
                </Link>
            </div>

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="success-message" role="status">
                    {success}
                </div>
            )}

            <section className="panel search-panel">
                <h2>Search Employees</h2>

                <form className="search-form" onSubmit={handleSearch}>
                    <div>
                        <label htmlFor="department">Department</label>
                        <input
                            id="department"
                            value={department}
                            onChange={e => setDepartment(e.target.value)}
                            placeholder="e.g. IT"
                            maxLength={100}
                        />
                    </div>

                    <div>
                        <label htmlFor="position">Position</label>
                        <input
                            id="position"
                            value={position}
                            onChange={e => setPosition(e.target.value)}
                            placeholder="e.g. Developer"
                            maxLength={100}
                        />
                    </div>

                    <button
                        className="btn btn-primary"
                        disabled={loading || deleting !== null}
                    >
                        Search
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleClear}
                        disabled={loading || deleting !== null}
                    >
                        Clear
                    </button>
                </form>
            </section>

            <section className="panel">
                <h2>Employee Records ({employees.length})</h2>

                {loading ? (
                    <p className="empty-state">Loading employees...</p>
                ) : employees.length === 0 ? (
                    <p className="empty-state">
                        No employees found.
                    </p>
                ) : (
                    <div className="table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Position</th>
                                    <th>Salary</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map(employee => (
                                    <tr key={employee._id}>
                                        <td>
                                            <div className="employee-name">
                                                <EmployeeAvatar employee={employee} />
                                                <span>
                                                    {employee.first_name}{' '}
                                                    {employee.last_name}
                                                </span>
                                            </div>
                                        </td>
                                        <td>{employee.email}</td>
                                        <td>{employee.department}</td>
                                        <td>{employee.position}</td>
                                        <td>
                                            ${Number(employee.salary).toLocaleString('en-CA')}
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <Link
                                                    className="btn btn-outline"
                                                    to={`/employees/${employee._id}`}
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    className="btn btn-primary"
                                                    to={`/employees/${employee._id}/edit`}
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() => handleDelete(employee)}
                                                    disabled={deleting !== null}
                                                >
                                                    {deleting === employee._id
                                                        ? 'Deleting...'
                                                        : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </>
    );
}