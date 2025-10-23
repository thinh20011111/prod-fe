import moment from 'moment';
import { momentDateTimeFormat } from 'src/helpers/string';

const fullDateFormat = 'YYYY-MM-DD HH:mm:ss';

export const joiningDateOptions = [
  {
    id: 0,
    label: 'Chưa đến 3 tháng trước',
    start_date_join: momentDateTimeFormat(
      moment().subtract(3, 'months'),
      fullDateFormat
    ),
    end_date_join: momentDateTimeFormat(moment(), fullDateFormat),
    key: ''
  },
  {
    id: 1,
    label: 'Chưa đến 6 tháng trước',
    start_date_join: momentDateTimeFormat(
      moment().subtract(6, 'months'),
      fullDateFormat
    ),
    end_date_join: momentDateTimeFormat(moment(), fullDateFormat),
    key: ''
  },
  {
    id: 2,
    label: 'Hơn 1 năm trước',
    start_date_join: momentDateTimeFormat(
      moment().subtract(2, 'years'),
      fullDateFormat
    ),
    end_date_join: momentDateTimeFormat(
      moment().subtract(1, 'years'),
      fullDateFormat
    ),
    key: ''
  },
  {
    id: 3,
    label: 'Hơn 2 năm trước',
    start_date_join: momentDateTimeFormat(
      moment().subtract(10, 'years'),
      fullDateFormat
    ),
    end_date_join: momentDateTimeFormat(
      moment().subtract(2, 'years'),
      fullDateFormat
    ),
    key: ''
  }
];
export const timeRequestOptions = [
  {
    id: 0,
    label: 'Dưới 1 tuần',
    start_date: momentDateTimeFormat(
      moment().subtract(7, 'days'),
      fullDateFormat
    ),
    end_date: momentDateTimeFormat(moment(), fullDateFormat),
    key: ''
  },
  {
    id: 1,
    label: 'Dưới 3 tháng',
    start_date: momentDateTimeFormat(
      moment().subtract(3, 'months'),
      fullDateFormat
    ),
    end_date: momentDateTimeFormat(moment(), fullDateFormat),
    key: ''
  },
  {
    id: 2,
    label: 'Hơn 3 tháng trước',
    start_date: momentDateTimeFormat(
      moment().subtract(6, 'months'),
      fullDateFormat
    ),
    end_date: momentDateTimeFormat(
      moment().subtract(3, 'months'),
      fullDateFormat
    ),
    key: ''
  },
  {
    id: 3,
    label: 'Hơn 6 tháng trước',
    start_date: momentDateTimeFormat(
      moment().subtract(1, 'years'),
      fullDateFormat
    ),
    end_date: momentDateTimeFormat(
      moment().subtract(6, 'months'),
      fullDateFormat
    ),
    key: ''
  },
  {
    id: 4,
    label: 'Hơn 1 năm trước',
    start_date: momentDateTimeFormat(
      moment().subtract(10, 'years'),
      fullDateFormat
    ),
    end_date: momentDateTimeFormat(
      moment().subtract(1, 'years'),
      fullDateFormat
    ),
    key: ''
  }
];

export const genderOptions = [
  {
    id: 'female',
    label: 'Nữ',
    key: ''
  },
  {
    id: 'male',
    label: 'Nam',
    key: ''
  },
  {
    id: 'other',
    label: 'Khác',
    key: ''
  }
];
export const hasAvatarOptions = [
  {
    id: 1,
    label: 'Có ảnh đại diện',
    key: ''
  },
  {
    id: 0,
    label: 'Không có ảnh đại diện',
    key: ''
  }
];

export const activityTypeOptions = {
  label: 'Kiểu hoạt động',
  options: [
    {
      id: 0,
      key: 'content_moderation',
      label: 'Kiểm duyệt nội dung'
    },
    {
      id: 1,
      key: 'membership',
      label: 'Thành viên'
    },
    {
      id: 2,
      key: 'settings',
      label: 'Cài đặt'
    }
  ]
};
