import { ref, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export interface Product {
    id: number;
    name: string;
    quantity: string | null;
    price: string | null;
    color: string | null;
    errors?: {
        quantity?: boolean;
        price?: boolean;
        color?: boolean;
    };
}

export const useProducts = () => {
    const route = useRoute();
    const router = useRouter();
    const id = route.query.id as string;

    const products = ref<Product[]>([]);
    const loading = ref(false);

    const colorOptions = ['Белый','Черный','Синий','Красный','Зеленый','Желтый'];

    const loadProducts = async () => {
        loading.value = true;
        const saved = localStorage.getItem(`application_${id}_products`);
        if (saved) {
            products.value = JSON.parse(saved);
        } else {
            await new Promise(r => setTimeout(r, 2000));
            const { data } = await useFetch<Product[]>('/api/products');
            products.value = (data.value ?? []).map(p => ({ ...p, errors: {} }));
            localStorage.setItem(`application_${id}_products`, JSON.stringify(products.value));
        }
        // Инициализация ошибок для всех товаров
        products.value.forEach(p => {
            if (!p.errors) p.errors = { quantity: false, price: false, color: false };
        });
        loading.value = false;
    };

    const validateProducts = (): boolean => {
        let valid = true;

        products.value.forEach(p => {
            // quantity — обязательно и число
            p.errors!.quantity =
                !p.quantity || !/^[1-9]\d*$/.test(p.quantity);
            if (p.errors!.quantity) valid = false;

            // price — обязательно и число
            p.errors!.price =
                !p.price || !/^\d+(\.\d+)?$/.test(p.price);
            if (p.errors!.price) valid = false;

            // color — обязательно и только из списка
            p.errors!.color =
                !p.color || !colorOptions.includes(p.color);
            if (p.errors!.color) valid = false;
        });

        return valid;
    };

    const saveProducts = () => {
        if (!validateProducts()) return false;

        if (typeof window !== 'undefined') {
            localStorage.setItem(
                `application_${id}_products`,
                JSON.stringify({
                    products: products.value,
                    isValid: true
                })
            );
        }
        router.push('/');
        return true;
    };

    return {
        products,
        loading,
        colorOptions,
        loadProducts,
        saveProducts,
    };
};
