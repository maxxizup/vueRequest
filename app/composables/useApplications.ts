interface Application {
    id: number,
    number: string,
    status: string,
    result: string,
    date: string
}

interface StoredProducts {
    isValid: boolean;
    products: {
        id: number;
        name: string;
        price: number;
    }[];
}

export const useApplications = () => {
    const {data, refresh} = useFetch<Application[]>('/api/table-data');
    const applications = computed(() => data.value ?? []);

    const hasSavedData = (id: number): boolean => {
        if (typeof window === 'undefined') return false;

        const raw = localStorage.getItem(`application_${id}_products`);
        if (!raw) return false;

        try {
            const parsed = JSON.parse(raw);
            return parsed.isValid === true;
        } catch {
            return false;
        }
    };

    const sendApplication = async (id: number) => {
        const raw = localStorage.getItem(`application_${id}_products`);
        if (!raw) return;

        const parsed: StoredProducts = JSON.parse(raw);

        await $fetch('/api/send', {
            method: 'POST',
            body: {
                id,
                products: parsed.products.map(p => ({
                    id: p.id,
                    name: p.name,
                    price: Number(p.price)
                }))
            }
        });

        localStorage.removeItem(`application_${id}_products`);

        await refresh();
    };

    return {
        applications,
        hasSavedData,
        sendApplication
    }
}
