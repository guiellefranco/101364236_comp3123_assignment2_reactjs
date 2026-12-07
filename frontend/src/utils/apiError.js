export default function getApiError(error) {
    if (!error.response) {
        return 'Unable to connect to the server. Please try again.';
    }

    const { status, data } = error.response;

    switch (status) {
        case 400:
            return data?.errors?.map(item => item.message).join('. ')
                || data?.message || 'Please check your input.';
        case 401:
            return 'Invalid credentials or expired session.';
        case 403:
        case 404:
            return 'The requested resource was not found or access is denied.';
        case 409:
            return data?.message || 'This record already exists.';
        case 413:
            return 'Profile picture must not exceed 2 MB.';
        case 429:
            return 'Too many attempts. Please try again later.';
        default:
            return 'Something went wrong. Please try again.';
    }
}