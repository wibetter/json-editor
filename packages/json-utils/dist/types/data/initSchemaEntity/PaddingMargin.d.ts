export declare const initPaddingMarginData: {
    type: string;
    title: string;
    isContainer: boolean;
    properties: {
        margin: {
            title: string;
            type: string;
            default: string;
            description: string;
        };
        padding: {
            title: string;
            type: string;
            default: string;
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
