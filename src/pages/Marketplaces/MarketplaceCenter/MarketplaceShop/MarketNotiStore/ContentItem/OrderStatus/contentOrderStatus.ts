import { formTimeDate } from 'src/common/string';

import { DataReturnOrderStatus, DataTemplate } from '../OrderStatus/interface';

import {
  titleNotification,
  descriptionNotification,
  URLNotification
} from './handleData';

const contentOrderStatus = (
  element: any
): DataReturnOrderStatus | undefined => {
  try {
    const data_template: DataTemplate = element.data_template;
    return {
      title: titleNotification(element, data_template),
      description: descriptionNotification(element, data_template),
      time: element?.created_at
        ? `${formTimeDate(element?.created_at)}`
        : 'Không có dữ liệu',
      url: URLNotification(element, data_template)
    };
  } catch (err) {
    console.log('Sai cấu trúc dữ liệu:', err);
    return undefined;
  }
};

export default contentOrderStatus;
