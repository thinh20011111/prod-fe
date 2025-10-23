import _ from 'lodash';
import moment from 'moment';

//biến đổi string truyền vào thành number, nếu không biến đổi được sẽ trả về numberDefaul
export const toNumberOrDefault = (input: string | null, numberDefault = 1) => {
  return !isNaN(input ? +input : NaN) ? Number(input) : numberDefault;
};

//hàm kiểm tra xem ngày truyền vào có hợp lệ không
// ví dụ date = "08-09-2023" => return "08-09-2023"
// ví dụ date = "40-09-2023" => return null
export const validateDateFormat = (date: string) => {
  return moment(date, 'DD-MM-YYYY', true).isValid() ? date : null;
};

//hàm xóa các field có giá trị null, undefined, "", []
export const removeEmptyFields = (obj: any) => {
  return _.pickBy(
    obj,
    value =>
      value !== null &&
      value !== undefined &&
      (!Array.isArray(value) || value.length !== 0) &&
      (typeof value !== 'string' || value !== '')
  );
};

// chuyển các giá trị của object thành string
export const convertObjectValuesToString = (obj: any) => {
  return _.mapValues(obj, value => {
    if (Array.isArray(value)) {
      return value.map(item => String(item));
    }
    return String(value);
  });
};
