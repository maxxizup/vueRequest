export const useSidebar = () => {
    const collapsed = ref<boolean>(true);

    const toggle = (): void => {
        collapsed.value = !collapsed.value;
    }

    return {
        collapsed,
        toggle
    };
}
