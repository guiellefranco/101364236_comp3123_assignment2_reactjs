import { useState } from 'react';
import { Link } from 'react-router-dom';
import getApiError from '../utils/apiError';

export default function EmployeeForm({
    initialData = {},
    onSubmit,
    submitLabel,
}) {
    const [form, setForm] = useState({
        first_name: initialData.first_name || '',
        last_name: initialData.last_name || '',
        email: initialData.email || '',
        gender: initialData.gender || '',
        salary: initialData.salary ?? '',
        department: initialData.department || '',
        position: initialData.position || '',
        date_of_joining: initialData.date_of_joining?.slice(0, 10) || '',
    });

    const [picture, setPicture] = useState(null);
    const [preview, setPreview] = useState(
        initialData.profile_picture || ''
    );

    const [error, setError] = useState('');
    const [fileError, setFileError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value,
        }));
    };

    const handlePicture = (event) => {
        const file = event.target.files[0];

        setFileError('');
        setPicture(null);
        setPreview(initialData.profile_picture || '');

        if (!file) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
        ];

        if (!allowedTypes.includes(file.type)) {
            setFileError('Only JPEG, PNG and WebP images are allowed.');
            event.target.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setFileError('Profile picture must not exceed 2 MB.');
            event.target.value = '';
            return;
        }

        setPicture(file);

        const reader = new FileReader();

        reader.onload = () => setPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (fileError) return;

        if (Object.values(form).some(value => !String(value).trim())) {
            setError('Please complete all required fields.');
            return;
        }

        if (!Number.isFinite(Number(form.salary)) || Number(form.salary) < 0) {
            setError('Salary must be a valid non-negative number.');
            return;
        }

        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            formData.append(key, String(value).trim());
        });

        if (picture) {
            formData.append('profile_picture', picture);
        }

        try {
            setLoading(true);
            await onSubmit(formData);
        } catch (err) {
            setError(getApiError(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="panel employee-form" onSubmit={handleSubmit}>
            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

            <div className="form-grid">
                <div>
                    <label htmlFor="first_name">First Name *</label>
                    <input
                        id="first_name"
                        name="first_name"
                        value={form.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="last_name">Last Name *</label>
                    <input
                        id="last_name"
                        name="last_name"
                        value={form.last_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email *</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="gender">Gender *</label>
                    <select
                        id="gender"
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="department">Department *</label>
                    <input
                        id="department"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="position">Position *</label>
                    <input
                        id="position"
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="salary">Salary *</label>
                    <input
                        id="salary"
                        name="salary"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.salary}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="date_of_joining">
                        Date of Joining *
                    </label>
                    <input
                        id="date_of_joining"
                        name="date_of_joining"
                        type="date"
                        value={form.date_of_joining}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="picture-section">
                <label htmlFor="profile_picture">
                    Profile Picture (Optional)
                </label>

                {preview && (
                    <img
                        className="avatar avatar-large"
                        src={preview}
                        alt="Profile picture preview"
                    />
                )}

                <input
                    id="profile_picture"
                    name="profile_picture"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePicture}
                />

                <p className="muted">
                    JPEG, PNG or WebP. Maximum file size: 2 MB.
                </p>

                {fileError && (
                    <div className="error-message" role="alert">
                        {fileError}
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setFileError('')}
                        >
                            Dismiss
                        </button>
                    </div>
                )}
            </div>

            <div className="form-actions">
                <Link className="btn btn-outline" to="/employees">
                    Cancel
                </Link>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading || Boolean(fileError)}
                >
                    {loading ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}