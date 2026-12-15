/** 事件字段整体读写一张事件表。事件目录仅供面板选择，目标组件由画布提供。 */
export declare const initEventActionData: {
  type: string;
  title: string;
  isContainer: boolean;
  default: {};
  includeDefaultActions: boolean;
  actions: never[];
  events: {
    eventName: string;
    eventLabel: string;
  }[];
};
