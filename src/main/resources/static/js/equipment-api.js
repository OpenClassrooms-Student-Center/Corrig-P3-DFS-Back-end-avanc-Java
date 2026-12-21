const REFUSALS = { 400: 'refused', 404: 'notFound' };

async function request(path = '', options) {
    const response = await fetch(`/api/equipment${path}`, options);
    if (!response.ok) throw new Error(REFUSALS[response.status] ?? 'failed');
    return response;
}

// Data access of the interface: the rest of the script reads and changes the inventory only through this object.
export const equipmentApi = {
    async list() {
        return (await request()).json();
    },

    async borrow(id, firstName, lastName) {
        await request(`/${id}/borrow`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ firstName, lastName }),
        });
    },

    async return(id) {
        await request(`/${id}/return`, { method: 'PUT' });
    },
};
