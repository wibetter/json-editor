export declare const initCascaderSchema: {
    type: string;
    title: string;
    options: {
        value: string;
        label: string;
        children: {
            value: string;
            label: string;
            children: {
                value: string;
                label: string;
            }[];
        }[];
    }[];
    default: string;
    description: string;
    showSearch: boolean;
    allowClear: boolean;
};
