import {NbMenuItem} from '@nebular/theme';

export declare abstract class MenuItem extends NbMenuItem {
  key?: string;
  task?: string;
  children?: MenuItem[];
  parent?: MenuItem;
}
