import { formTimeDate } from 'src/common/string';

import { DataPromotion } from './interface';

import { titleNotification, descriptionNotification } from './handleData';

const contentPromotion = (element: any): DataPromotion | undefined => {
  try {
    const data_template: any = element.data_template;
    return {
      title: titleNotification(element, data_template),
      description: descriptionNotification(element, data_template),
      time: element?.created_at
        ? `${formTimeDate(element?.created_at)}`
        : 'Không có dữ liệu'
    };
  } catch (err) {
    console.log('Sai cấu trúc dữ liệu:', err);
    return undefined;
  }
};

export default contentPromotion;
