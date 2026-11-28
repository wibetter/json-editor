import { lazyControl } from '../../../../../shared/lazyControl';

export default lazyControl(() => import('./index'));
