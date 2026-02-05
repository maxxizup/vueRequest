export default defineEventHandler(async (event) => {
    const body = await readBody<{
        id: number;
        products: {
            id: number;
            name: string;
            price: number;
        }[];
    }>(event);

    return {
        success: true
    };
});
