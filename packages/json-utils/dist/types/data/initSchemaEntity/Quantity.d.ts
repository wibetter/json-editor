export declare const initQuantityData: {
    type: string;
    title: string;
    isContainer: boolean;
    properties: {
        unit: {
            type: string;
            title: string;
            default: number;
            minimum: number;
            maximum: number;
            description: string;
        };
        quantity: {
            type: string;
            default: string;
            options: {
                label: string;
                value: string;
            }[];
            title: string;
        };
    };
    propertyOrder: string[];
};
