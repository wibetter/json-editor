/*
 * 维护设计器共享的字段类型注册表，供类型选择、节点渲染和新建字段查询。
 * 使用规范化的类型名作为键，通过 MobX 通知订阅方注册表的变化。
 */

import { SchemaDescriptor } from './types';
import { observable, runInAction } from 'mobx';
import { normalizeType } from '../../../../shared/normalizeType';

/**
 * 元素注册表（SchemaRegistry）
 * 管理所有已注册的元素类型描述文件
 */
class SchemaRegistry {
  private static instance: SchemaRegistry;
  private descriptors = observable.map<string, SchemaDescriptor>(undefined, {
    deep: false,
  });

  /** 限制外部直接实例化，确保各模块共享同一张类型表。 */
  private constructor() {}

  /** 首次访问时创建注册表，此后返回同一实例。 */
  static getInstance(): SchemaRegistry {
    if (!SchemaRegistry.instance) {
      SchemaRegistry.instance = new SchemaRegistry();
    }
    return SchemaRegistry.instance;
  }

  /** 规范化类型名后直接写入注册表，已有同名描述时替换其内容。 */
  register(descriptor: SchemaDescriptor): void {
    const type = normalizeType(descriptor.type);
    if (!type) {
      console.warn('[JSONSchemaEditor] 请设置有效的类型名。');
      return;
    }
    runInAction(() => this.descriptors.set(type, descriptor));
  }

  /** 卸载描述后可用同一类型名重新注册。 */
  unregister(type: string): boolean {
    return runInAction(() => this.descriptors.delete(normalizeType(type)));
  }

  /**
   * 批量注册元素描述
   */
  registerAll(descriptors: SchemaDescriptor[]): void {
    descriptors.forEach((d) => this.register(d));
  }

  /**
   * 根据 type 获取描述
   */
  get(type: string): SchemaDescriptor | undefined {
    return this.descriptors.get(normalizeType(type));
  }

  /**
   * 获取所有已注册的类型名称列表
   */
  getAllTypes(): string[] {
    return Array.from(this.descriptors.keys());
  }

  /**
   * 获取所有已注册的描述
   */
  getAll(): SchemaDescriptor[] {
    return Array.from(this.descriptors.values());
  }

  /**
   * 判断指定类型是否已注册
   */
  has(type: string): boolean {
    return this.descriptors.has(normalizeType(type));
  }

  /**
   * 获取指定类型的 defaultSchema
   */
  getDefaultSchema(type: string): Record<string, any> | undefined {
    return this.get(type)?.defaultSchema;
  }
}

export const schemaRegistry = SchemaRegistry.getInstance();

/** 注册扩展类型，重名时仅在调用方明确指定 force 后才覆盖原描述。 */
export const registerSchema = (
  descriptor: SchemaDescriptor,
  force: boolean = false,
): void => {
  if (schemaRegistry.has(descriptor.type) && !force) {
    console.warn(
      `[JSONSchemaEditor] 已存在 ${descriptor.type} 类型的描述:`,
      descriptor,
    );
    return;
  }
  schemaRegistry.register(descriptor);
};

export default schemaRegistry;
