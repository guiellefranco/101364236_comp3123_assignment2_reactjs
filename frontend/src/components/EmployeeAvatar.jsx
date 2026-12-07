export default function EmployeeAvatar({ employee, large = false }) {
    const initials =
        `${employee.first_name?.[0] || ''}${employee.last_name?.[0] || ''}`;

    const className = `avatar ${large ? 'avatar-large' : ''}`;

    if (employee.profile_picture) {
        return (
            <img
                className={className}
                src={employee.profile_picture}
                alt={`${employee.first_name} ${employee.last_name}`}
            />
        );
    }

    return (
        <div className={className} aria-label="No profile picture">
            {initials.toUpperCase() || '?'}
        </div>
    );
}